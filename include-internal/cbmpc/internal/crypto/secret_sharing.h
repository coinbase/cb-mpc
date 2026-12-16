#pragma once

#include <cbmpc/core/access_structure_limits.h>
#include <cbmpc/internal/crypto/base.h>
#include <cbmpc/internal/zk/zk_ec.h>

namespace coinbase::crypto::ss {

template <typename T>
using party_map_t = std::map<pname_t, T>;

std::vector<bn_t> share_and(const mod_t& q, const bn_t& x, const int n, crypto::drbg_aes_ctr_t* drbg = nullptr);
std::pair<std::vector<bn_t>, std::vector<bn_t>> share_threshold(const mod_t& q, const bn_t& a, const int threshold,
                                                                const int n, const std::vector<bn_t>& pids,
                                                                crypto::drbg_aes_ctr_t* drbg = nullptr);

template <typename T>
struct ac_compact_map_t {
  party_map_t<T> nodes;                // root (name "") + every AND-child
  party_map_t<std::vector<T>> coeffs;  // threshold node -> length t-1; [u-1] is coefficient u

  void clear() {
    nodes.clear();
    coeffs.clear();
  }
  error_t get_root_value(T& root_value) const {
    auto it = nodes.find("");
    if (it == nodes.end()) return coinbase::error(E_NOT_FOUND, "missing compact root value");
    root_value = it->second;
    return SUCCESS;
  }
  void convert(coinbase::converter_t& c) { c.convert(nodes, coeffs); }
};

using ac_compact_priv_t = ac_compact_map_t<bn_t>;
using ac_compact_pub_t = ac_compact_map_t<ecc_point_t>;

// Validate every group element stored in a compact public-share map.
error_t validate_compact_pub_points(const ecurve_t& curve, const ac_compact_pub_t& compact_pub);

struct compact_domain_t {
  std::set<pname_t> nodes;           // root + AND children
  std::map<pname_t, int> coeff_max;  // threshold node -> t-1

  bool match_compact_pub(const ac_compact_pub_t& compact_pub) const;
};

enum class node_e {
  NONE = 0,
  LEAF = 1,
  AND = 2,
  OR = 3,
  THRESHOLD = 4,
};

class node_t;

typedef party_map_t<bn_t> ac_shares_t;
typedef party_map_t<bn_t> ac_share_state_t;  // every node, including leaves
typedef party_map_t<bn_t> ac_internal_shares_t;
typedef party_map_t<ecc_point_t> ac_pub_shares_t;
typedef party_map_t<ecc_point_t> ac_internal_pub_shares_t;

class ac_t;
class ac_owned_t;

struct node_t {
  friend class ac_t;
  friend class ac_owned_t;
  // Public depth counts edges from the root; serialization levels count the root as level 1.
  static constexpr int MAX_AC_TREE_LEVEL = CBMPC_ACCESS_STRUCTURE_MAX_DEPTH + 1;

  node_e type;
  pname_t name;
  int threshold;
  std::vector<node_t*> children;
  node_t* parent = nullptr;

  node_t(node_e _type, pname_t _name, int _threshold = 0) : type(_type), name(_name), threshold(_threshold) {}

  node_t(node_e _type, pname_t _name, int _threshold, std::initializer_list<node_t*> nodes)
      : type(_type), name(_name), threshold(_threshold), children(nodes) {
    for (auto child : nodes) {
      child->parent = this;
    }
  }

  ~node_t();
  node_t* clone() const;

  int get_n() const { return int(children.size()); }
  std::string get_path() const;

  static bn_t pid_from_path(const std::string& path);
  bn_t get_pid() const;

  std::vector<std::string> list_leaf_paths() const;
  std::set<pname_t> list_leaf_names() const;
  int leaves_count() const;
  const node_t* find(const pname_t& path) const;
  void add_child_node(node_t* node);
  void remove_and_delete();

  error_t validate_tree() const {
    std::set<pname_t> names;
    return validate_tree(names);
  }
  error_t validate_tree(std::set<pname_t>& names) const;
  bool enough_for_quorum(const std::set<pname_t>& names) const;

  std::vector<node_t*> get_sorted_children() const;

 private:
  node_t() {}
  void convert_node(coinbase::converter_t& c, int level);
  void convert_node(coinbase::converter_t& c, int level) const;
};

static std::string get_node_path(const std::string& parent_path, const node_t* node) {
  if (!node->parent) return "";
  return parent_path + "/" + node->name;
}

class ac_t {
 public:
  explicit ac_t() = default;
  explicit ac_t(const node_t* _root) : root(_root) {}
  ac_t(const node_t* _root, ecurve_t _curve) : root(_root), curve(_curve) {}
  explicit ac_t(ecurve_t _curve) : curve(_curve) {}

  const node_t* get_root() const { return root; }
  bool has_root() const { return root != nullptr; }
  ecurve_t get_curve() const { return curve; }
  bool has_curve() const { return curve.valid(); }

