#!/usr/bin/bash

set -e

cd /tmp
curl -fsSL --proto '=https' --tlsv1.2 --output openssl-4.0.3.tar.gz \
  https://github.com/openssl/openssl/releases/download/openssl-4.0.3/openssl-4.0.3.tar.gz
echo '325b5c806167c13b40b1ffeadfe0248197c00eccc4cf123ec1e28d2d2fd216d9  openssl-4.0.3.tar.gz' | sha256sum -c - || { echo 'ERROR: SHA256 DOES NOT MATCH!'; exit 1; }

echo "LINUX Start"
uname -r

tar -xzf openssl-4.0.3.tar.gz
cd openssl-4.0.3
sed -i -e 's/^static//' crypto/ec/curve25519.c


./config -g3 -static -DOPENSSL_THREADS -fPIC no-shared \
  no-apps no-aria no-autoload-config no-bf no-camellia no-cast no-chacha no-cmac no-cms no-crypto-mdebug \
  no-comp no-cmp no-ct no-des no-dh no-dgram no-dsa no-dso no-dtls no-ec2m no-egd no-external-tests \
  no-gost no-http no-idea no-mdc2 no-md2 no-md4 no-module no-nextprotoneg no-ocb no-ocsp no-psk no-poly1305 \
  no-quic no-rc2 no-rc4 no-rc5 no-rfc3779 no-scrypt no-sctp no-seed no-siphash no-sm2 no-sm3 no-sm4 no-sock no-srtp no-srp \
  no-ssl-trace no-stdio no-tests no-tls no-ts no-unit-test no-uplink no-whirlpool no-zlib \
  --prefix="${CBMPC_OPENSSL_ROOT:-/usr/local/opt/openssl@4.0.3}" --libdir=lib64

make build_generated install_sw -j4

echo "LINUX FINISHED"
