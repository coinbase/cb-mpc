window.BENCHMARK_DATA = {
  "lastUpdate": 1797424718228,
  "repoUrl": "https://github.com/coinbase/cb-mpc",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "Arash-Afshar@users.noreply.github.com",
            "name": "Arash Afshar",
            "username": "Arash-Afshar"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3e545471b7e44a4f1858c6729184d6d4cccd6f50",
          "message": "feat: first release (#3)",
          "timestamp": "2025-03-21T10:42:58-06:00",
          "tree_id": "a14267dcc1c4572d5df58c559399a4a0ec47d107",
          "url": "https://github.com/coinbase/cb-mpc/commit/3e545471b7e44a4f1858c6729184d6d4cccd6f50"
        },
        "date": 1742577984465,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1351.798817120242,
            "unit": "us/iter",
            "extra": "iterations: 514\ncpu: 1351.3902140077823 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 904.17071316843,
            "unit": "us/iter",
            "extra": "iterations: 767\ncpu: 904.0237170795307 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1721.8113292069618,
            "unit": "us/iter",
            "extra": "iterations: 404\ncpu: 1721.7313663366335 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1276.4132881038947,
            "unit": "us/iter",
            "extra": "iterations: 538\ncpu: 1276.3716449814128 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4041.232091952841,
            "unit": "us/iter",
            "extra": "iterations: 174\ncpu: 4040.8667701149443 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3672.857189744368,
            "unit": "us/iter",
            "extra": "iterations: 195\ncpu: 3672.5143897435883 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12358.525754383696,
            "unit": "us/iter",
            "extra": "iterations: 57\ncpu: 12357.72978947368 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 11809.25924590618,
            "unit": "us/iter",
            "extra": "iterations: 61\ncpu: 11809.134737704908 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1452.6645684648154,
            "unit": "us/iter",
            "extra": "iterations: 482\ncpu: 1452.6519170124466 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 4880.87698601442,
            "unit": "us/iter",
            "extra": "iterations: 143\ncpu: 4880.512629370631 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2282.8688827355113,
            "unit": "us/iter",
            "extra": "iterations: 307\ncpu: 2282.4273257329014 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 11811.809067794611,
            "unit": "us/iter",
            "extra": "iterations: 59\ncpu: 11811.693491525422 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5608.733857141286,
            "unit": "us/iter",
            "extra": "iterations: 126\ncpu: 5608.291047619043 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 38106.80155553806,
            "unit": "us/iter",
            "extra": "iterations: 18\ncpu: 38105.912444444475 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28084.400679999817,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28083.295200000008 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 213130.17533323847,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 213119.25733333346 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.5126282483751701,
            "unit": "us/iter",
            "extra": "iterations: 1377304\ncpu: 0.5125914402339636 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9762.433638886452,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9762.131874999981 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9223.985973682446,
            "unit": "us/iter",
            "extra": "iterations: 76\ncpu: 9223.55776315791 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33430.73452381196,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33426.75400000011 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.050901056225204,
            "unit": "us/iter",
            "extra": "iterations: 340931\ncpu: 2.0507104546081245 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 373.70964815757605,
            "unit": "us/iter",
            "extra": "iterations: 1981\ncpu: 373.70233266027077 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35248.98809998831,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35248.328600000175 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35642.45800000663,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35637.28745000034 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.6002795627313335,
            "unit": "us/iter",
            "extra": "iterations: 1177217\ncpu: 0.6002314237731746 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 705.8245748746446,
            "unit": "us/iter",
            "extra": "iterations: 995\ncpu: 705.7626964824316 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73606.34533334733,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73599.76177777917 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 132163.7981999629,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 132150.09179999697 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 130386.09149998592,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 130377.81899999602 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5230987173813614,
            "unit": "us/iter",
            "extra": "iterations: 1347088\ncpu: 0.5230535458707839 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.527717019044836,
            "unit": "us/iter",
            "extra": "iterations: 1334740\ncpu: 0.5276733895739965 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 6.060306147473143,
            "unit": "us/iter",
            "extra": "iterations: 111737\ncpu: 6.060127558462999 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 5.372523337156813,
            "unit": "us/iter",
            "extra": "iterations: 122080\ncpu: 5.372185042595146 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.348481562734766,
            "unit": "us/iter",
            "extra": "iterations: 111676\ncpu: 5.348367867760377 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 6.129886841318316,
            "unit": "us/iter",
            "extra": "iterations: 123561\ncpu: 6.12932250467367 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20441.156617647826,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20439.288794117474 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20490.68788235619,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20489.12388235217 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6572899441060124,
            "unit": "us/iter",
            "extra": "iterations: 1072386\ncpu: 0.6572515679988472 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6601548420294191,
            "unit": "us/iter",
            "extra": "iterations: 1072732\ncpu: 0.6599951917161112 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 354.9144390243934,
            "unit": "us/iter",
            "extra": "iterations: 1968\ncpu: 354.8991305894329 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 353.22379716020595,
            "unit": "us/iter",
            "extra": "iterations: 1972\ncpu: 353.18531135903663 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43720.124999993,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43709.06487500292 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43824.69750001405,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43819.967000001016 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 988.1421148457478,
            "unit": "us/iter",
            "extra": "iterations: 714\ncpu: 987.7668207282967 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 659.0842318701107,
            "unit": "us/iter",
            "extra": "iterations: 1048\ncpu: 659.0112690840077 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 764.5322934778327,
            "unit": "us/iter",
            "extra": "iterations: 920\ncpu: 764.4767891304498 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 3499.230709999211,
            "unit": "us/iter",
            "extra": "iterations: 200\ncpu: 3498.895649999838 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.58562093301178,
            "unit": "us/iter",
            "extra": "iterations: 9067\ncpu: 77.58297342009658 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 140.06899465132278,
            "unit": "us/iter",
            "extra": "iterations: 5048\ncpu: 140.06331834389587 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2787.4992929692867,
            "unit": "us/iter",
            "extra": "iterations: 256\ncpu: 2774.7881289061916 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1081.5589525995254,
            "unit": "us/iter",
            "extra": "iterations: 654\ncpu: 1081.0570733944735 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 77.99618101913356,
            "unit": "us/iter",
            "extra": "iterations: 8988\ncpu: 77.98696806853651 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 145.3951466448871,
            "unit": "us/iter",
            "extra": "iterations: 4903\ncpu: 145.384728329597 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 258.7005301645949,
            "unit": "us/iter",
            "extra": "iterations: 2735\ncpu: 258.6695970749474 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 366.81592891234044,
            "unit": "us/iter",
            "extra": "iterations: 1885\ncpu: 366.788010610067 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4236.283221558268,
            "unit": "us/iter",
            "extra": "iterations: 167\ncpu: 4235.770502993987 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 996.1362002967924,
            "unit": "us/iter",
            "extra": "iterations: 674\ncpu: 996.0286409495515 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23499.510166675467,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23497.7549000007 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22511.67154839007,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22510.57435483972 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92696.3419999538,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92688.45837499385 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 88063.24557144762,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 88054.87871428243 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90853.99050002251,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90847.5287499968 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183345.55850003654,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183335.32849999302 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331696.0839999865,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331683.7129999897 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17485.402975000852,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17485.254275000272 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48062.98046666294,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48061.27326666759 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 100172.83457143223,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 100164.96528572004 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 383100.7339999814,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 383069.5450000121 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116906.38016663493,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116904.79616666494 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 388428.89799980185,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 388316.602499998 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127211.41120000537,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127199.0196000047 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297357.9649999465,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297334.68899999594 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 298865.9284999358,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 298847.15150001284 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "Arash-Afshar@users.noreply.github.com",
            "name": "Arash Afshar",
            "username": "Arash-Afshar"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dc7ce2156cfc61366a0f5f70761dacf22a35008b",
          "message": "chore: cleanup (#5)\n\n* fix: properly publish commit in benchmark page\n* feat: support go 1.24\n* chore: remove unused local variables",
          "timestamp": "2025-03-26T07:27:31-06:00",
          "tree_id": "ba26a2b6e0ce54b406c4d6ccc73b19506060313a",
          "url": "https://github.com/coinbase/cb-mpc/commit/dc7ce2156cfc61366a0f5f70761dacf22a35008b"
        },
        "date": 1742998247554,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1366.831910679836,
            "unit": "us/iter",
            "extra": "iterations: 515\ncpu: 1366.6243203883496 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 920.5036740835976,
            "unit": "us/iter",
            "extra": "iterations: 764\ncpu: 920.4007028795811 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1745.3602537690456,
            "unit": "us/iter",
            "extra": "iterations: 398\ncpu: 1745.142236180904 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1319.390558441606,
            "unit": "us/iter",
            "extra": "iterations: 539\ncpu: 1319.2824397031538 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4230.634053569594,
            "unit": "us/iter",
            "extra": "iterations: 168\ncpu: 4195.347136904763 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3764.013508107628,
            "unit": "us/iter",
            "extra": "iterations: 185\ncpu: 3724.5983135135134 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 13113.980696427267,
            "unit": "us/iter",
            "extra": "iterations: 56\ncpu: 12935.983160714284 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12469.628105264475,
            "unit": "us/iter",
            "extra": "iterations: 57\ncpu: 12468.244298245607 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1465.101891539897,
            "unit": "us/iter",
            "extra": "iterations: 461\ncpu: 1465.0543644251607 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 4924.355319149685,
            "unit": "us/iter",
            "extra": "iterations: 141\ncpu: 4923.862439716304 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2247.1249739407367,
            "unit": "us/iter",
            "extra": "iterations: 307\ncpu: 2246.529895765475 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 11584.66066101675,
            "unit": "us/iter",
            "extra": "iterations: 59\ncpu: 11584.007118644078 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5572.750094487437,
            "unit": "us/iter",
            "extra": "iterations: 127\ncpu: 5572.183236220473 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 38477.28122221067,
            "unit": "us/iter",
            "extra": "iterations: 18\ncpu: 38477.38050000002 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28684.194519992165,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28683.199799999955 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 214953.1696666903,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 214950.30133333337 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.5154145836531363,
            "unit": "us/iter",
            "extra": "iterations: 1368450\ncpu: 0.5153938375534355 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 10028.572624997245,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 10019.60219444441 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9247.133202703677,
            "unit": "us/iter",
            "extra": "iterations: 74\ncpu: 9245.776121621597 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 35175.90747618929,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 35175.02952380963 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.055867438279038,
            "unit": "us/iter",
            "extra": "iterations: 346201\ncpu: 2.0556462344129414 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 355.4923449845743,
            "unit": "us/iter",
            "extra": "iterations: 1974\ncpu: 355.472268996961 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35340.17305000816,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35337.112300000226 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35768.440949982505,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35764.078149999536 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.6004863817165049,
            "unit": "us/iter",
            "extra": "iterations: 1186126\ncpu: 0.6004456685040208 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 710.8907482378172,
            "unit": "us/iter",
            "extra": "iterations: 993\ncpu: 710.7995186304205 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73904.17466664681,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73890.00066666541 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 130097.1808000213,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 130078.2245999983 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129991.18200004888,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129980.63800000069 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5157930519149808,
            "unit": "us/iter",
            "extra": "iterations: 1354330\ncpu: 0.5157257913507101 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.5191804962932564,
            "unit": "us/iter",
            "extra": "iterations: 1361413\ncpu: 0.519131089537121 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 5.996800687252094,
            "unit": "us/iter",
            "extra": "iterations: 109421\ncpu: 5.996504190237716 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 6.0000628916176995,
            "unit": "us/iter",
            "extra": "iterations: 128952\ncpu: 5.999617066815639 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 6.493526569721187,
            "unit": "us/iter",
            "extra": "iterations: 132858\ncpu: 6.492985676436637 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 6.13474625387332,
            "unit": "us/iter",
            "extra": "iterations: 117121\ncpu: 6.1344457612212215 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20689.835705886308,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20688.483235294003 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20569.58458824203,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20569.241500000397 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6432189360865818,
            "unit": "us/iter",
            "extra": "iterations: 1092232\ncpu: 0.6432002907807057 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6457990667235312,
            "unit": "us/iter",
            "extra": "iterations: 1086495\ncpu: 0.6457560688268038 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 354.8970040921161,
            "unit": "us/iter",
            "extra": "iterations: 1955\ncpu: 354.88796470587675 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 354.9499267919314,
            "unit": "us/iter",
            "extra": "iterations: 1967\ncpu: 354.92348500255895 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43564.1607500088,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43560.29868750255 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43832.09118751097,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43830.89374999827 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 1009.265947218429,
            "unit": "us/iter",
            "extra": "iterations: 701\ncpu: 1003.7355435093131 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 679.6346179018079,
            "unit": "us/iter",
            "extra": "iterations: 1039\ncpu: 674.7451780558266 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 766.6025754611891,
            "unit": "us/iter",
            "extra": "iterations: 921\ncpu: 766.4196406080356 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 3526.409065328258,
            "unit": "us/iter",
            "extra": "iterations: 199\ncpu: 3526.205683417218 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.86106322979637,
            "unit": "us/iter",
            "extra": "iterations: 9078\ncpu: 77.85860321656973 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 136.03550983504027,
            "unit": "us/iter",
            "extra": "iterations: 5033\ncpu: 136.02269421815777 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2773.5207768925766,
            "unit": "us/iter",
            "extra": "iterations: 251\ncpu: 2773.2071195218105 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1078.3302503960176,
            "unit": "us/iter",
            "extra": "iterations: 631\ncpu: 1078.0717290015739 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.66593761140062,
            "unit": "us/iter",
            "extra": "iterations: 8976\ncpu: 78.65318415775552 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 143.72626152917542,
            "unit": "us/iter",
            "extra": "iterations: 4944\ncpu: 143.71401334950536 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 256.8532315558863,
            "unit": "us/iter",
            "extra": "iterations: 2738\ncpu: 256.83275310445174 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 370.3247947504585,
            "unit": "us/iter",
            "extra": "iterations: 1905\ncpu: 370.2935585301822 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4410.456417722747,
            "unit": "us/iter",
            "extra": "iterations: 158\ncpu: 4365.0794620252545 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1003.5313926027617,
            "unit": "us/iter",
            "extra": "iterations: 703\ncpu: 1003.4213826458497 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23551.80826666583,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23551.109766664995 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22640.522580654615,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22638.157612902887 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92499.0817500202,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92493.50300000003 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 88021.11987500894,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 88014.2793750025 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 91429.50875002498,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 91420.7781250056 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183933.01875005363,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183921.128999998 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331735.25200004404,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331731.3640000066 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17564.879325004767,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17564.104649999026 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48343.51792858017,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48336.75985714438 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 99316.85142860911,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99306.71442857277 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382602.2344999274,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382568.2890000053 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 119406.29999996115,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 119396.30266667223 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 389048.0649999972,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 389053.6064999992 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127821.30839996171,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127815.47719999935 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 302194.8610000891,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 302113.4894999875 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 299593.9410000119,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 299553.692499984 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d611643d608c17fadc7fa09793d00c84abfbaf94",
          "message": "feat: optimize Ed25519 point storage (#15)\n\n- Optimize Ed25519 point storage and operations for clarity and preparation for adding other curves.\n- Removed unused `set_coordinates` from `ecurve_interface_t`",
          "timestamp": "2025-05-05T22:41:02-07:00",
          "tree_id": "f6bbdb3391c7b9f77c66ab9d6afe21b91054bec3",
          "url": "https://github.com/coinbase/cb-mpc/commit/d611643d608c17fadc7fa09793d00c84abfbaf94"
        },
        "date": 1746512432007,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1360.339575875362,
            "unit": "us/iter",
            "extra": "iterations: 514\ncpu: 1360.2013151750973 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1253.6032186379603,
            "unit": "us/iter",
            "extra": "iterations: 558\ncpu: 1253.4780448028675 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1755.0188400002753,
            "unit": "us/iter",
            "extra": "iterations: 400\ncpu: 1750.8536725000001 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1645.2938702829397,
            "unit": "us/iter",
            "extra": "iterations: 424\ncpu: 1638.618252358491 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4143.4580697658785,
            "unit": "us/iter",
            "extra": "iterations: 172\ncpu: 4123.8900058139525 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 4214.979650888494,
            "unit": "us/iter",
            "extra": "iterations: 169\ncpu: 4188.135899408283 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12598.395109092631,
            "unit": "us/iter",
            "extra": "iterations: 55\ncpu: 12495.443309090911 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12723.345736838764,
            "unit": "us/iter",
            "extra": "iterations: 57\ncpu: 12607.48345614034 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1448.8873347197537,
            "unit": "us/iter",
            "extra": "iterations: 481\ncpu: 1448.7060436590443 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6181.8255486705475,
            "unit": "us/iter",
            "extra": "iterations: 113\ncpu: 6181.270929203546 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2217.5748493585465,
            "unit": "us/iter",
            "extra": "iterations: 312\ncpu: 2217.431676282052 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14666.755425530047,
            "unit": "us/iter",
            "extra": "iterations: 47\ncpu: 14664.909617021303 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5699.0228809513255,
            "unit": "us/iter",
            "extra": "iterations: 126\ncpu: 5698.549063492067 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48585.1328571698,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48580.63957142861 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 27751.24792000497,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 27748.594040000044 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 272177.2590001213,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 272156.6890000003 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.5018562852657663,
            "unit": "us/iter",
            "extra": "iterations: 1397602\ncpu: 0.5017970674054535 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9731.878805559469,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9730.998666666737 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9239.554306671684,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9238.797946666657 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33285.18323810602,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33283.50042857138 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.015440350977854,
            "unit": "us/iter",
            "extra": "iterations: 349310\ncpu: 2.0153229624116205 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 350.94092134259625,
            "unit": "us/iter",
            "extra": "iterations: 1996\ncpu: 350.9094188376728 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35109.79944999235,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35107.50350000009 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35559.740300004705,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35555.86055000006 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.5968849130828369,
            "unit": "us/iter",
            "extra": "iterations: 1174912\ncpu: 0.5968282628826724 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 704.3070603018652,
            "unit": "us/iter",
            "extra": "iterations: 995\ncpu: 704.238466331657 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73489.12877776254,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73484.19833333095 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129492.77320003603,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129484.6963999987 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129463.25779994368,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129451.89280000022 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5145125610632261,
            "unit": "us/iter",
            "extra": "iterations: 1363340\ncpu: 0.5144809372570321 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.5166135488179332,
            "unit": "us/iter",
            "extra": "iterations: 1360591\ncpu: 0.5165841799629755 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 6.1515443300004335,
            "unit": "us/iter",
            "extra": "iterations: 100000\ncpu: 6.151471150000134 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 5.555195111802355,
            "unit": "us/iter",
            "extra": "iterations: 134610\ncpu: 5.5543310229553065 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 6.358078969455137,
            "unit": "us/iter",
            "extra": "iterations: 119160\ncpu: 6.357500083920859 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 6.003252055389186,
            "unit": "us/iter",
            "extra": "iterations: 110928\ncpu: 6.002619122313523 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20467.8709705925,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20465.52355882374 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20502.083647068717,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20500.317941177153 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6432698246167758,
            "unit": "us/iter",
            "extra": "iterations: 1093262\ncpu: 0.643212864802771 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6467182563202867,
            "unit": "us/iter",
            "extra": "iterations: 1086484\ncpu: 0.6466689725757584 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 352.4350583795307,
            "unit": "us/iter",
            "extra": "iterations: 1987\ncpu: 352.39971565174767 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 352.5451372353063,
            "unit": "us/iter",
            "extra": "iterations: 1982\ncpu: 352.51209132189666 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43734.41337500594,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43730.47874999969 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43854.51743752355,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43850.1416874999 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 989.3400279722484,
            "unit": "us/iter",
            "extra": "iterations: 715\ncpu: 985.611634965048 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 908.4404153642348,
            "unit": "us/iter",
            "extra": "iterations: 768\ncpu: 903.7248789062572 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 759.3769619149961,
            "unit": "us/iter",
            "extra": "iterations: 919\ncpu: 759.3278302502838 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4511.7285192307645,
            "unit": "us/iter",
            "extra": "iterations: 156\ncpu: 4511.52166025628 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.02836514571497,
            "unit": "us/iter",
            "extra": "iterations: 9095\ncpu: 77.02106003298938 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 139.01055921567104,
            "unit": "us/iter",
            "extra": "iterations: 5100\ncpu: 138.9811137254935 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2711.144171874125,
            "unit": "us/iter",
            "extra": "iterations: 256\ncpu: 2710.8099414061558 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1067.6474274813845,
            "unit": "us/iter",
            "extra": "iterations: 655\ncpu: 1067.5907358779307 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 77.96163146265563,
            "unit": "us/iter",
            "extra": "iterations: 9052\ncpu: 77.95168338489093 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 139.90043772826954,
            "unit": "us/iter",
            "extra": "iterations: 4930\ncpu: 139.890153144022 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 255.44622707420098,
            "unit": "us/iter",
            "extra": "iterations: 2748\ncpu: 255.41421542938812 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 379.18942082890754,
            "unit": "us/iter",
            "extra": "iterations: 1882\ncpu: 379.1565456960627 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4259.377760478425,
            "unit": "us/iter",
            "extra": "iterations: 167\ncpu: 4232.687047904219 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 994.0503517725978,
            "unit": "us/iter",
            "extra": "iterations: 705\ncpu: 993.9583787233802 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23571.159200006754,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23568.247933333925 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22532.81390322891,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22531.662677419805 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92597.3517500438,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92593.0323749995 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87813.09912501456,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87808.74837500363 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 91055.84637501351,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 91051.64937500376 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183736.92850002498,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183717.76150000584 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 333367.5994999794,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 333336.0759999948 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17440.008224991743,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17438.125025000772 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48348.71100001692,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48342.45119999802 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 99092.43000005778,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99085.281714289 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382128.7265000137,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382114.85799999424 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 117257.76166667855,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 117247.99800000103 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 386959.26300010795,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 386943.26300000626 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127186.0148000087,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127174.77480000525 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 296870.2530001792,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 296848.75449999026 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297511.87650003884,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297489.6739999906 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d96fee319fd9dc0820d8995be86a2f23ed1093f3",
          "message": "fix: RSA-OAEP MGF1 Misconfiguration (#16)\n\nPreviously, the RSA-OAEP implementation called the main hash setter twice instead of specifically setting the MGF1 hash. This caused MGF1 to incorrectly fall back to the default hash (SHA-1) instead of using the intended hash algorithm.",
          "timestamp": "2025-05-06T06:48:03-07:00",
          "tree_id": "d3ba2915cbb40e4c27ac2d51a315e7fb23cd2d17",
          "url": "https://github.com/coinbase/cb-mpc/commit/d96fee319fd9dc0820d8995be86a2f23ed1093f3"
        },
        "date": 1746541581191,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1368.1705976786513,
            "unit": "us/iter",
            "extra": "iterations: 517\ncpu: 1368.0545493230175 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1242.6742141594807,
            "unit": "us/iter",
            "extra": "iterations: 565\ncpu: 1242.5191592920355 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1732.0236461915908,
            "unit": "us/iter",
            "extra": "iterations: 407\ncpu: 1731.8618181818183 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1621.3464462242773,
            "unit": "us/iter",
            "extra": "iterations: 437\ncpu: 1621.1023707093823 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4149.002708333325,
            "unit": "us/iter",
            "extra": "iterations: 168\ncpu: 4121.1951785714255 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 4113.5420689659895,
            "unit": "us/iter",
            "extra": "iterations: 174\ncpu: 4084.689137931037 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 13049.056410713838,
            "unit": "us/iter",
            "extra": "iterations: 56\ncpu: 12959.326928571429 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12780.484528303652,
            "unit": "us/iter",
            "extra": "iterations: 53\ncpu: 12779.337245283015 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1462.9617145833624,
            "unit": "us/iter",
            "extra": "iterations: 480\ncpu: 1462.9002604166644 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6175.49911504461,
            "unit": "us/iter",
            "extra": "iterations: 113\ncpu: 6174.717725663705 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2205.3093343849573,
            "unit": "us/iter",
            "extra": "iterations: 317\ncpu: 2205.0111829653015 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14730.707520830794,
            "unit": "us/iter",
            "extra": "iterations: 48\ncpu: 14730.01429166665 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5575.642309523458,
            "unit": "us/iter",
            "extra": "iterations: 126\ncpu: 5574.853531746028 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48591.08457141507,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48585.365500000014 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28240.302720005275,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28238.31215999995 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 272230.23999999894,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 272196.63899999997 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.5115697255576376,
            "unit": "us/iter",
            "extra": "iterations: 1365059\ncpu: 0.5115283368704197 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9742.707277777325,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9741.442874999982 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9240.411666669388,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9239.541880000008 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33449.605380957066,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33444.42852380983 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.0423017573021007,
            "unit": "us/iter",
            "extra": "iterations: 342855\ncpu: 2.0420807688381744 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 351.0896680060258,
            "unit": "us/iter",
            "extra": "iterations: 1991\ncpu: 351.07114364640586 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35199.146399997975,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35195.64360000018 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35682.83900001461,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35678.721699999725 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.6013722500852676,
            "unit": "us/iter",
            "extra": "iterations: 1167809\ncpu: 0.6013237498597711 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 703.7739366199603,
            "unit": "us/iter",
            "extra": "iterations: 994\ncpu: 703.7312887323958 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73595.27777776343,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73583.49766666569 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129880.79719998497,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129877.31480000094 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129615.47380000411,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129564.70859999741 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5163876423888769,
            "unit": "us/iter",
            "extra": "iterations: 1358515\ncpu: 0.516356393562094 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.5185108853754177,
            "unit": "us/iter",
            "extra": "iterations: 1356453\ncpu: 0.5184725987557263 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 5.968978246890485,
            "unit": "us/iter",
            "extra": "iterations: 133728\ncpu: 5.968486285594504 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 6.675752760002069,
            "unit": "us/iter",
            "extra": "iterations: 100000\ncpu: 6.674792069999853 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.604086889998143,
            "unit": "us/iter",
            "extra": "iterations: 100000\ncpu: 5.603544189999923 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 5.381723330582916,
            "unit": "us/iter",
            "extra": "iterations: 113782\ncpu: 5.381162565256538 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20441.05641176857,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20439.386235293332 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20450.382794104586,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20446.569352941424 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6490340707210105,
            "unit": "us/iter",
            "extra": "iterations: 1084685\ncpu: 0.6489601109999614 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6464297134203787,
            "unit": "us/iter",
            "extra": "iterations: 1084446\ncpu: 0.6463795440252311 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.4335164555228,
            "unit": "us/iter",
            "extra": "iterations: 1975\ncpu: 353.410932151893 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 353.5448629721373,
            "unit": "us/iter",
            "extra": "iterations: 1985\ncpu: 353.52453148614524 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 44048.09625000894,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 44046.32643750261 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43779.725749999445,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43775.28118750007 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 981.3960410183798,
            "unit": "us/iter",
            "extra": "iterations: 707\ncpu: 981.3021909476923 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 905.3275406451223,
            "unit": "us/iter",
            "extra": "iterations: 775\ncpu: 904.282882580637 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 763.2093333334096,
            "unit": "us/iter",
            "extra": "iterations: 921\ncpu: 763.1678783930765 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4506.996632256144,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4506.76474838694 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.11052729477856,
            "unit": "us/iter",
            "extra": "iterations: 9086\ncpu: 77.10856174334056 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 138.99903430596692,
            "unit": "us/iter",
            "extra": "iterations: 5072\ncpu: 138.97904830441357 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2710.4698022813923,
            "unit": "us/iter",
            "extra": "iterations: 263\ncpu: 2702.720144486778 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1072.7268338410051,
            "unit": "us/iter",
            "extra": "iterations: 656\ncpu: 1072.6165259146564 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 77.52419379586021,
            "unit": "us/iter",
            "extra": "iterations: 8994\ncpu: 77.52113386702588 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 143.54206771037767,
            "unit": "us/iter",
            "extra": "iterations: 4918\ncpu: 143.51180540869822 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 254.94698543341056,
            "unit": "us/iter",
            "extra": "iterations: 2746\ncpu: 254.93158521486194 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 365.2588328925716,
            "unit": "us/iter",
            "extra": "iterations: 1891\ncpu: 365.2345489159403 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4166.985464285929,
            "unit": "us/iter",
            "extra": "iterations: 168\ncpu: 4166.832077380888 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 994.8005241581773,
            "unit": "us/iter",
            "extra": "iterations: 683\ncpu: 994.7139297218179 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23505.282566657115,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23503.28329999911 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22563.408322580908,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22561.781483870487 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92469.3682857521,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 92463.31071428975 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 91824.03774997283,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 91822.87287499946 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90753.84750002513,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90750.83199999767 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 184005.2034999644,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183992.22425000515 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 332670.16950003384,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 332638.8824999924 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17505.685025003004,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17503.59655000011 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48197.74186668534,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48195.43393333182 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 99053.61042852487,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99044.97328571032 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 383166.5555001109,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 383105.5029999959 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116959.36700001161,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116945.87700000625 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 392024.52950007684,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 391988.70849998004 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127029.63359997739,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127015.33240000345 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297349.37599982915,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297329.47799999465 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 298553.906999814,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 298521.37800000375 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "225d67963edc510a9d3f83ce87fa780dbf256a25",
          "message": "fix: Zeroize plaintext on AES-GCM decryption failure (#17)\n\nPreviously, the AES-GCM `decrypt_final` function did not zeroize the decrypted plaintext from memory when the authentication tag verification failed. This could lead to sensitive data remaining in memory. We emphasize that none of the higher level protocols are impacted by this as they already zeroize the value. We are making this change for good hygiene.\n\nThis commit leverages `EVP_CIPHER_CTX` to ensure proper cleanup and zeroization of the plaintext buffer in the event of a decryption failure.",
          "timestamp": "2025-05-06T07:36:35-07:00",
          "tree_id": "597d1a2940de34c5960ba368686aa44c64bf65d7",
          "url": "https://github.com/coinbase/cb-mpc/commit/225d67963edc510a9d3f83ce87fa780dbf256a25"
        },
        "date": 1746544411485,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1346.1415145072249,
            "unit": "us/iter",
            "extra": "iterations: 517\ncpu: 1346.1143675048356 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1245.542287744674,
            "unit": "us/iter",
            "extra": "iterations: 563\ncpu: 1245.236191829485 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1723.4769126206215,
            "unit": "us/iter",
            "extra": "iterations: 412\ncpu: 1718.7469441747573 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1621.6875678158735,
            "unit": "us/iter",
            "extra": "iterations: 435\ncpu: 1613.8993655172414 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4162.457343194998,
            "unit": "us/iter",
            "extra": "iterations: 169\ncpu: 4140.290153846152 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 4038.5153333328612,
            "unit": "us/iter",
            "extra": "iterations: 174\ncpu: 4037.993011494258 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12501.355094344653,
            "unit": "us/iter",
            "extra": "iterations: 53\ncpu: 12453.5540754717 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 13358.79696226876,
            "unit": "us/iter",
            "extra": "iterations: 53\ncpu: 13197.522584905668 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1471.9251854160123,
            "unit": "us/iter",
            "extra": "iterations: 480\ncpu: 1457.790122916667 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6218.251831861196,
            "unit": "us/iter",
            "extra": "iterations: 113\ncpu: 6217.448592920347 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2248.8537225810082,
            "unit": "us/iter",
            "extra": "iterations: 310\ncpu: 2248.6206774193565 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14726.049312505058,
            "unit": "us/iter",
            "extra": "iterations: 48\ncpu: 14725.767499999987 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5412.460064514064,
            "unit": "us/iter",
            "extra": "iterations: 124\ncpu: 5411.762959677427 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48816.62385715962,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48814.42471428571 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28526.937333329744,
            "unit": "us/iter",
            "extra": "iterations: 24\ncpu: 28525.379125000047 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 273661.5543332543,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 273642.9633333337 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.5114356931789882,
            "unit": "us/iter",
            "extra": "iterations: 1379737\ncpu: 0.5114172519835309 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9803.863402775429,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9803.162375000045 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9344.629079999626,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9344.210493333283 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33295.16585712814,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33291.931666666875 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.027202780215989,
            "unit": "us/iter",
            "extra": "iterations: 347455\ncpu: 2.027185120375321 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 351.8781199197209,
            "unit": "us/iter",
            "extra": "iterations: 1993\ncpu: 351.860729553435 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 37139.92005264357,
            "unit": "us/iter",
            "extra": "iterations: 19\ncpu: 37139.53426315778 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35772.14874999299,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35770.196100000365 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.5999613180198663,
            "unit": "us/iter",
            "extra": "iterations: 1170028\ncpu: 0.5998787422181336 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 704.796770576279,
            "unit": "us/iter",
            "extra": "iterations: 972\ncpu: 704.7693631687386 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73496.20722223133,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73493.16500000213 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129631.92639999762,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129613.52799999873 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 130147.67900003791,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 130138.8309999993 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5234482416340979,
            "unit": "us/iter",
            "extra": "iterations: 1340904\ncpu: 0.523410275455965 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.5222346683769363,
            "unit": "us/iter",
            "extra": "iterations: 1320506\ncpu: 0.5221403484724803 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 7.01813132775153,
            "unit": "us/iter",
            "extra": "iterations: 139544\ncpu: 7.017283888952773 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 7.281629874655443,
            "unit": "us/iter",
            "extra": "iterations: 103238\ncpu: 7.280710300470742 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 6.347362131346268,
            "unit": "us/iter",
            "extra": "iterations: 138748\ncpu: 6.346931191800976 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 5.7162646564626005,
            "unit": "us/iter",
            "extra": "iterations: 130335\ncpu: 5.715868208846449 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20484.896735297298,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20481.077911764554 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20472.03541177195,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20471.25799999977 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6447837372770294,
            "unit": "us/iter",
            "extra": "iterations: 1088477\ncpu: 0.6447584937486053 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6438695490886822,
            "unit": "us/iter",
            "extra": "iterations: 1091744\ncpu: 0.6437991186578617 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.00606555726813,
            "unit": "us/iter",
            "extra": "iterations: 1983\ncpu: 352.9501664145164 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 352.56117397896924,
            "unit": "us/iter",
            "extra": "iterations: 1983\ncpu: 352.55723550174247 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 44104.98174999589,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 44101.25331250114 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 44248.76462499583,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 44243.09768750234 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 987.3661568627878,
            "unit": "us/iter",
            "extra": "iterations: 714\ncpu: 984.9337324930261 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 906.9483011587195,
            "unit": "us/iter",
            "extra": "iterations: 777\ncpu: 906.7539601029588 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 758.7907830803446,
            "unit": "us/iter",
            "extra": "iterations: 922\ncpu: 758.691137744024 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4482.676339744802,
            "unit": "us/iter",
            "extra": "iterations: 156\ncpu: 4482.156166666767 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.61440468855791,
            "unit": "us/iter",
            "extra": "iterations: 9086\ncpu: 77.60708419547012 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 137.3999153376704,
            "unit": "us/iter",
            "extra": "iterations: 5079\ncpu: 137.39172711163283 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2745.451685822797,
            "unit": "us/iter",
            "extra": "iterations: 261\ncpu: 2718.443356321853 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1068.7151112803094,
            "unit": "us/iter",
            "extra": "iterations: 656\ncpu: 1068.6998567072899 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.14112335140696,
            "unit": "us/iter",
            "extra": "iterations: 9023\ncpu: 78.13157076360562 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 143.24725570031217,
            "unit": "us/iter",
            "extra": "iterations: 4912\ncpu: 143.24178236970258 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 254.8267989804006,
            "unit": "us/iter",
            "extra": "iterations: 2746\ncpu: 254.80082520028307 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 371.8760550025662,
            "unit": "us/iter",
            "extra": "iterations: 1909\ncpu: 371.85314562597296 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4244.274113770989,
            "unit": "us/iter",
            "extra": "iterations: 167\ncpu: 4226.780784431222 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1001.554684658598,
            "unit": "us/iter",
            "extra": "iterations: 704\ncpu: 994.3295767045739 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23458.75150000817,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23456.74583333448 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22571.514645161158,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22568.958064517396 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92457.34000000994,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92448.55062499369 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87885.05499995836,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87882.22712500015 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90695.86850000633,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90685.50874999915 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183916.53924993533,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183896.78100000139 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331690.54049994884,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331673.8520000229 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17555.52129999387,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17553.765899999973 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48165.43553330727,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48163.340399999775 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 99125.64985714717,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99118.01985714419 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382017.18200002686,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 381997.8944999889 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 117478.07566666779,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 117466.28483333172 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 386688.9920000176,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 386639.42750000046 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127318.69680001182,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127281.61899999579 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 296928.29399982654,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 296895.61750001303 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297906.5899999114,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297847.2709999949 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4360c2097e506d7e51bd7a19c9a74b6344f254aa",
          "message": "chore: Address ASan and UBSan findings (#18)",
          "timestamp": "2025-05-07T07:11:09-06:00",
          "tree_id": "6d9e4e2097e973523bb3492d6467dbdd02cff8de",
          "url": "https://github.com/coinbase/cb-mpc/commit/4360c2097e506d7e51bd7a19c9a74b6344f254aa"
        },
        "date": 1746625698706,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1347.425076775552,
            "unit": "us/iter",
            "extra": "iterations: 521\ncpu: 1347.3344510556622 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1237.8293392541816,
            "unit": "us/iter",
            "extra": "iterations: 563\ncpu: 1237.6365985790412 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1713.8909605911053,
            "unit": "us/iter",
            "extra": "iterations: 406\ncpu: 1713.6462290640393 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1616.8761412037231,
            "unit": "us/iter",
            "extra": "iterations: 432\ncpu: 1610.7336087962963 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4116.1500930234815,
            "unit": "us/iter",
            "extra": "iterations: 172\ncpu: 4096.221005813953 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 4030.3400689648615,
            "unit": "us/iter",
            "extra": "iterations: 174\ncpu: 4003.4680862068976 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12956.692785711053,
            "unit": "us/iter",
            "extra": "iterations: 56\ncpu: 12854.17807142857 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12717.426929827381,
            "unit": "us/iter",
            "extra": "iterations: 57\ncpu: 12608.051631578937 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1463.0776493776243,
            "unit": "us/iter",
            "extra": "iterations: 482\ncpu: 1462.9315373443967 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6229.3770178558,
            "unit": "us/iter",
            "extra": "iterations: 112\ncpu: 6229.215428571435 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2220.822871382476,
            "unit": "us/iter",
            "extra": "iterations: 311\ncpu: 2220.454733118971 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 15379.036127661551,
            "unit": "us/iter",
            "extra": "iterations: 47\ncpu: 15377.02546808509 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5615.24375396922,
            "unit": "us/iter",
            "extra": "iterations: 126\ncpu: 5614.837912698408 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 52988.98378571591,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 52982.79942857142 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 27911.082119999264,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 27905.957719999962 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 280539.26600000524,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 280519.5489999998 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.5037874221346814,
            "unit": "us/iter",
            "extra": "iterations: 1400174\ncpu: 0.5037401465817818 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9742.989577460603,
            "unit": "us/iter",
            "extra": "iterations: 71\ncpu: 9741.359323943594 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9278.389866667567,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9277.072186666639 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33331.158666658754,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33328.995047619224 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.002912098182229,
            "unit": "us/iter",
            "extra": "iterations: 349879\ncpu: 2.002607967325854 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 362.94769111002523,
            "unit": "us/iter",
            "extra": "iterations: 1991\ncpu: 362.90765042691993 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35179.85045000387,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35178.72729999993 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35604.69189999367,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35601.61329999971 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.5990033369430138,
            "unit": "us/iter",
            "extra": "iterations: 1179223\ncpu: 0.5989235098026293 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 710.5843380282435,
            "unit": "us/iter",
            "extra": "iterations: 994\ncpu: 710.5285774647887 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 76693.58666665478,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 76685.20355555744 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129649.34040001026,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129635.3350000004 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129596.4811999511,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129589.45940000036 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5138209888314055,
            "unit": "us/iter",
            "extra": "iterations: 1368747\ncpu: 0.5137729711918975 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.511440526962585,
            "unit": "us/iter",
            "extra": "iterations: 1370268\ncpu: 0.511404535463126 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 5.132110915450343,
            "unit": "us/iter",
            "extra": "iterations: 128909\ncpu: 5.131521290212537 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 6.008535220293147,
            "unit": "us/iter",
            "extra": "iterations: 146691\ncpu: 6.007997089119323 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 4.470611179565956,
            "unit": "us/iter",
            "extra": "iterations: 120112\ncpu: 4.470052792393895 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 6.065472150003188,
            "unit": "us/iter",
            "extra": "iterations: 100000\ncpu: 6.064879779999899 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20503.106441176842,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20500.444794117644 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20456.254970587695,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20453.368794118007 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.634200047679648,
            "unit": "us/iter",
            "extra": "iterations: 1111590\ncpu: 0.6328945555465499 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6299385906776416,
            "unit": "us/iter",
            "extra": "iterations: 1110548\ncpu: 0.6298524152040303 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 366.03981424940065,
            "unit": "us/iter",
            "extra": "iterations: 1965\ncpu: 366.0242035623318 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 354.96305398587094,
            "unit": "us/iter",
            "extra": "iterations: 1982\ncpu: 354.91109132191565 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 44101.72237498955,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 44095.927187498775 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43776.776937477276,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43774.11468750126 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 988.3375056018218,
            "unit": "us/iter",
            "extra": "iterations: 714\ncpu: 984.5848165265999 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 912.3773139530978,
            "unit": "us/iter",
            "extra": "iterations: 774\ncpu: 905.9869354005776 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 759.6092266813328,
            "unit": "us/iter",
            "extra": "iterations: 922\ncpu: 759.5872971800405 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4524.919680271418,
            "unit": "us/iter",
            "extra": "iterations: 147\ncpu: 4524.528136054566 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.25730439101454,
            "unit": "us/iter",
            "extra": "iterations: 9064\ncpu: 77.25312985437075 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 138.63232796984286,
            "unit": "us/iter",
            "extra": "iterations: 5034\ncpu: 138.61854568931363 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2751.6532702704994,
            "unit": "us/iter",
            "extra": "iterations: 259\ncpu: 2736.850521235513 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1069.8993914373023,
            "unit": "us/iter",
            "extra": "iterations: 654\ncpu: 1069.8488088684544 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.13138306854974,
            "unit": "us/iter",
            "extra": "iterations: 9001\ncpu: 78.12787490278863 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 143.51575851522065,
            "unit": "us/iter",
            "extra": "iterations: 4903\ncpu: 143.51280930042176 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 256.32305361045223,
            "unit": "us/iter",
            "extra": "iterations: 2742\ncpu: 256.2855590809579 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 367.1196035939343,
            "unit": "us/iter",
            "extra": "iterations: 1892\ncpu: 367.11501532770126 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4248.291107783761,
            "unit": "us/iter",
            "extra": "iterations: 167\ncpu: 4226.038311377399 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 999.7728309662854,
            "unit": "us/iter",
            "extra": "iterations: 704\ncpu: 999.7504559659279 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23435.54146667278,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23431.71879999962 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22552.42848386549,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22551.75893548305 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92536.56949999822,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92531.67625000457 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87976.89237496798,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87971.83099999728 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90723.88712496604,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90713.25549999898 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 184196.18349992106,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 184190.74349999675 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 333517.3964999285,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 333332.981500007 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17448.108799999318,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17444.98584999974 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48132.523200001735,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48130.284666668405 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 99014.4870000092,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99001.86957142815 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382314.4534999301,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382279.2005000224 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 118587.20850000282,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 118581.39033333259 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387726.9019999403,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387702.4370000015 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127134.25680003638,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127113.34360000138 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 296572.355500075,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 296560.25049999356 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297942.4914999527,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297928.00850000844 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "032abd771b188319cd4ee8c3e7663e8602132b97",
          "message": "chore: Add usage notes to core functions (#20)\n\nThis PR adds informational comments and/or updates documentation to clarify that many core functions intentionally omit boundary and overflow checks. This design was a deliberate choice to maximize performance in critical code paths.\n\nDevelopers using these functions must be aware that the responsibility for input validation and preventing overflow or out-of-bounds errors lies with the calling code. While this approach benefits performance, misusing these functions without proper external checks could potentially lead to security vulnerabilities if input is not carefully managed by the caller.\n\nThese changes are for documentation and awareness purposes only and do not alter the functional behavior of the core functions. The goal is to prevent accidental misuse and ensure developers understand the intentional performance-security trade-off in these specific areas.",
          "timestamp": "2025-05-07T06:55:07-07:00",
          "tree_id": "49ea819c770c958ba2d2caaf61af1ed6d6303803",
          "url": "https://github.com/coinbase/cb-mpc/commit/032abd771b188319cd4ee8c3e7663e8602132b97"
        },
        "date": 1746628456039,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1346.266899807878,
            "unit": "us/iter",
            "extra": "iterations: 519\ncpu: 1346.132304431599 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1236.2652180851412,
            "unit": "us/iter",
            "extra": "iterations: 564\ncpu: 1236.0657304964539 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1715.0793446600217,
            "unit": "us/iter",
            "extra": "iterations: 412\ncpu: 1714.9338179611655 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1607.5092668212258,
            "unit": "us/iter",
            "extra": "iterations: 431\ncpu: 1607.3694640371232 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4023.201385966227,
            "unit": "us/iter",
            "extra": "iterations: 171\ncpu: 4023.0549707602327 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3981.1231896556433,
            "unit": "us/iter",
            "extra": "iterations: 174\ncpu: 3980.6099942528767 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12336.8145932237,
            "unit": "us/iter",
            "extra": "iterations: 59\ncpu: 12336.323745762702 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12618.064406778705,
            "unit": "us/iter",
            "extra": "iterations: 59\ncpu: 12543.428559322027 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1471.4217666664808,
            "unit": "us/iter",
            "extra": "iterations: 480\ncpu: 1471.244704166667 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6261.196160713618,
            "unit": "us/iter",
            "extra": "iterations: 112\ncpu: 6260.631741071419 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2224.786088050483,
            "unit": "us/iter",
            "extra": "iterations: 318\ncpu: 2224.5659779874213 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14768.257319140483,
            "unit": "us/iter",
            "extra": "iterations: 47\ncpu: 14766.778340425515 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5457.383395163296,
            "unit": "us/iter",
            "extra": "iterations: 124\ncpu: 5456.768096774197 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48939.39171428688,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48935.580285714255 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 27838.365880015772,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 27835.41692 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 274982.8843332883,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 274957.30066666665 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.49988637862852364,
            "unit": "us/iter",
            "extra": "iterations: 1400740\ncpu: 0.4998553428901861 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9766.552791669861,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9765.891527777725 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9249.099799999385,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9247.817040000067 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33292.74852380661,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33290.71733333305 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.005531054386577,
            "unit": "us/iter",
            "extra": "iterations: 350659\ncpu: 2.005270427965638 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 354.98773165830306,
            "unit": "us/iter",
            "extra": "iterations: 1990\ncpu: 354.9676788944726 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35257.93655001053,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35256.54265 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35613.89075000534,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35611.45359999997 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.5972840880126401,
            "unit": "us/iter",
            "extra": "iterations: 1177012\ncpu: 0.5972215737817446 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 706.4229939641807,
            "unit": "us/iter",
            "extra": "iterations: 994\ncpu: 706.359067404414 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73615.31199999912,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 73613.39400000182 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 130680.92820003585,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 130667.35759999801 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129624.66140006654,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129603.29619999698 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5125950190997229,
            "unit": "us/iter",
            "extra": "iterations: 1368588\ncpu: 0.5125646052720148 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.5129198838137446,
            "unit": "us/iter",
            "extra": "iterations: 1366428\ncpu: 0.5128624435389234 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 5.354693052215017,
            "unit": "us/iter",
            "extra": "iterations: 119333\ncpu: 5.354353757971299 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 4.918283862764626,
            "unit": "us/iter",
            "extra": "iterations: 132092\ncpu: 4.917943880022985 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.759816266265627,
            "unit": "us/iter",
            "extra": "iterations: 107351\ncpu: 5.759024070572069 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 5.502410903623955,
            "unit": "us/iter",
            "extra": "iterations: 103085\ncpu: 5.501789736625009 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20527.585647053405,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20524.89667647037 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20526.905970588334,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20524.21067647087 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6322663995969259,
            "unit": "us/iter",
            "extra": "iterations: 1114067\ncpu: 0.6322313325859101 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6323932388215223,
            "unit": "us/iter",
            "extra": "iterations: 1111256\ncpu: 0.632339808288986 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.3134440523382,
            "unit": "us/iter",
            "extra": "iterations: 1984\ncpu: 353.2629616935718 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 352.9057976791318,
            "unit": "us/iter",
            "extra": "iterations: 1982\ncpu: 352.86966246216497 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43798.32318750232,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43791.17868750271 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43984.42568748351,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43979.24281250098 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 987.7915991559535,
            "unit": "us/iter",
            "extra": "iterations: 711\ncpu: 983.0193699015373 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 903.909721862987,
            "unit": "us/iter",
            "extra": "iterations: 773\ncpu: 903.8134049159215 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 763.1367294630776,
            "unit": "us/iter",
            "extra": "iterations: 913\ncpu: 763.0686812705908 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4526.463461037235,
            "unit": "us/iter",
            "extra": "iterations: 154\ncpu: 4525.856987012733 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.2185672802479,
            "unit": "us/iter",
            "extra": "iterations: 8747\ncpu: 77.20952040699687 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 138.3867915752111,
            "unit": "us/iter",
            "extra": "iterations: 5009\ncpu: 138.3789774406075 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2739.834666666782,
            "unit": "us/iter",
            "extra": "iterations: 261\ncpu: 2722.5730306513456 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1074.776101226642,
            "unit": "us/iter",
            "extra": "iterations: 652\ncpu: 1074.686055214779 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.12011551705709,
            "unit": "us/iter",
            "extra": "iterations: 9003\ncpu: 78.10962490280689 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 142.43236284448795,
            "unit": "us/iter",
            "extra": "iterations: 4936\ncpu: 142.43023460292082 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 256.0286935425289,
            "unit": "us/iter",
            "extra": "iterations: 2741\ncpu: 256.02042539218405 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 370.1447293112265,
            "unit": "us/iter",
            "extra": "iterations: 1873\ncpu: 370.13130966363957 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4298.390449102028,
            "unit": "us/iter",
            "extra": "iterations: 167\ncpu: 4265.336029940197 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1004.7155512822112,
            "unit": "us/iter",
            "extra": "iterations: 702\ncpu: 997.8113319088303 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23578.664966665503,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23574.325033333327 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22610.251548397377,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22609.525193549798 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92440.68737501721,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92440.03424999648 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87974.61662499017,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87971.15299999803 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90873.18062501027,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90867.49337500066 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183693.188999996,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183679.54149999833 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331698.72899998154,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331691.9820000237 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17891.43062500216,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17890.738725000687 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48161.80707143758,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48156.29628571319 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98839.56442860966,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98833.07042857073 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 404963.3710001217,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 404914.9399999976 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 117302.64166665923,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 117288.86016666707 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387477.3500001538,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387448.707499999 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127750.36100001671,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127741.78299999904 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297892.707499841,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297865.0725000023 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 298809.1054999131,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 298783.03350000124 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1ce3207b3b3faecc210dca970f37a47061234eee",
          "message": "chore: Add benchmark for vartime curve operations (#21)",
          "timestamp": "2025-05-07T08:04:24-07:00",
          "tree_id": "7432baf39e3175583d0954415e1ac60801dc7e43",
          "url": "https://github.com/coinbase/cb-mpc/commit/1ce3207b3b3faecc210dca970f37a47061234eee"
        },
        "date": 1746632566532,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1369.052535019258,
            "unit": "us/iter",
            "extra": "iterations: 514\ncpu: 1369.0109357976655 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1254.913064516224,
            "unit": "us/iter",
            "extra": "iterations: 558\ncpu: 1254.7232831541223 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1752.5715508689484,
            "unit": "us/iter",
            "extra": "iterations: 403\ncpu: 1752.4825657568235 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1661.4341976470741,
            "unit": "us/iter",
            "extra": "iterations: 425\ncpu: 1661.2727011764705 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4119.195866666236,
            "unit": "us/iter",
            "extra": "iterations: 165\ncpu: 4119.045066666667 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 4094.3187126432586,
            "unit": "us/iter",
            "extra": "iterations: 174\ncpu: 4093.7537758620715 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12902.370625003608,
            "unit": "us/iter",
            "extra": "iterations: 56\ncpu: 12901.924232142852 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12882.23124137842,
            "unit": "us/iter",
            "extra": "iterations: 58\ncpu: 12770.561034482766 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1476.7995776399716,
            "unit": "us/iter",
            "extra": "iterations: 483\ncpu: 1476.7681180124207 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6210.853830357418,
            "unit": "us/iter",
            "extra": "iterations: 112\ncpu: 6210.42777678571 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2231.9434240504465,
            "unit": "us/iter",
            "extra": "iterations: 316\ncpu: 2231.84762341772 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14735.36978723461,
            "unit": "us/iter",
            "extra": "iterations: 47\ncpu: 14734.523276595739 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5568.251032788093,
            "unit": "us/iter",
            "extra": "iterations: 122\ncpu: 5567.6471147541 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48913.47435714774,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48912.56378571425 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28137.487439998946,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28135.267759999962 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 273159.48799999506,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 273151.9476666667 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.5003776435865418,
            "unit": "us/iter",
            "extra": "iterations: 1398006\ncpu: 0.5003199492706025 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9745.855041665487,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9744.952708333334 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9239.023773334338,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9238.71270666666 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33301.67671428864,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33300.827809524 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 1.9885589991633366,
            "unit": "us/iter",
            "extra": "iterations: 352505\ncpu: 1.9885079927944236 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 351.4602565526238,
            "unit": "us/iter",
            "extra": "iterations: 1984\ncpu: 351.4489299395212 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35124.84764999044,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35123.899299999546 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35666.96630000479,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35664.48250000036 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.5903074218875888,
            "unit": "us/iter",
            "extra": "iterations: 1189886\ncpu: 0.5902799789223495 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 704.7473145163505,
            "unit": "us/iter",
            "extra": "iterations: 992\ncpu: 704.7040584677437 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73592.94200003003,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73584.67588888906 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129608.75540002235,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129593.44039999791 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129558.04099992747,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129545.92560000152 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5156967066947448,
            "unit": "us/iter",
            "extra": "iterations: 1370538\ncpu: 0.5156505328564603 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.5123260727867749,
            "unit": "us/iter",
            "extra": "iterations: 1370053\ncpu: 0.5122543514739946 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 6.39223945608249,
            "unit": "us/iter",
            "extra": "iterations: 117224\ncpu: 6.39166225346363 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 5.864007380000658,
            "unit": "us/iter",
            "extra": "iterations: 100000\ncpu: 5.863350820000051 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.0541229366412495,
            "unit": "us/iter",
            "extra": "iterations: 106380\ncpu: 5.053157360406242 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 5.45216051999887,
            "unit": "us/iter",
            "extra": "iterations: 100000\ncpu: 5.451576799999884 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20458.63664706945,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20456.27111764712 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20440.946941174418,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20440.131264705615 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6442289167404867,
            "unit": "us/iter",
            "extra": "iterations: 1095407\ncpu: 0.6441677796471971 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6619399185160456,
            "unit": "us/iter",
            "extra": "iterations: 1093465\ncpu: 0.6618870663441435 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.7675272727111,
            "unit": "us/iter",
            "extra": "iterations: 1980\ncpu: 353.75566818181665 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 353.3726434345152,
            "unit": "us/iter",
            "extra": "iterations: 1980\ncpu: 353.33781969696776 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43868.12393750006,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43861.97306250139 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43849.32874998526,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43846.422625001935 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 1000.0510638295551,
            "unit": "us/iter",
            "extra": "iterations: 705\ncpu: 995.7084723404355 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 928.8365869282393,
            "unit": "us/iter",
            "extra": "iterations: 765\ncpu: 924.0392627451037 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 758.904284940298,
            "unit": "us/iter",
            "extra": "iterations: 923\ncpu: 758.8446381364895 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4490.517070513679,
            "unit": "us/iter",
            "extra": "iterations: 156\ncpu: 4490.09973076915 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.0694762376088,
            "unit": "us/iter",
            "extra": "iterations: 9090\ncpu: 77.06058591858819 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 139.0551243868642,
            "unit": "us/iter",
            "extra": "iterations: 5097\ncpu: 139.0391516578462 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2767.185207843189,
            "unit": "us/iter",
            "extra": "iterations: 255\ncpu: 2766.7546745096483 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1069.8359709484023,
            "unit": "us/iter",
            "extra": "iterations: 654\ncpu: 1069.6878669725422 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 77.67328268829198,
            "unit": "us/iter",
            "extra": "iterations: 9017\ncpu: 77.66340268382012 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 139.34263003882762,
            "unit": "us/iter",
            "extra": "iterations: 4887\ncpu: 139.3405979128325 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 255.21037320576315,
            "unit": "us/iter",
            "extra": "iterations: 2717\ncpu: 255.18215973499034 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 367.27262930135936,
            "unit": "us/iter",
            "extra": "iterations: 1918\ncpu: 367.22897393117273 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4315.965787880101,
            "unit": "us/iter",
            "extra": "iterations: 165\ncpu: 4297.957109090613 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 994.9290014230835,
            "unit": "us/iter",
            "extra": "iterations: 703\ncpu: 994.7995903270966 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23448.95296666133,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23446.191366665895 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22560.543774195517,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22560.63419354764 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92465.50624999372,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92455.77600000132 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 88128.70437498076,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 88120.89587500083 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90730.78662498802,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90726.62637499462 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 184144.5982499863,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 184141.2807499978 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331780.6484999437,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331741.32700000313 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17487.211975003447,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17485.494574999906 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48168.92228570526,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48164.81221428554 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 99118.00442854916,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99104.79614285349 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382394.8154999926,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382387.07549999165 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 117029.78116666902,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 117008.74883333275 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387641.31599987193,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387605.7020000019 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127032.9848000074,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127026.81700000085 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 296392.73800012236,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 296393.7055000088 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297945.1014998631,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297932.5489999951 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9883f8dd9df8cae9d1c98c9dbee9fbecc9b61977",
          "message": "build: Use clang20 and clang‑format (#22)\n\n- Switch default compiler to Clang/Clang++ 20 and install clang‑format v20 in Docker\n  - Note that the necessity of `-Wno-error=deprecated-declarations` is because newer Clang surface the warning. The warning only appears in using google-test.\n- Reformat the entire codebase with clang‑format v20 (normalize lambda arrows, loop bodies, remove stray includes).\n- Reinforce constant‑time guarantees by inlining mask logic and inserting small assembly barriers in core modules. Note that some added barriers are necessary when we switch the compiler to Clang. The barriers prevent some optimizations that breaks the constant-time property.\n- Other minor changes: tidy up CMake options, `.gitignore`, and README.",
          "timestamp": "2025-05-07T09:46:19-07:00",
          "tree_id": "f2eb86e4d51a7656f8c948616d9c1ea305637822",
          "url": "https://github.com/coinbase/cb-mpc/commit/9883f8dd9df8cae9d1c98c9dbee9fbecc9b61977"
        },
        "date": 1746638654427,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1347.672412109091,
            "unit": "us/iter",
            "extra": "iterations: 512\ncpu: 1347.5048398437502 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1244.4606464283327,
            "unit": "us/iter",
            "extra": "iterations: 560\ncpu: 1244.3035642857149 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1724.43057142864,
            "unit": "us/iter",
            "extra": "iterations: 406\ncpu: 1724.2315197044338 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1631.019851508053,
            "unit": "us/iter",
            "extra": "iterations: 431\ncpu: 1630.896220417633 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4200.295185628529,
            "unit": "us/iter",
            "extra": "iterations: 167\ncpu: 4176.237029940118 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 4129.82276571321,
            "unit": "us/iter",
            "extra": "iterations: 175\ncpu: 4101.158131428575 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12959.526396551562,
            "unit": "us/iter",
            "extra": "iterations: 58\ncpu: 12857.843310344824 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12752.369309088283,
            "unit": "us/iter",
            "extra": "iterations: 55\ncpu: 12628.895327272732 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1461.6806192467175,
            "unit": "us/iter",
            "extra": "iterations: 478\ncpu: 1461.5897928870306 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6286.751819819377,
            "unit": "us/iter",
            "extra": "iterations: 111\ncpu: 6286.166891891893 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2235.157403174526,
            "unit": "us/iter",
            "extra": "iterations: 315\ncpu: 2234.98077142857 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14946.365063833777,
            "unit": "us/iter",
            "extra": "iterations: 47\ncpu: 14944.455978723412 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5642.040792001354,
            "unit": "us/iter",
            "extra": "iterations: 125\ncpu: 5641.660560000005 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 49509.910499994345,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 49505.22814285715 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28620.157639998066,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28617.682279999954 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 278037.13566663646,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 278019.5903333329 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.502391900323825,
            "unit": "us/iter",
            "extra": "iterations: 1381512\ncpu: 0.502333415127772 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9743.849236110058,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9743.104208333303 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9284.051479999107,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9283.132666666726 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33274.34061905132,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33271.94100000005 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.0343205201441044,
            "unit": "us/iter",
            "extra": "iterations: 344827\ncpu: 2.03419933473886 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 352.0569803922128,
            "unit": "us/iter",
            "extra": "iterations: 1989\ncpu: 352.0246993463998 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35145.876800015685,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35142.91294999978 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35571.914799993465,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35569.17585000008 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.5996953450952449,
            "unit": "us/iter",
            "extra": "iterations: 1163418\ncpu: 0.599649256758966 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 707.7484747984755,
            "unit": "us/iter",
            "extra": "iterations: 992\ncpu: 707.6809052419306 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73618.48555557217,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73614.66833333453 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129753.21639996764,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129744.25400000201 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129379.13599998865,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129368.66699999997 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5214371051788894,
            "unit": "us/iter",
            "extra": "iterations: 1314361\ncpu: 0.5213817931298919 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.5238286071549403,
            "unit": "us/iter",
            "extra": "iterations: 1349152\ncpu: 0.5238048166551933 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 6.3775096789558265,
            "unit": "us/iter",
            "extra": "iterations: 100889\ncpu: 6.377195521811237 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 7.083309215046453,
            "unit": "us/iter",
            "extra": "iterations: 128160\ncpu: 7.0830822019350785 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.678199343423192,
            "unit": "us/iter",
            "extra": "iterations: 100826\ncpu: 5.677655733640056 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 7.33532538396008,
            "unit": "us/iter",
            "extra": "iterations: 135105\ncpu: 7.335024913955678 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20505.069588232476,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20504.038529411413 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20441.32232352989,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20440.267735294274 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6439765743525259,
            "unit": "us/iter",
            "extra": "iterations: 1089575\ncpu: 0.6439106963724274 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6444005405507918,
            "unit": "us/iter",
            "extra": "iterations: 1084819\ncpu: 0.6443847406802552 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.9010937658123,
            "unit": "us/iter",
            "extra": "iterations: 1973\ncpu: 353.886068423702 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 354.2609494181769,
            "unit": "us/iter",
            "extra": "iterations: 1977\ncpu: 354.23119271624125 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43791.31568751404,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43788.367187499236 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43805.92199999001,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43804.50668750058 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 994.1966756378467,
            "unit": "us/iter",
            "extra": "iterations: 706\ncpu: 994.1074957506413 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 921.0853494764063,
            "unit": "us/iter",
            "extra": "iterations: 764\ncpu: 920.741202879569 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 761.8615854188013,
            "unit": "us/iter",
            "extra": "iterations: 919\ncpu: 761.7614581066443 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4572.408509803235,
            "unit": "us/iter",
            "extra": "iterations: 153\ncpu: 4571.839555555673 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.18409295154787,
            "unit": "us/iter",
            "extra": "iterations: 9080\ncpu: 77.17174030836425 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 138.9668901318228,
            "unit": "us/iter",
            "extra": "iterations: 5006\ncpu: 138.95226048742052 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2739.074164706193,
            "unit": "us/iter",
            "extra": "iterations: 255\ncpu: 2733.038709803783 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1074.622945038095,
            "unit": "us/iter",
            "extra": "iterations: 655\ncpu: 1074.5816091603324 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 77.73314127055204,
            "unit": "us/iter",
            "extra": "iterations: 9004\ncpu: 77.7302890937342 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 141.00335181058736,
            "unit": "us/iter",
            "extra": "iterations: 4943\ncpu: 140.9899765324638 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 255.1756190301902,
            "unit": "us/iter",
            "extra": "iterations: 2743\ncpu: 255.16489135982982 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 368.8931812366466,
            "unit": "us/iter",
            "extra": "iterations: 1876\ncpu: 368.8690303838019 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4241.6309447840285,
            "unit": "us/iter",
            "extra": "iterations: 163\ncpu: 4241.495380367905 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 996.3342722064167,
            "unit": "us/iter",
            "extra": "iterations: 698\ncpu: 996.2210845272064 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23559.422566677313,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23558.15410000067 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22621.574258063185,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22620.170129031183 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92479.46950000596,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92476.18662499946 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87959.3462500452,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87953.41474999674 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90766.71949998171,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90760.75999999489 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 184426.46850007804,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 184417.94150000135 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331947.73450009053,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331943.6564999876 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17438.406049996047,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17436.81362499956 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48218.72720000707,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48213.29153333333 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98909.97942855912,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98905.50357143217 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382351.5835001672,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382327.45100000896 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116881.80799994066,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116878.45999999998 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387088.9515001181,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387070.5574999818 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127383.31979999202,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127375.71299999216 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 299204.735000103,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 299176.3124999807 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297967.3154998181,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297946.32149997825 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "188008098+stepsecurity-app[bot]@users.noreply.github.com",
            "name": "stepsecurity-app[bot]",
            "username": "stepsecurity-app[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "245fe04db8aa92cfd13c5d9143d3380af40f5adc",
          "message": "[StepSecurity] Apply security best practices (#27)\n\nSigned-off-by: StepSecurity Bot <bot@stepsecurity.io>\nCo-authored-by: stepsecurity-app[bot] <188008098+stepsecurity-app[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-13T07:35:38-07:00",
          "tree_id": "df9a8bf7fb70e122e8a652ea168a71ba0f89f859",
          "url": "https://github.com/coinbase/cb-mpc/commit/245fe04db8aa92cfd13c5d9143d3380af40f5adc"
        },
        "date": 1749827762324,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1383.8800178567517,
            "unit": "us/iter",
            "extra": "iterations: 504\ncpu: 1383.794871031746 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1282.1733135432942,
            "unit": "us/iter",
            "extra": "iterations: 539\ncpu: 1282.1049220779223 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1779.9136020404167,
            "unit": "us/iter",
            "extra": "iterations: 392\ncpu: 1779.7815714285719 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1686.266154761792,
            "unit": "us/iter",
            "extra": "iterations: 420\ncpu: 1684.011238095237 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4411.643128834416,
            "unit": "us/iter",
            "extra": "iterations: 163\ncpu: 4394.173134969323 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 4362.258518293546,
            "unit": "us/iter",
            "extra": "iterations: 164\ncpu: 4333.390170731709 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 13590.146180004012,
            "unit": "us/iter",
            "extra": "iterations: 50\ncpu: 13474.112500000005 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 13249.332719997255,
            "unit": "us/iter",
            "extra": "iterations: 50\ncpu: 13103.257520000006 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1456.0456037737672,
            "unit": "us/iter",
            "extra": "iterations: 477\ncpu: 1455.8891740041925 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6399.130128440047,
            "unit": "us/iter",
            "extra": "iterations: 109\ncpu: 6398.691110091733 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2249.766529412199,
            "unit": "us/iter",
            "extra": "iterations: 323\ncpu: 2249.638839009287 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 15123.701195653153,
            "unit": "us/iter",
            "extra": "iterations: 46\ncpu: 15122.847565217366 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5630.8345520010325,
            "unit": "us/iter",
            "extra": "iterations: 125\ncpu: 5630.5646 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 49828.203642846354,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 49824.36192857139 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28120.985999994446,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28119.44751999995 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 278643.8346667334,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 278624.4206666666 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.736833249231671,
            "unit": "us/iter",
            "extra": "iterations: 953207\ncpu: 0.7368033659005851 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9739.102375003009,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9738.461472222287 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9277.039160000035,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9276.435093333266 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33304.56161904208,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33302.45452380947 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.965356288716398,
            "unit": "us/iter",
            "extra": "iterations: 236662\ncpu: 2.965150881848378 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 352.12280736264165,
            "unit": "us/iter",
            "extra": "iterations: 1983\ncpu: 352.1150574886525 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35139.64425001177,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35137.14699999966 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35643.54504999301,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35641.70125000032 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8247814244008437,
            "unit": "us/iter",
            "extra": "iterations: 837152\ncpu: 0.8247517655097325 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 705.9751995966728,
            "unit": "us/iter",
            "extra": "iterations: 992\ncpu: 705.9089153225747 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73590.94666667766,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73583.87211111031 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129625.1387999291,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129613.2861999979 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129607.2474000539,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129597.76320000175 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7470111609766508,
            "unit": "us/iter",
            "extra": "iterations: 936746\ncpu: 0.7469499202558596 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7476828321304976,
            "unit": "us/iter",
            "extra": "iterations: 938276\ncpu: 0.7476402913428324 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 6.513098684262717,
            "unit": "us/iter",
            "extra": "iterations: 129433\ncpu: 6.5126261231679745 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 6.917408612287117,
            "unit": "us/iter",
            "extra": "iterations: 125170\ncpu: 6.916813909083455 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.387693036839347,
            "unit": "us/iter",
            "extra": "iterations: 100644\ncpu: 5.3872393684671325 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 6.135222603841311,
            "unit": "us/iter",
            "extra": "iterations: 121413\ncpu: 6.134797361073469 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20548.016470590537,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20547.19061764759 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20469.76176470975,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20468.74861764787 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.8867478634910119,
            "unit": "us/iter",
            "extra": "iterations: 790893\ncpu: 0.8866991514654947 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.8861060555731576,
            "unit": "us/iter",
            "extra": "iterations: 791717\ncpu: 0.8860256632104376 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.7357414931568,
            "unit": "us/iter",
            "extra": "iterations: 1969\ncpu: 353.7162991366062 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 353.7405545454352,
            "unit": "us/iter",
            "extra": "iterations: 1980\ncpu: 353.71364848486735 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43786.0398124883,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43784.69950000152 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43939.80162498679,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43934.75299999849 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 1014.9881536226925,
            "unit": "us/iter",
            "extra": "iterations: 690\ncpu: 1014.9353869564948 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 940.4241631015409,
            "unit": "us/iter",
            "extra": "iterations: 748\ncpu: 940.3365762031984 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 771.5066747250903,
            "unit": "us/iter",
            "extra": "iterations: 910\ncpu: 771.4106769230466 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4600.794920530244,
            "unit": "us/iter",
            "extra": "iterations: 151\ncpu: 4600.360000000102 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.76950011063,
            "unit": "us/iter",
            "extra": "iterations: 9040\ncpu: 77.75850929203219 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 137.47208339904094,
            "unit": "us/iter",
            "extra": "iterations: 5072\ncpu: 137.46572929810398 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2781.790164659747,
            "unit": "us/iter",
            "extra": "iterations: 249\ncpu: 2775.893811244933 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1082.8950815385513,
            "unit": "us/iter",
            "extra": "iterations: 650\ncpu: 1081.5953446153624 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 77.98804094609953,
            "unit": "us/iter",
            "extra": "iterations: 8963\ncpu: 77.98464621220474 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 141.85504997944707,
            "unit": "us/iter",
            "extra": "iterations: 4862\ncpu: 141.8491507610082 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 256.1261259697969,
            "unit": "us/iter",
            "extra": "iterations: 2707\ncpu: 255.84812855559457 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 369.81982091152776,
            "unit": "us/iter",
            "extra": "iterations: 1865\ncpu: 369.79792171583034 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4338.9505766882485,
            "unit": "us/iter",
            "extra": "iterations: 163\ncpu: 4323.023730061242 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1003.1678998569002,
            "unit": "us/iter",
            "extra": "iterations: 699\ncpu: 1003.072024320431 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23413.58783332907,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23412.167600001037 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22556.318129024858,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22554.77167741923 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92655.58537498464,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92649.90724999933 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87829.58412501785,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87823.58612499763 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90897.30800002371,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90885.5473749952 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183854.7192500073,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183836.26624999748 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 332109.5134999723,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 332080.76300002175 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17546.063874999618,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17544.397224999386 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48135.15906668423,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48131.4745333331 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98894.66728567901,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98888.89442856908 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 383049.9600001076,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 383030.85750001745 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116859.32916664872,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116850.51766666751 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 386668.61349997815,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 386657.1689999887 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127811.92720003673,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127798.67399999601 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297015.25150017004,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 296997.2024999947 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297822.4109999701,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297805.7269999965 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "047a698ada9a5dc4671ea9b63a767d43aa276725",
          "message": "chore: cleanup unused codes in buf128_t and buf256_t (#26)",
          "timestamp": "2025-06-14T09:38:51-07:00",
          "tree_id": "99a4ea4ac8f2945d771597aa4c902a6e9d6ce726",
          "url": "https://github.com/coinbase/cb-mpc/commit/047a698ada9a5dc4671ea9b63a767d43aa276725"
        },
        "date": 1749921461059,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1376.4004114170712,
            "unit": "us/iter",
            "extra": "iterations: 508\ncpu: 1376.358375984252 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1274.434164557372,
            "unit": "us/iter",
            "extra": "iterations: 553\ncpu: 1274.3465587703436 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1767.0043092270464,
            "unit": "us/iter",
            "extra": "iterations: 401\ncpu: 1766.870331670823 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1651.0912797194537,
            "unit": "us/iter",
            "extra": "iterations: 429\ncpu: 1651.0299720279718 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4121.877766468055,
            "unit": "us/iter",
            "extra": "iterations: 167\ncpu: 4121.505365269463 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 4018.9789526626964,
            "unit": "us/iter",
            "extra": "iterations: 169\ncpu: 4018.6764615384604 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 13042.208622638733,
            "unit": "us/iter",
            "extra": "iterations: 53\ncpu: 13041.20864150942 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12841.924500004812,
            "unit": "us/iter",
            "extra": "iterations: 56\ncpu: 12840.95417857142 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1494.9279525863262,
            "unit": "us/iter",
            "extra": "iterations: 464\ncpu: 1489.1068146551715 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6197.42142477654,
            "unit": "us/iter",
            "extra": "iterations: 113\ncpu: 6197.171946902649 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2280.641954838493,
            "unit": "us/iter",
            "extra": "iterations: 310\ncpu: 2280.4102193548383 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14681.102085113649,
            "unit": "us/iter",
            "extra": "iterations: 47\ncpu: 14680.353702127655 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5486.062024392891,
            "unit": "us/iter",
            "extra": "iterations: 123\ncpu: 5485.623918699176 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48635.70992857344,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48633.48214285715 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28542.613041679488,
            "unit": "us/iter",
            "extra": "iterations: 24\ncpu: 28538.644791666604 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 272150.0486666931,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 272133.7440000001 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.7451048265933303,
            "unit": "us/iter",
            "extra": "iterations: 948433\ncpu: 0.7450465546854662 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9765.240222217624,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9764.837555555534 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9282.720239995495,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9281.772106666704 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33380.04661903445,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33376.63600000019 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 3.0103989320901814,
            "unit": "us/iter",
            "extra": "iterations: 233353\ncpu: 3.010301667430914 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 353.92112361811843,
            "unit": "us/iter",
            "extra": "iterations: 1990\ncpu: 353.87336231155984 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35122.49924999651,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35121.85935000005 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35610.166950004896,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35604.16264999944 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8472954825260396,
            "unit": "us/iter",
            "extra": "iterations: 825240\ncpu: 0.847244748194471 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 704.8316398388703,
            "unit": "us/iter",
            "extra": "iterations: 994\ncpu: 704.7911307847023 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73685.06033334495,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73680.33222222279 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129764.13139995202,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129751.233799999 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 130386.42400006209,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 130374.76339999898 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7586485291937491,
            "unit": "us/iter",
            "extra": "iterations: 924697\ncpu: 0.758560820463364 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7596699427351072,
            "unit": "us/iter",
            "extra": "iterations: 924482\ncpu: 0.7595971030263536 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 5.615853071795778,
            "unit": "us/iter",
            "extra": "iterations: 106957\ncpu: 5.615298157203194 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 5.991600350993714,
            "unit": "us/iter",
            "extra": "iterations: 188608\ncpu: 5.991244883568058 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.858954889999949,
            "unit": "us/iter",
            "extra": "iterations: 100000\ncpu: 5.858552960000054 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 5.614674065056609,
            "unit": "us/iter",
            "extra": "iterations: 106825\ncpu: 5.6138746360871865 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20490.64570589026,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20489.475823529134 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20471.88076470347,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20469.776117647096 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.9089129798118077,
            "unit": "us/iter",
            "extra": "iterations: 778509\ncpu: 0.9088786128355674 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.9040834523253938,
            "unit": "us/iter",
            "extra": "iterations: 774562\ncpu: 0.9040028583896379 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.6103713996353,
            "unit": "us/iter",
            "extra": "iterations: 1979\ncpu: 353.5762854977167 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 354.9649142281094,
            "unit": "us/iter",
            "extra": "iterations: 1982\ncpu: 354.9188884964543 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43948.95081250638,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43944.22174999946 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43771.02231251229,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43769.18568750199 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 1017.7837631951859,
            "unit": "us/iter",
            "extra": "iterations: 701\ncpu: 1009.6362853066769 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 934.599974767808,
            "unit": "us/iter",
            "extra": "iterations: 753\ncpu: 927.5534794157103 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 791.5337640451469,
            "unit": "us/iter",
            "extra": "iterations: 890\ncpu: 791.4990382022517 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4490.376993591128,
            "unit": "us/iter",
            "extra": "iterations: 156\ncpu: 4489.832570512656 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 79.10936128374682,
            "unit": "us/iter",
            "extra": "iterations: 8849\ncpu: 79.10593988021562 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 140.69118142214205,
            "unit": "us/iter",
            "extra": "iterations: 5049\ncpu: 140.67361338879303 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2866.5329051371286,
            "unit": "us/iter",
            "extra": "iterations: 253\ncpu: 2833.359786561264 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1099.2190815047927,
            "unit": "us/iter",
            "extra": "iterations: 638\ncpu: 1099.0389545454034 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 79.55961535821478,
            "unit": "us/iter",
            "extra": "iterations: 8738\ncpu: 79.55148855573232 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 143.35528777128303,
            "unit": "us/iter",
            "extra": "iterations: 4792\ncpu: 143.3364000417324 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 259.3234247132014,
            "unit": "us/iter",
            "extra": "iterations: 2703\ncpu: 259.29303329632404 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 372.374419109601,
            "unit": "us/iter",
            "extra": "iterations: 1842\ncpu: 372.33315309444976 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4305.128518292737,
            "unit": "us/iter",
            "extra": "iterations: 164\ncpu: 4304.82112804879 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1021.0598413390685,
            "unit": "us/iter",
            "extra": "iterations: 687\ncpu: 1020.8946666666119 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23417.117733333725,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23413.580033333874 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22532.37745161084,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22529.78348387145 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92833.26625001109,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92825.71862500078 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 89229.1992500418,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 89217.37174999577 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 91021.45737500678,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 91013.57800000187 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 184191.4642500342,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 184168.75924999942 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331745.5989999871,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331694.5574999863 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17631.930549998742,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17629.173299999933 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48173.631000008754,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48167.17860000305 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98940.27828568142,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98931.99857143438 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 383344.4340000369,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 383327.0129999846 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 117054.4724999824,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 117048.20350000016 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 388534.97699983564,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 388510.32399998076 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127902.24039999885,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127886.3175999959 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297220.8994999619,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297162.58950000454 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 300663.17749992775,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 300599.08499998756 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee61f1f2ceb91985da7ff5f69d002b9cd8fdc6e8",
          "message": "fix: enable flexible t-of-n cryptogrpahic operations (#29)\n\n- Adds a missing feature in threshold dkg, where only parties 0-t could participate and no one else\n- Changes the job to accept party names (pname_t) as opposed to pids\n- Changes the go wrappers accordingly",
          "timestamp": "2025-06-17T09:27:04-06:00",
          "tree_id": "aaa6f62b84e3a69cb3441c51a2fa9979416abc5d",
          "url": "https://github.com/coinbase/cb-mpc/commit/ee61f1f2ceb91985da7ff5f69d002b9cd8fdc6e8"
        },
        "date": 1750176293735,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1363.5405362038,
            "unit": "us/iter",
            "extra": "iterations: 511\ncpu: 1363.4738590998045 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1263.4254829443787,
            "unit": "us/iter",
            "extra": "iterations: 557\ncpu: 1263.3898940754043 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1751.2693075002517,
            "unit": "us/iter",
            "extra": "iterations: 400\ncpu: 1751.2061724999994 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1653.427510637999,
            "unit": "us/iter",
            "extra": "iterations: 423\ncpu: 1653.377177304965 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4128.620289156423,
            "unit": "us/iter",
            "extra": "iterations: 166\ncpu: 4128.449831325301 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 4123.665735631158,
            "unit": "us/iter",
            "extra": "iterations: 174\ncpu: 4123.551350574717 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12893.561035712408,
            "unit": "us/iter",
            "extra": "iterations: 56\ncpu: 12892.496142857146 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12628.818947369406,
            "unit": "us/iter",
            "extra": "iterations: 57\ncpu: 12628.309929824567 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1459.8674110173197,
            "unit": "us/iter",
            "extra": "iterations: 472\ncpu: 1459.7237521186446 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6198.372407081189,
            "unit": "us/iter",
            "extra": "iterations: 113\ncpu: 6197.926460176991 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2227.708170347185,
            "unit": "us/iter",
            "extra": "iterations: 317\ncpu: 2227.6078769716064 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14666.14672916459,
            "unit": "us/iter",
            "extra": "iterations: 48\ncpu: 14665.000770833363 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5502.0933464542695,
            "unit": "us/iter",
            "extra": "iterations: 127\ncpu: 5501.657606299214 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48719.03614285397,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48713.932928571456 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 27528.171399990242,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 27527.508399999977 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 272190.3793333998,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 272174.98500000004 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.7446758927867866,
            "unit": "us/iter",
            "extra": "iterations: 940482\ncpu: 0.7446414912778732 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9784.651388890275,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9784.258847222165 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9255.799533336054,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9255.433346666658 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 37498.44633334543,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 37495.57757142865 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.962857531127073,
            "unit": "us/iter",
            "extra": "iterations: 236213\ncpu: 2.962737072049393 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 351.08665169101783,
            "unit": "us/iter",
            "extra": "iterations: 1981\ncpu: 351.0651433619408 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35303.843700012294,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35301.733600000065 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35735.80254999342,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35733.93265000036 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8497403642952173,
            "unit": "us/iter",
            "extra": "iterations: 817195\ncpu: 0.8497236375650916 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 707.7549045226905,
            "unit": "us/iter",
            "extra": "iterations: 995\ncpu: 707.6760532663227 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73528.51933329576,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73525.80822222243 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 130969.20039997713,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 130961.20079999878 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 130637.76240005609,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 130636.81820000285 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7551454301320771,
            "unit": "us/iter",
            "extra": "iterations: 930935\ncpu: 0.755105632509273 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7502383699307767,
            "unit": "us/iter",
            "extra": "iterations: 938365\ncpu: 0.7502080288587072 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 6.670877147906802,
            "unit": "us/iter",
            "extra": "iterations: 113657\ncpu: 6.670398954749687 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 5.998481500000707,
            "unit": "us/iter",
            "extra": "iterations: 100000\ncpu: 5.998268449999956 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.727895165556074,
            "unit": "us/iter",
            "extra": "iterations: 105824\ncpu: 5.727927795207231 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 7.098704980220788,
            "unit": "us/iter",
            "extra": "iterations: 92526\ncpu: 7.09844069774966 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20444.79558823214,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20443.619794117836 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20667.236470591673,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20664.947882353015 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.8783337277948551,
            "unit": "us/iter",
            "extra": "iterations: 799403\ncpu: 0.8783263297736035 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.8765178063108262,
            "unit": "us/iter",
            "extra": "iterations: 796740\ncpu: 0.8764807477972875 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.2420030333419,
            "unit": "us/iter",
            "extra": "iterations: 1978\ncpu: 353.1859671385267 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 353.77784840828286,
            "unit": "us/iter",
            "extra": "iterations: 1979\ncpu: 353.7609898938817 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43855.92587499332,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43851.59662500016 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 44931.552500003134,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 44927.471999997695 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 1014.737047413767,
            "unit": "us/iter",
            "extra": "iterations: 696\ncpu: 1007.3185531608873 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 939.0507839258885,
            "unit": "us/iter",
            "extra": "iterations: 759\ncpu: 930.9215942028887 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 769.0223775051525,
            "unit": "us/iter",
            "extra": "iterations: 898\ncpu: 767.4392071269718 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4487.147455127646,
            "unit": "us/iter",
            "extra": "iterations: 156\ncpu: 4487.0214166668375 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.63076417710339,
            "unit": "us/iter",
            "extra": "iterations: 9011\ncpu: 77.6274311397151 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 140.51487797554904,
            "unit": "us/iter",
            "extra": "iterations: 4999\ncpu: 140.49931246249744 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2765.680529644044,
            "unit": "us/iter",
            "extra": "iterations: 253\ncpu: 2765.341498023706 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1078.5961794479233,
            "unit": "us/iter",
            "extra": "iterations: 652\ncpu: 1078.4503450919944 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.75009833484184,
            "unit": "us/iter",
            "extra": "iterations: 8888\ncpu: 78.74379804229935 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 144.22472478180836,
            "unit": "us/iter",
            "extra": "iterations: 4927\ncpu: 144.212716866252 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 257.22049432858984,
            "unit": "us/iter",
            "extra": "iterations: 2733\ncpu: 257.2047625320081 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 371.27952431288253,
            "unit": "us/iter",
            "extra": "iterations: 1892\ncpu: 371.2392103594047 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4342.428549383234,
            "unit": "us/iter",
            "extra": "iterations: 162\ncpu: 4297.320617284039 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 999.2787579252638,
            "unit": "us/iter",
            "extra": "iterations: 694\ncpu: 999.1711008645093 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23446.487333330875,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23445.724733333387 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22553.283225798008,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22551.12599999987 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92552.03962499081,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92545.94649999603 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87793.97000000699,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87785.23937500182 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90620.65674999075,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90613.86900000201 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183606.404499983,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183599.16100000363 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 334862.2345001786,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 334855.5229999875 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17544.405025000742,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17543.836874999386 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48392.8688000257,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48390.587800001114 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98909.51599995139,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98902.05642856893 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382417.237999789,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382382.35049999505 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116855.41599998336,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116841.18733333547 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387247.72000000486,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387228.0710000098 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 126955.40120002988,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 126941.7390000058 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297250.8980001294,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297202.16149999603 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297447.04949985136,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297430.43799999217 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c7b470ad4d0d4cc313931317d202ffa5abe033b5",
          "message": "feat: Revamp Go wrapper (#31)\n\nAlso, we refactor the job_t's to facilitate the MPC protocol testing. In particular, it includes\n- introduces a data_transport_interface_t to decouple the MPC protocol logic from the underlying data transport mechanism. (Previously done in `job_session_t`, which is suboptimal)\n- The base job_mp_t class is refactored to use this interface, making it agnostic to the specific network implementation.\n- job_session_mp_t and its subclasses are simplified, bridging the generic job_mp_t with the parallel network_t.\n- Tests have been updated to reflect this new, more modular design.\n- Rename `job_session_t` to `job_parallel_t`\n\n* refactor: revamp Go wrapper\n\nNow the go wrapper conform with the standard Go convention,\nwith api, internal directories, etc.\nWe also introduce more wrappers as APIs around\n- curve\n- curve points\n- scalar\n- ECDSA-MP protocols\n- ECDSA-2P protocols\n- EdDSA-MP Protocols\n- ZK-DL Protocols",
          "timestamp": "2025-06-25T07:19:39-07:00",
          "tree_id": "1aae96b441550c242fe91717805c5fad5b547dc7",
          "url": "https://github.com/coinbase/cb-mpc/commit/c7b470ad4d0d4cc313931317d202ffa5abe033b5"
        },
        "date": 1750863421175,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1344.440468085461,
            "unit": "us/iter",
            "extra": "iterations: 517\ncpu: 1344.3200502901354 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1251.4810975181904,
            "unit": "us/iter",
            "extra": "iterations: 564\ncpu: 1247.9146187943263 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1703.1826374696607,
            "unit": "us/iter",
            "extra": "iterations: 411\ncpu: 1701.029102189781 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1599.9919011491506,
            "unit": "us/iter",
            "extra": "iterations: 435\ncpu: 1596.1187287356313 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3969.5477151162563,
            "unit": "us/iter",
            "extra": "iterations: 172\ncpu: 3942.937668604649 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3947.0074525118503,
            "unit": "us/iter",
            "extra": "iterations: 179\ncpu: 3921.7565810055908 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12181.981333333168,
            "unit": "us/iter",
            "extra": "iterations: 60\ncpu: 12083.153516666674 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12886.19474074174,
            "unit": "us/iter",
            "extra": "iterations: 54\ncpu: 12758.207685185187 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1465.9162075467766,
            "unit": "us/iter",
            "extra": "iterations: 477\ncpu: 1465.7057903563955 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6182.559353982896,
            "unit": "us/iter",
            "extra": "iterations: 113\ncpu: 6182.263991150431 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2200.4753498439877,
            "unit": "us/iter",
            "extra": "iterations: 323\ncpu: 2200.2855015479877 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14661.642270832925,
            "unit": "us/iter",
            "extra": "iterations: 48\ncpu: 14660.895770833331 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5641.874247998203,
            "unit": "us/iter",
            "extra": "iterations: 125\ncpu: 5641.125935999994 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48685.54392857861,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48684.015071428534 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28411.335639993922,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28409.959640000012 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 272404.60833339364,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 272391.21766666643 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.7598401395457235,
            "unit": "us/iter",
            "extra": "iterations: 923568\ncpu: 0.759839762746219 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9733.944055552809,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9732.8004166666 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9230.116173330316,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9229.702893333259 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33324.4109523808,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33323.36838095258 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 3.0233391631622935,
            "unit": "us/iter",
            "extra": "iterations: 228766\ncpu: 3.023225544879929 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 352.7441043652987,
            "unit": "us/iter",
            "extra": "iterations: 1993\ncpu: 352.73547967887964 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35139.5547500033,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35137.21194999988 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35687.81894998665,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35686.76605000008 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8596669306140264,
            "unit": "us/iter",
            "extra": "iterations: 824660\ncpu: 0.8596261125797168 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 703.1765698490228,
            "unit": "us/iter",
            "extra": "iterations: 995\ncpu: 703.1771407035128 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73627.3655555427,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73622.81199999958 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129680.62280006052,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129668.74759999881 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129560.15780000598,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129556.9807999982 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7631129649484276,
            "unit": "us/iter",
            "extra": "iterations: 920613\ncpu: 0.7630832868968693 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7656608152768555,
            "unit": "us/iter",
            "extra": "iterations: 915566\ncpu: 0.765634659871608 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 6.2408280199997535,
            "unit": "us/iter",
            "extra": "iterations: 100000\ncpu: 6.240206480000269 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 5.836292939861717,
            "unit": "us/iter",
            "extra": "iterations: 142391\ncpu: 5.835884950593755 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 6.282179359484766,
            "unit": "us/iter",
            "extra": "iterations: 114658\ncpu: 6.281555643740681 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 5.545250327762016,
            "unit": "us/iter",
            "extra": "iterations: 119751\ncpu: 5.545043156215848 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20466.893352931947,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20466.37597058855 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20498.279176469143,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20496.678705882234 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.9134274162411349,
            "unit": "us/iter",
            "extra": "iterations: 766728\ncpu: 0.913401601350166 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.9142043134203629,
            "unit": "us/iter",
            "extra": "iterations: 762133\ncpu: 0.9140929352225854 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 354.62188109767436,
            "unit": "us/iter",
            "extra": "iterations: 1968\ncpu: 354.60286991870186 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 353.9646044512444,
            "unit": "us/iter",
            "extra": "iterations: 1977\ncpu: 353.91043045016744 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43731.84481249837,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43726.55337499864 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43727.62681248332,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43724.69225000231 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 990.2141352111512,
            "unit": "us/iter",
            "extra": "iterations: 710\ncpu: 990.0788760562687 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 930.000349081564,
            "unit": "us/iter",
            "extra": "iterations: 762\ncpu: 927.2804160104449 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 774.84454934201,
            "unit": "us/iter",
            "extra": "iterations: 912\ncpu: 772.7822686403391 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4490.723929489622,
            "unit": "us/iter",
            "extra": "iterations: 156\ncpu: 4483.465038461532 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.59620820886973,
            "unit": "us/iter",
            "extra": "iterations: 9039\ncpu: 77.58635014935525 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 137.38820063758166,
            "unit": "us/iter",
            "extra": "iterations: 5019\ncpu: 137.38457541342297 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2708.8901322957536,
            "unit": "us/iter",
            "extra": "iterations: 257\ncpu: 2705.6097276263495 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1074.7752392635002,
            "unit": "us/iter",
            "extra": "iterations: 652\ncpu: 1074.735036809826 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.70884523544265,
            "unit": "us/iter",
            "extra": "iterations: 8962\ncpu: 78.7034718812816 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 143.05851107012472,
            "unit": "us/iter",
            "extra": "iterations: 4878\ncpu: 143.0421080360729 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 257.26850275431474,
            "unit": "us/iter",
            "extra": "iterations: 2723\ncpu: 257.26604002939183 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 365.76015201280944,
            "unit": "us/iter",
            "extra": "iterations: 1888\ncpu: 365.719677436441 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4280.787078787949,
            "unit": "us/iter",
            "extra": "iterations: 165\ncpu: 4255.266969697101 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1007.705712643802,
            "unit": "us/iter",
            "extra": "iterations: 696\ncpu: 1007.6108750000614 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23507.37529998999,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23505.238500001724 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22611.68822580599,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22609.646806452314 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92627.60137499981,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92621.63862499762 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87796.1728750165,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87788.23274999326 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90707.88525002627,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90696.01512499759 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183906.2632500372,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183891.2442499918 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 334849.7464999127,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 334816.6874999947 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17528.24424999062,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17525.231575000078 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48190.31464285217,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48188.57228571411 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 99243.37514283771,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99238.52942857333 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382781.6519999487,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382722.6660000065 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116826.40033336611,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116811.95133333707 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387103.5199999824,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387079.81999999675 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127311.17140001516,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127300.13240000063 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297905.5124999377,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297877.7699999853 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297659.7469998978,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297639.6164999926 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "056e00cc1daba5e7bd6b4655a11920a9c4fd1cb9",
          "message": "feat: Add msg size to Full-OT bench (#34)\n\nAlso fixed the bug where Full-OT time benches were accmulative.",
          "timestamp": "2025-07-09T07:00:00-07:00",
          "tree_id": "3e652f80af54ea162f520ddc683fea75111ce6e0",
          "url": "https://github.com/coinbase/cb-mpc/commit/056e00cc1daba5e7bd6b4655a11920a9c4fd1cb9"
        },
        "date": 1752071929885,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1369.865326172004,
            "unit": "us/iter",
            "extra": "iterations: 512\ncpu: 1369.7645703125002 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1258.3934075401808,
            "unit": "us/iter",
            "extra": "iterations: 557\ncpu: 1258.2436624775585 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1730.9157475000347,
            "unit": "us/iter",
            "extra": "iterations: 400\ncpu: 1730.8554974999995 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1637.6320486115346,
            "unit": "us/iter",
            "extra": "iterations: 432\ncpu: 1637.4680023148148 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4101.061364161521,
            "unit": "us/iter",
            "extra": "iterations: 173\ncpu: 4100.676132947974 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3993.245277457138,
            "unit": "us/iter",
            "extra": "iterations: 173\ncpu: 3992.6292254335267 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12562.895472724862,
            "unit": "us/iter",
            "extra": "iterations: 55\ncpu: 12562.437709090913 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12385.804821430416,
            "unit": "us/iter",
            "extra": "iterations: 56\ncpu: 12385.159035714274 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1493.4253212764002,
            "unit": "us/iter",
            "extra": "iterations: 470\ncpu: 1493.3837957446797 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6193.813265485714,
            "unit": "us/iter",
            "extra": "iterations: 113\ncpu: 6193.40363716815 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2241.8599419354227,
            "unit": "us/iter",
            "extra": "iterations: 310\ncpu: 2241.660438709676 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14710.463333334663,
            "unit": "us/iter",
            "extra": "iterations: 48\ncpu: 14710.044062499983 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5614.530460316957,
            "unit": "us/iter",
            "extra": "iterations: 126\ncpu: 5614.274269841266 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48765.93500000581,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48763.66235714296 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28380.965079995804,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28378.869679999993 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 272890.6053333352,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 272878.56966666685 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.7565415044088596,
            "unit": "us/iter",
            "extra": "iterations: 927793\ncpu: 0.756487486971772 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9742.230861111997,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9741.535472222218 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9244.503279999966,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9244.07702666675 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33302.524571419264,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33300.83276190468 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 3.076470256676175,
            "unit": "us/iter",
            "extra": "iterations: 225849\ncpu: 3.07640160018421 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 351.1173207830626,
            "unit": "us/iter",
            "extra": "iterations: 1992\ncpu: 351.0867103413667 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35171.63994999919,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35168.86674999995 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35589.290250004524,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35586.57274999959 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8588207189125682,
            "unit": "us/iter",
            "extra": "iterations: 818653\ncpu: 0.8588033244854696 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 705.5947645871754,
            "unit": "us/iter",
            "extra": "iterations: 994\ncpu: 705.551537223331 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73639.3787777969,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73631.91466666624 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129573.32659998428,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129556.00239999968 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129721.43840006538,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129703.11039999842 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7682230617558383,
            "unit": "us/iter",
            "extra": "iterations: 914926\ncpu: 0.7682119045693332 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7673487753839916,
            "unit": "us/iter",
            "extra": "iterations: 913674\ncpu: 0.7672499392562306 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 5.105770873008663,
            "unit": "us/iter",
            "extra": "iterations: 127078\ncpu: 5.105093013739585 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 6.481506039999658,
            "unit": "us/iter",
            "extra": "iterations: 100000\ncpu: 6.4810856299999395 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 4.925513506521841,
            "unit": "us/iter",
            "extra": "iterations: 112131\ncpu: 4.92524149432362 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 6.447942838493447,
            "unit": "us/iter",
            "extra": "iterations: 137890\ncpu: 6.447126941765094 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20469.143176475936,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20468.152411764353 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20465.375764709228,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20464.61167647017 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.9118732218114503,
            "unit": "us/iter",
            "extra": "iterations: 767143\ncpu: 0.9118285104602482 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.9079771793784,
            "unit": "us/iter",
            "extra": "iterations: 768866\ncpu: 0.9078962498016632 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 354.270236722404,
            "unit": "us/iter",
            "extra": "iterations: 1977\ncpu: 354.249998988367 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 353.9434714788796,
            "unit": "us/iter",
            "extra": "iterations: 1981\ncpu: 353.9235911155986 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43885.07056251001,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43881.22850000187 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43859.58143751623,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43858.621312498515 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 999.4483124113199,
            "unit": "us/iter",
            "extra": "iterations: 701\ncpu: 999.2886961484077 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 923.3918977719117,
            "unit": "us/iter",
            "extra": "iterations: 763\ncpu: 923.3167640891081 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 806.4618822870538,
            "unit": "us/iter",
            "extra": "iterations: 892\ncpu: 806.3963004483876 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4501.165122579668,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4500.792780644983 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 79.1153123014214,
            "unit": "us/iter",
            "extra": "iterations: 8812\ncpu: 79.10913231956947 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 140.1633477554561,
            "unit": "us/iter",
            "extra": "iterations: 4923\ncpu: 140.15125330082373 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 3131.8509196795226,
            "unit": "us/iter",
            "extra": "iterations: 249\ncpu: 3131.5898674698333 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1097.4858151657797,
            "unit": "us/iter",
            "extra": "iterations: 633\ncpu: 1097.3604139020483 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 79.44809016676219,
            "unit": "us/iter",
            "extra": "iterations: 8817\ncpu: 79.44275978223716 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 145.35332652212446,
            "unit": "us/iter",
            "extra": "iterations: 4796\ncpu: 145.32932631360126 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 258.96336532050816,
            "unit": "us/iter",
            "extra": "iterations: 2699\ncpu: 258.9465935531801 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 372.9478479533899,
            "unit": "us/iter",
            "extra": "iterations: 1881\ncpu: 372.88808931417196 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4274.522067483699,
            "unit": "us/iter",
            "extra": "iterations: 163\ncpu: 4274.1752883436975 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1021.8144410486688,
            "unit": "us/iter",
            "extra": "iterations: 687\ncpu: 1021.7225982532187 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23438.924966664366,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23435.540833332878 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22584.389096781735,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22582.452258063768 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92480.21987497168,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92476.46712500312 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87851.93825002579,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87846.06399999718 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 93598.98462503224,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 93590.59725000663 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183774.60399995017,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183764.79775000122 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331785.91649993905,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331766.81049999956 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17474.9914500012,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17474.11277499964 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 54697.14149999163,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 54696.07549999864 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 103057.81085714573,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 103057.09314285747 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382204.3139998641,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382186.5404999869 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 118376.7258333622,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 118374.6868333344 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387097.87000016146,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387059.9274999904 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 128046.12480003925,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 128027.53140000506 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297292.57200006035,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297282.07150000683 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297573.6519999828,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297569.02099998685 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "87906c7fd12c82d5fd999036dbe8610743f2c8aa",
          "message": "refactor: Crypto hardening and code cleanup (#36)\n\n- Removes numerous unused functions and code paths across the crypto modules (base, rsa, ec, ed25519).\n- Introduces input validation for deserializing containers (std::vector, bufs128_t) to guard against large allocation attacks.\n- Fixes an integer overflow vulnerability in the scr_inv modular inverse implementation.\n- Improves BN_CTX thread-local storage management by switching to scoped_ptr_t.\n- Strengthens the mod_t::coprime check by catching exceptions for non-invertible elements.\n- Adds a clear thread-safety warning to the main README.md.\n- Adds comprehensive unit tests for the coprime and scr_inv logic.",
          "timestamp": "2025-07-11T06:00:50-07:00",
          "tree_id": "8110280b666e0e9c1efc842ce35e49dbfa20eee5",
          "url": "https://github.com/coinbase/cb-mpc/commit/87906c7fd12c82d5fd999036dbe8610743f2c8aa"
        },
        "date": 1752241166692,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1380.834061386183,
            "unit": "us/iter",
            "extra": "iterations: 505\ncpu: 1380.8051920792082 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1276.4823599999627,
            "unit": "us/iter",
            "extra": "iterations: 550\ncpu: 1276.251750909091 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1776.0620773196465,
            "unit": "us/iter",
            "extra": "iterations: 388\ncpu: 1775.9241984536077 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1668.3353723154246,
            "unit": "us/iter",
            "extra": "iterations: 419\ncpu: 1668.0156467780432 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4167.362875000164,
            "unit": "us/iter",
            "extra": "iterations: 168\ncpu: 4167.070333333332 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 4131.1422215574585,
            "unit": "us/iter",
            "extra": "iterations: 167\ncpu: 4130.5035748503 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12833.157280702406,
            "unit": "us/iter",
            "extra": "iterations: 57\ncpu: 12832.876403508775 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 13172.079018869346,
            "unit": "us/iter",
            "extra": "iterations: 53\ncpu: 13170.422245283016 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1475.3057157676196,
            "unit": "us/iter",
            "extra": "iterations: 482\ncpu: 1475.2516307053963 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6651.483633928836,
            "unit": "us/iter",
            "extra": "iterations: 112\ncpu: 6650.978401785714 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2230.823025723483,
            "unit": "us/iter",
            "extra": "iterations: 311\ncpu: 2230.5623151125415 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14784.295829790704,
            "unit": "us/iter",
            "extra": "iterations: 47\ncpu: 14782.586723404265 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5609.164562500268,
            "unit": "us/iter",
            "extra": "iterations: 128\ncpu: 5608.364343749991 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 49026.41442856748,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 49025.35664285715 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28348.458159998703,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28345.751519999994 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 274834.2623332671,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 274802.66599999997 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.7665532819141212,
            "unit": "us/iter",
            "extra": "iterations: 912242\ncpu: 0.7664614247096705 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9743.093444443375,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9742.395416666659 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9238.883200002118,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9238.306213333279 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33305.000809529396,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33303.23047619051 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 3.048810948076546,
            "unit": "us/iter",
            "extra": "iterations: 230762\ncpu: 3.0482576117385083 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 352.1254724171981,
            "unit": "us/iter",
            "extra": "iterations: 1994\ncpu: 352.0724563691106 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35151.483599997846,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35150.52109999956 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35635.04264999438,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35633.61300000025 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8538700517015592,
            "unit": "us/iter",
            "extra": "iterations: 828214\ncpu: 0.8537604169936912 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 704.6408732391649,
            "unit": "us/iter",
            "extra": "iterations: 994\ncpu: 704.6119466800852 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73801.62555556226,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73789.54522222457 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129859.6978000205,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129835.9784000013 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129777.65999994517,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129774.17939999895 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7696908597450285,
            "unit": "us/iter",
            "extra": "iterations: 908979\ncpu: 0.7696467586159895 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7704230016616812,
            "unit": "us/iter",
            "extra": "iterations: 908630\ncpu: 0.7703645246139608 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 5.709087795404327,
            "unit": "us/iter",
            "extra": "iterations: 131852\ncpu: 5.70843218912118 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 6.742356299335683,
            "unit": "us/iter",
            "extra": "iterations: 97550\ncpu: 6.741356801640164 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.130498673697222,
            "unit": "us/iter",
            "extra": "iterations: 123652\ncpu: 5.130128271277537 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 7.458470007557916,
            "unit": "us/iter",
            "extra": "iterations: 123081\ncpu: 7.458040794273692 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20485.488264699492,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20483.674411765078 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20505.059441173966,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20501.057764706125 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.9046341099954842,
            "unit": "us/iter",
            "extra": "iterations: 777086\ncpu: 0.9044774413642845 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.9030877874761494,
            "unit": "us/iter",
            "extra": "iterations: 771978\ncpu: 0.9030228542782288 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.13357416757583,
            "unit": "us/iter",
            "extra": "iterations: 1982\ncpu: 353.0988567103963 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 354.24187967646,
            "unit": "us/iter",
            "extra": "iterations: 1978\ncpu: 354.0764504550319 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43834.125312514516,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43829.95143749824 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43808.58037498569,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43803.55049999807 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 1013.7353909880043,
            "unit": "us/iter",
            "extra": "iterations: 688\ncpu: 1013.6484549417975 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 934.4509156630281,
            "unit": "us/iter",
            "extra": "iterations: 747\ncpu: 934.2664658634466 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 772.9872929512727,
            "unit": "us/iter",
            "extra": "iterations: 908\ncpu: 772.9150198237685 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4509.8782645166675,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4509.12287741953 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.71895783998674,
            "unit": "us/iter",
            "extra": "iterations: 9037\ncpu: 77.70917837777613 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 139.36635994424637,
            "unit": "us/iter",
            "extra": "iterations: 5023\ncpu: 139.35276727054955 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2782.724374502645,
            "unit": "us/iter",
            "extra": "iterations: 251\ncpu: 2782.305430278745 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1081.2459383665268,
            "unit": "us/iter",
            "extra": "iterations: 649\ncpu: 1081.2239845916426 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.40881170711924,
            "unit": "us/iter",
            "extra": "iterations: 8986\ncpu: 78.40374872022723 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 143.08327601069007,
            "unit": "us/iter",
            "extra": "iterations: 4873\ncpu: 143.07798727683578 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 256.21118676460407,
            "unit": "us/iter",
            "extra": "iterations: 2720\ncpu: 256.17247867647063 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 369.36551519906885,
            "unit": "us/iter",
            "extra": "iterations: 1908\ncpu: 369.357976415093 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4302.176087500698,
            "unit": "us/iter",
            "extra": "iterations: 160\ncpu: 4301.618775000194 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1004.5223419538893,
            "unit": "us/iter",
            "extra": "iterations: 696\ncpu: 1004.4518060344698 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23458.483866670576,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23456.73510000097 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22644.99309677053,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22643.87058064512 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92717.23575000124,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92708.25849999653 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87896.13800001916,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87891.02637500434 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90875.64374999602,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90858.98400000048 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 184251.46525009949,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 184243.53275000272 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331738.44349994394,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331725.9609999894 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17442.287724998096,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17440.736474999598 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48062.484599995514,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48058.09880000046 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98833.403000039,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98821.4168571387 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382563.0689998434,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382507.3120000013 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 117126.24749998213,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 117113.22599999601 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387219.9254999487,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387171.5859999938 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127610.34159993869,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127599.47399999874 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 296738.56649992557,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 296729.9314999821 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297374.0835000172,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297366.45799999905 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cc4265d32ae59dab0c3917f7e39ac76fc44516a6",
          "message": "feat: Pluggable KEMs, Distributed Decryption, and Core Hardening (#45)\n\nThis commit introduces a major architectural refactor focused on cryptographic flexibility, API safety, and support for distributed operations. It incorporates several critical bug fixes related to concurrency, cryptographic correctness, and memory management. The public API has been updated, the CGO boundary has been hardened, and the developer experience has been improved.\n\n---\n## Key Architectural Changes\n\n### Pluggable, Instance-Based Architecture\nThe core API has been refactored from package-level functions to an **instance-based model**. Clients now create a handle (`NewPVE`) configured with a specific Key Encapsulation Mechanism (KEM) implementation. This is enabled by a new `mpc.KEM` Go interface and a generic `kem_aead_ciphertext_t` in C++, allowing different encryption backends to be plugged in seamlessly.\n\n### Interactive Distributed Decryption Protocol\nThe decryption process is now an **interactive, two-step protocol** for distributed environments, enhancing security by not requiring private keys to be co-located:\n1.  `AcPartyDecryptRow`: Each party generates a \"decryption share\" using its private key.\n2.  `AcAggregateToRestoreRow`: A new function aggregates shares from a quorum of parties to reconstruct the plaintext.\n\n### CGO Boundary Hardening & Memory Safety\nThe interface between Go and C++ has been overhauled to improve safety:\n* **No Leaked Handles**: The `go:linkname` pattern has been removed. Primitives (curve IDs, `[]byte`) are now passed instead of raw C++ pointers.\n* **Defensive Copying**: Data from Go is immediately copied into C++-owned buffers to prevent use-after-free errors from the Go GC (Fixes #42, #43).\n* **Memory Leak Fixed**: A memory leak in `hash32bit_for_zk_fischlin` was patched by correctly freeing the `EVP_MD_CTX` (Fixes #41).\n* **Clearer Ownership**: C++ message classes now own their data directly, improving clarity and memory safety.\n\n---\n## Additional Bug Fixes\n\n* **Deadlock Prevention**: A deadlock in parallel receive operations is now prevented. When a master thread encountered an error, it would leave worker threads blocked indefinitely. The fix ensures all waiting threads are properly notified on an error (Fixes #44).\n* **Corrected Public Key Reconstruction**: An uninitialized variable in the `reconstruct_pub_additive_shares` function could cause incorrect results. Shares are now correctly initialized to the curve's identity point (`infinity`), ensuring parties outside the quorum do not affect the sum (Fixes #38).\n* **ECDSA Test Fix**: The ECDSA test suite now works correctly with the `secp256k1` curve (Fixes #35).\n\n---\n## Developer Experience & Documentation\n\n* **Simplified Build Process**: A new `go_with_cpp.sh` wrapper script automatically rebuilds the C++ library as needed.\n* **Faster Filtered Tests**: The `make test-go` target is now significantly faster when using a filter.\n* **Cleaner Test Logs**: A new `testutil.TSilence` helper suppresses C++ `stderr` during tests that intentionally trigger errors.\n* **Documentation**: The documentation for Go wrapper compilation has been corrected.\n\nFixes #35, #38, #41, #42, #43, #44",
          "timestamp": "2025-09-25T07:20:22-07:00",
          "tree_id": "3f24c9802b3339b2fa1c1ee9fbe1802ac960ab45",
          "url": "https://github.com/coinbase/cb-mpc/commit/cc4265d32ae59dab0c3917f7e39ac76fc44516a6"
        },
        "date": 1758812361781,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1354.1615818884495,
            "unit": "us/iter",
            "extra": "iterations: 519\ncpu: 1354.0984662813103 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1246.1352627866368,
            "unit": "us/iter",
            "extra": "iterations: 567\ncpu: 1246.0301816578487 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1710.9148272506645,
            "unit": "us/iter",
            "extra": "iterations: 411\ncpu: 1710.7212262773712 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1608.643812785254,
            "unit": "us/iter",
            "extra": "iterations: 438\ncpu: 1608.4220433789949 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3979.2751954023674,
            "unit": "us/iter",
            "extra": "iterations: 174\ncpu: 3978.972925287355 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3878.064394445523,
            "unit": "us/iter",
            "extra": "iterations: 180\ncpu: 3877.5965444444464 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12066.746266665026,
            "unit": "us/iter",
            "extra": "iterations: 60\ncpu: 12065.649116666662 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12295.964786886305,
            "unit": "us/iter",
            "extra": "iterations: 61\ncpu: 12294.367180327872 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1452.4999338839523,
            "unit": "us/iter",
            "extra": "iterations: 484\ncpu: 1452.3394504132232 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6318.974445455503,
            "unit": "us/iter",
            "extra": "iterations: 110\ncpu: 6318.297090909087 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2244.4173396822393,
            "unit": "us/iter",
            "extra": "iterations: 315\ncpu: 2244.142571428573 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 15062.979276598662,
            "unit": "us/iter",
            "extra": "iterations: 47\ncpu: 15061.802808510662 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5598.036185484679,
            "unit": "us/iter",
            "extra": "iterations: 124\ncpu: 5597.611016129029 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 49889.12950000213,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 49884.52028571417 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28142.40255999721,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28139.202240000002 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 279378.2146666217,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 279358.527 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.7407682618664435,
            "unit": "us/iter",
            "extra": "iterations: 920867\ncpu: 0.7407118335221032 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9752.942069446312,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9752.183569444443 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9248.674079999546,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9247.675453333291 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33318.083142852454,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33315.287190476505 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.9549904317509936,
            "unit": "us/iter",
            "extra": "iterations: 237243\ncpu: 2.95486902458664 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 351.64039448621526,
            "unit": "us/iter",
            "extra": "iterations: 1995\ncpu: 351.60848421052674 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35212.80260001731,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35210.100049999935 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35577.05615000941,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35574.92749999937 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8335691605382217,
            "unit": "us/iter",
            "extra": "iterations: 829794\ncpu: 0.8335167113765533 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 706.822518630412,
            "unit": "us/iter",
            "extra": "iterations: 993\ncpu: 706.7542145015183 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73602.96622219821,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73598.07166666756 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129846.75020006762,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129836.76839999703 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129537.8337999864,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129520.081000004 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7509696515733675,
            "unit": "us/iter",
            "extra": "iterations: 933195\ncpu: 0.7509101066764998 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7500649908080887,
            "unit": "us/iter",
            "extra": "iterations: 932855\ncpu: 0.7500127468899228 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 6.326466406616549,
            "unit": "us/iter",
            "extra": "iterations: 121259\ncpu: 6.326176094145517 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 6.519843662060604,
            "unit": "us/iter",
            "extra": "iterations: 125798\ncpu: 6.519280552950082 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.016402092676004,
            "unit": "us/iter",
            "extra": "iterations: 129786\ncpu: 5.016111884178441 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 6.862324696325483,
            "unit": "us/iter",
            "extra": "iterations: 125545\ncpu: 6.861449990043494 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20453.107470583585,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20451.815882353232 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20441.370441176332,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20439.123970588218 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.9016695715647048,
            "unit": "us/iter",
            "extra": "iterations: 779488\ncpu: 0.9016365024221138 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.9215011328786923,
            "unit": "us/iter",
            "extra": "iterations: 778989\ncpu: 0.9214006154130799 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.14850352818894,
            "unit": "us/iter",
            "extra": "iterations: 1984\ncpu: 353.1050670362803 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 354.4714563352733,
            "unit": "us/iter",
            "extra": "iterations: 1981\ncpu: 354.45281827360594 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43797.61387500025,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43794.17218749993 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43819.03525001007,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43815.18256250061 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 989.2742503519715,
            "unit": "us/iter",
            "extra": "iterations: 711\ncpu: 989.2248410689306 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 910.2366181816086,
            "unit": "us/iter",
            "extra": "iterations: 770\ncpu: 910.2021584415335 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 767.877188389725,
            "unit": "us/iter",
            "extra": "iterations: 913\ncpu: 767.828633077725 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4605.05436841997,
            "unit": "us/iter",
            "extra": "iterations: 152\ncpu: 4604.753559210382 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.4712159391634,
            "unit": "us/iter",
            "extra": "iterations: 9072\ncpu: 77.46596274251011 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 139.25942575219779,
            "unit": "us/iter",
            "extra": "iterations: 5118\ncpu: 139.2523804220394 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2696.53106614815,
            "unit": "us/iter",
            "extra": "iterations: 257\ncpu: 2696.1451712062844 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1076.5568767334687,
            "unit": "us/iter",
            "extra": "iterations: 649\ncpu: 1076.5175624037238 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 77.99710904846778,
            "unit": "us/iter",
            "extra": "iterations: 8996\ncpu: 77.99136060471446 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 143.81330233031494,
            "unit": "us/iter",
            "extra": "iterations: 4892\ncpu: 143.8082992641011 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 256.39001502943563,
            "unit": "us/iter",
            "extra": "iterations: 2728\ncpu: 256.365736436958 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 367.86847429187037,
            "unit": "us/iter",
            "extra": "iterations: 1906\ncpu: 367.8363656873061 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4192.951321213265,
            "unit": "us/iter",
            "extra": "iterations: 165\ncpu: 4192.622775757847 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 999.1790300000503,
            "unit": "us/iter",
            "extra": "iterations: 700\ncpu: 999.1239285714723 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23427.340966660875,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23425.444266666775 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22557.09983870885,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22556.392419353928 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92440.06599999467,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92433.61374999637 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87730.70712499021,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87728.71962500516 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90748.291875002,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90742.5077500008 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183614.19500001828,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183603.03775000374 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331926.46049997164,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331908.52449999395 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17480.862475008507,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17479.1122000002 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48060.433600009375,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48058.32399999872 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98866.70314283817,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98859.32757142816 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382211.44600015576,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382201.0889999774 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116919.39016661006,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116912.66116667028 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387104.70700016234,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387075.92150001344 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 126894.96640005018,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 126887.43659999773 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 296318.20199983846,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 296307.175499976 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 298863.86899988796,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 298849.254500027 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "085d71b9928dc011a806af2cecb42af946374098",
          "message": "build: Improve OpenSSL build process and fix on macOS (#52)\n\nThis commit introduces several improvements to the build system, focusing on making the custom OpenSSL dependency easier to manage and fixing critical ordering issues in CMake.\n\nOpenSSL Build Improvements\nThe previous process for building the required custom OpenSSL was manual and error-prone. This change streamlines the entire experience.\n\nNew make openssl Target\nA new, platform-aware make openssl target has been added. It automatically detects the user's OS (macOS/Linux) and architecture (x86_64/ARM64) and runs the appropriate build script. This simplifies the setup instructions to a single command.\n\nCustomizable Install Path: The OpenSSL installation path was previously hardcoded. Now, users can specify a custom location by setting the CBMPC_OPENSSL_ROOT environment or CMake variable. This is crucial for environments where the user lacks write permissions to /usr/local/opt.\n\nCMake Fixes\nSeveral logical errors in the CMake configuration have been corrected to ensure a more reliable and deterministic build.",
          "timestamp": "2025-10-08T08:01:18-07:00",
          "tree_id": "d52df688bc731cf341ddc8532c399f476036fa54",
          "url": "https://github.com/coinbase/cb-mpc/commit/085d71b9928dc011a806af2cecb42af946374098"
        },
        "date": 1759938076582,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1353.7963583813666,
            "unit": "us/iter",
            "extra": "iterations: 519\ncpu: 1353.610421965318 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1239.8679588551724,
            "unit": "us/iter",
            "extra": "iterations: 559\ncpu: 1239.7601198568873 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1701.6671019421851,
            "unit": "us/iter",
            "extra": "iterations: 412\ncpu: 1701.5597572815534 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1603.0861499995228,
            "unit": "us/iter",
            "extra": "iterations: 440\ncpu: 1602.9833727272726 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3981.797337143819,
            "unit": "us/iter",
            "extra": "iterations: 175\ncpu: 3981.348777142859 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3856.549245811343,
            "unit": "us/iter",
            "extra": "iterations: 179\ncpu: 3856.2005921787686 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 11739.300448276668,
            "unit": "us/iter",
            "extra": "iterations: 58\ncpu: 11738.576551724129 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12018.285607147001,
            "unit": "us/iter",
            "extra": "iterations: 56\ncpu: 12016.987321428562 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1462.4182898546633,
            "unit": "us/iter",
            "extra": "iterations: 483\ncpu: 1462.3015134575587 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6193.178964602226,
            "unit": "us/iter",
            "extra": "iterations: 113\ncpu: 6192.385486725658 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2233.7010705116018,
            "unit": "us/iter",
            "extra": "iterations: 312\ncpu: 2233.589496794875 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14731.83825531491,
            "unit": "us/iter",
            "extra": "iterations: 47\ncpu: 14730.568468085106 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5659.331379030346,
            "unit": "us/iter",
            "extra": "iterations: 124\ncpu: 5659.007637096771 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48715.52599999112,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48712.883714285716 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28184.798680013046,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28182.184799999985 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 273294.81766673777,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 273261.8036666666 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.7399759650564075,
            "unit": "us/iter",
            "extra": "iterations: 953986\ncpu: 0.7399039744818041 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9748.000999997606,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9746.978027777686 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9246.672666668019,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9245.610960000002 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33312.72157144364,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33308.58638095232 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.945942275264741,
            "unit": "us/iter",
            "extra": "iterations: 237212\ncpu: 2.945673992040904 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 351.8415183139696,
            "unit": "us/iter",
            "extra": "iterations: 1993\ncpu: 351.80931811339974 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35156.79369997997,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35154.80699999998 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35570.26815001336,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35568.230150000345 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8444132614998213,
            "unit": "us/iter",
            "extra": "iterations: 828398\ncpu: 0.8443182190203319 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 704.5884179257332,
            "unit": "us/iter",
            "extra": "iterations: 993\ncpu: 704.5158207451998 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73611.84988889768,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73608.68944444595 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129529.41940002349,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129518.80600000436 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129517.39999998608,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129511.95759999906 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7441499245592749,
            "unit": "us/iter",
            "extra": "iterations: 933843\ncpu: 0.7441056922844567 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7460509660314238,
            "unit": "us/iter",
            "extra": "iterations: 941843\ncpu: 0.7459861218907815 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 5.222993015762633,
            "unit": "us/iter",
            "extra": "iterations: 125998\ncpu: 5.222489595073098 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 5.211905734800525,
            "unit": "us/iter",
            "extra": "iterations: 114337\ncpu: 5.211621985883766 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.016551739009784,
            "unit": "us/iter",
            "extra": "iterations: 102012\ncpu: 5.016296308277403 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 5.004433047152304,
            "unit": "us/iter",
            "extra": "iterations: 124864\ncpu: 5.003949809392685 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20444.572705882285,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20443.427411764755 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20436.36961764819,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20435.18664705894 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.9079110846381683,
            "unit": "us/iter",
            "extra": "iterations: 780675\ncpu: 0.9078676978255841 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.9603766502527732,
            "unit": "us/iter",
            "extra": "iterations: 765413\ncpu: 0.9603087627202522 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 354.02563512130644,
            "unit": "us/iter",
            "extra": "iterations: 1976\ncpu: 354.00219028340456 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 353.9169089988891,
            "unit": "us/iter",
            "extra": "iterations: 1978\ncpu: 353.8695050556112 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43993.19774998389,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43986.73062499725 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43910.225125017634,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43907.971250000344 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 986.6130466765305,
            "unit": "us/iter",
            "extra": "iterations: 707\ncpu: 986.5337100424183 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 956.8650205388699,
            "unit": "us/iter",
            "extra": "iterations: 779\ncpu: 956.7689448010448 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 769.5545258528348,
            "unit": "us/iter",
            "extra": "iterations: 909\ncpu: 769.4334576457874 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4486.627294871444,
            "unit": "us/iter",
            "extra": "iterations: 156\ncpu: 4486.213743589564 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.7885619121335,
            "unit": "us/iter",
            "extra": "iterations: 9037\ncpu: 77.7798536018607 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 138.13876956781024,
            "unit": "us/iter",
            "extra": "iterations: 5021\ncpu: 138.12846444931145 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2705.272527131202,
            "unit": "us/iter",
            "extra": "iterations: 258\ncpu: 2705.0272170540684 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1075.7417987324213,
            "unit": "us/iter",
            "extra": "iterations: 631\ncpu: 1075.5967543580823 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.1138219468595,
            "unit": "us/iter",
            "extra": "iterations: 8958\ncpu: 78.10849933020778 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 142.67859596992287,
            "unit": "us/iter",
            "extra": "iterations: 4913\ncpu: 142.66147303073535 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 260.3885515351022,
            "unit": "us/iter",
            "extra": "iterations: 2736\ncpu: 260.36297039473567 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 370.8622349555096,
            "unit": "us/iter",
            "extra": "iterations: 1911\ncpu: 370.8279863945592 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4214.593351513362,
            "unit": "us/iter",
            "extra": "iterations: 165\ncpu: 4213.947848484856 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 999.0546771431192,
            "unit": "us/iter",
            "extra": "iterations: 700\ncpu: 998.9145257143101 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23518.188733335894,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23515.06509999884 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22570.913741938348,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22568.63961290382 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92434.16912499924,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92429.42174999768 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87835.122125,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87823.90412500262 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90726.16250000465,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90713.95237499758 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183841.53399995284,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183826.66299999075 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331614.66900014604,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331577.1080000047 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17482.665850002377,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17480.08019999929 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48166.865799976214,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48164.07353333337 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 99029.46857144863,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99022.0650000018 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382076.4854999652,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382055.9254999978 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 117413.52083337611,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 117307.60499999822 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387592.8439999825,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387552.7545000068 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127201.15319998513,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127187.19279999958 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 296853.85500010854,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 296836.22499999276 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297994.62100004347,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297968.00699998013 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ec9a818f748e59ecec24676272d62e7e9068f6f1",
          "message": "fix: Prevent buffer overflow in converter (#54)\n\nAdd a bounds check in bits_t::convert to ensure there is sufficient data in the source buffer before deserializing. Also, add an assertion in converter_t::forward to protect against integer overflow on the offset.\n\nRemove the bufs128_t and bufs128_ref_t classes along with their associated functions, as they were not being used anywhere in the codebase.",
          "timestamp": "2025-10-09T11:02:02-07:00",
          "tree_id": "2157f87e79b77ff4fb1a01b419249988bf3e26e2",
          "url": "https://github.com/coinbase/cb-mpc/commit/ec9a818f748e59ecec24676272d62e7e9068f6f1"
        },
        "date": 1760035278713,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1349.3987423076376,
            "unit": "us/iter",
            "extra": "iterations: 520\ncpu: 1349.2836788461539 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1239.8996872728028,
            "unit": "us/iter",
            "extra": "iterations: 550\ncpu: 1239.8327581818178 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1701.9799491524698,
            "unit": "us/iter",
            "extra": "iterations: 413\ncpu: 1701.7733002421305 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1600.5614269406412,
            "unit": "us/iter",
            "extra": "iterations: 438\ncpu: 1600.4590342465754 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3958.470651428537,
            "unit": "us/iter",
            "extra": "iterations: 175\ncpu: 3958.012811428571 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3881.3784166664946,
            "unit": "us/iter",
            "extra": "iterations: 180\ncpu: 3881.0769722222194 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12133.564500000548,
            "unit": "us/iter",
            "extra": "iterations: 58\ncpu: 12131.910155172416 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12050.212799999827,
            "unit": "us/iter",
            "extra": "iterations: 60\ncpu: 12049.473516666669 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1484.261663157859,
            "unit": "us/iter",
            "extra": "iterations: 475\ncpu: 1484.1901052631588 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6173.145097343764,
            "unit": "us/iter",
            "extra": "iterations: 113\ncpu: 6172.781867256639 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2262.0234158730163,
            "unit": "us/iter",
            "extra": "iterations: 315\ncpu: 2261.879892063494 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14744.446500003505,
            "unit": "us/iter",
            "extra": "iterations: 48\ncpu: 14743.078041666673 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5399.190104838219,
            "unit": "us/iter",
            "extra": "iterations: 124\ncpu: 5398.844403225808 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48483.25214285458,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48480.362642857086 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28269.416960001763,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28266.951279999972 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 271790.2103333169,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 271758.277 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.7321841552100326,
            "unit": "us/iter",
            "extra": "iterations: 948135\ncpu: 0.732123260928034 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9740.10154166649,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9739.35486111108 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9248.115480001312,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9247.6460266667 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33299.98880952276,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33297.12814285692 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.956619524920748,
            "unit": "us/iter",
            "extra": "iterations: 235750\ncpu: 2.9563294931070936 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 352.0242947686453,
            "unit": "us/iter",
            "extra": "iterations: 1988\ncpu: 351.9836317907412 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35134.869000000894,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35132.399100000104 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35681.17240000675,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35677.75295000004 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8314375699559041,
            "unit": "us/iter",
            "extra": "iterations: 843392\ncpu: 0.8313635592938847 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 703.6830861676044,
            "unit": "us/iter",
            "extra": "iterations: 1323\ncpu: 703.6349992441377 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73684.09522223374,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73674.21611111051 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129393.35219998611,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129381.37379999828 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129569.70599998385,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129565.78099999661 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7421066108975979,
            "unit": "us/iter",
            "extra": "iterations: 941264\ncpu: 0.7420785295092591 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7435636358429533,
            "unit": "us/iter",
            "extra": "iterations: 942582\ncpu: 0.7434908220186646 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 5.980313568616255,
            "unit": "us/iter",
            "extra": "iterations: 95743\ncpu: 5.979852292073527 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 4.695956593981651,
            "unit": "us/iter",
            "extra": "iterations: 112542\ncpu: 4.695193296724887 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.745739282039034,
            "unit": "us/iter",
            "extra": "iterations: 106970\ncpu: 5.745544077778704 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 5.441919268790812,
            "unit": "us/iter",
            "extra": "iterations: 116027\ncpu: 5.441509062545853 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20458.858176465692,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20457.528235293492 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20469.32567647191,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20468.207941176533 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.9060912002123832,
            "unit": "us/iter",
            "extra": "iterations: 776621\ncpu: 0.9060442133292766 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.8990408456858432,
            "unit": "us/iter",
            "extra": "iterations: 777830\ncpu: 0.898968658961472 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.4832065656012,
            "unit": "us/iter",
            "extra": "iterations: 1980\ncpu: 353.4593838383724 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 353.1658933804556,
            "unit": "us/iter",
            "extra": "iterations: 1979\ncpu: 353.1403900959928 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43815.224000013586,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43813.38325000073 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43836.01918749491,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43832.242937497766 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 986.774180536228,
            "unit": "us/iter",
            "extra": "iterations: 709\ncpu: 986.7101424541801 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 911.4658324608686,
            "unit": "us/iter",
            "extra": "iterations: 764\ncpu: 911.4155719895841 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 771.5344989014989,
            "unit": "us/iter",
            "extra": "iterations: 910\ncpu: 771.4783923076468 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4469.979929488032,
            "unit": "us/iter",
            "extra": "iterations: 156\ncpu: 4469.793967948532 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.58195884501788,
            "unit": "us/iter",
            "extra": "iterations: 9039\ncpu: 77.57683604380915 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 139.63522488607128,
            "unit": "us/iter",
            "extra": "iterations: 5047\ncpu: 139.62035763819952 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2742.9055039061013,
            "unit": "us/iter",
            "extra": "iterations: 256\ncpu: 2742.6829218748503 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1075.9733297383636,
            "unit": "us/iter",
            "extra": "iterations: 649\ncpu: 1075.848799691798 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.15049815869385,
            "unit": "us/iter",
            "extra": "iterations: 8961\ncpu: 78.14269367258233 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 140.96079846675195,
            "unit": "us/iter",
            "extra": "iterations: 4957\ncpu: 140.9485928989283 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 256.15283841356376,
            "unit": "us/iter",
            "extra": "iterations: 2723\ncpu: 256.12856628719567 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 370.3769192777468,
            "unit": "us/iter",
            "extra": "iterations: 1883\ncpu: 370.3456128518403 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4252.464182927059,
            "unit": "us/iter",
            "extra": "iterations: 164\ncpu: 4252.072140244037 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1002.6508242858005,
            "unit": "us/iter",
            "extra": "iterations: 700\ncpu: 1002.5780257142611 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23435.764166667166,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23434.455733333456 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22568.48996774997,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22567.142225807034 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92436.17800001403,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92427.76125000062 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87825.09962497898,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87820.58937499925 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90706.7159999997,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90699.36774999832 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183732.27475001386,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183717.5975000065 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331685.0890000751,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331673.92450002354 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17476.485274994502,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17475.26747499961 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48153.10813331356,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48149.02559999913 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 99078.4297142844,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99072.76542856738 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382241.9569999056,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382225.00250000734 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 117247.58666665973,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 117240.44533333236 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 386849.71900011075,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 386831.6024999956 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127029.16179996464,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127022.832199998 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 296806.1725000553,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 296782.49649998633 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 298285.28100006224,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 298272.52699999465 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "231b02ec9224a5400473f344c31302caab741e7d",
          "message": "refactor: Consolidate threshold DKG logic into key_share_mp_t (#55)\n\nThe static methods for threshold distributed key generation (DKG) and key refresh have been moved from the `dkg_mp_threshold_t` struct to become static methods of `key_share_mp_t`.\n\nThis refactoring simplifies the code by removing the unnecessary `dkg_mp_threshold_t` struct and centralizes key generation logic within the key share structure itself.\n\nThe functions were renamed to `threshold_dkg` and `threshold_refresh` for clarity. All call sites and protocol wrappers (`ecdsa_mp`, `schnorr_mp`) have been updated to use the new API.",
          "timestamp": "2025-10-18T22:50:15-07:00",
          "tree_id": "820469edfdd766d9cc097b65b5b474fb780e0507",
          "url": "https://github.com/coinbase/cb-mpc/commit/231b02ec9224a5400473f344c31302caab741e7d"
        },
        "date": 1760855393274,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1324.2479319468946,
            "unit": "us/iter",
            "extra": "iterations: 529\ncpu: 1324.1884688090738 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1215.4575549737092,
            "unit": "us/iter",
            "extra": "iterations: 573\ncpu: 1215.4533996509597 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1673.5916004785413,
            "unit": "us/iter",
            "extra": "iterations: 418\ncpu: 1673.517653110048 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1566.541879819006,
            "unit": "us/iter",
            "extra": "iterations: 441\ncpu: 1566.412548752834 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3933.1428222213717,
            "unit": "us/iter",
            "extra": "iterations: 180\ncpu: 3933.0314833333314 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3853.8971693998947,
            "unit": "us/iter",
            "extra": "iterations: 183\ncpu: 3853.889535519122 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 11736.37966101878,
            "unit": "us/iter",
            "extra": "iterations: 59\ncpu: 11735.659033898304 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 11430.488200001795,
            "unit": "us/iter",
            "extra": "iterations: 60\ncpu: 11429.754416666663 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1467.3205124997442,
            "unit": "us/iter",
            "extra": "iterations: 480\ncpu: 1467.261218749999 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6218.269419643921,
            "unit": "us/iter",
            "extra": "iterations: 112\ncpu: 6218.058803571434 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2230.521064102475,
            "unit": "us/iter",
            "extra": "iterations: 312\ncpu: 2230.4862083333323 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14765.183510641518,
            "unit": "us/iter",
            "extra": "iterations: 47\ncpu: 14764.465319148934 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5623.243309523715,
            "unit": "us/iter",
            "extra": "iterations: 126\ncpu: 5623.183095238108 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48780.715071432365,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48777.865928571424 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28439.655920001314,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28438.986560000005 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 273165.05633333087,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 273144.2413333334 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.5278732911082135,
            "unit": "us/iter",
            "extra": "iterations: 1327176\ncpu: 0.5278748508110497 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9734.031402779743,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9733.278861111157 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9235.26296000091,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9234.694079999977 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33374.9936666685,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33373.405047619206 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.1220516693953315,
            "unit": "us/iter",
            "extra": "iterations: 330389\ncpu: 2.1219816912790734 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 351.50690576445317,
            "unit": "us/iter",
            "extra": "iterations: 1995\ncpu: 351.4989368421042 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35181.36625000352,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35180.77579999996 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35575.16980001765,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35573.756349999996 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.5986865258304463,
            "unit": "us/iter",
            "extra": "iterations: 1169586\ncpu: 0.5986667872221579 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 704.0374808855108,
            "unit": "us/iter",
            "extra": "iterations: 994\ncpu: 703.9963903420396 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73506.88888886402,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73501.6181111108 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129344.57280007335,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129341.50479999857 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129186.29619998683,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129184.23380000377 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5359470812975728,
            "unit": "us/iter",
            "extra": "iterations: 1299276\ncpu: 0.5359039511235401 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.536476434964959,
            "unit": "us/iter",
            "extra": "iterations: 1303011\ncpu: 0.5364598702543703 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 7.620042226562137,
            "unit": "us/iter",
            "extra": "iterations: 129042\ncpu: 7.619744687776172 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 5.5312211747165545,
            "unit": "us/iter",
            "extra": "iterations: 108724\ncpu: 5.530744389463283 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 3.9205107168017346,
            "unit": "us/iter",
            "extra": "iterations: 137681\ncpu: 3.920436174926104 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 5.998901621924437,
            "unit": "us/iter",
            "extra": "iterations: 127996\ncpu: 5.998632676021163 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20437.16311765606,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20435.957382352568 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20490.783117646275,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20489.94520588277 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6714567051004151,
            "unit": "us/iter",
            "extra": "iterations: 1044742\ncpu: 0.6714155466134072 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6723444342073359,
            "unit": "us/iter",
            "extra": "iterations: 1046284\ncpu: 0.6723128376234779 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.51914444443605,
            "unit": "us/iter",
            "extra": "iterations: 1980\ncpu: 353.51389292929866 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 353.31692171728884,
            "unit": "us/iter",
            "extra": "iterations: 1980\ncpu: 353.2974191919245 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43719.708374993614,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43718.889312497566 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43717.89031250728,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43716.77662500062 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 971.7201824509565,
            "unit": "us/iter",
            "extra": "iterations: 718\ncpu: 971.6954192200651 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 895.4132155614453,
            "unit": "us/iter",
            "extra": "iterations: 784\ncpu: 895.3788443877105 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 756.9241137594283,
            "unit": "us/iter",
            "extra": "iterations: 923\ncpu: 756.8881939328448 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4503.275509676079,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4503.171058064665 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.15395935044673,
            "unit": "us/iter",
            "extra": "iterations: 9053\ncpu: 77.1499787915618 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 139.50540928767535,
            "unit": "us/iter",
            "extra": "iterations: 5082\ncpu: 139.49998681621668 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2704.356574711612,
            "unit": "us/iter",
            "extra": "iterations: 261\ncpu: 2704.236697318056 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1069.0713734754254,
            "unit": "us/iter",
            "extra": "iterations: 656\ncpu: 1069.065262195098 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 77.61603916562117,
            "unit": "us/iter",
            "extra": "iterations: 9013\ncpu: 77.6138474425868 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 140.50930567412303,
            "unit": "us/iter",
            "extra": "iterations: 4917\ncpu: 140.5043603823461 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 255.06932630052736,
            "unit": "us/iter",
            "extra": "iterations: 2749\ncpu: 255.0578537650076 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 368.0814152946416,
            "unit": "us/iter",
            "extra": "iterations: 1883\ncpu: 368.06849442379547 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4166.270240964504,
            "unit": "us/iter",
            "extra": "iterations: 166\ncpu: 4166.158283132712 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 996.7877837833648,
            "unit": "us/iter",
            "extra": "iterations: 703\ncpu: 996.7297795162899 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23462.07766666642,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23459.669099999777 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22563.190419356444,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22562.253967743298 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92528.72937503298,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92524.35762500255 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87785.22475000727,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87783.60937499485 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90647.39512501773,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90643.04837500004 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183345.90199992817,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183334.57675001342 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331580.96650004154,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331575.8795000079 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17456.494900000052,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17455.78532500076 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48154.857000008626,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48153.08186666698 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98902.77442855222,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98901.40157143281 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382286.49100005894,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382282.15500001283 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116890.68466663836,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116888.81516666546 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387753.0539998588,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387738.02500000445 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127025.22380004665,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127018.16860000009 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297582.9350000367,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297570.50550000486 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297299.27749986015,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297297.48650001397 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "50522e0ded8eefead310ba9c99513bd01751c7d6",
          "message": "fix: Prevent Out-of-Bounds read in PVE (#57)",
          "timestamp": "2025-10-27T08:13:03-07:00",
          "tree_id": "c54d31a69486f2e1673f2fb747f0cf27aaef3e32",
          "url": "https://github.com/coinbase/cb-mpc/commit/50522e0ded8eefead310ba9c99513bd01751c7d6"
        },
        "date": 1761580219523,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1254.522899461608,
            "unit": "us/iter",
            "extra": "iterations: 557\ncpu: 1254.4652082585278 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1243.99488256254,
            "unit": "us/iter",
            "extra": "iterations: 562\ncpu: 1243.923240213523 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1613.9089280744222,
            "unit": "us/iter",
            "extra": "iterations: 431\ncpu: 1613.8032320185619 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1612.01576223752,
            "unit": "us/iter",
            "extra": "iterations: 429\ncpu: 1611.8065151515152 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3809.0060111105436,
            "unit": "us/iter",
            "extra": "iterations: 180\ncpu: 3808.8442777777777 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3916.6031833335383,
            "unit": "us/iter",
            "extra": "iterations: 180\ncpu: 3916.303272222225 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12030.160295081096,
            "unit": "us/iter",
            "extra": "iterations: 61\ncpu: 12029.408393442629 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12090.821767860203,
            "unit": "us/iter",
            "extra": "iterations: 56\ncpu: 12089.287053571421 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1482.0645075267612,
            "unit": "us/iter",
            "extra": "iterations: 465\ncpu: 1482.0271311827973 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 5880.7036722700705,
            "unit": "us/iter",
            "extra": "iterations: 119\ncpu: 5880.453126050424 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2213.04833546285,
            "unit": "us/iter",
            "extra": "iterations: 313\ncpu: 2212.949674121409 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 13939.365359997282,
            "unit": "us/iter",
            "extra": "iterations: 50\ncpu: 13938.844100000018 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5471.041789061104,
            "unit": "us/iter",
            "extra": "iterations: 128\ncpu: 5470.6400234375005 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 46085.47266666392,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 46081.45319999994 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 27397.853279999254,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 27395.479639999965 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 258460.97433327488,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 258440.8673333331 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.43009699264835366,
            "unit": "us/iter",
            "extra": "iterations: 1628742\ncpu: 0.4300504008615214 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 8822.976620255264,
            "unit": "us/iter",
            "extra": "iterations: 79\ncpu: 8821.30915189877 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 8395.109867470605,
            "unit": "us/iter",
            "extra": "iterations: 83\ncpu: 8394.50649397593 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 30859.79352173403,
            "unit": "us/iter",
            "extra": "iterations: 23\ncpu: 30859.165739130698 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 1.7272156168873318,
            "unit": "us/iter",
            "extra": "iterations: 405228\ncpu: 1.7271440941889464 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 328.47941525422874,
            "unit": "us/iter",
            "extra": "iterations: 2124\ncpu: 328.4572923728806 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 32636.153142859606,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 32633.58133333346 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 32211.320272722336,
            "unit": "us/iter",
            "extra": "iterations: 22\ncpu: 32206.226590908864 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.48043223175073335,
            "unit": "us/iter",
            "extra": "iterations: 1460293\ncpu: 0.4803756554335388 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 658.3106829728666,
            "unit": "us/iter",
            "extra": "iterations: 1063\ncpu: 658.2291947318805 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 67098.06269998352,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 67091.92739999991 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 116862.45883333868,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116850.65866666852 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 117208.04399999452,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 117197.52633333276 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.4347719335899209,
            "unit": "us/iter",
            "extra": "iterations: 1602770\ncpu: 0.4347218340747596 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.435010299533657,
            "unit": "us/iter",
            "extra": "iterations: 1610170\ncpu: 0.4349662818211739 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 5.094831605403509,
            "unit": "us/iter",
            "extra": "iterations: 133686\ncpu: 5.094481628592371 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 6.239453870000489,
            "unit": "us/iter",
            "extra": "iterations: 100000\ncpu: 6.238662769999905 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.817317660000754,
            "unit": "us/iter",
            "extra": "iterations: 100000\ncpu: 5.816640449999966 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 4.442914409414642,
            "unit": "us/iter",
            "extra": "iterations: 127035\ncpu: 4.442454048097007 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 18974.927729729912,
            "unit": "us/iter",
            "extra": "iterations: 37\ncpu: 18973.427756756602 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 19000.923783784634,
            "unit": "us/iter",
            "extra": "iterations: 37\ncpu: 18998.947027026785 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5191728979721753,
            "unit": "us/iter",
            "extra": "iterations: 1348888\ncpu: 0.5191439578378723 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.5196157745189236,
            "unit": "us/iter",
            "extra": "iterations: 1345106\ncpu: 0.519563385339138 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 330.2572920605193,
            "unit": "us/iter",
            "extra": "iterations: 2116\ncpu: 330.23477362948597 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 330.5571708352142,
            "unit": "us/iter",
            "extra": "iterations: 2119\ncpu: 330.51635630014295 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 40036.23494118609,
            "unit": "us/iter",
            "extra": "iterations: 17\ncpu: 40031.14276470315 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 40054.75723528542,
            "unit": "us/iter",
            "extra": "iterations: 17\ncpu: 40053.475647057974 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 924.4873771351623,
            "unit": "us/iter",
            "extra": "iterations: 761\ncpu: 924.3818120893852 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 917.7253001310384,
            "unit": "us/iter",
            "extra": "iterations: 763\ncpu: 917.6075570118363 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 781.5865050620882,
            "unit": "us/iter",
            "extra": "iterations: 889\ncpu: 781.5032238469952 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4261.742274390998,
            "unit": "us/iter",
            "extra": "iterations: 164\ncpu: 4261.315871951311 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 79.1167806889006,
            "unit": "us/iter",
            "extra": "iterations: 8855\ncpu: 79.1085016374922 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 138.73679560351604,
            "unit": "us/iter",
            "extra": "iterations: 5186\ncpu: 138.71696934053205 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2612.083981343451,
            "unit": "us/iter",
            "extra": "iterations: 268\ncpu: 2611.736880597057 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1104.145321766797,
            "unit": "us/iter",
            "extra": "iterations: 634\ncpu: 1104.0554605678187 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 79.8418319798671,
            "unit": "us/iter",
            "extra": "iterations: 8743\ncpu: 79.83739700332009 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 142.71001972064457,
            "unit": "us/iter",
            "extra": "iterations: 4868\ncpu: 142.69762612982922 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 252.66887059241003,
            "unit": "us/iter",
            "extra": "iterations: 2751\ncpu: 252.644425663399 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 359.77139782717006,
            "unit": "us/iter",
            "extra": "iterations: 1933\ncpu: 359.7237904810976 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4136.010976191344,
            "unit": "us/iter",
            "extra": "iterations: 168\ncpu: 4135.981000000164 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1025.0129546786454,
            "unit": "us/iter",
            "extra": "iterations: 684\ncpu: 1024.8830321637936 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 21198.024787874157,
            "unit": "us/iter",
            "extra": "iterations: 33\ncpu: 21195.95275757485 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 20417.17747058957,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20416.07347058683 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 85759.08237497743,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 85749.03575000548 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 81371.55362499016,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 81362.10224999729 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 82086.59087500791,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 82081.12637500165 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 167575.54175001133,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 167561.83050000572 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 299912.4294999547,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 299893.61099998746 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 16117.167953494614,
            "unit": "us/iter",
            "extra": "iterations: 43\ncpu: 16115.63413953501 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 43577.77875000579,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43572.014437497586 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 90018.51312501685,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90007.30700000048 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 345760.4150000861,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 345702.6929999927 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 107988.3007142988,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 107972.64185714538 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 350056.4004998523,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 350027.61100000155 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 116944.92500002222,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116935.05150000761 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 267724.5299999716,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 267715.05766667286 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 269253.37633338134,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 269237.84533333144 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3aced93df47d96b405b84308252e4df314e68f6b",
          "message": "feat: Implement RFC 5869 HKDF and RFC 9180 DHKEM(P-256) (#58)\n\n- Add HKDF-Extract and HKDF-Expand functions per RFC 5869\n- Upgrade KEM-DEM to use HKDF for AES-GCM-256 key derivation\n- Implement RFC 9180 DHKEM(P-256, HKDF-SHA256) with labeled extract/expand\n- Add HPKE test vectors for P-256 KEM validation\n- Fix RSA OAEP label memory management to prevent invalid-free crashes",
          "timestamp": "2025-10-28T08:46:35-07:00",
          "tree_id": "8242d875446e59331df000a6293ab53d0602e49d",
          "url": "https://github.com/coinbase/cb-mpc/commit/3aced93df47d96b405b84308252e4df314e68f6b"
        },
        "date": 1761668681931,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1340.0387667308719,
            "unit": "us/iter",
            "extra": "iterations: 523\ncpu: 1339.9860630975145 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1245.3264619467616,
            "unit": "us/iter",
            "extra": "iterations: 565\ncpu: 1245.278336283186 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1693.8697675545034,
            "unit": "us/iter",
            "extra": "iterations: 413\ncpu: 1693.7064527845043 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1590.6810563066,
            "unit": "us/iter",
            "extra": "iterations: 444\ncpu: 1590.4414977477475 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3913.907083331954,
            "unit": "us/iter",
            "extra": "iterations: 180\ncpu: 3913.5754555555563 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3890.416205553669,
            "unit": "us/iter",
            "extra": "iterations: 180\ncpu: 3890.280533333332 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 11787.686210522097,
            "unit": "us/iter",
            "extra": "iterations: 57\ncpu: 11786.871578947377 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12138.466508469903,
            "unit": "us/iter",
            "extra": "iterations: 59\ncpu: 12135.824118644072 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1453.9678464724796,
            "unit": "us/iter",
            "extra": "iterations: 482\ncpu: 1453.7749190871368 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6208.832938050645,
            "unit": "us/iter",
            "extra": "iterations: 113\ncpu: 6208.231646017686 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2238.0933817038213,
            "unit": "us/iter",
            "extra": "iterations: 317\ncpu: 2237.892135646689 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14742.370291666399,
            "unit": "us/iter",
            "extra": "iterations: 48\ncpu: 14741.020937499998 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5440.387951613312,
            "unit": "us/iter",
            "extra": "iterations: 124\ncpu: 5439.714967741928 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48759.0859285904,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48758.93764285712 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28460.86207999178,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28458.679800000013 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 273615.80866666674,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 273603.92500000034 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.751432709117245,
            "unit": "us/iter",
            "extra": "iterations: 929539\ncpu: 0.7513686009946908 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9760.546563381762,
            "unit": "us/iter",
            "extra": "iterations: 71\ncpu: 9759.615197183124 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9303.63307999869,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9303.081479999946 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33370.11733332301,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33367.59876190429 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.994683663220082,
            "unit": "us/iter",
            "extra": "iterations: 233969\ncpu: 2.994250336583063 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 351.6815864320815,
            "unit": "us/iter",
            "extra": "iterations: 1990\ncpu: 351.67674020100316 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35225.216399999226,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35222.40575000026 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35599.98339999311,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35595.9916499998 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8370218265103764,
            "unit": "us/iter",
            "extra": "iterations: 837422\ncpu: 0.8369791801505244 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 704.7969334002574,
            "unit": "us/iter",
            "extra": "iterations: 991\ncpu: 704.7807679112217 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 74118.62411112856,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 74113.5948888901 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129747.00539998594,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129739.0452000002 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129568.14919998578,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129563.47179999738 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7544558120498102,
            "unit": "us/iter",
            "extra": "iterations: 926033\ncpu: 0.7544092586333316 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7557452306162366,
            "unit": "us/iter",
            "extra": "iterations: 924805\ncpu: 0.7556888284557358 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 5.960147257377589,
            "unit": "us/iter",
            "extra": "iterations: 94508\ncpu: 5.959882380327587 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 5.560596162565696,
            "unit": "us/iter",
            "extra": "iterations: 134569\ncpu: 5.560296531890631 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 6.163555384554427,
            "unit": "us/iter",
            "extra": "iterations: 124755\ncpu: 6.163244671556104 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 5.780365784525607,
            "unit": "us/iter",
            "extra": "iterations: 116421\ncpu: 5.780030948024783 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20458.55205883259,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20456.43876470602 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20461.525352950903,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20459.219264705887 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.9127146060308476,
            "unit": "us/iter",
            "extra": "iterations: 775125\ncpu: 0.9125946150620612 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.9033132225660107,
            "unit": "us/iter",
            "extra": "iterations: 775621\ncpu: 0.9032704916447827 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.7637891535411,
            "unit": "us/iter",
            "extra": "iterations: 1973\ncpu: 353.74086872783096 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 355.09106564882535,
            "unit": "us/iter",
            "extra": "iterations: 1965\ncpu: 355.0606422391882 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 44104.78175000776,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 44102.740562500745 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 44101.291749996104,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 44098.34737500162 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 983.5170929894675,
            "unit": "us/iter",
            "extra": "iterations: 699\ncpu: 983.485781115846 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 911.4480413437008,
            "unit": "us/iter",
            "extra": "iterations: 774\ncpu: 911.3998811369083 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 771.170169603982,
            "unit": "us/iter",
            "extra": "iterations: 908\ncpu: 771.1155638767 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4505.0046967727185,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4504.583980645205 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.63527362355025,
            "unit": "us/iter",
            "extra": "iterations: 9027\ncpu: 77.63196864960497 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 137.11375190312643,
            "unit": "us/iter",
            "extra": "iterations: 5123\ncpu: 137.1070398204104 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2715.5058410861143,
            "unit": "us/iter",
            "extra": "iterations: 258\ncpu: 2715.3361240310414 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1080.3234968649995,
            "unit": "us/iter",
            "extra": "iterations: 638\ncpu: 1080.2944498433033 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.20730093164356,
            "unit": "us/iter",
            "extra": "iterations: 8909\ncpu: 78.20211146031855 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 144.72691603369194,
            "unit": "us/iter",
            "extra": "iterations: 4871\ncpu: 144.71769513445975 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 255.9837739098602,
            "unit": "us/iter",
            "extra": "iterations: 2729\ncpu: 255.96224807622139 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 369.1689417371532,
            "unit": "us/iter",
            "extra": "iterations: 1888\ncpu: 369.1477028601608 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4175.103532933229,
            "unit": "us/iter",
            "extra": "iterations: 167\ncpu: 4174.91237724566 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1002.0283333331012,
            "unit": "us/iter",
            "extra": "iterations: 693\ncpu: 1001.9769696970042 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23486.65896667323,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23484.82220000013 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22639.47635483712,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22636.198870968878 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 93642.49724995943,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 93636.07762499982 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87893.77775002549,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87887.28437500026 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90719.62537495892,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90708.22324999739 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 185004.078750012,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 184978.8855000014 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331830.52399999724,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331796.8730000018 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17607.94132500223,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17606.60755000032 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48764.06000000013,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48758.67420000001 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 99623.39200001225,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99611.9565714285 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382554.55749981594,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382533.1829999925 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 118226.53433334078,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 118216.68166666654 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387356.4885000178,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387298.4180000003 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127779.35879994402,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127769.64859999678 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297130.2944999934,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297093.38349999825 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 298022.64099998865,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297994.1950000011 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d2a3b9b38f17b1fe41c3923e0a10d956adfdeffc",
          "message": "chore: Enhance protocol validation and link to specs (#60)\n\nThis commit strengthens security checks in PVE and DKG protocols and adds traceability by linking KEM/DEM functions to the `basic-primitives-spec`.\n\n* PVE: Adds explicit point-on-curve checks in `pve_ac.cpp` and `pve_batch.cpp` to prevent invalid-curve attacks.\n* DKG: Adds a public key reconstruction check in `ec_dkg.cpp` to verify the new shares match the original group key.\n* PVE Batch: Validates the DRBG seed length and refactors RO hashing to use the generic `bitlen(SEC_P_COM)` instead of a hardcoded `bitlen128()`.\n* PKI: Adds `@specs` tags to `seal`, `open`, `encapsulate`, and `decapsulate` in `base_pki.h` and renames `pkR` to `pub_key` for clarity.",
          "timestamp": "2025-11-04T09:19:52-08:00",
          "tree_id": "70c88dc37f8ab1f777ee770ea4b6932f08052d64",
          "url": "https://github.com/coinbase/cb-mpc/commit/d2a3b9b38f17b1fe41c3923e0a10d956adfdeffc"
        },
        "date": 1762279058115,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1336.1192911877015,
            "unit": "us/iter",
            "extra": "iterations: 522\ncpu: 1336.0192413793106 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1222.3514293283883,
            "unit": "us/iter",
            "extra": "iterations: 566\ncpu: 1222.296807420495 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1672.7330717705202,
            "unit": "us/iter",
            "extra": "iterations: 418\ncpu: 1672.6820645933024 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1594.3591964285376,
            "unit": "us/iter",
            "extra": "iterations: 448\ncpu: 1594.2491183035713 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3923.3127303371502,
            "unit": "us/iter",
            "extra": "iterations: 178\ncpu: 3923.080808988765 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3850.66303846003,
            "unit": "us/iter",
            "extra": "iterations: 182\ncpu: 3850.431857142859 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 11447.061369234198,
            "unit": "us/iter",
            "extra": "iterations: 65\ncpu: 11446.44598461538 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 11829.971482758741,
            "unit": "us/iter",
            "extra": "iterations: 58\ncpu: 11829.336879310345 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1461.7790167015269,
            "unit": "us/iter",
            "extra": "iterations: 479\ncpu: 1461.7150125260946 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6147.158359649358,
            "unit": "us/iter",
            "extra": "iterations: 114\ncpu: 6146.562833333332 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2248.2574501599515,
            "unit": "us/iter",
            "extra": "iterations: 311\ncpu: 2248.1575723472642 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14628.048937500656,
            "unit": "us/iter",
            "extra": "iterations: 48\ncpu: 14627.069062499999 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5498.0267086612575,
            "unit": "us/iter",
            "extra": "iterations: 127\ncpu: 5497.935055118101 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48344.480928595396,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48341.78685714287 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 27620.60319999364,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 27619.355680000055 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 270350.6716666198,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 270329.3686666666 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.7579040210591994,
            "unit": "us/iter",
            "extra": "iterations: 926547\ncpu: 0.7578307587202816 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9756.755888885335,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9756.074097222208 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9259.610720000637,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9258.591439999956 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33307.89561903744,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33305.08390476202 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.985002149813614,
            "unit": "us/iter",
            "extra": "iterations: 234439\ncpu: 2.984723770362446 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 351.65877889450724,
            "unit": "us/iter",
            "extra": "iterations: 1990\ncpu: 351.617716582919 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35127.01365000339,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35125.82804999979 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35577.03019998826,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35575.57134999953 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8646980817238076,
            "unit": "us/iter",
            "extra": "iterations: 813230\ncpu: 0.8646290852526265 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 705.198648185226,
            "unit": "us/iter",
            "extra": "iterations: 992\ncpu: 705.1539233871101 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73682.16577778084,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73679.28988888807 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129488.21800000589,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129481.75820000074 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129705.19000000422,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129693.20039999843 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7702902330466324,
            "unit": "us/iter",
            "extra": "iterations: 907929\ncpu: 0.7702409847025294 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7695262858968596,
            "unit": "us/iter",
            "extra": "iterations: 910279\ncpu: 0.7694988833094069 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 5.07439745039622,
            "unit": "us/iter",
            "extra": "iterations: 107860\ncpu: 5.073781494529732 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 6.308615053981823,
            "unit": "us/iter",
            "extra": "iterations: 119118\ncpu: 6.308333190617744 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.654373813195444,
            "unit": "us/iter",
            "extra": "iterations: 99111\ncpu: 5.654018676029673 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 6.843408858313656,
            "unit": "us/iter",
            "extra": "iterations: 111782\ncpu: 6.842989980497734 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20468.672382361652,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20467.196058823047 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20468.186617643583,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20467.272117647226 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.9074234301244061,
            "unit": "us/iter",
            "extra": "iterations: 773039\ncpu: 0.9073564490278092 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.9088958437516863,
            "unit": "us/iter",
            "extra": "iterations: 773895\ncpu: 0.9088649429185971 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.5045960565648,
            "unit": "us/iter",
            "extra": "iterations: 1978\ncpu: 353.4902158746159 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 354.1727043963041,
            "unit": "us/iter",
            "extra": "iterations: 1979\ncpu: 354.1624578069628 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43820.30912501023,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43817.87800000225 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43874.556874982314,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43871.25293749961 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 982.4676610410746,
            "unit": "us/iter",
            "extra": "iterations: 711\ncpu: 982.3875850914079 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 903.7600039162536,
            "unit": "us/iter",
            "extra": "iterations: 766\ncpu: 903.7012624020607 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 766.0636772425974,
            "unit": "us/iter",
            "extra": "iterations: 914\ncpu: 765.9470568927778 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4444.096426749447,
            "unit": "us/iter",
            "extra": "iterations: 157\ncpu: 4443.893006369707 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.60309263156013,
            "unit": "us/iter",
            "extra": "iterations: 9025\ncpu: 77.59225019390593 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 138.93221367855915,
            "unit": "us/iter",
            "extra": "iterations: 5059\ncpu: 138.9261102984725 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2699.2404769229183,
            "unit": "us/iter",
            "extra": "iterations: 260\ncpu: 2699.0989307692485 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1073.8431850694842,
            "unit": "us/iter",
            "extra": "iterations: 643\ncpu: 1073.8165381026463 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.30225214196463,
            "unit": "us/iter",
            "extra": "iterations: 8987\ncpu: 78.29929442528326 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 142.84516686974192,
            "unit": "us/iter",
            "extra": "iterations: 4926\ncpu: 142.83717255379116 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 256.10076464128474,
            "unit": "us/iter",
            "extra": "iterations: 2732\ncpu: 256.08875951683143 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 368.7662133403833,
            "unit": "us/iter",
            "extra": "iterations: 1889\ncpu: 368.74678083642254 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4208.506317365369,
            "unit": "us/iter",
            "extra": "iterations: 167\ncpu: 4208.2537844309145 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1001.0366752139091,
            "unit": "us/iter",
            "extra": "iterations: 702\ncpu: 1000.9401011395825 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23461.36290000989,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23458.71739999931 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22572.336741925556,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22570.303870967593 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92567.67737497285,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92562.08387500209 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87755.33049998785,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87749.99487499712 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90558.58262496485,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90555.20875000411 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183760.42049999343,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183753.50875000152 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331566.78049999755,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331551.5299999845 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17482.73462500265,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17482.043699999394 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48143.54820000517,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48141.31466666822 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 102980.95785713356,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 102974.81771427944 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382057.8044999365,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382049.74949999835 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 117161.16249999688,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 117146.35799999465 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387040.20449995366,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387019.58200002194 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127151.3208000215,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127144.84819999826 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297643.6335000017,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297635.2390000159 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297964.3195001245,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297938.2629999918 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "33f98c9658d4b48463eba7b3e8dd06ffe5a8f8ee",
          "message": "feat: Add constant-time curve operations and enhancements (#68)\n\nThis commit introduces constant-time elliptic curve operations and related improvements to the cryptographic primitives:\n\n- Add ct_add_support enum and consttime_point_add_scope for managing constant-time point addition capabilities across different curve backends\n- Implement weighted_sum() for secure multi-scalar multiplication\n- Replace extended_ec_mul_add_ct with ecc_point_t::weighted_sum for consistency\n- Add ct_add_support() implementation for Ed25519 (full support)\n- Enhance Paillier with rand_N_star() for sampling Z_N^*\n- Refactor ZK utilities: rename get_13_bits to get_log_alpha_bits and introduce uint_mem_array_t template for safer bit operations\n- Update curve_msg_to_bn usage in ECDSA 2-party implementation",
          "timestamp": "2025-12-04T09:46:31-08:00",
          "tree_id": "b2e208717ed56ef7a5e1f1788c6a10e92e506fe5",
          "url": "https://github.com/coinbase/cb-mpc/commit/33f98c9658d4b48463eba7b3e8dd06ffe5a8f8ee"
        },
        "date": 1764872748810,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1351.88173804935,
            "unit": "us/iter",
            "extra": "iterations: 523\ncpu: 1351.6319101338433 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1233.0704738737418,
            "unit": "us/iter",
            "extra": "iterations: 555\ncpu: 1232.9584738738738 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1701.778415048404,
            "unit": "us/iter",
            "extra": "iterations: 412\ncpu: 1701.4590072815536 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1595.3468260866875,
            "unit": "us/iter",
            "extra": "iterations: 437\ncpu: 1595.0887917620141 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3907.8611292141204,
            "unit": "us/iter",
            "extra": "iterations: 178\ncpu: 3907.2752977528066 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3794.9286043955335,
            "unit": "us/iter",
            "extra": "iterations: 182\ncpu: 3794.755203296701 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 11886.74901754495,
            "unit": "us/iter",
            "extra": "iterations: 57\ncpu: 11885.960491228067 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12097.43796721341,
            "unit": "us/iter",
            "extra": "iterations: 61\ncpu: 12096.535229508201 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1493.9736830836982,
            "unit": "us/iter",
            "extra": "iterations: 467\ncpu: 1493.7527880085654 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6190.641070796006,
            "unit": "us/iter",
            "extra": "iterations: 113\ncpu: 6189.473716814157 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2243.863858064933,
            "unit": "us/iter",
            "extra": "iterations: 310\ncpu: 2243.5628741935466 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14711.764416664626,
            "unit": "us/iter",
            "extra": "iterations: 48\ncpu: 14710.11529166666 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5721.0730480001075,
            "unit": "us/iter",
            "extra": "iterations: 125\ncpu: 5720.800832000009 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48807.80757144163,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48801.78000000004 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28351.520599999276,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28350.21380000001 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 273211.41799999774,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 273180.72066666704 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.7527366051621468,
            "unit": "us/iter",
            "extra": "iterations: 930937\ncpu: 0.7527176135442047 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9773.123083334667,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9771.26626388891 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9260.440840001442,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9259.563479999997 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33395.35271428368,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33391.10533333329 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.9927296974045854,
            "unit": "us/iter",
            "extra": "iterations: 234108\ncpu: 2.9923391468894933 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 352.2576251889496,
            "unit": "us/iter",
            "extra": "iterations: 1985\ncpu: 352.2183677581818 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35303.424200003516,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35297.64415000045 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35619.94660001346,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35616.304350000406 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8468403802024079,
            "unit": "us/iter",
            "extra": "iterations: 819773\ncpu: 0.8467048134056643 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 710.8449959717485,
            "unit": "us/iter",
            "extra": "iterations: 993\ncpu: 710.8073927492705 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73709.81400001458,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73702.33066666604 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129933.42740001026,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129920.65340000068 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129716.71659997808,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129702.4255999986 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.753977033952628,
            "unit": "us/iter",
            "extra": "iterations: 929938\ncpu: 0.753928557602768 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7535308050282499,
            "unit": "us/iter",
            "extra": "iterations: 928079\ncpu: 0.7534683728432598 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 6.327332509270658,
            "unit": "us/iter",
            "extra": "iterations: 112451\ncpu: 6.326911321375547 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 5.315023683609325,
            "unit": "us/iter",
            "extra": "iterations: 131610\ncpu: 5.314843332573659 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 6.152828666716886,
            "unit": "us/iter",
            "extra": "iterations: 119037\ncpu: 6.152332014415713 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 5.693847062754375,
            "unit": "us/iter",
            "extra": "iterations: 101728\ncpu: 5.6935765374330325 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20485.57541175957,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20484.725999999817 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20460.792647059752,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20457.7866176466 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.8979687473169963,
            "unit": "us/iter",
            "extra": "iterations: 780253\ncpu: 0.8978734769363188 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.8968488145457599,
            "unit": "us/iter",
            "extra": "iterations: 780882\ncpu: 0.8967334923842533 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 354.52996661609035,
            "unit": "us/iter",
            "extra": "iterations: 1977\ncpu: 354.49812392514605 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 354.7314429225489,
            "unit": "us/iter",
            "extra": "iterations: 1971\ncpu: 354.6759989852862 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43965.55887498721,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43961.30987500158 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43981.02356250888,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43977.41174999936 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 997.019508450892,
            "unit": "us/iter",
            "extra": "iterations: 710\ncpu: 996.9540309859447 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 902.3185057615169,
            "unit": "us/iter",
            "extra": "iterations: 781\ncpu: 902.3017464788475 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 785.081816760103,
            "unit": "us/iter",
            "extra": "iterations: 895\ncpu: 785.0658826815845 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4476.470929486636,
            "unit": "us/iter",
            "extra": "iterations: 156\ncpu: 4476.237923076937 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 79.35150980393672,
            "unit": "us/iter",
            "extra": "iterations: 8874\ncpu: 79.34714672076133 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 141.0573353963514,
            "unit": "us/iter",
            "extra": "iterations: 5009\ncpu: 141.04904212417847 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2713.849167314236,
            "unit": "us/iter",
            "extra": "iterations: 257\ncpu: 2713.645451361892 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1101.671877550932,
            "unit": "us/iter",
            "extra": "iterations: 637\ncpu: 1101.5599215070602 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 81.46651777401586,
            "unit": "us/iter",
            "extra": "iterations: 8805\ncpu: 81.45836604202293 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 145.2331624322926,
            "unit": "us/iter",
            "extra": "iterations: 4802\ncpu: 145.21431007913503 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 259.4621994069451,
            "unit": "us/iter",
            "extra": "iterations: 2698\ncpu: 259.44756115642366 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 375.83917737642906,
            "unit": "us/iter",
            "extra": "iterations: 1883\ncpu: 375.81862612849744 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 5871.9945948269005,
            "unit": "us/iter",
            "extra": "iterations: 116\ncpu: 5871.61008620726 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1019.3900583088673,
            "unit": "us/iter",
            "extra": "iterations: 686\ncpu: 1019.2773935860009 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23462.78820000407,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23458.70260000045 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22625.380290323406,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22623.070741936375 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92492.57350001017,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92487.66449999834 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 88116.74212500975,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 88110.5931250019 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90722.67437494475,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90719.2761250002 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 184041.13924998455,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 184026.32850001054 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 332142.19999990746,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 332129.4320000163 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17522.45174999416,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17521.551699999804 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48406.76786667852,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48402.66200000087 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 99749.78871429942,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99737.09271428431 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 384533.9049998984,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 384492.82450000057 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 117841.94966662653,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 117828.85883332975 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387548.5050000407,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387504.4889999799 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 128010.81039997372,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127996.77179999661 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 296879.1710000005,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 296857.7314999834 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 298778.6329999835,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 298745.06750002183 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6493b1df0ce2622bde41eeebead94a91926c964e",
          "message": "fix: Correct benchmark function references, entropy seeds (#72)\n\n- Fix BENCHMARK() macros to reference correct functions (BM_HMAC_SHA256, BM_AES_GCM_128, BM_AES_GCM_256) instead of wrong ones\n- Fix typo: BM_AEC_GCM -> BM_AES_GCM\n- Add benchmark::DoNotOptimize() to prevent compiler from optimizing out hash/encryption results\n- Use proper DRBG seeds with sufficient entropy (16 bytes) instead of short \"test\" string that doesn't meet SEC_P_COM requirement\n- Adjust benchmark input ranges for more meaningful measurements",
          "timestamp": "2025-12-11T17:35:43-08:00",
          "tree_id": "6e499c524dbf2e11241e3493897fa826b8e77a71",
          "url": "https://github.com/coinbase/cb-mpc/commit/6493b1df0ce2622bde41eeebead94a91926c964e"
        },
        "date": 1765505736522,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1333.134708014775,
            "unit": "us/iter",
            "extra": "iterations: 524\ncpu: 1332.9615496183208 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1230.110150613344,
            "unit": "us/iter",
            "extra": "iterations: 571\ncpu: 1229.9685499124348 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1681.1462966498682,
            "unit": "us/iter",
            "extra": "iterations: 418\ncpu: 1680.953444976077 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1583.4769886113006,
            "unit": "us/iter",
            "extra": "iterations: 439\ncpu: 1583.3185489749428 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3831.4654058815318,
            "unit": "us/iter",
            "extra": "iterations: 170\ncpu: 3831.0050529411783 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3809.1064699456883,
            "unit": "us/iter",
            "extra": "iterations: 183\ncpu: 3808.6616939890714 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 11670.762677421144,
            "unit": "us/iter",
            "extra": "iterations: 62\ncpu: 11669.476338709683 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 11709.944315785642,
            "unit": "us/iter",
            "extra": "iterations: 57\ncpu: 11708.596333333338 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1454.4257316554865,
            "unit": "us/iter",
            "extra": "iterations: 477\ncpu: 1454.330979035639 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6181.0425663720025,
            "unit": "us/iter",
            "extra": "iterations: 113\ncpu: 6180.538592920351 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2253.2437170423564,
            "unit": "us/iter",
            "extra": "iterations: 311\ncpu: 2253.112739549839 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14703.29795745087,
            "unit": "us/iter",
            "extra": "iterations: 47\ncpu: 14702.3135744681 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5648.341406505666,
            "unit": "us/iter",
            "extra": "iterations: 123\ncpu: 5647.741536585367 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48738.587214269755,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48734.54292857142 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28261.119039998444,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28260.046559999948 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 272759.32633331954,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 272745.6780000003 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.7654690448385812,
            "unit": "us/iter",
            "extra": "iterations: 899010\ncpu: 0.7654449817020941 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9764.113013893115,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9764.002083333364 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9234.193293335313,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9233.757853333296 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33346.375047607406,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33344.85161904764 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 3.0245613283003396,
            "unit": "us/iter",
            "extra": "iterations: 230008\ncpu: 3.024336179611156 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 350.88702511317433,
            "unit": "us/iter",
            "extra": "iterations: 1991\ncpu: 350.8718864892049 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35110.26394999135,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35107.81370000018 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35577.24089998828,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35576.16085000035 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8421363425627948,
            "unit": "us/iter",
            "extra": "iterations: 830423\ncpu: 0.8421023984162042 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 706.0261846622361,
            "unit": "us/iter",
            "extra": "iterations: 991\ncpu: 705.9999303733522 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73435.05588889659,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73431.47311111251 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129532.46619999847,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129525.86960000191 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129571.51659993544,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129560.71620000103 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7968617885913629,
            "unit": "us/iter",
            "extra": "iterations: 909129\ncpu: 0.7968479577705818 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7726227860815056,
            "unit": "us/iter",
            "extra": "iterations: 910038\ncpu: 0.7725665994167307 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 6.664215789858275,
            "unit": "us/iter",
            "extra": "iterations: 110172\ncpu: 6.663715690012067 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 5.540244073880448,
            "unit": "us/iter",
            "extra": "iterations: 122635\ncpu: 5.5400102662370845 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 6.128474820002339,
            "unit": "us/iter",
            "extra": "iterations: 100000\ncpu: 6.128279020000207 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 6.102130879506032,
            "unit": "us/iter",
            "extra": "iterations: 114678\ncpu: 6.1021733113588015 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20466.15988235638,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20465.617647058774 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20472.788235298034,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20471.532500000012 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.914477808892257,
            "unit": "us/iter",
            "extra": "iterations: 758119\ncpu: 0.9144550881853929 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.9198465839118221,
            "unit": "us/iter",
            "extra": "iterations: 762495\ncpu: 0.9198236316303514 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.3579696664413,
            "unit": "us/iter",
            "extra": "iterations: 1978\ncpu: 353.3466223458082 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 354.94614611883026,
            "unit": "us/iter",
            "extra": "iterations: 1971\ncpu: 354.9423084728568 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43743.38549999379,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43741.71899999979 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43746.14418750866,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43745.36975000254 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 977.5263165966777,
            "unit": "us/iter",
            "extra": "iterations: 717\ncpu: 977.4497810320124 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 900.9420654685284,
            "unit": "us/iter",
            "extra": "iterations: 779\ncpu: 900.9419794608602 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 770.9338832595845,
            "unit": "us/iter",
            "extra": "iterations: 908\ncpu: 770.8987632158929 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4493.9595256425655,
            "unit": "us/iter",
            "extra": "iterations: 156\ncpu: 4493.509692307585 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.81675852493188,
            "unit": "us/iter",
            "extra": "iterations: 9003\ncpu: 77.81295756969752 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 137.67587012727105,
            "unit": "us/iter",
            "extra": "iterations: 5028\ncpu: 137.665432975336 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2667.8430038612123,
            "unit": "us/iter",
            "extra": "iterations: 259\ncpu: 2667.7161312739927 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1078.467020000132,
            "unit": "us/iter",
            "extra": "iterations: 650\ncpu: 1078.4195461537995 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.44488826941901,
            "unit": "us/iter",
            "extra": "iterations: 8968\ncpu: 78.44384600802594 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 143.45920779219873,
            "unit": "us/iter",
            "extra": "iterations: 4851\ncpu: 143.4499014636064 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 256.81539555551825,
            "unit": "us/iter",
            "extra": "iterations: 2700\ncpu: 256.8041270370293 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 372.2697170912113,
            "unit": "us/iter",
            "extra": "iterations: 1884\ncpu: 372.2309527600976 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 5809.399298388393,
            "unit": "us/iter",
            "extra": "iterations: 124\ncpu: 5809.12986290303 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1001.3669728184071,
            "unit": "us/iter",
            "extra": "iterations: 699\ncpu: 1001.3084177396256 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23448.476033324067,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23447.942699999658 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22549.65664515992,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22547.97174193498 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92480.10200002455,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92473.9356250015 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87792.18037500413,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87781.43512500236 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90719.6037500171,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90714.27824999744 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183217.9357500081,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183216.01150000788 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331898.4625000212,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331876.0740000073 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17550.831225003094,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17549.46052499946 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48203.91686665364,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48200.2469333338 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98735.97614283166,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98726.2451428543 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382331.3604998475,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382303.3904999988 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116833.70816664743,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116827.1731666645 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387161.2924999681,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387136.1265000246 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 126799.54320001343,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 126787.3838000014 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 296952.6365000092,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 296900.71799998917 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297754.4914999726,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297722.7904999893 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1bc6a7de5b9004d246325a30ab9a63344ffb351e",
          "message": "chore: remove update function in TDH2 (#73)",
          "timestamp": "2025-12-12T07:59:40-08:00",
          "tree_id": "d638d2cbcb63c4b843602a8601e465a937103925",
          "url": "https://github.com/coinbase/cb-mpc/commit/1bc6a7de5b9004d246325a30ab9a63344ffb351e"
        },
        "date": 1765557543810,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1338.304906488431,
            "unit": "us/iter",
            "extra": "iterations: 524\ncpu: 1338.2855706106875 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1230.00429100521,
            "unit": "us/iter",
            "extra": "iterations: 567\ncpu: 1229.9819029982361 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1684.0497173908757,
            "unit": "us/iter",
            "extra": "iterations: 414\ncpu: 1683.9835748792273 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1584.8913101855808,
            "unit": "us/iter",
            "extra": "iterations: 432\ncpu: 1584.834513888888 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3912.088488889114,
            "unit": "us/iter",
            "extra": "iterations: 180\ncpu: 3911.942544444444 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3784.8286906083454,
            "unit": "us/iter",
            "extra": "iterations: 181\ncpu: 3784.53141436464 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 11825.354661017998,
            "unit": "us/iter",
            "extra": "iterations: 59\ncpu: 11824.565694915256 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 11857.421433334519,
            "unit": "us/iter",
            "extra": "iterations: 60\ncpu: 11856.515300000003 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1475.1689768911642,
            "unit": "us/iter",
            "extra": "iterations: 476\ncpu: 1475.0500609243688 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6182.179205353577,
            "unit": "us/iter",
            "extra": "iterations: 112\ncpu: 6181.95855357143 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2242.3125288457577,
            "unit": "us/iter",
            "extra": "iterations: 312\ncpu: 2242.133432692306 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14691.812833329246,
            "unit": "us/iter",
            "extra": "iterations: 48\ncpu: 14691.982187500007 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5674.1889440017985,
            "unit": "us/iter",
            "extra": "iterations: 125\ncpu: 5673.7815999999975 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48875.35971429965,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48874.92592857143 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 27991.095360011972,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 27989.47223999996 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 275986.5589999512,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 275984.81666666665 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.7643367074651913,
            "unit": "us/iter",
            "extra": "iterations: 917767\ncpu: 0.7643021965270029 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9765.862791665666,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9765.034972222253 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9239.202440003282,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9239.013839999947 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33306.94014283879,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33306.05714285726 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 3.0527664564258967,
            "unit": "us/iter",
            "extra": "iterations: 228467\ncpu: 3.0527361150625762 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 351.2213041264931,
            "unit": "us/iter",
            "extra": "iterations: 1963\ncpu: 351.22166632704625 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35150.9015000147,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35149.7486999996 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35616.53845001729,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35612.44005000006 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8489257369447771,
            "unit": "us/iter",
            "extra": "iterations: 819600\ncpu: 0.8488641471449326 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 704.5327323944539,
            "unit": "us/iter",
            "extra": "iterations: 994\ncpu: 704.5142102615579 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73503.93666668728,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73496.23644444453 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129608.30020001596,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129595.97320000285 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129402.6868000401,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129389.1417999987 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7703862841939183,
            "unit": "us/iter",
            "extra": "iterations: 908893\ncpu: 0.7703465226379813 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.76908175746374,
            "unit": "us/iter",
            "extra": "iterations: 910767\ncpu: 0.7690017644468816 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 5.509449847733241,
            "unit": "us/iter",
            "extra": "iterations: 126096\ncpu: 5.509117767415253 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 5.716917602750584,
            "unit": "us/iter",
            "extra": "iterations: 106739\ncpu: 5.716711070930161 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 7.854669338119843,
            "unit": "us/iter",
            "extra": "iterations: 111425\ncpu: 7.853896630020346 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 6.530764750976888,
            "unit": "us/iter",
            "extra": "iterations: 110874\ncpu: 6.5300009019246925 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20507.987705888598,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20507.677088235374 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20466.688147066365,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20465.570882352575 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.931111248162409,
            "unit": "us/iter",
            "extra": "iterations: 744246\ncpu: 0.9310607769473904 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.9291815542873733,
            "unit": "us/iter",
            "extra": "iterations: 747198\ncpu: 0.9291806522501569 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.85456853825315,
            "unit": "us/iter",
            "extra": "iterations: 1977\ncpu: 353.83110318666115 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 353.48822773274975,
            "unit": "us/iter",
            "extra": "iterations: 1976\ncpu: 353.48110374492273 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43763.28273334972,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 43758.16713333431 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43804.48500000966,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43799.02381250034 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 981.5094810124443,
            "unit": "us/iter",
            "extra": "iterations: 711\ncpu: 981.4277594936908 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 903.7586459946035,
            "unit": "us/iter",
            "extra": "iterations: 774\ncpu: 903.6186576227379 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 772.9021129386296,
            "unit": "us/iter",
            "extra": "iterations: 912\ncpu: 772.8646129386119 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4500.12439354865,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4499.491477419372 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.81757695301118,
            "unit": "us/iter",
            "extra": "iterations: 8999\ncpu: 77.81280831203038 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 140.36480559331278,
            "unit": "us/iter",
            "extra": "iterations: 5149\ncpu: 140.350633909498 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2714.7211782935196,
            "unit": "us/iter",
            "extra": "iterations: 258\ncpu: 2714.4606782945903 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1078.987361538216,
            "unit": "us/iter",
            "extra": "iterations: 650\ncpu: 1078.8905584615804 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.4129303599439,
            "unit": "us/iter",
            "extra": "iterations: 8946\ncpu: 78.40389570757802 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 142.48339099431442,
            "unit": "us/iter",
            "extra": "iterations: 4908\ncpu: 142.47841951915424 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 257.0764039027661,
            "unit": "us/iter",
            "extra": "iterations: 2716\ncpu: 257.04585162003843 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 368.5206959747282,
            "unit": "us/iter",
            "extra": "iterations: 1888\ncpu: 368.49507680084224 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 5788.856458332248,
            "unit": "us/iter",
            "extra": "iterations: 120\ncpu: 5788.188883333589 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1001.3624412607751,
            "unit": "us/iter",
            "extra": "iterations: 698\ncpu: 1001.2874541547375 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23459.79379999032,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23459.220733334027 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22543.065645154016,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22542.56477419308 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92432.4185000387,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92431.70575000193 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87855.34337499712,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87847.59712500544 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90798.65625000138,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90792.44975000477 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183396.78575000563,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183384.12250000145 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331776.4830001124,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331738.713500016 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17500.89145000402,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17498.42027500108 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48176.62046665039,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48173.099199997676 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98843.7690000085,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98835.07457142774 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 383863.185500104,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 383826.3025000117 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 117213.89433334176,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 117204.02549999184 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 388854.50200018566,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 388804.88099999866 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127119.51159999445,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127107.68459999145 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 296785.8494998836,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 296763.0130000032 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 298057.8584999876,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 298040.7704999948 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7bca8268c9338298ea949fef1258a3d6b066f47d",
          "message": "bench: Add curve check benchmark and improve benchmark practices (#74)",
          "timestamp": "2025-12-12T09:56:25-08:00",
          "tree_id": "fbacef40e1c997af50a3aaceb751fe976a8af082",
          "url": "https://github.com/coinbase/cb-mpc/commit/7bca8268c9338298ea949fef1258a3d6b066f47d"
        },
        "date": 1765564584722,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1332.465625719752,
            "unit": "us/iter",
            "extra": "iterations: 521\ncpu: 1332.2948368522075 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1234.2177830685605,
            "unit": "us/iter",
            "extra": "iterations: 567\ncpu: 1234.122299823633 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1674.7701699025076,
            "unit": "us/iter",
            "extra": "iterations: 412\ncpu: 1674.6800218446592 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1594.1285328798238,
            "unit": "us/iter",
            "extra": "iterations: 441\ncpu: 1594.023884353741 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3884.2056373626265,
            "unit": "us/iter",
            "extra": "iterations: 182\ncpu: 3883.8942197802185 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3889.767433333367,
            "unit": "us/iter",
            "extra": "iterations: 180\ncpu: 3889.240633333335 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 11717.563193549782,
            "unit": "us/iter",
            "extra": "iterations: 62\ncpu: 11717.08003225806 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 11672.171620693132,
            "unit": "us/iter",
            "extra": "iterations: 58\ncpu: 11670.84529310346 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1464.4360772442435,
            "unit": "us/iter",
            "extra": "iterations: 479\ncpu: 1464.398680584549 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6146.480666665523,
            "unit": "us/iter",
            "extra": "iterations: 114\ncpu: 6145.797473684209 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2260.9101397519908,
            "unit": "us/iter",
            "extra": "iterations: 322\ncpu: 2260.7502142857134 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14563.425187499017,
            "unit": "us/iter",
            "extra": "iterations: 48\ncpu: 14562.133083333318 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5663.656174602144,
            "unit": "us/iter",
            "extra": "iterations: 126\ncpu: 5662.930238095244 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48182.130285714,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48175.763357142845 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28061.355959998764,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28059.560320000044 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 270804.0560000124,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 270781.5389999997 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.7415194668072698,
            "unit": "us/iter",
            "extra": "iterations: 939548\ncpu: 0.7415112053881237 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9774.017916666051,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9773.556069444448 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9233.15137333096,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9232.524013333337 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33294.13214286043,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33292.43352380981 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.9583506502306185,
            "unit": "us/iter",
            "extra": "iterations: 236070\ncpu: 2.9582237556657236 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 351.11797693077256,
            "unit": "us/iter",
            "extra": "iterations: 1994\ncpu: 351.11369207622494 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35142.4907999899,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35140.24104999933 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35590.29539999301,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35586.20175000016 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8429185915840757,
            "unit": "us/iter",
            "extra": "iterations: 832027\ncpu: 0.8428571753080148 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 704.5397668337697,
            "unit": "us/iter",
            "extra": "iterations: 995\ncpu: 704.5164763819022 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73430.30633334517,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73423.63388889022 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129565.17679995159,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129553.99539999917 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129619.00299997069,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129613.14820000212 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7573194275460615,
            "unit": "us/iter",
            "extra": "iterations: 927935\ncpu: 0.7572312996061363 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7572246899261199,
            "unit": "us/iter",
            "extra": "iterations: 925827\ncpu: 0.7571452971235478 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 7.127504600399416,
            "unit": "us/iter",
            "extra": "iterations: 126076\ncpu: 7.126886322535569 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 5.5556033336778095,
            "unit": "us/iter",
            "extra": "iterations: 125927\ncpu: 5.555296393942653 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.400220477744558,
            "unit": "us/iter",
            "extra": "iterations: 112864\ncpu: 5.399683690104735 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 6.221343959418375,
            "unit": "us/iter",
            "extra": "iterations: 108036\ncpu: 6.221035219741646 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20452.887441171482,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20452.41223529401 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20462.401882348466,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20460.051558823227 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.9029545467416771,
            "unit": "us/iter",
            "extra": "iterations: 776930\ncpu: 0.9028912965132071 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.902949301407018,
            "unit": "us/iter",
            "extra": "iterations: 775702\ncpu: 0.9028871912151761 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.19992036302176,
            "unit": "us/iter",
            "extra": "iterations: 1984\ncpu: 353.1819551411238 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 352.7984113189301,
            "unit": "us/iter",
            "extra": "iterations: 1979\ncpu: 352.79584891358684 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43707.1256249908,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43705.513562500186 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43850.59231250921,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43846.56812500154 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 990.286720112308,
            "unit": "us/iter",
            "extra": "iterations: 711\ncpu: 990.2364739802947 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 906.3259638705564,
            "unit": "us/iter",
            "extra": "iterations: 775\ncpu: 906.2147251612377 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 771.1803890108239,
            "unit": "us/iter",
            "extra": "iterations: 910\ncpu: 771.1185879121072 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4459.091796176435,
            "unit": "us/iter",
            "extra": "iterations: 157\ncpu: 4458.722184713268 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.6948303205201,
            "unit": "us/iter",
            "extra": "iterations: 9017\ncpu: 77.68806853720496 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 141.0796433706077,
            "unit": "us/iter",
            "extra": "iterations: 5008\ncpu: 141.06957627796294 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2711.8620530300727,
            "unit": "us/iter",
            "extra": "iterations: 264\ncpu: 2711.6686174241695 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1087.067178124812,
            "unit": "us/iter",
            "extra": "iterations: 640\ncpu: 1087.011539062477 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.2591276952336,
            "unit": "us/iter",
            "extra": "iterations: 8951\ncpu: 78.24982013183116 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 142.62541361686144,
            "unit": "us/iter",
            "extra": "iterations: 4891\ncpu: 142.62317726436513 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 257.2352791635149,
            "unit": "us/iter",
            "extra": "iterations: 2726\ncpu: 257.2237127659457 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 370.1846998934548,
            "unit": "us/iter",
            "extra": "iterations: 1876\ncpu: 370.17749520254984 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 5863.813098361878,
            "unit": "us/iter",
            "extra": "iterations: 122\ncpu: 5863.167983606121 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1003.0144071431225,
            "unit": "us/iter",
            "extra": "iterations: 700\ncpu: 1002.9169328570983 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23464.325266665277,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23463.414400000223 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22655.823225807493,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22655.47932258062 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92481.59162495995,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92473.81262500198 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87722.03400002354,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87717.71975000319 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90601.49087503078,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90593.62512500258 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183188.34800004424,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183175.53424999744 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331535.0514999409,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331529.0839999818 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17484.670499993626,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17484.620700000167 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48110.10553333593,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48107.28479999777 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98728.56271431374,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98726.31871428438 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382488.1304999508,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382455.3555000136 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116852.15633330397,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116844.30933333562 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387718.0924998811,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387684.0625 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 126772.86220005043,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 126761.60460000574 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297461.3594999482,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297433.8154999998 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297977.3319998458,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297970.3420000135 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "44d3ccf04218bb59833b7977431596a7e4ee490a",
          "message": "refactor: extract FFI memory adapters into separate cbmpc/ffi module (#75)\n\nMove C memory allocation/deallocation utilities (cmem_t, cmems_t) from core/buf and crypto/base_pki into a dedicated ffi module. This separates FFI-specific concerns from core library types and provides cleaner abstraction for Go bindings.\n\nChanges:\n- Create src/cbmpc/ffi with cmem_adapter.cpp/h for C memory management\n- Move ffi_kem_ek_t and ffi_kem_dk_t types to ffi/pki.h\n- Update all CGO bindings to use ffi::view() and ffi::copy_to_cmem()\n- Remove to_cmem/from_cmem methods from buf_t and mem_t\n- Remove mems_t class and related FFI conversions from core",
          "timestamp": "2025-12-15T08:38:15-08:00",
          "tree_id": "905b8807be03707b75fc8497009f55950b9087d1",
          "url": "https://github.com/coinbase/cb-mpc/commit/44d3ccf04218bb59833b7977431596a7e4ee490a"
        },
        "date": 1765819037953,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1355.4519595378779,
            "unit": "us/iter",
            "extra": "iterations: 519\ncpu: 1355.3223815028903 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1246.1176897164987,
            "unit": "us/iter",
            "extra": "iterations: 564\ncpu: 1246.0860602836883 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1717.9559268292794,
            "unit": "us/iter",
            "extra": "iterations: 410\ncpu: 1717.9039658536592 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1618.2923050459224,
            "unit": "us/iter",
            "extra": "iterations: 436\ncpu: 1618.1792545871556 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3975.116660818692,
            "unit": "us/iter",
            "extra": "iterations: 171\ncpu: 3974.9508947368427 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 4005.427051723948,
            "unit": "us/iter",
            "extra": "iterations: 174\ncpu: 4005.349942528736 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12184.625932204035,
            "unit": "us/iter",
            "extra": "iterations: 59\ncpu: 12184.354711864413 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 11884.776913791093,
            "unit": "us/iter",
            "extra": "iterations: 58\ncpu: 11883.800982758614 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1470.3506895832181,
            "unit": "us/iter",
            "extra": "iterations: 480\ncpu: 1470.3235687500019 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6250.469080358454,
            "unit": "us/iter",
            "extra": "iterations: 112\ncpu: 6249.906464285725 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2272.381067741809,
            "unit": "us/iter",
            "extra": "iterations: 310\ncpu: 2272.287848387096 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14782.531127661485,
            "unit": "us/iter",
            "extra": "iterations: 47\ncpu: 14781.718234042553 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5628.937698411896,
            "unit": "us/iter",
            "extra": "iterations: 126\ncpu: 5628.604452380958 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48900.76214285597,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48899.08978571419 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28668.63123999792,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28667.57071999999 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 273743.32066665374,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 273722.25833333336 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.7633829357382487,
            "unit": "us/iter",
            "extra": "iterations: 915211\ncpu: 0.7633325265976885 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9778.380736109839,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9777.530569444378 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9245.824640001956,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9244.930840000052 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33285.49390475712,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33284.071285714104 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 3.0334567178030665,
            "unit": "us/iter",
            "extra": "iterations: 230626\ncpu: 3.0334012643848114 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 351.05962769688085,
            "unit": "us/iter",
            "extra": "iterations: 1993\ncpu: 351.0415378825865 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35257.85095000629,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35255.54849999963 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35584.377750001295,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35582.2517 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8498138009030551,
            "unit": "us/iter",
            "extra": "iterations: 825004\ncpu: 0.8497139868412512 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 705.7392301504849,
            "unit": "us/iter",
            "extra": "iterations: 995\ncpu: 705.6973718593168 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73444.36577775721,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73440.363222223 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129723.16519999367,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129714.79180000073 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129804.9288000584,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129798.1907999997 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7668584339759972,
            "unit": "us/iter",
            "extra": "iterations: 911723\ncpu: 0.7668016744120635 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7664030295354858,
            "unit": "us/iter",
            "extra": "iterations: 912417\ncpu: 0.7663726848579023 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 5.385037086972234,
            "unit": "us/iter",
            "extra": "iterations: 120905\ncpu: 5.384606658119817 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 4.607956411635831,
            "unit": "us/iter",
            "extra": "iterations: 124391\ncpu: 4.607699198494997 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.783769513899313,
            "unit": "us/iter",
            "extra": "iterations: 113022\ncpu: 5.7834340482382 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 6.382122053693547,
            "unit": "us/iter",
            "extra": "iterations: 116629\ncpu: 6.382022687324776 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20450.354058820107,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20449.840852940742 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20468.668735287898,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20468.244294117794 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.9115321604712779,
            "unit": "us/iter",
            "extra": "iterations: 768661\ncpu: 0.9114798409181821 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.911671140702751,
            "unit": "us/iter",
            "extra": "iterations: 765677\ncpu: 0.9116540839022036 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 353.06680269288046,
            "unit": "us/iter",
            "extra": "iterations: 1931\ncpu: 353.0474754013471 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 353.3012708017062,
            "unit": "us/iter",
            "extra": "iterations: 1983\ncpu: 353.29120373172515 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43883.90999997682,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43882.87606250074 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43785.959375014725,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43784.91212500179 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 991.281645480411,
            "unit": "us/iter",
            "extra": "iterations: 708\ncpu: 991.2196440678042 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 914.2008630320522,
            "unit": "us/iter",
            "extra": "iterations: 752\ncpu: 914.154789893594 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 769.5480318332749,
            "unit": "us/iter",
            "extra": "iterations: 911\ncpu: 769.4878111965234 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4499.82961290516,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4499.585103225869 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.57651456744402,
            "unit": "us/iter",
            "extra": "iterations: 9027\ncpu: 77.57054370222784 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 138.36317967223016,
            "unit": "us/iter",
            "extra": "iterations: 5126\ncpu: 138.35243172064347 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2712.8290891469505,
            "unit": "us/iter",
            "extra": "iterations: 258\ncpu: 2712.646612403157 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1076.5705758042018,
            "unit": "us/iter",
            "extra": "iterations: 653\ncpu: 1076.4971822358254 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.36359982186899,
            "unit": "us/iter",
            "extra": "iterations: 8981\ncpu: 78.3596504843522 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 144.38917316723763,
            "unit": "us/iter",
            "extra": "iterations: 4897\ncpu: 144.3800837247337 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 256.7851043509672,
            "unit": "us/iter",
            "extra": "iterations: 2712\ncpu: 256.77694764012585 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 369.3125758694061,
            "unit": "us/iter",
            "extra": "iterations: 1898\ncpu: 369.2909942043984 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 5918.503033331034,
            "unit": "us/iter",
            "extra": "iterations: 120\ncpu: 5918.107083333268 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 998.5795398860865,
            "unit": "us/iter",
            "extra": "iterations: 702\ncpu: 998.551433048386 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23461.045266670528,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23460.27846666819 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22556.557387096906,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22554.86367741997 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 98319.32342857336,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98312.65000000095 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 91896.52924999336,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 91892.38237500064 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90911.5999999699,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90907.22674999796 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183560.57900007273,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183549.19575000394 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331680.16249987885,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331646.46550000046 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17472.817099996973,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17471.489174999988 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48135.01440000134,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48131.03566666541 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98787.70300000334,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98781.24242857212 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382112.43599994306,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382090.1935000052 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116878.22099997902,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116865.85916666558 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 391309.5815000816,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 391287.26449999365 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 126869.19059997308,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 126862.67020000059 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 296867.2920001154,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 296850.4345000156 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297827.97200005007,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297803.33549999224 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f36b009747054b1dba30b9affde4409f76976af0",
          "message": "fix: security hardening for ZK proofs and protocol input validation (#84)",
          "timestamp": "2026-01-07T10:55:24-08:00",
          "tree_id": "22191982796070d833dd23436687c56cc6289f7b",
          "url": "https://github.com/coinbase/cb-mpc/commit/f36b009747054b1dba30b9affde4409f76976af0"
        },
        "date": 1767814589334,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1353.79380626172,
            "unit": "us/iter",
            "extra": "iterations: 511\ncpu: 1353.6249315068492 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1240.3542907803264,
            "unit": "us/iter",
            "extra": "iterations: 564\ncpu: 1240.0574592198584 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1717.873273838274,
            "unit": "us/iter",
            "extra": "iterations: 409\ncpu: 1717.6446772616132 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1604.5188231290676,
            "unit": "us/iter",
            "extra": "iterations: 441\ncpu: 1604.17029478458 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3951.439217876747,
            "unit": "us/iter",
            "extra": "iterations: 179\ncpu: 3950.7434860335193 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3913.538752745448,
            "unit": "us/iter",
            "extra": "iterations: 182\ncpu: 3913.0067087912116 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 11817.141442623057,
            "unit": "us/iter",
            "extra": "iterations: 61\ncpu: 11815.3463442623 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 11683.747854836074,
            "unit": "us/iter",
            "extra": "iterations: 62\ncpu: 11681.93966129033 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1500.1116566515009,
            "unit": "us/iter",
            "extra": "iterations: 466\ncpu: 1499.9938369098697 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6198.958938053306,
            "unit": "us/iter",
            "extra": "iterations: 113\ncpu: 6198.391946902655 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2293.578696774221,
            "unit": "us/iter",
            "extra": "iterations: 310\ncpu: 2293.3517451612893 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14754.246312501587,
            "unit": "us/iter",
            "extra": "iterations: 48\ncpu: 14753.182541666689 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5599.333803149607,
            "unit": "us/iter",
            "extra": "iterations: 127\ncpu: 5598.912259842525 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48801.91964285327,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48799.33142857151 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 27792.512999985778,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 27791.823559999997 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 274961.17149985366,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 274330.13000000006 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.7414776434181221,
            "unit": "us/iter",
            "extra": "iterations: 945471\ncpu: 0.7414091389371009 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9769.644458332195,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9769.09981944443 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9248.670613336191,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9247.705853333247 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 1st Message (1st round)",
            "value": 33333.429523823026,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 33330.792428571614 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Verifier's Challenge (2nd round)",
            "value": 2.981078206849527,
            "unit": "us/iter",
            "extra": "iterations: 236143\ncpu: 2.9810047598277185 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Prover's 2nd Message (3rd round)",
            "value": 352.8664601008866,
            "unit": "us/iter",
            "extra": "iterations: 1980\ncpu: 352.8276439393962 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Zero / Final Verification (3rd round)",
            "value": 35170.03609999847,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35167.61925000012 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35572.01005000934,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35567.78129999998 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8452462543758923,
            "unit": "us/iter",
            "extra": "iterations: 827766\ncpu: 0.8452074583880064 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 706.1930829120544,
            "unit": "us/iter",
            "extra": "iterations: 989\ncpu: 706.1521496461082 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 74097.69833333889,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 74091.83199999979 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129392.06399996692,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129385.34620000154 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129526.64700005697,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129517.85519999817 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7530308716530824,
            "unit": "us/iter",
            "extra": "iterations: 931437\ncpu: 0.7530013226874056 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7508787670303222,
            "unit": "us/iter",
            "extra": "iterations: 931702\ncpu: 0.750807426623532 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 6.187411879996034,
            "unit": "us/iter",
            "extra": "iterations: 100000\ncpu: 6.187115279999773 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 5.817148333320415,
            "unit": "us/iter",
            "extra": "iterations: 109409\ncpu: 5.816641839336857 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 6.0116532420837165,
            "unit": "us/iter",
            "extra": "iterations: 93659\ncpu: 6.011252960206655 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 6.183430081792878,
            "unit": "us/iter",
            "extra": "iterations: 124095\ncpu: 6.182997679197384 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 21154.769852928974,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 21153.568000000058 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20519.77255881438,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20518.025794117988 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.9043929674281318,
            "unit": "us/iter",
            "extra": "iterations: 779146\ncpu: 0.9043094503469216 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.9000697687596076,
            "unit": "us/iter",
            "extra": "iterations: 776551\ncpu: 0.8999965655829519 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 354.7984402835506,
            "unit": "us/iter",
            "extra": "iterations: 1976\ncpu: 354.7426988866417 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 354.8740060822354,
            "unit": "us/iter",
            "extra": "iterations: 1973\ncpu: 354.80743335022714 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43881.220187500956,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43878.16968749902 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43825.17187499957,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43821.73456249916 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 993.2755702006851,
            "unit": "us/iter",
            "extra": "iterations: 698\ncpu: 993.2137535816473 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 913.0757258275636,
            "unit": "us/iter",
            "extra": "iterations: 755\ncpu: 913.0140715231674 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 787.4284809417477,
            "unit": "us/iter",
            "extra": "iterations: 892\ncpu: 787.3224304932689 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4504.127019355374,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4503.782187096902 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 79.2887615924544,
            "unit": "us/iter",
            "extra": "iterations: 8691\ncpu: 79.27897296053212 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 141.61292601433308,
            "unit": "us/iter",
            "extra": "iterations: 5028\ncpu: 141.60867223547328 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2729.579424124173,
            "unit": "us/iter",
            "extra": "iterations: 257\ncpu: 2729.3921789883907 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1097.9938197494923,
            "unit": "us/iter",
            "extra": "iterations: 638\ncpu: 1097.9631896551527 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 79.472407997254,
            "unit": "us/iter",
            "extra": "iterations: 8728\ncpu: 79.46456656736586 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 145.0323895582369,
            "unit": "us/iter",
            "extra": "iterations: 4731\ncpu: 145.02382181357552 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 259.5490044378163,
            "unit": "us/iter",
            "extra": "iterations: 2704\ncpu: 259.5353243343284 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 343.63656206207105,
            "unit": "us/iter",
            "extra": "iterations: 1998\ncpu: 343.61155705705977 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 5864.951364405204,
            "unit": "us/iter",
            "extra": "iterations: 118\ncpu: 5864.610932203544 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1022.6511083456362,
            "unit": "us/iter",
            "extra": "iterations: 683\ncpu: 1022.5426193264793 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23458.979233328137,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23457.479599998504 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22556.85596773835,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22555.592935482822 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92410.62875003081,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92406.47412499925 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87759.78049999366,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87747.91787500646 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90713.10728573475,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 90708.41742857282 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183866.493750088,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183853.09250000148 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331504.50900006946,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331468.3810000076 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17561.744375007038,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17560.31529999973 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48151.96026665944,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48146.52899999979 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98826.32800002153,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98819.62328571652 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382410.82050012663,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382392.0545000021 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 117009.09883332618,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 117000.59950000727 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387557.6410000576,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387540.59999999416 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127369.85020001158,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127362.47980000144 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 298081.02850006433,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 298075.67899999296 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 300211.9415000379,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 300198.1194999814 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "82e269131b125cec6164c70a1a68fe67b7160816",
          "message": "fix: constant-time hardening and input validation across crypto primitives (#88)\n\nSecurity improvements for side-channel resistance:\n- Fix Edwards curve identity detection to use (X=0 && Y==Z), avoiding confusion with torsion points like (0,-1)\n- Upgrade secp256k1 point addition to fully constant-time using affine conversion + cmov pattern, removing conditional CT fallback\n- Add constant-time conditional copy (cnd_copy_point) for secp256k1 and Ed25519\n- Fix bn_cmp_ct to properly handle comparison of negative numbers\n- Add constant_time_select_bytes/ct_select_buf utilities\n- Enforce CT-capable curves for ElGamal operations; reduce scalars mod q\n\nInput validation hardening:\n- Add range checks for Paillier encrypt/decrypt inputs\n- Change paillier_t::rand_N_star to return error on gcd(r,N)!=1 by default\n- Convert commitment::verify asserts to proper error returns\n- Add ro_t::get_buf_checked with output length validation\n- Validate share indices and threshold in secret sharing\n- Add input validation across ZK proofs (Paillier, ElGamal, Pedersen)\n- Add protocol-level validation in ECDSA 2P/MP, OT, PVE, Schnorr, DKG\n\nOther fixes:\n- Fix memory leak and uninitialized cmems_t in Go FFI transport\n- Add verify_out_of_band for MPC session transport verification\n- Remove unused pbkdf2, ct_add_support_e::Conditional, ZK batch functions",
          "timestamp": "2026-01-20T07:34:06-08:00",
          "tree_id": "a5f10c451a147e4d1d376ad62b26dd7c32364835",
          "url": "https://github.com/coinbase/cb-mpc/commit/82e269131b125cec6164c70a1a68fe67b7160816"
        },
        "date": 1768925447924,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1319.868581749221,
            "unit": "us/iter",
            "extra": "iterations: 526\ncpu: 1319.6120513307985 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1229.6385095986207,
            "unit": "us/iter",
            "extra": "iterations: 573\ncpu: 1229.5525951134377 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1663.407517564478,
            "unit": "us/iter",
            "extra": "iterations: 427\ncpu: 1663.350152224825 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1576.430548314757,
            "unit": "us/iter",
            "extra": "iterations: 445\ncpu: 1576.3101483146072 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3782.434816216787,
            "unit": "us/iter",
            "extra": "iterations: 185\ncpu: 3782.261464864862 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3886.463450548895,
            "unit": "us/iter",
            "extra": "iterations: 182\ncpu: 3886.3207362637336 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 11702.877034485153,
            "unit": "us/iter",
            "extra": "iterations: 58\ncpu: 11702.223396551719 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 11832.9868852485,
            "unit": "us/iter",
            "extra": "iterations: 61\ncpu: 11832.056065573755 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1463.2598291669296,
            "unit": "us/iter",
            "extra": "iterations: 480\ncpu: 1463.2324979166667 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6208.599178571765,
            "unit": "us/iter",
            "extra": "iterations: 112\ncpu: 6207.699794642862 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2239.2239680512766,
            "unit": "us/iter",
            "extra": "iterations: 313\ncpu: 2239.015843450477 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14776.880276597096,
            "unit": "us/iter",
            "extra": "iterations: 47\ncpu: 14774.995893617037 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5612.953314960213,
            "unit": "us/iter",
            "extra": "iterations: 127\ncpu: 5612.333803149599 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 48974.25692857789,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48969.67128571436 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 28035.82292000101,
            "unit": "us/iter",
            "extra": "iterations: 25\ncpu: 28035.18260000004 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 274611.21000002703,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 274584.44100000005 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.7395068985616867,
            "unit": "us/iter",
            "extra": "iterations: 952155\ncpu: 0.7393868561316166 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9755.800472220244,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9755.42893055555 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9232.558453334908,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9232.346639999965 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35610.66309999888,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35609.14084999993 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.8365764207393209,
            "unit": "us/iter",
            "extra": "iterations: 830272\ncpu: 0.8364697821918633 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 710.3209889000854,
            "unit": "us/iter",
            "extra": "iterations: 991\ncpu: 710.2819122098775 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73414.35933333034,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73407.94499999801 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129588.56619998187,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129578.9157999991 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 130169.08740000872,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 130147.6472000047 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7520577736142317,
            "unit": "us/iter",
            "extra": "iterations: 931896\ncpu: 0.7519960671577048 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7530366733865589,
            "unit": "us/iter",
            "extra": "iterations: 933538\ncpu: 0.7530147128451159 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 5.916465135055029,
            "unit": "us/iter",
            "extra": "iterations: 113954\ncpu: 5.9160139442231285 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 5.531372075118789,
            "unit": "us/iter",
            "extra": "iterations: 125988\ncpu: 5.531125940565721 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.907385548357171,
            "unit": "us/iter",
            "extra": "iterations: 116831\ncpu: 5.906762058015465 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 6.146032247673407,
            "unit": "us/iter",
            "extra": "iterations: 130366\ncpu: 6.145421636009415 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20476.661882352186,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20476.013382353176 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20464.841999997214,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20462.699088235033 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.8895508816284264,
            "unit": "us/iter",
            "extra": "iterations: 787917\ncpu: 0.8895107987262685 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.8939198600089092,
            "unit": "us/iter",
            "extra": "iterations: 788907\ncpu: 0.8938731536163349 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 354.15909747467646,
            "unit": "us/iter",
            "extra": "iterations: 1980\ncpu: 354.1282909090817 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 354.0642867239654,
            "unit": "us/iter",
            "extra": "iterations: 1981\ncpu: 354.02848763250836 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43750.44400001116,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43747.80768749886 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43957.952375023975,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43955.156062500224 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 979.2299611647355,
            "unit": "us/iter",
            "extra": "iterations: 721\ncpu: 979.0804549237173 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 900.12887483745,
            "unit": "us/iter",
            "extra": "iterations: 767\ncpu: 900.1061760104108 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 772.5559229923363,
            "unit": "us/iter",
            "extra": "iterations: 909\ncpu: 772.5142431242972 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4512.736509678366,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4512.461593548499 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.63342885595726,
            "unit": "us/iter",
            "extra": "iterations: 9038\ncpu: 77.6290053109098 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 137.9719470133072,
            "unit": "us/iter",
            "extra": "iterations: 5039\ncpu: 137.96179142687157 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2725.5920392164235,
            "unit": "us/iter",
            "extra": "iterations: 255\ncpu: 2725.5671882353545 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1085.764118827537,
            "unit": "us/iter",
            "extra": "iterations: 648\ncpu: 1085.6547623456754 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 79.64115101903013,
            "unit": "us/iter",
            "extra": "iterations: 8979\ncpu: 79.63874585143148 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 144.00846707941344,
            "unit": "us/iter",
            "extra": "iterations: 4845\ncpu: 143.98883570691638 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 262.0092162974218,
            "unit": "us/iter",
            "extra": "iterations: 2663\ncpu: 261.97904280885456 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 346.67476533197885,
            "unit": "us/iter",
            "extra": "iterations: 1973\ncpu: 346.6142554485554 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4228.983896340895,
            "unit": "us/iter",
            "extra": "iterations: 164\ncpu: 4228.6646951219855 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1012.6981870500537,
            "unit": "us/iter",
            "extra": "iterations: 695\ncpu: 1012.5023323740955 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23444.245466665358,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23440.922066666302 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22546.73774193854,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22543.83993548462 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92589.0627499939,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92585.97150000015 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 88628.22800000459,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 88620.2821250066 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90865.97037503452,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90859.57337499906 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183131.3705000639,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183118.12700000018 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 332600.11199990916,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 332541.80149998545 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17568.560649999654,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17565.430125000603 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48922.515333348805,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48921.76079999899 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98763.00242857334,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98755.93900000013 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382678.27300001046,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382628.7549999847 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 118006.14733336563,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 118004.56850000766 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387291.31800005236,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387222.84950000583 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 126798.04459994557,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 126792.95220000313 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297570.67249988724,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297539.11699998524 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 297668.9659999465,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297630.9404999995 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0460152b452fd76fab506c945674cff07ea7b162",
          "message": "fix: harden additive share reconstruction (#114)\n\nTrack access-structure satisfaction separately for child nodes so OR and threshold reconstruction select only satisfied subtrees when producing additive private and public shares.\n\nAdd ECDKG coverage for redundant and partially unsatisfied composite children.\n\nUse full-width Fischlin hash values to avoid truncating accepted parameter ranges, and correct the Shamir benchmark argument ordering.",
          "timestamp": "2026-05-15T07:16:43-07:00",
          "tree_id": "2423fde4db9e98caffc745a5016877cf2e3163fb",
          "url": "https://github.com/coinbase/cb-mpc/commit/0460152b452fd76fab506c945674cff07ea7b162"
        },
        "date": 1778856945879,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1406.8752197578115,
            "unit": "us/iter",
            "extra": "iterations: 496\ncpu: 1406.8177399193548 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1337.0592007573357,
            "unit": "us/iter",
            "extra": "iterations: 528\ncpu: 1336.9028125000002 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1768.7136163684165,
            "unit": "us/iter",
            "extra": "iterations: 391\ncpu: 1768.4625601023022 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1720.9340048782728,
            "unit": "us/iter",
            "extra": "iterations: 410\ncpu: 1720.6907341463411 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4197.0599470567,
            "unit": "us/iter",
            "extra": "iterations: 170\ncpu: 4196.767676470588 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 4127.46394444364,
            "unit": "us/iter",
            "extra": "iterations: 162\ncpu: 4126.407074074076 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12723.974109096824,
            "unit": "us/iter",
            "extra": "iterations: 55\ncpu: 12722.213254545457 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12631.55549091111,
            "unit": "us/iter",
            "extra": "iterations: 55\ncpu: 12629.214109090919 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1548.3285287610163,
            "unit": "us/iter",
            "extra": "iterations: 452\ncpu: 1548.172110619468 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 7499.088373626344,
            "unit": "us/iter",
            "extra": "iterations: 91\ncpu: 7498.488692307706 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2187.2168810288385,
            "unit": "us/iter",
            "extra": "iterations: 311\ncpu: 2186.946807073956 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 17869.951410258906,
            "unit": "us/iter",
            "extra": "iterations: 39\ncpu: 17867.422205128216 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 5088.762795453201,
            "unit": "us/iter",
            "extra": "iterations: 132\ncpu: 5087.532424242415 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 59482.08916667378,
            "unit": "us/iter",
            "extra": "iterations: 12\ncpu: 59474.168250000104 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 25116.671321435595,
            "unit": "us/iter",
            "extra": "iterations: 28\ncpu: 25113.218785714278 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 332963.59049995773,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 332912.05350000033 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.6641013774606553,
            "unit": "us/iter",
            "extra": "iterations: 1057671\ncpu: 0.6640698241702756 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 11344.878000002722,
            "unit": "us/iter",
            "extra": "iterations: 64\ncpu: 11342.841781250001 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 10419.730074630283,
            "unit": "us/iter",
            "extra": "iterations: 67\ncpu: 10418.423925373047 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 40253.18911764021,
            "unit": "us/iter",
            "extra": "iterations: 17\ncpu: 40251.04764705933 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.7305965868606337,
            "unit": "us/iter",
            "extra": "iterations: 961461\ncpu: 0.7305540328728877 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 793.3924444442914,
            "unit": "us/iter",
            "extra": "iterations: 882\ncpu: 793.2831145124846 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 83175.13862499481,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 83164.21987499822 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 146731.41720004423,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 146715.84919999534 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 146445.00080003127,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 146429.68960000077 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6600969089805374,
            "unit": "us/iter",
            "extra": "iterations: 1064762\ncpu: 0.6600335520989888 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6567451710195888,
            "unit": "us/iter",
            "extra": "iterations: 1063941\ncpu: 0.6567155246390466 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 10.6982071308027,
            "unit": "us/iter",
            "extra": "iterations: 71689\ncpu: 10.697441992495305 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 8.545082293283155,
            "unit": "us/iter",
            "extra": "iterations: 65862\ncpu: 8.544294388266536 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 8.599962813760811,
            "unit": "us/iter",
            "extra": "iterations: 84897\ncpu: 8.599325040931795 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 7.622064311366161,
            "unit": "us/iter",
            "extra": "iterations: 71838\ncpu: 7.621330465770222 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 23156.605966672338,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23155.086999999716 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 23136.709600006117,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23135.311433333074 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7745056381000784,
            "unit": "us/iter",
            "extra": "iterations: 900658\ncpu: 0.7744583004869745 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7730932982787705,
            "unit": "us/iter",
            "extra": "iterations: 904111\ncpu: 0.7730629756744455 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 398.5492275313223,
            "unit": "us/iter",
            "extra": "iterations: 1758\ncpu: 398.4815915813445 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 402.81916265741336,
            "unit": "us/iter",
            "extra": "iterations: 1746\ncpu: 402.7777743413538 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 49501.23014285574,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 49493.69507143128 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 49493.11771425918,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 49491.17271428755 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 1037.4046448736406,
            "unit": "us/iter",
            "extra": "iterations: 673\ncpu: 1037.3261381872176 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 984.0520181565635,
            "unit": "us/iter",
            "extra": "iterations: 716\ncpu: 983.9695698323633 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 824.7726458825234,
            "unit": "us/iter",
            "extra": "iterations: 850\ncpu: 824.7431905882717 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 5453.693953125338,
            "unit": "us/iter",
            "extra": "iterations: 128\ncpu: 5453.247437499975 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 85.27439215684976,
            "unit": "us/iter",
            "extra": "iterations: 8211\ncpu: 85.26700146144881 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 151.51141769153082,
            "unit": "us/iter",
            "extra": "iterations: 4635\ncpu: 151.49786084141908 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2944.7571139246857,
            "unit": "us/iter",
            "extra": "iterations: 237\ncpu: 2944.5902405064535 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1162.2085730898916,
            "unit": "us/iter",
            "extra": "iterations: 602\ncpu: 1162.130686046537 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 85.71846478869298,
            "unit": "us/iter",
            "extra": "iterations: 8165\ncpu: 85.70650422535256 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 155.4002113308423,
            "unit": "us/iter",
            "extra": "iterations: 4448\ncpu: 155.38885251797836 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 287.7132240459531,
            "unit": "us/iter",
            "extra": "iterations: 2437\ncpu: 287.65954534263864 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 376.19824159992277,
            "unit": "us/iter",
            "extra": "iterations: 1875\ncpu: 376.17894453333065 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4726.587879194262,
            "unit": "us/iter",
            "extra": "iterations: 149\ncpu: 4726.140852348953 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1080.9772241111677,
            "unit": "us/iter",
            "extra": "iterations: 647\ncpu: 1080.8914034003085 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 26493.9218076891,
            "unit": "us/iter",
            "extra": "iterations: 26\ncpu: 26493.04292307875 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 25473.410851848006,
            "unit": "us/iter",
            "extra": "iterations: 27\ncpu: 25472.34048148118 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 104885.0537143023,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 104877.44657142782 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 99484.91314285742,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99479.33885714681 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 102631.90128573895,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 102624.3365714257 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 207416.0090000987,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 207388.6526666797 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 375117.19949998223,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 375104.5319999946 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 19600.24400000293,
            "unit": "us/iter",
            "extra": "iterations: 36\ncpu: 19598.109527777295 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 54493.68353846204,
            "unit": "us/iter",
            "extra": "iterations: 13\ncpu: 54483.21030769421 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 111723.60049999952,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 111717.35766666301 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 432629.99900002795,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 432565.787499982 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 131789.843200022,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 131760.36459999523 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 438301.9055001114,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 438238.6224999948 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 143205.26860001337,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 143195.14479999497 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 335988.4660001171,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 335945.3644999917 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 337345.5190001096,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 337300.62249998125 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a8ee24c6d48f11d2f61e005e3ed0c5056d42bedc",
          "message": "feat: add ML-KEM-768 and extend bn256_t/DRBG/RO primitives (#115)\n\n- Add mlkem768_pub_key_t and mlkem768_prv_key_t backed by OpenSSL ML-KEM-768 for post-quantum key encapsulation, with unit tests\n- Extend bn256_t with comparison operators (<, >, <=, >=), static modular helpers (add_mod, sub_mod, neg_mod), a generic reduce(mod) overload, and SUM / SUM_MOD free functions; refactor operator+/- to delegate to statics\n- Add drbg_aes_ctr_t::gen_bits and gen_bn256 with a fast path for near-2^256 moduli; add ecc_point_t::get_coordinates(bn256_t&, bn256_t&) overload\n- Add hash_number_t::mod(int) and drbg_sample_number(seed, int) for deterministic non-cryptographic integer sampling (documented as biased)",
          "timestamp": "2026-05-19T07:36:20-07:00",
          "tree_id": "70d8c822edb8b06bfa2d4a242b348d256cb6fe44",
          "url": "https://github.com/coinbase/cb-mpc/commit/a8ee24c6d48f11d2f61e005e3ed0c5056d42bedc"
        },
        "date": 1779203691372,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1349.6211996162106,
            "unit": "us/iter",
            "extra": "iterations: 521\ncpu: 1349.5794376199615 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1256.6524555165424,
            "unit": "us/iter",
            "extra": "iterations: 562\ncpu: 1256.5434323843417 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1715.2293520786798,
            "unit": "us/iter",
            "extra": "iterations: 409\ncpu: 1715.0374009779946 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1629.387939252096,
            "unit": "us/iter",
            "extra": "iterations: 428\ncpu: 1629.141341121496 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4074.2940400014045,
            "unit": "us/iter",
            "extra": "iterations: 175\ncpu: 4074.1417542857125 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 4032.6104046255755,
            "unit": "us/iter",
            "extra": "iterations: 173\ncpu: 4031.9389306358394 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12635.703241373669,
            "unit": "us/iter",
            "extra": "iterations: 58\ncpu: 12634.8475862069 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12558.92428069497,
            "unit": "us/iter",
            "extra": "iterations: 57\ncpu: 12557.18850877194 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1429.729297130887,
            "unit": "us/iter",
            "extra": "iterations: 488\ncpu: 1429.6689959016385 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6394.625690906899,
            "unit": "us/iter",
            "extra": "iterations: 110\ncpu: 6394.335609090908 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2044.7041213870666,
            "unit": "us/iter",
            "extra": "iterations: 346\ncpu: 2044.5799826589605 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 15222.992586952545,
            "unit": "us/iter",
            "extra": "iterations: 46\ncpu: 15222.038652173916 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 4764.044236487059,
            "unit": "us/iter",
            "extra": "iterations: 148\ncpu: 4763.466493243254 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 50386.724928557676,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 50384.34200000008 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 23102.02251611636,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 23099.453387096786 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 281672.83099992346,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 281647.57399999996 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.5285676109985772,
            "unit": "us/iter",
            "extra": "iterations: 1324252\ncpu: 0.5285028884230484 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9799.554056339539,
            "unit": "us/iter",
            "extra": "iterations: 71\ncpu: 9798.716732394347 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9315.975946665276,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9315.453160000023 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35648.07390000624,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35643.10974999998 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.6165151817571876,
            "unit": "us/iter",
            "extra": "iterations: 1144301\ncpu: 0.6164787752523232 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 726.4330374116821,
            "unit": "us/iter",
            "extra": "iterations: 989\ncpu: 726.3084974721967 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73503.49744446148,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73499.8921111109 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129764.23720001549,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129748.81820000519 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 134072.58820006973,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 134067.80079999976 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5522214444963475,
            "unit": "us/iter",
            "extra": "iterations: 1295801\ncpu: 0.5521971151434483 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.5380539576373401,
            "unit": "us/iter",
            "extra": "iterations: 1308508\ncpu: 0.5379797112436545 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 7.2520279275377,
            "unit": "us/iter",
            "extra": "iterations: 85507\ncpu: 7.2510969160419805 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 9.847985402845188,
            "unit": "us/iter",
            "extra": "iterations: 89675\ncpu: 9.847176191803737 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 8.41825511662509,
            "unit": "us/iter",
            "extra": "iterations: 82574\ncpu: 8.417082180831853 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 8.425352220829925,
            "unit": "us/iter",
            "extra": "iterations: 68758\ncpu: 8.424263722039639 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20501.462352941042,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20500.678176470985 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20480.767000007665,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20480.2524117649 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6804441160498609,
            "unit": "us/iter",
            "extra": "iterations: 1025867\ncpu: 0.6804186546599177 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6814629808562637,
            "unit": "us/iter",
            "extra": "iterations: 1029751\ncpu: 0.6814375213036978 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 355.7558973577356,
            "unit": "us/iter",
            "extra": "iterations: 1968\ncpu: 355.70674593495914 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 356.36828992874524,
            "unit": "us/iter",
            "extra": "iterations: 1966\ncpu: 356.3550900305191 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43816.91643752106,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43812.3098749994 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 44130.09118749756,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 44124.528250000236 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 988.6519661974913,
            "unit": "us/iter",
            "extra": "iterations: 710\ncpu: 988.6170211267442 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 914.6006609721667,
            "unit": "us/iter",
            "extra": "iterations: 761\ncpu: 914.5121484888225 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 739.3976758184984,
            "unit": "us/iter",
            "extra": "iterations: 947\ncpu: 739.3467793030762 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4637.974271524899,
            "unit": "us/iter",
            "extra": "iterations: 151\ncpu: 4637.597847682245 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.66468738228578,
            "unit": "us/iter",
            "extra": "iterations: 9027\ncpu: 77.65474177467605 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 137.1160594868296,
            "unit": "us/iter",
            "extra": "iterations: 5144\ncpu: 137.10537052877018 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2801.094484000714,
            "unit": "us/iter",
            "extra": "iterations: 250\ncpu: 2800.5111479999414 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1046.5153079224165,
            "unit": "us/iter",
            "extra": "iterations: 669\ncpu: 1046.4901778774272 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.0092449503557,
            "unit": "us/iter",
            "extra": "iterations: 8961\ncpu: 77.99389677491375 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 141.08613564359877,
            "unit": "us/iter",
            "extra": "iterations: 5050\ncpu: 141.0763067326739 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 262.53789250939025,
            "unit": "us/iter",
            "extra": "iterations: 2670\ncpu: 262.4901958801502 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 340.499212061363,
            "unit": "us/iter",
            "extra": "iterations: 2023\ncpu: 340.47948492338327 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4345.646723271235,
            "unit": "us/iter",
            "extra": "iterations: 159\ncpu: 4344.965855345919 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 972.1269030470463,
            "unit": "us/iter",
            "extra": "iterations: 722\ncpu: 972.0928144044207 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23502.81473333477,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23501.388033333606 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 23318.203838713205,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 23315.42964516082 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92579.9388749624,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92570.43324999615 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87783.25700001232,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87779.49474999502 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90879.91137499784,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90873.07275 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183609.414249986,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183593.88174999936 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331923.1584998761,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331908.60049998603 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17441.531375004615,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17439.93645000046 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48646.174071434085,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48526.73121428503 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98937.34928573396,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98935.56342857274 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 383207.21499985666,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 383159.653000007 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116971.7476666392,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116956.2190000022 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387810.6585000296,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387769.4775000009 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 126963.20499999274,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 126948.64320000079 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297967.5775000033,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297911.9350000019 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 299490.6589999573,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 299473.6599999897 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e97eec7b766cf548794656b079e6d3ca52f87a01",
          "message": "fix: bound modulus buffers and OpenSSL install paths (#117)\n\nCap mod_t moduli at 8192 bits before using stack scratch buffers, and add assertions around bounded VLA allocations in modular arithmetic.\n\nHonor CBMPC_OPENSSL_ROOT in the platform OpenSSL build scripts and document native Linux/macOS build targets.\n\nResolves #108",
          "timestamp": "2026-05-22T07:40:14-07:00",
          "tree_id": "bd6376308d9c4237f429c1e6d342bf0b14a6afad",
          "url": "https://github.com/coinbase/cb-mpc/commit/e97eec7b766cf548794656b079e6d3ca52f87a01"
        },
        "date": 1779463097696,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1263.6804404330067,
            "unit": "us/iter",
            "extra": "iterations: 554\ncpu: 1263.5720469314078 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1250.1478810811827,
            "unit": "us/iter",
            "extra": "iterations: 555\ncpu: 1250.0765909909912 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1650.2410747660042,
            "unit": "us/iter",
            "extra": "iterations: 428\ncpu: 1650.171172897196 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1632.9730069930674,
            "unit": "us/iter",
            "extra": "iterations: 429\ncpu: 1632.7355710955712 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3992.565163741469,
            "unit": "us/iter",
            "extra": "iterations: 171\ncpu: 3992.38971345029 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 4049.198290697087,
            "unit": "us/iter",
            "extra": "iterations: 172\ncpu: 4049.0485116279037 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12348.278016664457,
            "unit": "us/iter",
            "extra": "iterations: 60\ncpu: 12347.29441666668 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12501.884327583677,
            "unit": "us/iter",
            "extra": "iterations: 58\ncpu: 12500.952155172401 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1464.382654166722,
            "unit": "us/iter",
            "extra": "iterations: 480\ncpu: 1464.333404166666 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6147.993947367643,
            "unit": "us/iter",
            "extra": "iterations: 114\ncpu: 6147.349912280706 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2064.3266475645505,
            "unit": "us/iter",
            "extra": "iterations: 349\ncpu: 2064.2817134670504 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14516.434770830718,
            "unit": "us/iter",
            "extra": "iterations: 48\ncpu: 14515.655333333321 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 4563.359337662877,
            "unit": "us/iter",
            "extra": "iterations: 154\ncpu: 4563.252194805198 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 47973.84173334649,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 47968.774200000065 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 21446.207374999914,
            "unit": "us/iter",
            "extra": "iterations: 32\ncpu: 21445.921343750008 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 269727.31599994405,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 269710.2656666666 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.39341321553050423,
            "unit": "us/iter",
            "extra": "iterations: 1777772\ncpu: 0.39341425897134386 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 8857.002594935164,
            "unit": "us/iter",
            "extra": "iterations: 79\ncpu: 8856.471468354406 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 8397.388132530672,
            "unit": "us/iter",
            "extra": "iterations: 83\ncpu: 8396.98927710847 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 32161.98023810215,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 32161.047047618955 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.46115184932575776,
            "unit": "us/iter",
            "extra": "iterations: 1508739\ncpu: 0.4611043659638987 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 661.0482235849836,
            "unit": "us/iter",
            "extra": "iterations: 1060\ncpu: 661.0297471698185 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 67086.74219999011,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 67083.77230000054 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 116960.36883336092,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116960.83783333223 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 116964.1033333543,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116960.05766666436 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.3977702670989486,
            "unit": "us/iter",
            "extra": "iterations: 1759761\ncpu: 0.39774761856865753 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.3968670851210654,
            "unit": "us/iter",
            "extra": "iterations: 1762677\ncpu: 0.39683407169889284 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 8.15569493521933,
            "unit": "us/iter",
            "extra": "iterations: 70467\ncpu: 8.155338399534491 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 10.188843968514362,
            "unit": "us/iter",
            "extra": "iterations: 72793\ncpu: 10.188460841014741 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 8.79949716053317,
            "unit": "us/iter",
            "extra": "iterations: 110584\ncpu: 8.799438200824735 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 9.37435345252479,
            "unit": "us/iter",
            "extra": "iterations: 101462\ncpu: 9.374092517395823 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 18495.967157904437,
            "unit": "us/iter",
            "extra": "iterations: 38\ncpu: 18494.647052631906 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 18479.98531579115,
            "unit": "us/iter",
            "extra": "iterations: 38\ncpu: 18479.295078947187 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.49310810767048696,
            "unit": "us/iter",
            "extra": "iterations: 1421037\ncpu: 0.4930826931318476 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.4918236214814444,
            "unit": "us/iter",
            "extra": "iterations: 1422832\ncpu: 0.4917979627953302 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 332.05125438173746,
            "unit": "us/iter",
            "extra": "iterations: 2111\ncpu: 332.0213311227008 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 331.8833564639007,
            "unit": "us/iter",
            "extra": "iterations: 2104\ncpu: 331.8848502851601 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 39855.192666689414,
            "unit": "us/iter",
            "extra": "iterations: 18\ncpu: 39852.86244444492 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 39843.75016668512,
            "unit": "us/iter",
            "extra": "iterations: 18\ncpu: 39840.01861111134 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 931.7127991967253,
            "unit": "us/iter",
            "extra": "iterations: 747\ncpu: 931.657089692096 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 918.7032783638091,
            "unit": "us/iter",
            "extra": "iterations: 758\ncpu: 918.6320277045073 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 753.0190991380142,
            "unit": "us/iter",
            "extra": "iterations: 928\ncpu: 752.9860915948328 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4460.723687898396,
            "unit": "us/iter",
            "extra": "iterations: 157\ncpu: 4460.166159235737 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 79.02094318950677,
            "unit": "us/iter",
            "extra": "iterations: 8854\ncpu: 79.0175303817472 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 134.72761375761633,
            "unit": "us/iter",
            "extra": "iterations: 5248\ncpu: 134.71863471799068 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2728.893137793965,
            "unit": "us/iter",
            "extra": "iterations: 254\ncpu: 2728.7393267716593 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1062.6316666661517,
            "unit": "us/iter",
            "extra": "iterations: 660\ncpu: 1062.5743590908899 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 79.50708199884323,
            "unit": "us/iter",
            "extra": "iterations: 8805\ncpu: 79.50091175468386 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 139.07030708657535,
            "unit": "us/iter",
            "extra": "iterations: 4953\ncpu: 139.06426287098415 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 261.60773393121895,
            "unit": "us/iter",
            "extra": "iterations: 2676\ncpu: 261.5737290732428 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 334.6456177863705,
            "unit": "us/iter",
            "extra": "iterations: 2114\ncpu: 334.6431158940344 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4393.15134355828,
            "unit": "us/iter",
            "extra": "iterations: 163\ncpu: 4392.922276073627 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 986.4263361579481,
            "unit": "us/iter",
            "extra": "iterations: 708\ncpu: 986.3395183615861 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 21784.942406242182,
            "unit": "us/iter",
            "extra": "iterations: 32\ncpu: 21782.821562499776 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 20933.78530302785,
            "unit": "us/iter",
            "extra": "iterations: 33\ncpu: 20930.5179393947 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 83710.7280000282,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 83705.02050000538 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 79540.87033335277,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 79537.74388888886 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 84124.70850004183,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 84118.00049999841 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 167411.08150006313,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 167398.94924999986 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 303270.5059999898,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 303260.65549999726 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 16092.051295458987,
            "unit": "us/iter",
            "extra": "iterations: 44\ncpu: 16091.285522727296 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 43546.06325000532,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43542.91718750147 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 91865.21062497377,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 91858.82937499911 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 346690.84949996433,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 346679.9230000106 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 107616.48600002141,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 107604.72383333308 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 352815.2334999959,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 352783.0824999967 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 117387.30550003615,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 117382.2816666643 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 268251.5696665177,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 268236.2699999885 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 270031.7856665606,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 269997.67999999825 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba33d3dcbc35f24a65048977c907e9b311428680",
          "message": "fix: harden crypto helpers and add coverage tooling (#121)\n\nSimplify error reporting by removing stack trace emission from ordinary error paths and trimming unused string/error helpers, while keeping API argument validation on structured error returns.\n\nFix several crypto helper edge cases: mod_t assignment now drops stale Montgomery contexts, mod_t::mod(int) handles negative values and INT_MIN without signed overflow, ElGamal /= performs division, and Paillier batch cipher validation runs in an explicit variable-time scope.\n\nTighten ECC behavior by validating curves and signature scalars during ECDSA verification, asserting same-curve point operations, preserving variable-time scalar multiplication when requested, and enforcing Ed25519 point storage alignment.\n\nHarden protocol paths by checking Schnorr nonce points before proof verification, using explicit variable-time evaluation in HD EdDSA derivation, simplifying HD root K-share helpers, and preserving empty access structures during deserialization.\n\nAdd Clang/LLVM coverage configuration and Make targets for text and HTML coverage reports, and ignore generated PDF diff artifacts from internal tooling.",
          "timestamp": "2026-07-08T06:57:56-07:00",
          "tree_id": "cdb97949eff97ff7fcd7e8f501dc48686f17193b",
          "url": "https://github.com/coinbase/cb-mpc/commit/ba33d3dcbc35f24a65048977c907e9b311428680"
        },
        "date": 1783521317128,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1365.2727941749192,
            "unit": "us/iter",
            "extra": "iterations: 515\ncpu: 1365.1649533980585 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1228.7557985988017,
            "unit": "us/iter",
            "extra": "iterations: 571\ncpu: 1228.6657688266198 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1732.1764987462573,
            "unit": "us/iter",
            "extra": "iterations: 399\ncpu: 1732.1157368421057 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1604.0946000006527,
            "unit": "us/iter",
            "extra": "iterations: 440\ncpu: 1603.990956818182 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4069.1367514803587,
            "unit": "us/iter",
            "extra": "iterations: 169\ncpu: 4069.0448284023705 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 4038.2115371435893,
            "unit": "us/iter",
            "extra": "iterations: 175\ncpu: 4037.86982285714 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12396.373222221275,
            "unit": "us/iter",
            "extra": "iterations: 54\ncpu: 12395.946407407415 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12997.59932142511,
            "unit": "us/iter",
            "extra": "iterations: 56\ncpu: 12996.414910714286 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1417.2105720081347,
            "unit": "us/iter",
            "extra": "iterations: 493\ncpu: 1417.1547951318441 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6184.609477874793,
            "unit": "us/iter",
            "extra": "iterations: 113\ncpu: 6184.322256637179 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2019.9989039546726,
            "unit": "us/iter",
            "extra": "iterations: 354\ncpu: 2019.8491016949104 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14397.910530616933,
            "unit": "us/iter",
            "extra": "iterations: 49\ncpu: 14397.687306122443 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 4684.252185429222,
            "unit": "us/iter",
            "extra": "iterations: 151\ncpu: 4683.956039735106 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 47178.76206665703,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 47172.81906666658 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 22527.65406451691,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22526.892290322565 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 261961.93133334117,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 261941.47899999958 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.5563853157746891,
            "unit": "us/iter",
            "extra": "iterations: 1284998\ncpu: 0.5563500822569364 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9760.01879166688,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9759.891472222214 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9248.218506666793,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9247.609840000072 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35747.614000001704,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35745.82785000011 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.6277446330176362,
            "unit": "us/iter",
            "extra": "iterations: 1115571\ncpu: 0.6277008626075758 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 707.0388796764139,
            "unit": "us/iter",
            "extra": "iterations: 989\ncpu: 706.9746855409574 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73540.81399999914,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73540.51555555606 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129709.60880002167,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129697.9265999994 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129645.68100005636,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129642.55360000153 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5468655734638972,
            "unit": "us/iter",
            "extra": "iterations: 1273201\ncpu: 0.5468320225950126 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.5472370717315697,
            "unit": "us/iter",
            "extra": "iterations: 1282519\ncpu: 0.5472123633256155 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 8.529044620942393,
            "unit": "us/iter",
            "extra": "iterations: 74158\ncpu: 8.528588378866873 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 8.50306564127643,
            "unit": "us/iter",
            "extra": "iterations: 90827\ncpu: 8.502824435465309 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 7.042727759381988,
            "unit": "us/iter",
            "extra": "iterations: 88172\ncpu: 7.0426300072584045 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 9.126114851611876,
            "unit": "us/iter",
            "extra": "iterations: 109106\ncpu: 9.125884708448647 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20497.835617641827,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20497.2610882354 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20494.78982352786,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20492.206617647338 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6909874799196867,
            "unit": "us/iter",
            "extra": "iterations: 1026511\ncpu: 0.6909621932936099 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6931812879756251,
            "unit": "us/iter",
            "extra": "iterations: 1021215\ncpu: 0.6931577532644873 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 355.57175342458874,
            "unit": "us/iter",
            "extra": "iterations: 1971\ncpu: 355.5490223237069 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 356.24079867823303,
            "unit": "us/iter",
            "extra": "iterations: 1967\ncpu: 356.2272536858236 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43831.261625001614,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43827.825562500424 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43883.24449999459,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43879.31968750003 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 992.5542766853376,
            "unit": "us/iter",
            "extra": "iterations: 712\ncpu: 992.5270280899077 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 897.783226632427,
            "unit": "us/iter",
            "extra": "iterations: 781\ncpu: 897.7212996158573 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 742.4521889598391,
            "unit": "us/iter",
            "extra": "iterations: 942\ncpu: 742.3805063694335 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4484.7954935880225,
            "unit": "us/iter",
            "extra": "iterations: 156\ncpu: 4484.555179487142 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.39056385569296,
            "unit": "us/iter",
            "extra": "iterations: 9036\ncpu: 77.38361022576336 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 136.396863645364,
            "unit": "us/iter",
            "extra": "iterations: 5053\ncpu: 136.39063328715588 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2816.238750001283,
            "unit": "us/iter",
            "extra": "iterations: 248\ncpu: 2816.056979838777 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1046.2473552238473,
            "unit": "us/iter",
            "extra": "iterations: 670\ncpu: 1046.210491044795 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 77.90528899287185,
            "unit": "us/iter",
            "extra": "iterations: 8976\ncpu: 77.90055982620454 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 142.2549744517787,
            "unit": "us/iter",
            "extra": "iterations: 4971\ncpu: 142.24760510963824 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 262.80715073106745,
            "unit": "us/iter",
            "extra": "iterations: 2667\ncpu: 262.7916231721076 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 337.5830604584161,
            "unit": "us/iter",
            "extra": "iterations: 2051\ncpu: 337.570098488548 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4357.76998750157,
            "unit": "us/iter",
            "extra": "iterations: 160\ncpu: 4357.313424999987 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 970.3568878118765,
            "unit": "us/iter",
            "extra": "iterations: 722\ncpu: 970.3018337950261 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23503.588699986725,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23502.14163333343 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22647.813387104707,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22647.49267741932 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92576.38612496067,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92574.81287500013 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87825.80824998832,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87820.80924999747 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90855.93362499366,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90852.11000000015 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183593.87549992334,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183573.97225000226 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 332607.2704999206,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 332590.6835000012 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17525.473775003775,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17524.165750000975 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48196.22153333209,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48191.6875999976 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 99028.38442855813,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99018.54800000365 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382601.13749993255,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382586.982499987 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116992.37016667514,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116974.99849999341 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387513.9645001582,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387491.21050000214 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 128664.84700007275,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 128659.02720000122 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297724.01450009056,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297698.6084999851 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 299074.84699992894,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 299032.9050000184 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3a2f7c22b8c54d909accc5278ef8a4519088f160",
          "message": "fix: harden serialization validation and restrict supported platforms (#122)\n\nCrypto hardening:\n- Validate RSA public modulus/exponent on deserialization and bound the public exponent size\n- Bound accept-control tree recursion depth in secret-sharing convert\n- Reject degenerate/non-coprime accumulators before use in the two-Paillier equality proof and range-check the PDL response\n- Fix ecc_point_t deserialization to clear state on a null curve and call the ECDH exec function pointer correctly\n\nBuild system (#106, #120):\n- Drop iOS/Android/WASM support and Xcode helpers; support only 64-bit macOS and Linux, failing fast on unsupported platforms/architectures\n- Always enable stack protector and debug symbols\n\nExpand unit-test coverage across the affected crypto, protocol, and API paths.",
          "timestamp": "2026-07-12T02:23:24-07:00",
          "tree_id": "c625f9916f5c335e2510512c01399197b5d516ec",
          "url": "https://github.com/coinbase/cb-mpc/commit/3a2f7c22b8c54d909accc5278ef8a4519088f160"
        },
        "date": 1783850530341,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1356.247254863654,
            "unit": "us/iter",
            "extra": "iterations: 514\ncpu: 1356.2569182879377 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1235.3493485913762,
            "unit": "us/iter",
            "extra": "iterations: 568\ncpu: 1235.2670598591549 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1713.3622727273068,
            "unit": "us/iter",
            "extra": "iterations: 407\ncpu: 1713.1462604422607 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1605.4044581398007,
            "unit": "us/iter",
            "extra": "iterations: 430\ncpu: 1605.1849372093016 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 4059.459895349688,
            "unit": "us/iter",
            "extra": "iterations: 172\ncpu: 4059.0898372093034 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3943.231005682047,
            "unit": "us/iter",
            "extra": "iterations: 176\ncpu: 3942.847125000002 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 12348.30457894787,
            "unit": "us/iter",
            "extra": "iterations: 57\ncpu: 12348.240982456133 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 12374.57484482767,
            "unit": "us/iter",
            "extra": "iterations: 58\ncpu: 12372.874034482755 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1472.6545188287298,
            "unit": "us/iter",
            "extra": "iterations: 478\ncpu: 1472.5612761506268 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 6153.953052631279,
            "unit": "us/iter",
            "extra": "iterations: 114\ncpu: 6153.678342105264 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 2087.1513333336875,
            "unit": "us/iter",
            "extra": "iterations: 336\ncpu: 2086.8297500000003 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 14295.522489795316,
            "unit": "us/iter",
            "extra": "iterations: 49\ncpu: 14295.352775510206 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 4752.757802721351,
            "unit": "us/iter",
            "extra": "iterations: 147\ncpu: 4752.3936122448995 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 46856.57780000838,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 46852.98620000004 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 22603.112100000544,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 22598.796499999986 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 260956.04633330065,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 260932.88233333387 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.5201421701628292,
            "unit": "us/iter",
            "extra": "iterations: 1355207\ncpu: 0.5201442613563827 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9754.017541666826,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9753.391319444403 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9256.316133332803,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9255.28959999999 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35645.06535000192,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35639.430899999876 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.6127880787995768,
            "unit": "us/iter",
            "extra": "iterations: 1165084\ncpu: 0.6127516934401304 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 707.9222884614886,
            "unit": "us/iter",
            "extra": "iterations: 988\ncpu: 707.893513157902 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73539.31033331821,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73538.56522222202 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129687.04539998726,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129676.98399999962 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129686.31419998928,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129683.69419999703 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5370661222402456,
            "unit": "us/iter",
            "extra": "iterations: 1303268\ncpu: 0.5370570604050816 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.5384557079363971,
            "unit": "us/iter",
            "extra": "iterations: 1297772\ncpu: 0.538439617282546 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 8.766522008514496,
            "unit": "us/iter",
            "extra": "iterations: 109912\ncpu: 8.765903304461679 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 8.18955783557033,
            "unit": "us/iter",
            "extra": "iterations: 74902\ncpu: 8.189128968519132 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 9.626981198823907,
            "unit": "us/iter",
            "extra": "iterations: 85367\ncpu: 9.62653911933192 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 11.082613134910208,
            "unit": "us/iter",
            "extra": "iterations: 77412\ncpu: 11.082197320828636 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20469.577117650904,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20468.546499999968 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20462.75879412379,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20461.076676470464 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6697940651898684,
            "unit": "us/iter",
            "extra": "iterations: 1052401\ncpu: 0.6697966345527918 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6700705752045821,
            "unit": "us/iter",
            "extra": "iterations: 1052721\ncpu: 0.6700437095868815 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 355.09155104120487,
            "unit": "us/iter",
            "extra": "iterations: 1969\ncpu: 355.0932143219918 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 356.1241647179487,
            "unit": "us/iter",
            "extra": "iterations: 1967\ncpu: 356.10312811387723 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43844.78787500257,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43844.05287500037 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43998.04562498844,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43997.78368749985 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 992.8889900429193,
            "unit": "us/iter",
            "extra": "iterations: 703\ncpu: 992.8757780938843 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 908.682937743266,
            "unit": "us/iter",
            "extra": "iterations: 771\ncpu: 908.6407159532947 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 755.8654162160047,
            "unit": "us/iter",
            "extra": "iterations: 925\ncpu: 755.8504291892011 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 4457.020471337581,
            "unit": "us/iter",
            "extra": "iterations: 157\ncpu: 4456.624101910845 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 78.9554512456455,
            "unit": "us/iter",
            "extra": "iterations: 8871\ncpu: 78.95591973847324 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 139.4671747878978,
            "unit": "us/iter",
            "extra": "iterations: 5069\ncpu: 139.4582974945776 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2802.620521913604,
            "unit": "us/iter",
            "extra": "iterations: 251\ncpu: 2802.5402231076287 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1065.1088736685474,
            "unit": "us/iter",
            "extra": "iterations: 657\ncpu: 1065.0411628614931 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 79.4378839659799,
            "unit": "us/iter",
            "extra": "iterations: 8825\ncpu: 79.43309427761983 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 139.49354549196363,
            "unit": "us/iter",
            "extra": "iterations: 4858\ncpu: 139.48443289419262 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 267.0436874288006,
            "unit": "us/iter",
            "extra": "iterations: 2633\ncpu: 267.0355229775912 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 346.9996752929472,
            "unit": "us/iter",
            "extra": "iterations: 2048\ncpu: 346.98249218749476 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4371.869675000539,
            "unit": "us/iter",
            "extra": "iterations: 160\ncpu: 4371.836868750023 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 989.6048925033546,
            "unit": "us/iter",
            "extra": "iterations: 707\ncpu: 989.5772772277287 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23470.465733331974,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23469.250399999924 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22590.46370968023,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22589.32570967798 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92598.64512500826,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92592.992874998 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87902.45887496439,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87900.51624999507 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90852.81087499198,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90849.0772499988 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183742.62375004945,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183735.56524998945 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 332206.9294999892,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 332193.50999999617 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17520.602199999757,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17520.443524999508 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48206.33919998727,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48203.92673333345 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98953.35328571622,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98947.27657142864 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382515.1390001338,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382501.42449999205 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116914.04350002208,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116909.91816666951 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 388148.31149989006,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 388090.30199999484 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 126954.36140002128,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 126942.71359999901 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 298024.0155000047,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297998.10899999103 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 299309.2685001102,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 299283.1239999987 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "490d4c20e7cec3982417d398de162b1ad4a2e22e",
          "message": "feat: harden crypto/ZK/protocol primitives and expand test coverage (#123)\n\nCrypto:\n- add bn_t::jacobi and variable-time sum_mul (multi-scalar mul)\n- validate ecurve_t serialization and zero-fill secp256k1 point buffers\n- blind the secp256k1 ecmult gen context and handle equal-point doubling in secp256k1/ed25519 point addition\n- replace ed25519 is_in_subgroup with the point-halving test (eprint 2022/1164) and add fe half/sqrt helpers\n- drop the unused mod_t::b_pow_k_plus1 Barrett field\n- add horner_poly bn256_t and small-scalar variable-time variants\n\nZK:\n- template uc_batch_dl over bn_t/bn256_t so ed25519 uses bn256 arithmetic\n- add bn256_t support to Fischlin transcript hashing\n- use sum_mul in uc_dl verification\n\nProtocol:\n- reject non-positive bitlen in agree_random\n- validate contribution sizes in generate_sid_fixed_mp\n- check curve membership before hashing in the ECDSA-2PC ZK verify",
          "timestamp": "2026-07-15T08:01:28-07:00",
          "tree_id": "3240785428af1d0726825fae5bb83494491fec21",
          "url": "https://github.com/coinbase/cb-mpc/commit/490d4c20e7cec3982417d398de162b1ad4a2e22e"
        },
        "date": 1784129938861,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1218.914371079954,
            "unit": "us/iter",
            "extra": "iterations: 574\ncpu: 1218.7680139372824 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1227.1199965036137,
            "unit": "us/iter",
            "extra": "iterations: 572\ncpu: 1227.0693758741263 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1541.5326829265732,
            "unit": "us/iter",
            "extra": "iterations: 451\ncpu: 1541.45644345898 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1553.5068473451424,
            "unit": "us/iter",
            "extra": "iterations: 452\ncpu: 1553.3508761061944 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3486.967907216456,
            "unit": "us/iter",
            "extra": "iterations: 194\ncpu: 3486.6298762886568 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3592.662934010482,
            "unit": "us/iter",
            "extra": "iterations: 197\ncpu: 3592.6545685279175 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 10371.139159419925,
            "unit": "us/iter",
            "extra": "iterations: 69\ncpu: 10370.17563768115 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 10756.761920635061,
            "unit": "us/iter",
            "extra": "iterations: 63\ncpu: 10755.018619047614 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1333.5814933585698,
            "unit": "us/iter",
            "extra": "iterations: 527\ncpu: 1333.3907931688802 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 2065.3680562127624,
            "unit": "us/iter",
            "extra": "iterations: 338\ncpu: 2065.128068047338 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 1578.888684931583,
            "unit": "us/iter",
            "extra": "iterations: 438\ncpu: 1578.6346780821946 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 2497.5040252703966,
            "unit": "us/iter",
            "extra": "iterations: 277\ncpu: 2497.1387003610116 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 2753.736065574417,
            "unit": "us/iter",
            "extra": "iterations: 244\ncpu: 2753.1541475409776 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 4425.621282051358,
            "unit": "us/iter",
            "extra": "iterations: 156\ncpu: 4425.002993589745 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 13072.007844827785,
            "unit": "us/iter",
            "extra": "iterations: 58\ncpu: 13069.60810344829 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 19286.985675676446,
            "unit": "us/iter",
            "extra": "iterations: 37\ncpu: 19284.60670270271 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.3895582279536404,
            "unit": "us/iter",
            "extra": "iterations: 1799050\ncpu: 0.38953046830271537 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 8851.243544302035,
            "unit": "us/iter",
            "extra": "iterations: 79\ncpu: 8851.201101265899 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 8395.633506026285,
            "unit": "us/iter",
            "extra": "iterations: 83\ncpu: 8395.264891566247 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 32234.649523810993,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 32230.05495238088 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.5352855049720154,
            "unit": "us/iter",
            "extra": "iterations: 1305627\ncpu: 0.535239536253462 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 659.9271366635236,
            "unit": "us/iter",
            "extra": "iterations: 1061\ncpu: 659.9039585296852 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 68684.9549000044,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 68683.4183000002 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 120002.83616665304,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 119995.7643333344 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 119965.2428333214,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 119962.29399999928 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.3934704349137635,
            "unit": "us/iter",
            "extra": "iterations: 1777502\ncpu: 0.39345941664199585 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.39299592956482027,
            "unit": "us/iter",
            "extra": "iterations: 1781382\ncpu: 0.39296701830376124 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 8.920156822506952,
            "unit": "us/iter",
            "extra": "iterations: 87226\ncpu: 8.919627301492588 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 6.589649664680709,
            "unit": "us/iter",
            "extra": "iterations: 86186\ncpu: 6.589492330540779 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 8.593527396504573,
            "unit": "us/iter",
            "extra": "iterations: 81379\ncpu: 8.592457181828397 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 9.975433037161478,
            "unit": "us/iter",
            "extra": "iterations: 89475\ncpu: 9.974114646549168 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 18493.90673684363,
            "unit": "us/iter",
            "extra": "iterations: 38\ncpu: 18492.274684209962 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 18487.15589472991,
            "unit": "us/iter",
            "extra": "iterations: 38\ncpu: 18486.658473684176 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5542161506513937,
            "unit": "us/iter",
            "extra": "iterations: 1262624\ncpu: 0.5541370360455684 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.5549524145166159,
            "unit": "us/iter",
            "extra": "iterations: 1261267\ncpu: 0.5548708362305408 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 331.3660643330256,
            "unit": "us/iter",
            "extra": "iterations: 2114\ncpu: 331.3478349101197 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 332.8539653040793,
            "unit": "us/iter",
            "extra": "iterations: 2104\ncpu: 332.8143868821335 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 39876.62838888658,
            "unit": "us/iter",
            "extra": "iterations: 18\ncpu: 39874.04977777784 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 39873.34144443998,
            "unit": "us/iter",
            "extra": "iterations: 18\ncpu: 39868.98216666645 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 928.364137150484,
            "unit": "us/iter",
            "extra": "iterations: 751\ncpu: 928.3182836218273 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 930.4807870374509,
            "unit": "us/iter",
            "extra": "iterations: 756\ncpu: 930.4653267195761 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 764.0588466592907,
            "unit": "us/iter",
            "extra": "iterations: 913\ncpu: 764.0138992332978 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 3219.720036867233,
            "unit": "us/iter",
            "extra": "iterations: 217\ncpu: 3219.5833824884257 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 78.43931126274681,
            "unit": "us/iter",
            "extra": "iterations: 8941\ncpu: 78.42889475450121 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 136.44708289856842,
            "unit": "us/iter",
            "extra": "iterations: 5175\ncpu: 136.43711227053285 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2732.3732941184453,
            "unit": "us/iter",
            "extra": "iterations: 255\ncpu: 2732.2321411764847 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1073.7527300609893,
            "unit": "us/iter",
            "extra": "iterations: 652\ncpu: 1073.7174049079615 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 78.93275118213637,
            "unit": "us/iter",
            "extra": "iterations: 8882\ncpu: 78.93002431884608 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 143.37012937138536,
            "unit": "us/iter",
            "extra": "iterations: 4947\ncpu: 143.35097938143986 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 259.8912866170601,
            "unit": "us/iter",
            "extra": "iterations: 2690\ncpu: 259.88094646841034 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 332.71632141151997,
            "unit": "us/iter",
            "extra": "iterations: 2097\ncpu: 332.69299570815247 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4364.5952937481525,
            "unit": "us/iter",
            "extra": "iterations: 160\ncpu: 4364.2360000001545 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 998.6663594866069,
            "unit": "us/iter",
            "extra": "iterations: 701\ncpu: 998.5845891583218 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 21225.479939389377,
            "unit": "us/iter",
            "extra": "iterations: 33\ncpu: 21224.856151515283 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 20417.135647061084,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20416.484029412044 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 83624.78799995188,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 83620.90412499868 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 79536.28933334282,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 79533.52566666657 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 84084.99122222363,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 84075.50633333155 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 167601.6792499695,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 167593.9745000079 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 303612.8614999143,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 303611.9429999928 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 16103.889139537578,
            "unit": "us/iter",
            "extra": "iterations: 43\ncpu: 16101.761627906895 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 44581.20756248718,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 44575.78831249975 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 90233.9016249698,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90225.03937499948 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 345392.17499991535,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 345383.3275000022 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 107296.17249997622,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 107286.27100000191 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 349804.9554998488,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 349726.2614999954 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 116904.2351666576,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116890.50316667248 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 268076.1873333116,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 268060.64166665537 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 270063.7989999753,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 270033.6013333337 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "23b1ac68670255ce1629b175a242af45f9f07174",
          "message": "fix: correct sign of Paillier-decrypted s in ECDSA-2P signing resulting in a security bug (#124)",
          "timestamp": "2026-07-21T11:50:04-07:00",
          "tree_id": "cd237abad1d771cbabda64536b264ec1afabe5d7",
          "url": "https://github.com/coinbase/cb-mpc/commit/23b1ac68670255ce1629b175a242af45f9f07174"
        },
        "date": 1784662206765,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1376.8703137255966,
            "unit": "us/iter",
            "extra": "iterations: 510\ncpu: 1376.7545176470587 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1286.371147601523,
            "unit": "us/iter",
            "extra": "iterations: 542\ncpu: 1286.3566439114393 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1686.7373870189576,
            "unit": "us/iter",
            "extra": "iterations: 416\ncpu: 1686.5407668269231 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1601.8610570776857,
            "unit": "us/iter",
            "extra": "iterations: 438\ncpu: 1601.8490890410965 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3638.0883262027933,
            "unit": "us/iter",
            "extra": "iterations: 187\ncpu: 3637.837588235297 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3588.7681836725833,
            "unit": "us/iter",
            "extra": "iterations: 196\ncpu: 3588.809469387752 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 10432.242174601924,
            "unit": "us/iter",
            "extra": "iterations: 63\ncpu: 10431.337730158733 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 10415.789104477717,
            "unit": "us/iter",
            "extra": "iterations: 67\ncpu: 10414.721298507466 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1430.9495983436766,
            "unit": "us/iter",
            "extra": "iterations: 483\ncpu: 1430.911165631468 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 2281.836508142813,
            "unit": "us/iter",
            "extra": "iterations: 307\ncpu: 2281.552824104236 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 1728.0545892419273,
            "unit": "us/iter",
            "extra": "iterations: 409\ncpu: 1728.0258239608797 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 2731.1292343750183,
            "unit": "us/iter",
            "extra": "iterations: 256\ncpu: 2730.717124999997 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 3010.6965324073876,
            "unit": "us/iter",
            "extra": "iterations: 216\ncpu: 3010.582888888891 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 5208.957049999299,
            "unit": "us/iter",
            "extra": "iterations: 100\ncpu: 5207.939780000003 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 14132.979306122234,
            "unit": "us/iter",
            "extra": "iterations: 49\ncpu: 14132.940714285714 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 21291.11784848426,
            "unit": "us/iter",
            "extra": "iterations: 33\ncpu: 21289.116363636393 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.6549058167615105,
            "unit": "us/iter",
            "extra": "iterations: 1072951\ncpu: 0.6548207094266175 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 10990.488609376569,
            "unit": "us/iter",
            "extra": "iterations: 64\ncpu: 10988.741515625012 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 10421.33967163877,
            "unit": "us/iter",
            "extra": "iterations: 67\ncpu: 10420.34956716413 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 40584.32535293832,
            "unit": "us/iter",
            "extra": "iterations: 17\ncpu: 40584.72876470589 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.7080877992454859,
            "unit": "us/iter",
            "extra": "iterations: 988152\ncpu: 0.7079568072523276 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 792.9909943310687,
            "unit": "us/iter",
            "extra": "iterations: 882\ncpu: 792.812094104308 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 83229.53687502377,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 83212.24799999883 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 146356.5172000017,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 146342.59919999976 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 147011.0929999464,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 146987.47719999688 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6551649278073973,
            "unit": "us/iter",
            "extra": "iterations: 1069571\ncpu: 0.6550703693349931 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6536277164743948,
            "unit": "us/iter",
            "extra": "iterations: 1069631\ncpu: 0.6535581887585726 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 8.328379798053628,
            "unit": "us/iter",
            "extra": "iterations: 83784\ncpu: 8.327383474171645 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 8.29848992831967,
            "unit": "us/iter",
            "extra": "iterations: 69055\ncpu: 8.297596958945984 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 8.58519448545184,
            "unit": "us/iter",
            "extra": "iterations: 75872\ncpu: 8.585278482180435 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 8.144654945182756,
            "unit": "us/iter",
            "extra": "iterations: 88015\ncpu: 8.143970368687036 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 23146.635800003423,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23143.5163333335 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 23215.925900012735,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23214.098033333623 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7629399527005615,
            "unit": "us/iter",
            "extra": "iterations: 917127\ncpu: 0.7628432114636113 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7615671001523306,
            "unit": "us/iter",
            "extra": "iterations: 917524\ncpu: 0.7614812953121874 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 398.5798037542886,
            "unit": "us/iter",
            "extra": "iterations: 1758\ncpu: 398.5544715585891 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 398.7221687499311,
            "unit": "us/iter",
            "extra": "iterations: 1760\ncpu: 398.6738153409129 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 49513.40849999854,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 49505.920714285676 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 49470.472928565614,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 49467.25471428489 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 1113.2515899055988,
            "unit": "us/iter",
            "extra": "iterations: 634\ncpu: 1113.1831735016217 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 1045.6520640835236,
            "unit": "us/iter",
            "extra": "iterations: 671\ncpu: 1045.5543353204027 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 852.149829683995,
            "unit": "us/iter",
            "extra": "iterations: 822\ncpu: 852.0387481751701 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 3751.8170695189824,
            "unit": "us/iter",
            "extra": "iterations: 187\ncpu: 3751.4418021388983 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 86.65351461120244,
            "unit": "us/iter",
            "extra": "iterations: 8076\ncpu: 86.63388484398124 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 155.63322395720442,
            "unit": "us/iter",
            "extra": "iterations: 4483\ncpu: 155.61502542939792 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2996.2051666651446,
            "unit": "us/iter",
            "extra": "iterations: 234\ncpu: 2996.073790598318 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1200.0036735039002,
            "unit": "us/iter",
            "extra": "iterations: 585\ncpu: 1199.826668376135 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 87.10798183628395,
            "unit": "us/iter",
            "extra": "iterations: 8038\ncpu: 87.10569619308211 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 163.71081080453544,
            "unit": "us/iter",
            "extra": "iterations: 4313\ncpu: 163.69741942964038 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 291.6916605505553,
            "unit": "us/iter",
            "extra": "iterations: 2398\ncpu: 291.6889024186721 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 393.02560740326726,
            "unit": "us/iter",
            "extra": "iterations: 1783\ncpu: 392.9733712843544 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4690.216563756243,
            "unit": "us/iter",
            "extra": "iterations: 149\ncpu: 4690.070771812392 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1115.2614114829764,
            "unit": "us/iter",
            "extra": "iterations: 627\ncpu: 1115.0409027113471 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 26504.606769234528,
            "unit": "us/iter",
            "extra": "iterations: 26\ncpu: 26501.49857692423 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 25466.285629624545,
            "unit": "us/iter",
            "extra": "iterations: 27\ncpu: 25464.57203703767 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 104786.07514284833,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 104780.5599999947 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 99361.63485716471,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99355.1888571379 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 102545.65728571053,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 102546.61371428547 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 212467.6883333147,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 212459.52233332826 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 378557.6504999426,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 378523.95199999475 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 19599.509777776802,
            "unit": "us/iter",
            "extra": "iterations: 36\ncpu: 19598.74333333289 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 54494.052384598035,
            "unit": "us/iter",
            "extra": "iterations: 13\ncpu: 54478.789769234485 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 111614.95850001303,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 111612.8506666693 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 432205.1334997923,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 432174.23650000343 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 132094.01600006458,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 132078.17940000267 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 438129.6859999111,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 438089.3215000015 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 143371.1325999866,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 143358.83300000205 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 335549.6179999591,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 335530.0574999944 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 337527.1520001206,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 337521.4005000089 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf82c0baf8f5f37d0e1937c37544002740873e22",
          "message": "fix: validate R1/R2 points are on curve in ECDSA2P (#125)",
          "timestamp": "2026-07-22T13:25:18-07:00",
          "tree_id": "87911b0d6617e12399e3be4251db083487cd3a89",
          "url": "https://github.com/coinbase/cb-mpc/commit/bf82c0baf8f5f37d0e1937c37544002740873e22"
        },
        "date": 1784754275680,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1301.972522305039,
            "unit": "us/iter",
            "extra": "iterations: 538\ncpu: 1301.9054460966543 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1200.626294520782,
            "unit": "us/iter",
            "extra": "iterations: 584\ncpu: 1200.4938972602738 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1622.4941879349087,
            "unit": "us/iter",
            "extra": "iterations: 431\ncpu: 1622.3745081206498 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1528.1987722343993,
            "unit": "us/iter",
            "extra": "iterations: 461\ncpu: 1527.968835140998 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3661.786937171781,
            "unit": "us/iter",
            "extra": "iterations: 191\ncpu: 3661.496465968586 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3546.7055459191347,
            "unit": "us/iter",
            "extra": "iterations: 196\ncpu: 3546.3187295918347 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 10238.712180555214,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 10238.162749999989 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 10540.055300001377,
            "unit": "us/iter",
            "extra": "iterations: 70\ncpu: 10538.44505714286 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1291.67398703708,
            "unit": "us/iter",
            "extra": "iterations: 540\ncpu: 1291.6489851851857 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 2126.101349397889,
            "unit": "us/iter",
            "extra": "iterations: 332\ncpu: 2125.841783132529 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 1546.9216430154852,
            "unit": "us/iter",
            "extra": "iterations: 451\ncpu: 1546.8267472283826 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 2518.648046594783,
            "unit": "us/iter",
            "extra": "iterations: 279\ncpu: 2518.421867383509 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 2867.0517468346306,
            "unit": "us/iter",
            "extra": "iterations: 237\ncpu: 2866.956337552745 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 4754.507368054483,
            "unit": "us/iter",
            "extra": "iterations: 144\ncpu: 4753.664312500005 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 13117.386684211453,
            "unit": "us/iter",
            "extra": "iterations: 57\ncpu: 13116.810561403512 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 19260.77352777611,
            "unit": "us/iter",
            "extra": "iterations: 36\ncpu: 19257.512416666657 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.5549159768650666,
            "unit": "us/iter",
            "extra": "iterations: 1261474\ncpu: 0.5548701201927293 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9787.498847221817,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9786.777777777761 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9250.873493335046,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9250.679693333363 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35607.876699998546,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35603.64524999997 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.6453277730848546,
            "unit": "us/iter",
            "extra": "iterations: 1080827\ncpu: 0.6450467725177151 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 708.4234070704281,
            "unit": "us/iter",
            "extra": "iterations: 990\ncpu: 708.3599969696836 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73540.7366666752,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73531.18277777702 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129588.56100003686,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129582.15020000239 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129592.38439998445,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129577.77400000053 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.559997215558482,
            "unit": "us/iter",
            "extra": "iterations: 1247647\ncpu: 0.5599320544993971 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.5602898551421468,
            "unit": "us/iter",
            "extra": "iterations: 1249845\ncpu: 0.5602367861614773 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 8.220211330883224,
            "unit": "us/iter",
            "extra": "iterations: 87919\ncpu: 8.219368077434646 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 7.9549145058021145,
            "unit": "us/iter",
            "extra": "iterations: 69841\ncpu: 7.952941280909351 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 10.941092359416809,
            "unit": "us/iter",
            "extra": "iterations: 79418\ncpu: 10.939899204210692 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 9.448331886869484,
            "unit": "us/iter",
            "extra": "iterations: 79274\ncpu: 9.447563715720111 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20541.740705873643,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20538.05094117636 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20485.23353332712,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 20482.76043333317 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6820690273107262,
            "unit": "us/iter",
            "extra": "iterations: 1029013\ncpu: 0.6820266031624419 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6796900740108307,
            "unit": "us/iter",
            "extra": "iterations: 1032824\ncpu: 0.6795835524736111 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 355.9664679877775,
            "unit": "us/iter",
            "extra": "iterations: 1968\ncpu: 355.906589430886 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 355.7978998985415,
            "unit": "us/iter",
            "extra": "iterations: 1968\ncpu: 355.7716986788616 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 44611.97293750274,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 44610.717812501476 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43867.72362499869,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43863.69624999986 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 989.7981156559831,
            "unit": "us/iter",
            "extra": "iterations: 709\ncpu: 989.7723963328743 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 909.9448279429962,
            "unit": "us/iter",
            "extra": "iterations: 773\ncpu: 909.9106041396919 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 753.4939223300262,
            "unit": "us/iter",
            "extra": "iterations: 927\ncpu: 753.4098705502034 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 3347.6404162675344,
            "unit": "us/iter",
            "extra": "iterations: 209\ncpu: 3347.457344497589 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.11060156247974,
            "unit": "us/iter",
            "extra": "iterations: 9088\ncpu: 77.10147304137328 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 139.18173697715787,
            "unit": "us/iter",
            "extra": "iterations: 5068\ncpu: 139.17818646408656 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2817.1077991970947,
            "unit": "us/iter",
            "extra": "iterations: 249\ncpu: 2816.699847389727 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1073.353542801935,
            "unit": "us/iter",
            "extra": "iterations: 514\ncpu: 1073.3098949415598 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 77.56013827191585,
            "unit": "us/iter",
            "extra": "iterations: 9004\ncpu: 77.5533191914689 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 143.08520585182515,
            "unit": "us/iter",
            "extra": "iterations: 4819\ncpu: 143.07308715501182 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 263.4355698844355,
            "unit": "us/iter",
            "extra": "iterations: 2683\ncpu: 263.4233466269161 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 349.6574661059342,
            "unit": "us/iter",
            "extra": "iterations: 2021\ncpu: 349.6272474022688 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4441.751735849726,
            "unit": "us/iter",
            "extra": "iterations: 159\ncpu: 4441.302421383674 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 987.3751336151865,
            "unit": "us/iter",
            "extra": "iterations: 711\ncpu: 987.3010886076339 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23465.222733345097,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23461.73883333336 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22568.317612900322,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22565.36422580593 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92549.49400002488,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92546.30150000054 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87788.67624999976,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87785.49962499937 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90855.33850003457,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90851.57199999827 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 184311.1307499612,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 184284.639750004 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 332023.56500009954,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 332007.2154999991 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17534.544124998774,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17533.662424999362 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48957.443133319124,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48953.80906666939 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 99012.34042854412,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98993.29828570965 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382703.1995001562,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382693.076999999 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 118813.12866663998,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 118791.14250000574 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387404.3470000288,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387329.78999999544 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 126906.98400001565,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 126886.3797999984 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297327.61300010676,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297310.7130000017 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 298292.9579998199,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 298269.60200000484 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4181ea23cbb8e99b014df24656e0e965bc74d966",
          "message": "fix: never return unverified output on failure (#126)\n\nAES-GCM decrypt now clears the output buffer up front and only assigns the decrypted plaintext after the auth tag verifies, so a failed decryption (tampered ciphertext, wrong auth data, short input) leaves no unauthenticated bytes in the caller's buffer. Also check the cipher update length before finalizing.\n\nSchnorr 2P/MP sign_batch now build signatures into a local buffer and only move them into the caller's `sigs` vector once every signature has verified. On any failure `sigs` is left cleared instead of holding partial or unverified signatures. Documented this contract in the protocol headers.\n\nAdds regression tests asserting the output buffers are empty after failed AES-GCM decrypt and ECIES decrypt.",
          "timestamp": "2026-07-23T21:33:18-07:00",
          "tree_id": "efc66b5c4ae8b5bdaad1284f62c82213f5377228",
          "url": "https://github.com/coinbase/cb-mpc/commit/4181ea23cbb8e99b014df24656e0e965bc74d966"
        },
        "date": 1784869834348,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1317.8095187967324,
            "unit": "us/iter",
            "extra": "iterations: 532\ncpu: 1317.643394736842 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1198.4015060031818,
            "unit": "us/iter",
            "extra": "iterations: 583\ncpu: 1198.2925849056605 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1639.101733645097,
            "unit": "us/iter",
            "extra": "iterations: 428\ncpu: 1638.906413551402 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1528.8542429500599,
            "unit": "us/iter",
            "extra": "iterations: 461\ncpu: 1528.692340563992 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3588.892706806129,
            "unit": "us/iter",
            "extra": "iterations: 191\ncpu: 3588.3061727748704 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3517.150898989776,
            "unit": "us/iter",
            "extra": "iterations: 198\ncpu: 3516.8754393939425 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 10445.005400001368,
            "unit": "us/iter",
            "extra": "iterations: 65\ncpu: 10443.586323076916 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 10357.075641789366,
            "unit": "us/iter",
            "extra": "iterations: 67\ncpu: 10356.366373134333 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1350.024055449272,
            "unit": "us/iter",
            "extra": "iterations: 523\ncpu: 1349.909349904399 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 2119.837329304755,
            "unit": "us/iter",
            "extra": "iterations: 331\ncpu: 2119.67617220544 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 1598.6618160920557,
            "unit": "us/iter",
            "extra": "iterations: 435\ncpu: 1598.5292344827612 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 2555.724908424697,
            "unit": "us/iter",
            "extra": "iterations: 273\ncpu: 2555.506897435899 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 3044.5964449153644,
            "unit": "us/iter",
            "extra": "iterations: 236\ncpu: 3044.420343220338 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 4702.62575333436,
            "unit": "us/iter",
            "extra": "iterations: 150\ncpu: 4702.325186666662 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 13449.607509434125,
            "unit": "us/iter",
            "extra": "iterations: 53\ncpu: 13448.983754716981 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 19820.788916667374,
            "unit": "us/iter",
            "extra": "iterations: 36\ncpu: 19819.10108333334 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.5418096622683947,
            "unit": "us/iter",
            "extra": "iterations: 1300026\ncpu: 0.5417574963885303 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9747.44766666428,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9746.757208333376 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9258.91331999992,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9258.563786666704 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35630.28810000333,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35628.036650000184 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.6245658511039023,
            "unit": "us/iter",
            "extra": "iterations: 1118941\ncpu: 0.6245127911123132 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 707.999010111081,
            "unit": "us/iter",
            "extra": "iterations: 989\ncpu: 707.9677785642099 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73556.75799999517,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73553.17800000055 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129786.09199999482,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129783.35259999768 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129780.836000009,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129764.10620000251 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5421387977787412,
            "unit": "us/iter",
            "extra": "iterations: 1295136\ncpu: 0.5420828770105864 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.5397296615718506,
            "unit": "us/iter",
            "extra": "iterations: 1296671\ncpu: 0.5397054773338694 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 8.809186294842732,
            "unit": "us/iter",
            "extra": "iterations: 74731\ncpu: 8.808122720156131 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 8.839568341919403,
            "unit": "us/iter",
            "extra": "iterations: 78217\ncpu: 8.838641701931607 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 8.510320655432105,
            "unit": "us/iter",
            "extra": "iterations: 85135\ncpu: 8.50964230927383 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 8.803206180285647,
            "unit": "us/iter",
            "extra": "iterations: 70288\ncpu: 8.80228341964465 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20486.79461764844,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20485.44591176484 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20493.38626470805,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20490.814500000037 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.685182196168737,
            "unit": "us/iter",
            "extra": "iterations: 1023364\ncpu: 0.6850884875762514 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6971263090671381,
            "unit": "us/iter",
            "extra": "iterations: 1008447\ncpu: 0.6970503982856838 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 355.8107220528211,
            "unit": "us/iter",
            "extra": "iterations: 1968\ncpu: 355.7969385162543 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 355.4315236162531,
            "unit": "us/iter",
            "extra": "iterations: 1969\ncpu: 355.4063671914654 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43797.67112502009,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43794.81525000095 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43818.01112501194,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43810.86318749894 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 1008.2609455586971,
            "unit": "us/iter",
            "extra": "iterations: 698\ncpu: 1008.1325630372583 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 914.8857124184325,
            "unit": "us/iter",
            "extra": "iterations: 765\ncpu: 914.7718235294038 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 769.8152791208186,
            "unit": "us/iter",
            "extra": "iterations: 910\ncpu: 769.7617340659173 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 3361.030461539153,
            "unit": "us/iter",
            "extra": "iterations: 208\ncpu: 3360.9195913461267 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 78.84493440594002,
            "unit": "us/iter",
            "extra": "iterations: 8888\ncpu: 78.8317857785778 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 142.78908861774738,
            "unit": "us/iter",
            "extra": "iterations: 4999\ncpu: 142.77863152630604 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2825.5355778687544,
            "unit": "us/iter",
            "extra": "iterations: 244\ncpu: 2825.2229221311563 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1084.5312201549966,
            "unit": "us/iter",
            "extra": "iterations: 645\ncpu: 1084.4436914728985 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 79.23848220358077,
            "unit": "us/iter",
            "extra": "iterations: 8822\ncpu: 79.22950952165063 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 146.6434415937132,
            "unit": "us/iter",
            "extra": "iterations: 4794\ncpu: 146.6273865248234 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 265.4108714447095,
            "unit": "us/iter",
            "extra": "iterations: 2637\ncpu: 265.3770159271941 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 350.3623939092831,
            "unit": "us/iter",
            "extra": "iterations: 2003\ncpu: 350.3140554168851 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4428.623987420889,
            "unit": "us/iter",
            "extra": "iterations: 159\ncpu: 4427.997465408913 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1007.1032060517168,
            "unit": "us/iter",
            "extra": "iterations: 694\ncpu: 1007.009135446686 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23490.020400004145,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23488.37583333155 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22561.27209677523,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22559.362677419183 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92561.38187504347,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92556.65950000491 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87852.79525000078,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87850.34875000264 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90843.52237499616,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90833.66499999812 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183492.8895000303,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183476.7754999973 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 332106.9114999773,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 332064.8094999967 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17477.139425000132,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17474.11329999977 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48263.18821431284,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48259.227642855 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98757.94814284485,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98750.02242856518 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382778.1340000911,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382742.222499985 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 117081.14650006487,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 117069.32366666933 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387489.04800013406,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387483.2799999979 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127069.38060000539,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127064.59080000059 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297396.14449999866,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297359.17150000547 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 299604.9145001507,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 299585.019999995 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "56ff32418fd35ff97052ec86132998142a31296a",
          "message": "docs: clarify ECDSA-2P scalar-detached blob is not public-only (#128)",
          "timestamp": "2026-08-04T10:20:12-07:00",
          "tree_id": "bdf27b9c3246b39e8289adba74337605688e9071",
          "url": "https://github.com/coinbase/cb-mpc/commit/56ff32418fd35ff97052ec86132998142a31296a"
        },
        "date": 1785866398446,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1385.5492003967486,
            "unit": "us/iter",
            "extra": "iterations: 504\ncpu: 1385.4225198412698 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1286.9315600740513,
            "unit": "us/iter",
            "extra": "iterations: 541\ncpu: 1286.740731977819 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1693.0428502415884,
            "unit": "us/iter",
            "extra": "iterations: 414\ncpu: 1692.8349782608695 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1600.6513356166442,
            "unit": "us/iter",
            "extra": "iterations: 438\ncpu: 1600.3988470319628 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3672.2858042332196,
            "unit": "us/iter",
            "extra": "iterations: 189\ncpu: 3671.9234179894147 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3574.0729796956944,
            "unit": "us/iter",
            "extra": "iterations: 197\ncpu: 3573.5119593908607 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 10469.322117644959,
            "unit": "us/iter",
            "extra": "iterations: 68\ncpu: 10468.638470588241 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 10496.433483871031,
            "unit": "us/iter",
            "extra": "iterations: 62\ncpu: 10495.678274193555 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1437.1726045079995,
            "unit": "us/iter",
            "extra": "iterations: 488\ncpu: 1437.1117786885236 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 2278.5208376623,
            "unit": "us/iter",
            "extra": "iterations: 308\ncpu: 2278.433993506491 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 1735.0544224996154,
            "unit": "us/iter",
            "extra": "iterations: 400\ncpu: 1734.7813200000007 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 2746.545505882144,
            "unit": "us/iter",
            "extra": "iterations: 255\ncpu: 2746.362329411767 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 3158.731802751732,
            "unit": "us/iter",
            "extra": "iterations: 218\ncpu: 3158.564944954127 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 5350.475118518295,
            "unit": "us/iter",
            "extra": "iterations: 135\ncpu: 5350.005637037035 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 13922.105270831746,
            "unit": "us/iter",
            "extra": "iterations: 48\ncpu: 13919.454166666661 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 20829.022515155168,
            "unit": "us/iter",
            "extra": "iterations: 33\ncpu: 20827.62866666663 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.6618580806242083,
            "unit": "us/iter",
            "extra": "iterations: 1059355\ncpu: 0.6618021918997844 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 11013.385539684798,
            "unit": "us/iter",
            "extra": "iterations: 63\ncpu: 11011.90931746021 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 10433.4155970135,
            "unit": "us/iter",
            "extra": "iterations: 67\ncpu: 10432.667149253692 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 40248.28723528545,
            "unit": "us/iter",
            "extra": "iterations: 17\ncpu: 40246.344705882024 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.7206627776967091,
            "unit": "us/iter",
            "extra": "iterations: 973094\ncpu: 0.7206189720623108 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 794.0094654589788,
            "unit": "us/iter",
            "extra": "iterations: 883\ncpu: 793.931878822172 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 83139.4693749985,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 83131.57137499872 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 146518.0390000569,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 146506.0084000015 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 146533.11099991697,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 146515.86260000043 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6630658434766472,
            "unit": "us/iter",
            "extra": "iterations: 1054759\ncpu: 0.663021163128255 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6621629727717657,
            "unit": "us/iter",
            "extra": "iterations: 1051961\ncpu: 0.6621658302921626 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 11.091315979857045,
            "unit": "us/iter",
            "extra": "iterations: 70495\ncpu: 11.090431321370204 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 6.5496817463540244,
            "unit": "us/iter",
            "extra": "iterations: 79732\ncpu: 6.549112526965253 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 8.78884263259628,
            "unit": "us/iter",
            "extra": "iterations: 81243\ncpu: 8.788146584936527 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 9.82505639446321,
            "unit": "us/iter",
            "extra": "iterations: 80859\ncpu: 9.824342175886423 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 23144.966966659314,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23143.826133333318 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 23133.510733335548,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23128.946366666507 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7899737430930112,
            "unit": "us/iter",
            "extra": "iterations: 889823\ncpu: 0.7898813426939973 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.784745495694782,
            "unit": "us/iter",
            "extra": "iterations: 881934\ncpu: 0.7846093426492091 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 399.91068260128174,
            "unit": "us/iter",
            "extra": "iterations: 2322\ncpu: 399.87855512489267 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 400.07275757562286,
            "unit": "us/iter",
            "extra": "iterations: 1749\ncpu: 400.04692109776465 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 49551.78149998574,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 49547.75828571404 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 49507.27728571889,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 49502.921928572214 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 1050.4959374068524,
            "unit": "us/iter",
            "extra": "iterations: 671\ncpu: 1050.4186825633496 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 984.1181037864704,
            "unit": "us/iter",
            "extra": "iterations: 713\ncpu: 984.0146171107704 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 867.2121723203064,
            "unit": "us/iter",
            "extra": "iterations: 737\ncpu: 867.1555508819762 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 3746.172449196324,
            "unit": "us/iter",
            "extra": "iterations: 187\ncpu: 3745.731197860875 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 89.10064441957319,
            "unit": "us/iter",
            "extra": "iterations: 8046\ncpu: 89.09903330847757 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 156.5892053511393,
            "unit": "us/iter",
            "extra": "iterations: 4485\ncpu: 156.58089230769247 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 3002.5559829772783,
            "unit": "us/iter",
            "extra": "iterations: 235\ncpu: 3002.3967148935676 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1204.2089672416391,
            "unit": "us/iter",
            "extra": "iterations: 580\ncpu: 1204.0647017241604 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 87.50775873650043,
            "unit": "us/iter",
            "extra": "iterations: 8041\ncpu: 87.5004817808746 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 162.07876752847457,
            "unit": "us/iter",
            "extra": "iterations: 4293\ncpu: 162.0653074772865 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 291.96520734241443,
            "unit": "us/iter",
            "extra": "iterations: 2397\ncpu: 291.94300458907423 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 389.65275572936326,
            "unit": "us/iter",
            "extra": "iterations: 1789\ncpu: 389.6129949692482 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4729.24328187829,
            "unit": "us/iter",
            "extra": "iterations: 149\ncpu: 4728.901389261594 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1121.73315359978,
            "unit": "us/iter",
            "extra": "iterations: 625\ncpu: 1121.6720399999758 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 26482.072730774373,
            "unit": "us/iter",
            "extra": "iterations: 26\ncpu: 26479.17565384607 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 25488.659037044406,
            "unit": "us/iter",
            "extra": "iterations: 27\ncpu: 25487.545259257637 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 104876.2169999853,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 104866.78842857243 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 99577.49142859029,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99565.45714285474 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 102743.44314283163,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 102736.28057142657 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 217178.28499989386,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 217139.3196666524 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 375163.17050017277,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 375116.9555000047 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 19611.11072221734,
            "unit": "us/iter",
            "extra": "iterations: 36\ncpu: 19608.431777778416 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 54444.04769230879,
            "unit": "us/iter",
            "extra": "iterations: 13\ncpu: 54438.30407692146 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 116280.32599999946,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116269.65633332513 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 432310.74000004807,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 432242.255999995 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 132024.67760002037,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 132004.22339999705 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 438017.95900003525,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 437983.65999998624 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 143314.9682000476,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 143305.4124000023 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 336283.926500073,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 336255.97100001416 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 336980.63200017717,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 336934.53649999585 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2369813b8b0507ce20febd1d81ef1708cdbb42d7",
          "message": "chore: Harden crypto validation and protocol binding (#130)",
          "timestamp": "2026-08-07T12:41:03-07:00",
          "tree_id": "0361d3a3555b602da3fc72e2269b0e1166f53123",
          "url": "https://github.com/coinbase/cb-mpc/commit/2369813b8b0507ce20febd1d81ef1708cdbb42d7"
        },
        "date": 1786133969169,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1303.398558052799,
            "unit": "us/iter",
            "extra": "iterations: 534\ncpu: 1303.2081741573036 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1180.588911371163,
            "unit": "us/iter",
            "extra": "iterations: 598\ncpu: 1180.5329515050164 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1621.9292800927735,
            "unit": "us/iter",
            "extra": "iterations: 432\ncpu: 1621.8061342592594 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1489.0250471092802,
            "unit": "us/iter",
            "extra": "iterations: 467\ncpu: 1488.9405567451818 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3600.164378787043,
            "unit": "us/iter",
            "extra": "iterations: 198\ncpu: 3599.981621212122 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3546.9327839194157,
            "unit": "us/iter",
            "extra": "iterations: 199\ncpu: 3546.7582814070365 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 10318.15714925381,
            "unit": "us/iter",
            "extra": "iterations: 67\ncpu: 10317.886850746265 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 10360.322913043818,
            "unit": "us/iter",
            "extra": "iterations: 69\ncpu: 10359.829260869568 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1305.2710730338501,
            "unit": "us/iter",
            "extra": "iterations: 534\ncpu: 1305.231925093633 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 2123.251268292362,
            "unit": "us/iter",
            "extra": "iterations: 328\ncpu: 2123.1167103658536 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 1571.7087804874739,
            "unit": "us/iter",
            "extra": "iterations: 451\ncpu: 1571.6517073170694 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 2579.386645985376,
            "unit": "us/iter",
            "extra": "iterations: 274\ncpu: 2579.1305145985416 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 3030.7263959188354,
            "unit": "us/iter",
            "extra": "iterations: 245\ncpu: 3030.6146693877586 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 4729.021832168222,
            "unit": "us/iter",
            "extra": "iterations: 143\ncpu: 4728.586839160839 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 13398.468000001561,
            "unit": "us/iter",
            "extra": "iterations: 55\ncpu: 13398.1935272727 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 18682.338314283697,
            "unit": "us/iter",
            "extra": "iterations: 35\ncpu: 18681.568428571434 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.5275689803204234,
            "unit": "us/iter",
            "extra": "iterations: 1326603\ncpu: 0.5275436705630853 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9764.122819446027,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9763.731319444425 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9256.236368421947,
            "unit": "us/iter",
            "extra": "iterations: 76\ncpu: 9255.882815789537 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35636.83179999089,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35634.69850000019 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.618700597664853,
            "unit": "us/iter",
            "extra": "iterations: 1121364\ncpu: 0.6186661860020447 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 709.4574508612324,
            "unit": "us/iter",
            "extra": "iterations: 987\ncpu: 709.4315531914821 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 78080.04399996408,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 78077.56255555553 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129771.5526000502,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129763.70900000233 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 129799.34420000063,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129794.7927999985 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5417208493003758,
            "unit": "us/iter",
            "extra": "iterations: 1298245\ncpu: 0.5416792593077662 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.5399365958608269,
            "unit": "us/iter",
            "extra": "iterations: 1298196\ncpu: 0.5398907329863859 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 7.393704184060039,
            "unit": "us/iter",
            "extra": "iterations: 71629\ncpu: 7.393520585238072 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 10.073056156046697,
            "unit": "us/iter",
            "extra": "iterations: 84746\ncpu: 10.072408113657106 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 9.793405697336812,
            "unit": "us/iter",
            "extra": "iterations: 81933\ncpu: 9.793105061452883 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 8.023999281497197,
            "unit": "us/iter",
            "extra": "iterations: 73764\ncpu: 8.023704327314205 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20457.42823529776,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20456.264323529434 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20530.385264705463,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20529.872411764376 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6713138437916911,
            "unit": "us/iter",
            "extra": "iterations: 1046014\ncpu: 0.6712715690229774 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6681600046556494,
            "unit": "us/iter",
            "extra": "iterations: 1048207\ncpu: 0.6681356869397118 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 357.5974144970996,
            "unit": "us/iter",
            "extra": "iterations: 1959\ncpu: 357.5755717202696 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 357.93882924329563,
            "unit": "us/iter",
            "extra": "iterations: 1956\ncpu: 357.9090562372183 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43786.80593748641,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43781.58462500004 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43766.63887498467,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43764.04562500014 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 998.3481145682781,
            "unit": "us/iter",
            "extra": "iterations: 707\ncpu: 998.307755304109 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 895.4901184714204,
            "unit": "us/iter",
            "extra": "iterations: 785\ncpu: 895.4051949044798 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 753.0162521554718,
            "unit": "us/iter",
            "extra": "iterations: 928\ncpu: 752.9749471982549 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 3354.8084306227083,
            "unit": "us/iter",
            "extra": "iterations: 209\ncpu: 3354.497631578936 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.52023144060078,
            "unit": "us/iter",
            "extra": "iterations: 9052\ncpu: 77.51461356606285 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 139.3003776669546,
            "unit": "us/iter",
            "extra": "iterations: 5015\ncpu: 139.29375752741495 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2801.7031673296306,
            "unit": "us/iter",
            "extra": "iterations: 251\ncpu: 2801.5864741036125 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1061.682322727558,
            "unit": "us/iter",
            "extra": "iterations: 660\ncpu: 1061.6213621211796 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 77.93706405692647,
            "unit": "us/iter",
            "extra": "iterations: 8992\ncpu: 77.9314967749111 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 143.2498724584287,
            "unit": "us/iter",
            "extra": "iterations: 4869\ncpu: 143.2360106798142 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 261.74150336825056,
            "unit": "us/iter",
            "extra": "iterations: 2672\ncpu: 261.7120265718589 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 364.6781207244587,
            "unit": "us/iter",
            "extra": "iterations: 1988\ncpu: 364.64607645874435 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4310.54586163629,
            "unit": "us/iter",
            "extra": "iterations: 159\ncpu: 4310.30255345905 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 987.5649083214136,
            "unit": "us/iter",
            "extra": "iterations: 709\ncpu: 987.5162059238398 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23488.195466658606,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23487.273133333514 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22576.79374193803,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22575.30496774232 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92664.32825000948,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92656.43037500126 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 88221.22512498253,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 88209.0148749981 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 90725.4658749821,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 90714.82037499834 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183371.1292500766,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183354.62499999267 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 331888.6095000835,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 331860.07049999945 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17947.092100007467,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17945.224724999774 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48213.89906668022,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48211.6259999998 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 98909.93100004511,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 98905.29657142874 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 386379.91399991733,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 386357.86550000263 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116992.57850000322,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116988.40516666563 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 387370.4239999824,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 387346.0929999908 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127664.84459998537,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127647.64400000105 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297817.6555000118,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297792.276000024 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 299282.2065000382,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 299247.9810000077 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fdbb60346757271d5e0241f417e55dc8f289573c",
          "message": "fix: clear signature outputs before signing and populate only after verification (#131)",
          "timestamp": "2026-08-14T11:12:42-07:00",
          "tree_id": "994984d41684ac11726a7126ae3c7edc5fbed74a",
          "url": "https://github.com/coinbase/cb-mpc/commit/fdbb60346757271d5e0241f417e55dc8f289573c"
        },
        "date": 1786733607814,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1386.4351324110276,
            "unit": "us/iter",
            "extra": "iterations: 506\ncpu: 1386.3152252964428 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1287.0137615522078,
            "unit": "us/iter",
            "extra": "iterations: 541\ncpu: 1286.932234750462 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1692.8558502414764,
            "unit": "us/iter",
            "extra": "iterations: 414\ncpu: 1692.6790555555554 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1613.7222649770754,
            "unit": "us/iter",
            "extra": "iterations: 434\ncpu: 1613.5948410138249 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3701.449435485174,
            "unit": "us/iter",
            "extra": "iterations: 186\ncpu: 3700.853387096774 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3602.2401925140275,
            "unit": "us/iter",
            "extra": "iterations: 187\ncpu: 3602.02682352941 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 10613.572953126039,
            "unit": "us/iter",
            "extra": "iterations: 64\ncpu: 10611.017859375002 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 11133.936529410996,
            "unit": "us/iter",
            "extra": "iterations: 68\ncpu: 11132.58323529411 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1440.8315929745747,
            "unit": "us/iter",
            "extra": "iterations: 484\ncpu: 1440.587299586777 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 2285.3830131143545,
            "unit": "us/iter",
            "extra": "iterations: 305\ncpu: 2285.1231442622984 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 1735.278493856696,
            "unit": "us/iter",
            "extra": "iterations: 407\ncpu: 1735.0984963144956 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 2821.550753905555,
            "unit": "us/iter",
            "extra": "iterations: 256\ncpu: 2821.082519531247 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 3222.4045395344356,
            "unit": "us/iter",
            "extra": "iterations: 215\ncpu: 3221.92852093023 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 5180.148766916851,
            "unit": "us/iter",
            "extra": "iterations: 133\ncpu: 5179.470609022566 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 14578.113448982438,
            "unit": "us/iter",
            "extra": "iterations: 49\ncpu: 14578.033857142853 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 22613.01259375159,
            "unit": "us/iter",
            "extra": "iterations: 32\ncpu: 22610.603187499968 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.6398922201173138,
            "unit": "us/iter",
            "extra": "iterations: 1092690\ncpu: 0.6398987636017504 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 11003.331609380495,
            "unit": "us/iter",
            "extra": "iterations: 64\ncpu: 11002.578312499956 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 10442.867119404107,
            "unit": "us/iter",
            "extra": "iterations: 67\ncpu: 10440.61185074622 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 40288.02376470755,
            "unit": "us/iter",
            "extra": "iterations: 17\ncpu: 40288.62670588166 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.7276754562444454,
            "unit": "us/iter",
            "extra": "iterations: 965272\ncpu: 0.7275708080209448 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 793.5132871734802,
            "unit": "us/iter",
            "extra": "iterations: 881\ncpu: 793.4649148694718 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 82984.94587501182,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 82981.74950000003 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 146664.0046000066,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 146641.07919999765 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 146513.7426000183,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 146508.23339999875 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6467346538309435,
            "unit": "us/iter",
            "extra": "iterations: 1083430\ncpu: 0.6467178193330338 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6454489056129272,
            "unit": "us/iter",
            "extra": "iterations: 1087732\ncpu: 0.6454257703184308 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 7.852140899688848,
            "unit": "us/iter",
            "extra": "iterations: 92321\ncpu: 7.851794337149761 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 8.469532254695793,
            "unit": "us/iter",
            "extra": "iterations: 76702\ncpu: 8.46866131261255 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 10.71685051364043,
            "unit": "us/iter",
            "extra": "iterations: 93159\ncpu: 10.716104509494555 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 10.010378638147401,
            "unit": "us/iter",
            "extra": "iterations: 73767\ncpu: 10.009617932137862 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 23151.24880001349,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23150.935733333237 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 23190.85296667254,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23187.659366666936 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.7725125754902817,
            "unit": "us/iter",
            "extra": "iterations: 907400\ncpu: 0.7724510293145214 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.7704505751448102,
            "unit": "us/iter",
            "extra": "iterations: 899426\ncpu: 0.770383903734146 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 398.052035836167,
            "unit": "us/iter",
            "extra": "iterations: 1758\ncpu: 398.02236291240644 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 398.4343464163452,
            "unit": "us/iter",
            "extra": "iterations: 1758\ncpu: 398.4092116040988 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 49464.09742858902,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 49459.50292857049 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 49475.45421428653,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 49467.507785714864 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 1052.2918275866027,
            "unit": "us/iter",
            "extra": "iterations: 667\ncpu: 1052.2234197901032 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 980.1039665273678,
            "unit": "us/iter",
            "extra": "iterations: 717\ncpu: 980.064535564854 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 852.1458236010379,
            "unit": "us/iter",
            "extra": "iterations: 822\ncpu: 852.0660912408265 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 3771.037370969318,
            "unit": "us/iter",
            "extra": "iterations: 186\ncpu: 3770.9100107524932 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 86.62810089130886,
            "unit": "us/iter",
            "extra": "iterations: 8078\ncpu: 86.61561265164671 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 157.17763190452825,
            "unit": "us/iter",
            "extra": "iterations: 4526\ncpu: 157.1771948740628 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2992.226642857172,
            "unit": "us/iter",
            "extra": "iterations: 238\ncpu: 2991.8498739495585 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1226.5135679860082,
            "unit": "us/iter",
            "extra": "iterations: 581\ncpu: 1226.4354010326956 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 87.17166173360795,
            "unit": "us/iter",
            "extra": "iterations: 8041\ncpu: 87.1644107698068 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 159.53623642691696,
            "unit": "us/iter",
            "extra": "iterations: 4310\ncpu: 159.51543155451947 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 292.3405989975788,
            "unit": "us/iter",
            "extra": "iterations: 2394\ncpu: 292.29320509608226 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 388.21212852312584,
            "unit": "us/iter",
            "extra": "iterations: 1774\ncpu: 388.1866133032873 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4769.167346663987,
            "unit": "us/iter",
            "extra": "iterations: 150\ncpu: 4768.691579999995 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 1121.7368978924128,
            "unit": "us/iter",
            "extra": "iterations: 617\ncpu: 1121.6313111831928 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 26522.211384627342,
            "unit": "us/iter",
            "extra": "iterations: 26\ncpu: 26519.75653846141 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 25499.71207407806,
            "unit": "us/iter",
            "extra": "iterations: 27\ncpu: 25496.70255555409 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 104833.39714288116,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 104831.5847142882 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 99516.18471424289,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99504.07714286158 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 103464.27699999236,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 103530.42428571208 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 207412.9623332131,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 207405.82799999174 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 376342.9929999802,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 376297.3449999833 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 19627.463500000886,
            "unit": "us/iter",
            "extra": "iterations: 36\ncpu: 19625.7540833342 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 55299.86392310513,
            "unit": "us/iter",
            "extra": "iterations: 13\ncpu: 55299.06453846077 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 111717.66683332862,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 111718.58100000047 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 433182.3054999404,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 433122.6300000139 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 131420.41359997165,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 131400.41799999838 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 438073.8705001477,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 438033.20750001265 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 143205.23559999856,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 143189.19759999745 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 335919.51449989213,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 335883.0060000173 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 337365.2735001542,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 337336.1424999928 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "41fee609ba4c5e110c8763ec138a4d9905570b97",
          "message": "fix: reject non-canonical Ed25519 point encodings (#132)",
          "timestamp": "2026-08-15T07:38:54-07:00",
          "tree_id": "e78151ff0ce1b5bbc70012c720db996ad0112b75",
          "url": "https://github.com/coinbase/cb-mpc/commit/41fee609ba4c5e110c8763ec138a4d9905570b97"
        },
        "date": 1786807006116,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1301.5888766352805,
            "unit": "us/iter",
            "extra": "iterations: 535\ncpu: 1301.4381626168226 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1196.9234565588458,
            "unit": "us/iter",
            "extra": "iterations: 587\ncpu: 1196.892076660988 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1627.2532222219354,
            "unit": "us/iter",
            "extra": "iterations: 432\ncpu: 1627.0955185185185 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1514.3797314406916,
            "unit": "us/iter",
            "extra": "iterations: 458\ncpu: 1514.2698820960702 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3555.6507918781467,
            "unit": "us/iter",
            "extra": "iterations: 197\ncpu: 3555.0797411167528 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3488.948005050441,
            "unit": "us/iter",
            "extra": "iterations: 198\ncpu: 3488.8715555555536 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 10008.9250735276,
            "unit": "us/iter",
            "extra": "iterations: 68\ncpu: 10007.81717647059 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 10182.131214287438,
            "unit": "us/iter",
            "extra": "iterations: 70\ncpu: 10180.89194285715 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1300.685061567241,
            "unit": "us/iter",
            "extra": "iterations: 536\ncpu: 1300.546477611938 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 2132.78715501532,
            "unit": "us/iter",
            "extra": "iterations: 329\ncpu: 2132.547462006082 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 1570.1664320716623,
            "unit": "us/iter",
            "extra": "iterations: 449\ncpu: 1570.066806236079 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 2602.560410255987,
            "unit": "us/iter",
            "extra": "iterations: 273\ncpu: 2602.287575091578 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 2976.8258813558114,
            "unit": "us/iter",
            "extra": "iterations: 236\ncpu: 2976.5273559322063 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 4882.204176871036,
            "unit": "us/iter",
            "extra": "iterations: 147\ncpu: 4881.612034013609 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 12800.297537039653,
            "unit": "us/iter",
            "extra": "iterations: 54\ncpu: 12798.35877777778 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 20269.10459459474,
            "unit": "us/iter",
            "extra": "iterations: 37\ncpu: 20267.000135135146 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.5463881299828638,
            "unit": "us/iter",
            "extra": "iterations: 1280352\ncpu: 0.5463378820824271 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9757.143569446373,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9756.266625000027 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 9270.980960000088,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 9270.101040000043 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 35658.73014999852,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35657.4565999999 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.6476049850588841,
            "unit": "us/iter",
            "extra": "iterations: 1084240\ncpu: 0.6475345523131419 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 706.9173107969403,
            "unit": "us/iter",
            "extra": "iterations: 991\ncpu: 706.8727931382522 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 73811.38388892496,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73807.8887777773 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 129568.30880002599,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 129565.00219999612 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 130051.99979997997,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 130032.68460000186 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.5607624394781938,
            "unit": "us/iter",
            "extra": "iterations: 1242938\ncpu: 0.5607112462568572 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.5549543868730029,
            "unit": "us/iter",
            "extra": "iterations: 1247996\ncpu: 0.5549152521322278 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 7.842303434480183,
            "unit": "us/iter",
            "extra": "iterations: 72500\ncpu: 7.842203848275826 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 9.059580462631079,
            "unit": "us/iter",
            "extra": "iterations: 80410\ncpu: 9.059294826514094 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 8.810920972793832,
            "unit": "us/iter",
            "extra": "iterations: 101193\ncpu: 8.810476416352962 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 9.91501371510697,
            "unit": "us/iter",
            "extra": "iterations: 88953\ncpu: 9.913403673850127 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 20484.727235284212,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20483.746970587817 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 20474.020499999395,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 20473.430970588593 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.6933978585967151,
            "unit": "us/iter",
            "extra": "iterations: 998224\ncpu: 0.6933225728894473 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.6955649649481088,
            "unit": "us/iter",
            "extra": "iterations: 1010645\ncpu: 0.6955557342093293 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 355.4700233621069,
            "unit": "us/iter",
            "extra": "iterations: 1969\ncpu: 355.4391117318404 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 355.18297308279676,
            "unit": "us/iter",
            "extra": "iterations: 1969\ncpu: 355.1638456069006 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 43838.579437505134,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43837.322562499285 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43986.04587501609,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43984.07068749854 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 992.2635937494368,
            "unit": "us/iter",
            "extra": "iterations: 704\ncpu: 992.1812471590821 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 909.7753595800075,
            "unit": "us/iter",
            "extra": "iterations: 762\ncpu: 909.7275892388526 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 757.3312261905363,
            "unit": "us/iter",
            "extra": "iterations: 924\ncpu: 757.3123160173303 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 3356.438023923073,
            "unit": "us/iter",
            "extra": "iterations: 209\ncpu: 3356.2693253589023 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 77.38778213337831,
            "unit": "us/iter",
            "extra": "iterations: 9056\ncpu: 77.38686793286246 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 138.17487296216294,
            "unit": "us/iter",
            "extra": "iterations: 5030\ncpu: 138.16037574553147 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2799.9254112900885,
            "unit": "us/iter",
            "extra": "iterations: 248\ncpu: 2799.857870967793 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 1064.1070960365676,
            "unit": "us/iter",
            "extra": "iterations: 656\ncpu: 1064.0236951219485 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 77.88171644779717,
            "unit": "us/iter",
            "extra": "iterations: 8986\ncpu: 77.8775411751616 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 144.55611681674594,
            "unit": "us/iter",
            "extra": "iterations: 4888\ncpu: 144.54795478723287 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 261.49511331336925,
            "unit": "us/iter",
            "extra": "iterations: 2674\ncpu: 261.4794210920017 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 351.07087319747956,
            "unit": "us/iter",
            "extra": "iterations: 2011\ncpu: 351.05318050721803 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 4351.5052670813675,
            "unit": "us/iter",
            "extra": "iterations: 161\ncpu: 4351.350708074637 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 997.3548997172426,
            "unit": "us/iter",
            "extra": "iterations: 708\ncpu: 997.303426553683 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 23526.24360000846,
            "unit": "us/iter",
            "extra": "iterations: 30\ncpu: 23524.80026666702 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 22623.294709686183,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22621.41454838779 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92516.5508750183,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92508.58937500084 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87723.52925001315,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87720.88012499778 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 91560.87462497453,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 91558.29300000562 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 183896.10675001223,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 183885.83875000107 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 332055.9445000981,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 332017.5044999871 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 17464.625499997055,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17462.470650001193 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 48206.97866668222,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 48204.81339999863 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 99110.12314283392,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99107.12642856977 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 382833.9110000343,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 382797.4845000028 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116537.5949999543,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116523.53449999471 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 388824.4644999759,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 388789.7374999909 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127572.65399995958,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127563.64740000662 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 297562.6264999391,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 297547.7724999962 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 298957.13350015285,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 298945.1450000047 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a34e9e84197e6833ab89260e41fb26209eeaa69d",
          "message": "fix: harden protocol and crypto validation against malformed peer input (#135)\n\n- Propagate unpack errors from multi-set group messages instead of discarding them, so a malformed inner broadcast payload fails group_message rather than being silently accepted.\n- Validate ECDSA-MP round-3 signing broadcasts before hashing them into the transcript view, so a malformed proof is rejected before it can influence the transcript.\n- Verify in TDH2 combine/combine_additive that the supplied public shares actually reconstruct to the claimed public key, and reject duplicate partial-decryption role IDs, closing a path to combine shares and decryptions from mismatched key contexts.\n- Reject malformed message lengths in the base PVW OT protocol instead of processing undersized/oversized inputs and outputs.",
          "timestamp": "2026-08-27T09:55:13-07:00",
          "tree_id": "0637094d0e1e4e242f1ec9c0fa321f319a6987fd",
          "url": "https://github.com/coinbase/cb-mpc/commit/a34e9e84197e6833ab89260e41fb26209eeaa69d"
        },
        "date": 1787852025573,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 1106.0640709879522,
            "unit": "us/iter",
            "extra": "iterations: 648\ncpu: 1105.9635848765433 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 1216.6219634145534,
            "unit": "us/iter",
            "extra": "iterations: 574\ncpu: 1216.4792787456445 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1389.8661289683137,
            "unit": "us/iter",
            "extra": "iterations: 504\ncpu: 1389.7216150793656 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1521.0529237475325,
            "unit": "us/iter",
            "extra": "iterations: 459\ncpu: 1520.8886775599124 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 3283.0445384611007,
            "unit": "us/iter",
            "extra": "iterations: 208\ncpu: 3282.5851971153843 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 3444.6446399999786,
            "unit": "us/iter",
            "extra": "iterations: 200\ncpu: 3444.302010000002 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 9830.213027399088,
            "unit": "us/iter",
            "extra": "iterations: 73\ncpu: 9828.838520547943 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 10133.362417908715,
            "unit": "us/iter",
            "extra": "iterations: 67\ncpu: 10133.320313432843 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 1103.7822669828245,
            "unit": "us/iter",
            "extra": "iterations: 633\ncpu: 1103.6779289099516 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 2022.2111404016941,
            "unit": "us/iter",
            "extra": "iterations: 349\ncpu: 2022.172375358169 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 1326.7042476545987,
            "unit": "us/iter",
            "extra": "iterations: 533\ncpu: 1326.5358536585356 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 2364.1792271187655,
            "unit": "us/iter",
            "extra": "iterations: 295\ncpu: 2363.968342372878 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 2513.2439553260415,
            "unit": "us/iter",
            "extra": "iterations: 291\ncpu: 2512.999068728523 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 4238.004646706717,
            "unit": "us/iter",
            "extra": "iterations: 167\ncpu: 4237.889251497002 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 10985.281875001363,
            "unit": "us/iter",
            "extra": "iterations: 64\ncpu: 10984.11815625 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 17347.589428574058,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 17346.70123809522 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.39632418500012706,
            "unit": "us/iter",
            "extra": "iterations: 1759847\ncpu: 0.39632284738389245 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 9264.149118420943,
            "unit": "us/iter",
            "extra": "iterations: 76\ncpu: 9264.107394736879 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 8990.254589743694,
            "unit": "us/iter",
            "extra": "iterations: 78\ncpu: 8990.118884615329 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 34272.342549991205,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 34270.47790000017 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.4554584179877028,
            "unit": "us/iter",
            "extra": "iterations: 1529748\ncpu: 0.4554421322989082 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 701.2531858846426,
            "unit": "us/iter",
            "extra": "iterations: 1006\ncpu: 701.2281083498953 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 74415.33166666482,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 74412.71722222275 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 124572.3371666827,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 124567.37549999985 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 124331.60133332422,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 124330.63166666613 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.39707408935704197,
            "unit": "us/iter",
            "extra": "iterations: 1764248\ncpu: 0.3970687233314129 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.39643597102769823,
            "unit": "us/iter",
            "extra": "iterations: 1760578\ncpu: 0.3964118051003704 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 7.757894357920508,
            "unit": "us/iter",
            "extra": "iterations: 108063\ncpu: 7.757837400405301 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 7.510019340024966,
            "unit": "us/iter",
            "extra": "iterations: 77094\ncpu: 7.510021428386141 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 5.5104845851088795,
            "unit": "us/iter",
            "extra": "iterations: 111029\ncpu: 5.5100033774959325 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 7.565223336490879,
            "unit": "us/iter",
            "extra": "iterations: 107694\ncpu: 7.565037151559171 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 19656.118277781487,
            "unit": "us/iter",
            "extra": "iterations: 36\ncpu: 19653.88955555546 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 19673.479055553697,
            "unit": "us/iter",
            "extra": "iterations: 36\ncpu: 19672.76838888902 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.4812979051042954,
            "unit": "us/iter",
            "extra": "iterations: 1448139\ncpu: 0.4812685550213044 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.48990473211135244,
            "unit": "us/iter",
            "extra": "iterations: 1428897\ncpu: 0.48988383557387627 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 349.5974323515232,
            "unit": "us/iter",
            "extra": "iterations: 2003\ncpu: 349.58645431852807 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 351.77974825172083,
            "unit": "us/iter",
            "extra": "iterations: 2002\ncpu: 351.7625514485422 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 44498.47987498856,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 44496.64993749991 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 43942.8120000116,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 43938.86793749857 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 815.3104953269695,
            "unit": "us/iter",
            "extra": "iterations: 856\ncpu: 815.290922897195 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 925.8279655626133,
            "unit": "us/iter",
            "extra": "iterations: 755\ncpu: 925.7168728477184 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 655.2534041160363,
            "unit": "us/iter",
            "extra": "iterations: 1069\ncpu: 655.1911459307634 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 3047.859795653652,
            "unit": "us/iter",
            "extra": "iterations: 230\ncpu: 3047.5281956522276 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 66.19155576629596,
            "unit": "us/iter",
            "extra": "iterations: 10544\ncpu: 66.18421026176154 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 115.73200784378679,
            "unit": "us/iter",
            "extra": "iterations: 5992\ncpu: 115.7208940253664 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 2381.868404109523,
            "unit": "us/iter",
            "extra": "iterations: 292\ncpu: 2381.8118630137483 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 928.9521523180083,
            "unit": "us/iter",
            "extra": "iterations: 755\ncpu: 928.8958768212184 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 66.57345121136679,
            "unit": "us/iter",
            "extra": "iterations: 10525\ncpu: 66.56598451306013 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 121.50764989628995,
            "unit": "us/iter",
            "extra": "iterations: 5784\ncpu: 121.49477437758927 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 220.8657911153698,
            "unit": "us/iter",
            "extra": "iterations: 3174\ncpu: 220.84336862003474 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 290.9029285416789,
            "unit": "us/iter",
            "extra": "iterations: 2407\ncpu: 290.8735754050792 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 3799.4209202137663,
            "unit": "us/iter",
            "extra": "iterations: 188\ncpu: 3799.026723404519 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 862.4032024687758,
            "unit": "us/iter",
            "extra": "iterations: 810\ncpu: 862.3010938271768 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 22426.731580649615,
            "unit": "us/iter",
            "extra": "iterations: 31\ncpu: 22426.131258065827 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 21759.12868750629,
            "unit": "us/iter",
            "extra": "iterations: 32\ncpu: 21758.119687499187 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 92284.73387497615,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92280.57750000573 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 87678.08337495354,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87676.69049999682 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 87234.68687497871,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 87225.70000000474 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 185345.91125001042,
            "unit": "us/iter",
            "extra": "iterations: 4\ncpu: 185336.61575000337 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 318689.49049999175,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 318671.9914999969 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 16956.27302438968,
            "unit": "us/iter",
            "extra": "iterations: 41\ncpu: 16955.691999999366 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 46311.70913335154,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 46308.66566666328 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 99413.96128572575,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99408.88242856869 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 367273.59850010544,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 367230.9499999926 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 116466.12283326856,
            "unit": "us/iter",
            "extra": "iterations: 6\ncpu: 116461.461999999 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 371968.7775001148,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 371940.0844999825 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 127123.53019996954,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 127117.16860000024 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 285518.2184998739,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 285502.546999993 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 287291.2824998366,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 287282.9915000068 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f2c4f1005729bd575b6f17bce8a47478df7ce78",
          "message": "fix: correct response range bound in Paillier-DL ZK verification (#136)\n\nThe upper bound for the response z was computed as (q^2 + 1) * 2^SEC_P_STAT, which does not match the intended range. Use q^2 * (2^SEC_P_STAT + 1) so the check_right_open_range bound reflects the correct soundness range.\n\nRegenerate the accompanying spec/theory PDFs, which carry the following documentation updates (per each document's version history):\n- zk-proofs-spec: updated Fischlin protocols, ElGamal terminology, and verification checks; removed the dangling zk-proofs-macros.pdf dependency\n- zk-proofs-theory: corrected Batch-DL transcript hashing and updated the Valid-Paillier and PDL analyses\n- basic-primitives-spec/theory: added hybrid PKE via KEM/DEM\n- ecdsa-2pc-spec: fixed centered rounding for s' and completed the optional signing-proof flow\n- ec-dkg-spec: corrected threshold-share validation and updated dependencies\n- schnorr-spec: corrected the two-party signing figure and clarified the multiparty signing API and output receiver\n- constant-time: clarified masking and modular-inversion behavior and corrected the Secure Usage link\n\nThese updates resolve all currently open issues:\n\nFixes #7\nFixes #62\nFixes #133\nFixes #134",
          "timestamp": "2026-08-31T07:51:11-07:00",
          "tree_id": "7695a3705bfb47e06610897284c750eba9359536",
          "url": "https://github.com/coinbase/cb-mpc/commit/2f2c4f1005729bd575b6f17bce8a47478df7ce78"
        },
        "date": 1788189788572,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 805.6056164574809,
            "unit": "us/iter",
            "extra": "iterations: 717\ncpu: 805.533789400279 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 803.5913917524209,
            "unit": "us/iter",
            "extra": "iterations: 873\ncpu: 803.5465177548682 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Prover",
            "value": 1007.5872129494481,
            "unit": "us/iter",
            "extra": "iterations: 695\ncpu: 1007.5238661870504 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Prover",
            "value": 1021.3568843338309,
            "unit": "us/iter",
            "extra": "iterations: 683\ncpu: 1021.3166090775986 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Prover",
            "value": 2345.2338762544846,
            "unit": "us/iter",
            "extra": "iterations: 299\ncpu: 2345.156468227424 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Prover",
            "value": 2411.400294117512,
            "unit": "us/iter",
            "extra": "iterations: 289\ncpu: 2411.224034602076 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Prover",
            "value": 6987.944433735336,
            "unit": "us/iter",
            "extra": "iterations: 83\ncpu: 6987.649843373497 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Prover",
            "value": 7083.568267327594,
            "unit": "us/iter",
            "extra": "iterations: 101\ncpu: 7083.40905940594 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 888.052915662689,
            "unit": "us/iter",
            "extra": "iterations: 830\ncpu: 887.9979987951815 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 1512.5910247744484,
            "unit": "us/iter",
            "extra": "iterations: 444\ncpu: 1512.5215315315324 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / secp256k1 / Verifier",
            "value": 994.957538354181,
            "unit": "us/iter",
            "extra": "iterations: 717\ncpu: 994.8862608089264 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 4) / Ed25519 / Verifier",
            "value": 1793.9253939397247,
            "unit": "us/iter",
            "extra": "iterations: 396\ncpu: 1793.8011388888926 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / secp256k1 / Verifier",
            "value": 1801.936796915671,
            "unit": "us/iter",
            "extra": "iterations: 389\ncpu: 1801.852742930593 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 16) / Ed25519 / Verifier",
            "value": 3297.611547944945,
            "unit": "us/iter",
            "extra": "iterations: 219\ncpu: 3297.477164383562 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / secp256k1 / Verifier",
            "value": 8981.120255812975,
            "unit": "us/iter",
            "extra": "iterations: 86\ncpu: 8980.178232558143 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / Batch-DL (n = 64) / Ed25519 / Verifier",
            "value": 12680.637339620795,
            "unit": "us/iter",
            "extra": "iterations: 53\ncpu: 12679.741641509423 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Verifier's Challenge (1st round)",
            "value": 0.28112470129210176,
            "unit": "us/iter",
            "extra": "iterations: 2536341\ncpu: 0.28110334690800703 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Prover Message (2nd round)",
            "value": 6867.645170000287,
            "unit": "us/iter",
            "extra": "iterations: 100\ncpu: 6867.148620000023 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Valid-Paillier / Final Verification",
            "value": 7631.586447619807,
            "unit": "us/iter",
            "extra": "iterations: 105\ncpu: 7630.904104761899 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 1st Message (1st round)",
            "value": 27997.622962958405,
            "unit": "us/iter",
            "extra": "iterations: 27\ncpu: 27994.888333333438 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Verifier's Challenge (2nd round)",
            "value": 0.31097942488678787,
            "unit": "us/iter",
            "extra": "iterations: 2254617\ncpu: 0.3109541075047314 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two-Paillier-Equal / Prover's 2nd Message (3rd round)",
            "value": 517.8168400322043,
            "unit": "us/iter",
            "extra": "iterations: 1244\ncpu: 517.7692861736299 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Two Paillier Equal / Final Verification (3rd round)",
            "value": 61574.80775001052,
            "unit": "us/iter",
            "extra": "iterations: 12\ncpu: 61570.20908333285 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 1st Message (1st round)",
            "value": 99664.03157142979,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 99654.18214285649 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 1st Message (1st round)",
            "value": 92195.22674999325,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 92190.0257499999 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.27521041108531935,
            "unit": "us/iter",
            "extra": "iterations: 2544557\ncpu: 0.2751695135931351 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.2756463097791254,
            "unit": "us/iter",
            "extra": "iterations: 2542612\ncpu: 0.27562614508229727 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 6.462823525304836,
            "unit": "us/iter",
            "extra": "iterations: 100241\ncpu: 6.462724972815446 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 7.595421086379443,
            "unit": "us/iter",
            "extra": "iterations: 124763\ncpu: 7.595092230869837 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / secp256k1 / Final Verification (3rd round)",
            "value": 7.176130056140483,
            "unit": "us/iter",
            "extra": "iterations: 130213\ncpu: 7.175704491871054 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Range-Pedersen / Ed25519 / Final Verification (3rd round)",
            "value": 7.220273781358074,
            "unit": "us/iter",
            "extra": "iterations: 132299\ncpu: 7.219804533670017 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 1st Message (1st round)",
            "value": 15654.288666662698,
            "unit": "us/iter",
            "extra": "iterations: 39\ncpu: 15653.659256410416 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 1st Message (1st round)",
            "value": 14605.432854168044,
            "unit": "us/iter",
            "extra": "iterations: 48\ncpu: 14604.225833333354 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Verifier's Challenge (2nd round)",
            "value": 0.35266559043698137,
            "unit": "us/iter",
            "extra": "iterations: 1972937\ncpu: 0.3526558491223998 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Verifier's Challenge (2nd round)",
            "value": 0.34096441693384255,
            "unit": "us/iter",
            "extra": "iterations: 1684200\ncpu: 0.3409270870442908 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Prover's 2nd Message (3rd round)",
            "value": 264.34191839765145,
            "unit": "us/iter",
            "extra": "iterations: 2696\ncpu: 264.3304543768605 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Prover's 2nd Message (3rd round)",
            "value": 259.0726373584815,
            "unit": "us/iter",
            "extra": "iterations: 2650\ncpu: 259.06427433962676 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / secp256k1 / Final Verification (3rd round)",
            "value": 32586.610428563203,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 32583.39271428667 us\nthreads: 1"
          },
          {
            "name": "ZK (Interactive) / Paillier-Pedersen-Equal / Ed25519 / Final Verification (3rd round)",
            "value": 32578.564190479094,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 32576.709333332994 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Prover",
            "value": 605.172733794194,
            "unit": "us/iter",
            "extra": "iterations: 1157\ncpu: 605.1467934312722 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Prover",
            "value": 619.4932415585703,
            "unit": "us/iter",
            "extra": "iterations: 1155\ncpu: 619.4415359307451 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / secp256k1 / Verifier",
            "value": 526.4124555645317,
            "unit": "us/iter",
            "extra": "iterations: 1249\ncpu: 526.3733130504306 us\nthreads: 1"
          },
          {
            "name": "UC-ZK / DL / Ed25519 / Verifier",
            "value": 2257.129493548218,
            "unit": "us/iter",
            "extra": "iterations: 310\ncpu: 2257.0653064516105 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Prover",
            "value": 49.03999334360702,
            "unit": "us/iter",
            "extra": "iterations: 14272\ncpu: 49.03686988509077 us\nthreads: 1"
          },
          {
            "name": "ZK / DH / secp256k1 / Verifier",
            "value": 87.79099290603692,
            "unit": "us/iter",
            "extra": "iterations: 8035\ncpu: 87.78857734909808 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 1771.4416196473298,
            "unit": "us/iter",
            "extra": "iterations: 397\ncpu: 1771.2534005037955 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 685.642203539728,
            "unit": "us/iter",
            "extra": "iterations: 1017\ncpu: 685.6162871189983 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Prover",
            "value": 49.31854732394064,
            "unit": "us/iter",
            "extra": "iterations: 14200\ncpu: 49.31472809859351 us\nthreads: 1"
          },
          {
            "name": "ZK / ElGamal-PubShare-Equal / secp256k1 / Verifier",
            "value": 91.1234105806509,
            "unit": "us/iter",
            "extra": "iterations: 7750\ncpu: 91.11843935483883 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 163.33065600933946,
            "unit": "us/iter",
            "extra": "iterations: 4285\ncpu: 163.3147218202979 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 215.95395252873595,
            "unit": "us/iter",
            "extra": "iterations: 3223\ncpu: 215.94652652807636 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 2826.322247058081,
            "unit": "us/iter",
            "extra": "iterations: 255\ncpu: 2826.042090196008 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 638.4618049225036,
            "unit": "us/iter",
            "extra": "iterations: 1097\ncpu: 638.4188313582378 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Prover",
            "value": 16615.904523811358,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16615.108190476592 us\nthreads: 1"
          },
          {
            "name": "ZK / Valid-Paillier / Verifier",
            "value": 18742.35675675639,
            "unit": "us/iter",
            "extra": "iterations: 37\ncpu: 18741.58937837856 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Prover",
            "value": 68550.28722222616,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 68543.7434444446 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Zero / Verifier",
            "value": 65111.322272721074,
            "unit": "us/iter",
            "extra": "iterations: 11\ncpu: 65106.624090909485 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Prover",
            "value": 64664.816454544714,
            "unit": "us/iter",
            "extra": "iterations: 11\ncpu: 64660.52372727466 us\nthreads: 1"
          },
          {
            "name": "ZK / Two-Paillier-Equal / Verifier",
            "value": 137376.28540002333,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 137370.7121999985 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Prover",
            "value": 236163.18499997153,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 236145.23466666052 us\nthreads: 1"
          },
          {
            "name": "ZK / Range-Pedersen / secp256k1 / Verifier",
            "value": 14081.771732142963,
            "unit": "us/iter",
            "extra": "iterations: 56\ncpu: 14080.505089285314 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Prover",
            "value": 34319.03675000285,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 34316.23425000083 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Pedersen-Equal / secp256k1 / Verifier",
            "value": 74318.28500001655,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 74312.48344444598 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Prover",
            "value": 272462.15000006184,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 272442.15066666773 us\nthreads: 1"
          },
          {
            "name": "ZK / Paillier-Range-Exp-Slack / secp256k1 / Verifier",
            "value": 97400.82950000328,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 97391.82674999825 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Prover",
            "value": 275754.3096666571,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 275736.0996666686 us\nthreads: 1"
          },
          {
            "name": "ZK / PDL / Verifier",
            "value": 97906.7174285514,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 97901.41885714223 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Prover",
            "value": 212060.53699999454,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 212040.702666665 us\nthreads: 1"
          },
          {
            "name": "ZK / Unknown-Order-DL / Verifier",
            "value": 220613.69400004577,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 220593.07999999568 us\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yihsiuc@pm.me",
            "name": "Yi-Hsiu Chen",
            "username": "hsiuhsiu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "08420400664f55b9f66ff98166db7fd9a4ebf015",
          "message": "chore: release v0.3.0 (#139)",
          "timestamp": "2026-12-16T04:01:21-08:00",
          "tree_id": "71e81559fb80b1fa95e28775974d15ea3ef83a64",
          "url": "https://github.com/coinbase/cb-mpc/commit/08420400664f55b9f66ff98166db7fd9a4ebf015"
        },
        "date": 1797424717606,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "ZK/Batch-DL/Prover/3/1",
            "value": 810.7332130383794,
            "unit": "us/iter",
            "extra": "iterations: 859\ncpu: 810.6780139697323 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/1",
            "value": 913.1333830065558,
            "unit": "us/iter",
            "extra": "iterations: 765\ncpu: 913.0687633986929 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/3/4",
            "value": 1031.2472074073648,
            "unit": "us/iter",
            "extra": "iterations: 675\ncpu: 1031.1867466666667 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/4",
            "value": 1139.1479642276042,
            "unit": "us/iter",
            "extra": "iterations: 615\ncpu: 1139.0651674796743 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/3/16",
            "value": 2436.7719275868035,
            "unit": "us/iter",
            "extra": "iterations: 290\ncpu: 2436.47658275862 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/16",
            "value": 2574.6547078653566,
            "unit": "us/iter",
            "extra": "iterations: 267\ncpu: 2574.4676853932574 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/3/64",
            "value": 6841.516752380509,
            "unit": "us/iter",
            "extra": "iterations: 105\ncpu: 6840.348523809528 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Prover/4/64",
            "value": 7106.700357142899,
            "unit": "us/iter",
            "extra": "iterations: 98\ncpu: 7106.298704081631 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/1",
            "value": 813.4173097142983,
            "unit": "us/iter",
            "extra": "iterations: 875\ncpu: 813.3696228571421 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/1",
            "value": 1552.995191110919,
            "unit": "us/iter",
            "extra": "iterations: 450\ncpu: 1552.8157199999982 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/4",
            "value": 1009.0111488765937,
            "unit": "us/iter",
            "extra": "iterations: 712\ncpu: 1008.9320702247197 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/4",
            "value": 1863.4700427805594,
            "unit": "us/iter",
            "extra": "iterations: 374\ncpu: 1863.2158208556127 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/16",
            "value": 1984.1728642662868,
            "unit": "us/iter",
            "extra": "iterations: 361\ncpu: 1984.0267700830993 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/16",
            "value": 3363.236895733866,
            "unit": "us/iter",
            "extra": "iterations: 211\ncpu: 3362.8522701421807 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/3/64",
            "value": 10357.18288000074,
            "unit": "us/iter",
            "extra": "iterations: 75\ncpu: 10356.424826666667 us\nthreads: 1"
          },
          {
            "name": "ZK/Batch-DL/Verify/4/64",
            "value": 13714.296860002833,
            "unit": "us/iter",
            "extra": "iterations: 50\ncpu: 13712.627519999998 us\nthreads: 1"
          },
          {
            "name": "ZK/ValidPaillier-Int/V1",
            "value": 0.46895197843178693,
            "unit": "us/iter",
            "extra": "iterations: 1526689\ncpu: 0.4689039431082562 us\nthreads: 1"
          },
          {
            "name": "ZK/ValidPaillier-Int/P2",
            "value": 7300.1519684208015,
            "unit": "us/iter",
            "extra": "iterations: 95\ncpu: 7299.435431578909 us\nthreads: 1"
          },
          {
            "name": "ZK/ValidPaillier-Int/Verify",
            "value": 7534.350247311443,
            "unit": "us/iter",
            "extra": "iterations: 93\ncpu: 7533.525752688179 us\nthreads: 1"
          },
          {
            "name": "ZK/TwoPaillierEqual-Int/P1",
            "value": 29256.98570833409,
            "unit": "us/iter",
            "extra": "iterations: 24\ncpu: 29253.95254166663 us\nthreads: 1"
          },
          {
            "name": "ZK/TwoPaillierEqual-Int/V2",
            "value": 0.5086854268739475,
            "unit": "us/iter",
            "extra": "iterations: 1378112\ncpu: 0.5086557006977629 us\nthreads: 1"
          },
          {
            "name": "ZK/TwoPaillierEqual-Int/P3",
            "value": 581.6329631751049,
            "unit": "us/iter",
            "extra": "iterations: 1222\ncpu: 581.5942806873949 us\nthreads: 1"
          },
          {
            "name": "ZK/TwoPaillierEqual-Int/Verify",
            "value": 61773.69229999385,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 61765.890799999564 us\nthreads: 1"
          },
          {
            "name": "ZK/RangePedersenInt/P1/3",
            "value": 106499.32557141385,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 106491.55857142845 us\nthreads: 1"
          },
          {
            "name": "ZK/RangePedersenInt/P1/4",
            "value": 105561.08085711456,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 105550.29285714365 us\nthreads: 1"
          },
          {
            "name": "ZK/RangePedersenInt/V2/3",
            "value": 0.4694826515808566,
            "unit": "us/iter",
            "extra": "iterations: 1491548\ncpu: 0.4694372517679564 us\nthreads: 1"
          },
          {
            "name": "ZK/RangePedersenInt/V2/4",
            "value": 0.4773681586759702,
            "unit": "us/iter",
            "extra": "iterations: 1488016\ncpu: 0.47731519755163276 us\nthreads: 1"
          },
          {
            "name": "ZK/RangePedersenInt/P3/3",
            "value": 6.015975030182194,
            "unit": "us/iter",
            "extra": "iterations: 133361\ncpu: 6.01536207736895 us\nthreads: 1"
          },
          {
            "name": "ZK/RangePedersenInt/P3/4",
            "value": 5.757986592223077,
            "unit": "us/iter",
            "extra": "iterations: 147228\ncpu: 5.757526869888899 us\nthreads: 1"
          },
          {
            "name": "ZK/RangePedersenInt/Verify/3",
            "value": 5.319539590000204,
            "unit": "us/iter",
            "extra": "iterations: 100000\ncpu: 5.319009739999956 us\nthreads: 1"
          },
          {
            "name": "ZK/RangePedersenInt/Verify/4",
            "value": 4.81806376535217,
            "unit": "us/iter",
            "extra": "iterations: 126793\ncpu: 4.81772865221278 us\nthreads: 1"
          },
          {
            "name": "ZK/PaillierPedersenEq-Int/P1/3",
            "value": 16566.945571434015,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16565.469666666726 us\nthreads: 1"
          },
          {
            "name": "ZK/PaillierPedersenEq-Int/P1/4",
            "value": 16693.134333330643,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16691.6462619049 us\nthreads: 1"
          },
          {
            "name": "ZK/PaillierPedersenEq-Int/V2/3",
            "value": 0.5228357871246936,
            "unit": "us/iter",
            "extra": "iterations: 1347099\ncpu: 0.522783470257184 us\nthreads: 1"
          },
          {
            "name": "ZK/PaillierPedersenEq-Int/V2/4",
            "value": 0.5017093018409685,
            "unit": "us/iter",
            "extra": "iterations: 1367611\ncpu: 0.5016774704210305 us\nthreads: 1"
          },
          {
            "name": "ZK/PaillierPedersenEq-Int/P3/3",
            "value": 283.671230831125,
            "unit": "us/iter",
            "extra": "iterations: 2491\ncpu: 283.64958169409533 us\nthreads: 1"
          },
          {
            "name": "ZK/PaillierPedersenEq-Int/P3/4",
            "value": 282.00325264806355,
            "unit": "us/iter",
            "extra": "iterations: 2549\ncpu: 281.9820878776079 us\nthreads: 1"
          },
          {
            "name": "ZK/PaillierPedersenEq-Int/Verifier/3",
            "value": 34574.52476190849,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 34570.58952380976 us\nthreads: 1"
          },
          {
            "name": "ZK/PaillierPedersenEq-Int/Verifier/4",
            "value": 35184.26719999752,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 35181.76494999921 us\nthreads: 1"
          },
          {
            "name": "ZK/DL/Prover/3",
            "value": 594.3187907582468,
            "unit": "us/iter",
            "extra": "iterations: 1147\ncpu: 594.2632188317368 us\nthreads: 1"
          },
          {
            "name": "ZK/DL/Prover/4",
            "value": 667.9668205372147,
            "unit": "us/iter",
            "extra": "iterations: 1042\ncpu: 667.8902015354988 us\nthreads: 1"
          },
          {
            "name": "ZK/DL/Verify/3",
            "value": 495.69762812293953,
            "unit": "us/iter",
            "extra": "iterations: 1401\ncpu: 495.6435653104751 us\nthreads: 1"
          },
          {
            "name": "ZK/DL/Verify/4",
            "value": 2361.9881107374536,
            "unit": "us/iter",
            "extra": "iterations: 298\ncpu: 2361.7537181208654 us\nthreads: 1"
          },
          {
            "name": "ZK/DH/Prove/3",
            "value": 50.743289553098926,
            "unit": "us/iter",
            "extra": "iterations: 13583\ncpu: 50.73842104100674 us\nthreads: 1"
          },
          {
            "name": "ZK/DH/Verify/3",
            "value": 90.10438954449245,
            "unit": "us/iter",
            "extra": "iterations: 7881\ncpu: 90.09725517066423 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Prover/3",
            "value": 1764.0455216285254,
            "unit": "us/iter",
            "extra": "iterations: 393\ncpu: 1763.9170992366192 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalCom/Verify/3",
            "value": 707.9489040002045,
            "unit": "us/iter",
            "extra": "iterations: 1000\ncpu: 707.8963650000105 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalPubShareEqual/Prover/3",
            "value": 51.628715602406764,
            "unit": "us/iter",
            "extra": "iterations: 13562\ncpu: 51.62313685297208 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalPubShareEqual/Verify/3",
            "value": 92.60142090908347,
            "unit": "us/iter",
            "extra": "iterations: 7700\ncpu: 92.59251207792035 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Prover/3",
            "value": 175.84765928046508,
            "unit": "us/iter",
            "extra": "iterations: 3836\ncpu: 175.83538216892404 us\nthreads: 1"
          },
          {
            "name": "ZK/ElGamalComMult/Verify/3",
            "value": 226.11551045350677,
            "unit": "us/iter",
            "extra": "iterations: 3109\ncpu: 226.09525410099135 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Prover/3",
            "value": 2905.6221934155133,
            "unit": "us/iter",
            "extra": "iterations: 243\ncpu: 2905.36783127569 us\nthreads: 1"
          },
          {
            "name": "ZK/UCElGamalComMultPrivScalar/Verify/3",
            "value": 655.6257618168436,
            "unit": "us/iter",
            "extra": "iterations: 1079\ncpu: 655.5658285449597 us\nthreads: 1"
          },
          {
            "name": "ZK/ValidPaillier/Prover",
            "value": 17007.311249994927,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17006.344949999886 us\nthreads: 1"
          },
          {
            "name": "ZK/ValidPaillier/Verify",
            "value": 17366.878450002332,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17365.331700000297 us\nthreads: 1"
          },
          {
            "name": "ZK/PaillierZero/Prover",
            "value": 73315.39444445905,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 73308.17433333438 us\nthreads: 1"
          },
          {
            "name": "ZK/PaillierZero/Verify",
            "value": 69469.08810000423,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 69462.75619999938 us\nthreads: 1"
          },
          {
            "name": "ZK/TwoPaillierEqual/Prover",
            "value": 70598.10249998009,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 70591.48280000045 us\nthreads: 1"
          },
          {
            "name": "ZK/TwoPaillierEqual/Verify",
            "value": 144448.53260001764,
            "unit": "us/iter",
            "extra": "iterations: 5\ncpu: 144434.04799999372 us\nthreads: 1"
          },
          {
            "name": "ZK/RangePedersen/Prover/3",
            "value": 254508.72366673138,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 254492.77699999584 us\nthreads: 1"
          },
          {
            "name": "ZK/RangePedersen/Verify/3",
            "value": 13354.57269811432,
            "unit": "us/iter",
            "extra": "iterations: 53\ncpu: 13352.924566037953 us\nthreads: 1"
          },
          {
            "name": "ZK/PaillierPedersenEq/Prover/3",
            "value": 37837.24805263869,
            "unit": "us/iter",
            "extra": "iterations: 19\ncpu: 37833.74073684268 us\nthreads: 1"
          },
          {
            "name": "ZK/PaillierPedersenEq/Verify/3",
            "value": 78181.63988890269,
            "unit": "us/iter",
            "extra": "iterations: 9\ncpu: 78171.81388888786 us\nthreads: 1"
          },
          {
            "name": "ZK/PaillierRangeExpSlack/Prover/3",
            "value": 296813.2529999821,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 296783.3035000069 us\nthreads: 1"
          },
          {
            "name": "ZK/PaillierRangeExpSlack/Verify/3",
            "value": 94460.01899998788,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 94451.98171428208 us\nthreads: 1"
          },
          {
            "name": "ZK/PDL/Prover",
            "value": 306120.27200004377,
            "unit": "us/iter",
            "extra": "iterations: 2\ncpu: 306090.9280000033 us\nthreads: 1"
          },
          {
            "name": "ZK/PDL/Verify",
            "value": 102059.01771431464,
            "unit": "us/iter",
            "extra": "iterations: 7\ncpu: 102051.75014285876 us\nthreads: 1"
          },
          {
            "name": "ZK/UnknownOrderDL/Prove",
            "value": 225070.6416666617,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 225050.40100001378 us\nthreads: 1"
          },
          {
            "name": "ZK/UnknownOrderDL/Verify",
            "value": 231450.40999997946,
            "unit": "us/iter",
            "extra": "iterations: 3\ncpu: 231425.64933332705 us\nthreads: 1"
          }
        ]
      }
    ]
  }
}