  error_t validate_tree() const {
    if (!root) return coinbase::error(E_BADARG, "missing root");
    if (!curve.valid()) return coinbase::error(E_BADARG, "missing curve");
    return root->validate_tree();
  }

  const node_t* find(const pname_t& name) const { return root ? root->find(name) : nullptr; }
  const node_t* find_leaf(const pname_t& name) const {
    auto node = find(name);
    if (node && node->type == node_e::LEAF) return node;
    return nullptr;
  }
  std::set<pname_t> list_leaf_names() const { return root->list_leaf_names(); }
  int leaves_count() const { return root->leaves_count(); }
  std::set<const node_t*> list_pub_data_nodes() const;
  int get_pub_data_size(const node_t* node) const {
    if (node->type == node_e::AND)
      return node->get_n();
    else if (node->type == node_e::THRESHOLD)
      return node->threshold;
    else
      return 0;
  }

  bool enough_for_quorum(const std::set<pname_t> names) const { return root ? root->enough_for_quorum(names) : false; }
  template <typename T>
  bool enough_for_quorum(const party_map_t<T>& map) const {
    std::set<pname_t> names;
    for (const auto& [name, value] : map) names.insert(name);
    return root ? root->enough_for_quorum(names) : false;
  }

  /**
   * @specs:
   * - basic-primitives-spec | ac-Share-1P
   */
  ac_shares_t share(const mod_t& q, const bn_t& x, drbg_aes_ctr_t* drbg = nullptr) const;
  error_t share_with_internals(const mod_t& q, const bn_t& x, ac_shares_t& shares,
                               ac_internal_shares_t& ac_internal_shares,
                               ac_internal_pub_shares_t& ac_internal_pub_shares, drbg_aes_ctr_t* drbg = nullptr) const;
  error_t verify_share_against_ancestors_pub_data(const ecc_point_t& Q, const bn_t& si,
                                                  const ac_internal_pub_shares_t& pub_data, const pname_t& leaf) const;
  /**
   * @specs:
   * - basic-primitives-spec | AC-Share-Compact-1P
   */
  void share_compact(const bn_t& x, ac_compact_priv_t& compact_priv_shares, ac_compact_pub_t& compact_pub_shares,
                     ac_share_state_t& state, drbg_aes_ctr_t* drbg = nullptr) const;

  /**
   * @specs:
   * - basic-primitives-spec | ac-Reconstruct-1P
   */
  error_t reconstruct(const mod_t& q, const ac_shares_t& shares, bn_t& x) const;

  /**
   * @specs:
   * - basic-primitives-spec | ac-Reconstruct-Exponent-1P
   */
  error_t reconstruct_exponent(const ac_pub_shares_t& shares, ecc_point_t& P) const;

  /**
   * @specs:
   * - basic-primitives-spec | ac-Verify-1P
   */
  error_t verify(const ecc_point_t& P, const ac_pub_shares_t& shares) const;

  /**
   * @specs:
   * - basic-primitives-spec | AC-Get-Public-Leaf-Share-1P
   */
  error_t get_public_leaf_share(const pname_t& leaf_name, const ac_compact_pub_t& ac_compact_pub_shares,
                                ecc_point_t& A) const;

  compact_domain_t get_compact_domain() const;

  void convert(coinbase::converter_t& c);

  const node_t* root = nullptr;
  ecurve_t curve;
};

class ac_owned_t : public ac_t {
 public:
  ac_owned_t() = default;
  explicit ac_owned_t(const node_t* _root) { assign(_root); }
  explicit ac_owned_t(const node_t* _root, ecurve_t _curve) { assign(_root, _curve); }
  explicit ac_owned_t(const ac_t& ac) { assign(ac); }
  ~ac_owned_t() { delete root; }
  void assign(const node_t* _root) {
    delete root;
    root = _root->clone();
  }
  void assign(const node_t* _root, ecurve_t _curve) {
    curve = _curve;
    assign(_root);
  }
  void assign(const ac_t& ac) {
    curve = ac.curve;
    assign(ac.root);
  }
  ac_owned_t(const ac_owned_t& src) : ac_t() { assign(static_cast<const ac_t&>(src)); }
  ac_owned_t(ac_owned_t&& src) : ac_t() {
    root = src.root;
    curve = src.curve;
    src.root = nullptr;
    src.curve = nullptr;
  }
  ac_owned_t& operator=(const ac_owned_t& src) {
    if (&src != this) assign(static_cast<const ac_t&>(src));
    return *this;
  }
  ac_owned_t& operator=(ac_owned_t&& src) {
    if (&src != this) {
      delete root;
      root = src.root;
      curve = src.curve;
      src.root = nullptr;
      src.curve = nullptr;
    }
    return *this;
  }
  void convert(coinbase::converter_t& c);
};

}  // namespace coinbase::crypto::ss
