window.BENCHMARK_DATA = {
  "lastUpdate": 1797424703153,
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
        "date": 1742577976780,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.0689495747207143,
            "unit": "us/iter",
            "extra": "iterations: 10785265\ncpu: 0.06889960024162597 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.27184722132440914,
            "unit": "us/iter",
            "extra": "iterations: 2614213\ncpu: 0.2718297154822526 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.05956496115758171,
            "unit": "us/iter",
            "extra": "iterations: 11736906\ncpu: 0.05955836947147712 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.3219511270269253,
            "unit": "us/iter",
            "extra": "iterations: 2162770\ncpu: 0.3219346023849032 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.15217459046637014,
            "unit": "us/iter",
            "extra": "iterations: 4542728\ncpu: 0.1521660658529419 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.944231997354326,
            "unit": "us/iter",
            "extra": "iterations: 63449\ncpu: 10.943258286182495 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.30634100135384,
            "unit": "us/iter",
            "extra": "iterations: 42862\ncpu: 16.30560013531778 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16514.209857145295,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16513.879595237988 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.345175812381814,
            "unit": "us/iter",
            "extra": "iterations: 40037\ncpu: 17.340283287958737 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 724.7319522821084,
            "unit": "us/iter",
            "extra": "iterations: 964\ncpu: 724.7079273858892 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.262983009062314,
            "unit": "us/iter",
            "extra": "iterations: 30428\ncpu: 23.261372288681088 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1132.6749067794187,
            "unit": "us/iter",
            "extra": "iterations: 590\ncpu: 1132.6313644067766 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 22.914513218118508,
            "unit": "us/iter",
            "extra": "iterations: 30375\ncpu: 22.911947456790166 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1138.4899515344434,
            "unit": "us/iter",
            "extra": "iterations: 619\ncpu: 1138.389878836821 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.857362074060717,
            "unit": "us/iter",
            "extra": "iterations: 27058\ncpu: 25.8562280286794 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1306.3884283053815,
            "unit": "us/iter",
            "extra": "iterations: 537\ncpu: 1306.3007094972006 us\nthreads: 1"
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
        "date": 1742998238325,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.07772082540773526,
            "unit": "us/iter",
            "extra": "iterations: 9798406\ncpu: 0.07771418238844155 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2792133440718488,
            "unit": "us/iter",
            "extra": "iterations: 2540394\ncpu: 0.279199963076594 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06476722215326824,
            "unit": "us/iter",
            "extra": "iterations: 10666204\ncpu: 0.06476310944362258 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.32143477552106087,
            "unit": "us/iter",
            "extra": "iterations: 2128641\ncpu: 0.32140257939220573 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.16341552131948753,
            "unit": "us/iter",
            "extra": "iterations: 4284945\ncpu: 0.1634097000078184 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.002197134590894,
            "unit": "us/iter",
            "extra": "iterations: 63586\ncpu: 11.001557544113654 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.171087651147737,
            "unit": "us/iter",
            "extra": "iterations: 43251\ncpu: 16.170508658759328 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16539.487428569068,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16538.927476190678 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.02766625247389,
            "unit": "us/iter",
            "extra": "iterations: 41043\ncpu: 17.027287576443914 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 682.1525708739536,
            "unit": "us/iter",
            "extra": "iterations: 1030\ncpu: 682.0820300970851 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.28301472202193,
            "unit": "us/iter",
            "extra": "iterations: 30974\ncpu: 23.280165041647404 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1148.2240146343554,
            "unit": "us/iter",
            "extra": "iterations: 615\ncpu: 1148.0999804877972 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.611830797593267,
            "unit": "us/iter",
            "extra": "iterations: 30366\ncpu: 23.609616841203238 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1218.0488529412921,
            "unit": "us/iter",
            "extra": "iterations: 612\ncpu: 1217.9957859477042 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.875947820296926,
            "unit": "us/iter",
            "extra": "iterations: 27022\ncpu: 25.874558544889165 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1311.0446841127557,
            "unit": "us/iter",
            "extra": "iterations: 535\ncpu: 1311.0016579439 us\nthreads: 1"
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
        "date": 1746512422672,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06671779556904975,
            "unit": "us/iter",
            "extra": "iterations: 10852016\ncpu: 0.06670421486662018 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2753565177477668,
            "unit": "us/iter",
            "extra": "iterations: 2601259\ncpu: 0.2753409329866787 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06348063044549646,
            "unit": "us/iter",
            "extra": "iterations: 11002886\ncpu: 0.06347722815632206 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.3276833366481484,
            "unit": "us/iter",
            "extra": "iterations: 2151992\ncpu: 0.3276601325655493 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.15182206903568132,
            "unit": "us/iter",
            "extra": "iterations: 4621090\ncpu: 0.1518154861731746 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.979652852739179,
            "unit": "us/iter",
            "extra": "iterations: 63921\ncpu: 10.979204001814752 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.306039292228625,
            "unit": "us/iter",
            "extra": "iterations: 42782\ncpu: 16.305259431536808 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16527.26726190611,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16525.71623809522 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 16.6727226834761,
            "unit": "us/iter",
            "extra": "iterations: 42035\ncpu: 16.67145195670291 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 660.4152768362591,
            "unit": "us/iter",
            "extra": "iterations: 1062\ncpu: 660.3645160075419 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.73499427029182,
            "unit": "us/iter",
            "extra": "iterations: 30019\ncpu: 23.73385665745025 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1145.7991964287478,
            "unit": "us/iter",
            "extra": "iterations: 616\ncpu: 1145.7000649350384 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.760400155902072,
            "unit": "us/iter",
            "extra": "iterations: 29506\ncpu: 23.75939083576204 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1142.280784440915,
            "unit": "us/iter",
            "extra": "iterations: 617\ncpu: 1142.2098800648166 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 26.079664015245644,
            "unit": "us/iter",
            "extra": "iterations: 27281\ncpu: 26.07776954657059 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1302.2960655432353,
            "unit": "us/iter",
            "extra": "iterations: 534\ncpu: 1302.2178801498212 us\nthreads: 1"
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
        "date": 1746541574120,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06478839717857172,
            "unit": "us/iter",
            "extra": "iterations: 10007428\ncpu: 0.06478630872987544 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.26893876092237223,
            "unit": "us/iter",
            "extra": "iterations: 2603501\ncpu: 0.26891235609281255 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06395840965661657,
            "unit": "us/iter",
            "extra": "iterations: 10945762\ncpu: 0.06395495462079312 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.3207278645833543,
            "unit": "us/iter",
            "extra": "iterations: 2168832\ncpu: 0.32070061074347717 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.15225004764582956,
            "unit": "us/iter",
            "extra": "iterations: 4606910\ncpu: 0.15224424375557663 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.955350831064875,
            "unit": "us/iter",
            "extra": "iterations: 63894\ncpu: 10.954635881303618 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.340201231887853,
            "unit": "us/iter",
            "extra": "iterations: 42861\ncpu: 16.338200508620762 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16522.19854762344,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16520.95585714281 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 16.71655408141068,
            "unit": "us/iter",
            "extra": "iterations: 41983\ncpu: 16.715700974203823 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 659.7532422243993,
            "unit": "us/iter",
            "extra": "iterations: 1061\ncpu: 659.7069905749186 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.26147108754508,
            "unit": "us/iter",
            "extra": "iterations: 30748\ncpu: 23.258978177442053 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1136.0106094005496,
            "unit": "us/iter",
            "extra": "iterations: 617\ncpu: 1135.820097244707 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 22.86170892111567,
            "unit": "us/iter",
            "extra": "iterations: 30198\ncpu: 22.85988068746219 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1129.507996705111,
            "unit": "us/iter",
            "extra": "iterations: 607\ncpu: 1129.4336392092403 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.242962667854663,
            "unit": "us/iter",
            "extra": "iterations: 27108\ncpu: 25.241724583149125 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1306.1488632161577,
            "unit": "us/iter",
            "extra": "iterations: 541\ncpu: 1306.0216894639564 us\nthreads: 1"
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
        "date": 1746544403979,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06574656968886887,
            "unit": "us/iter",
            "extra": "iterations: 10907101\ncpu: 0.0657388420626159 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.27056017161013474,
            "unit": "us/iter",
            "extra": "iterations: 2600080\ncpu: 0.2705305786745027 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06386917670018778,
            "unit": "us/iter",
            "extra": "iterations: 10928619\ncpu: 0.06386332271259537 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.3222509764063329,
            "unit": "us/iter",
            "extra": "iterations: 2127188\ncpu: 0.32223048691512207 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.1528671321363223,
            "unit": "us/iter",
            "extra": "iterations: 4583328\ncpu: 0.15285484324927373 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.961626780713964,
            "unit": "us/iter",
            "extra": "iterations: 63949\ncpu: 10.960762107304184 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.369351820804816,
            "unit": "us/iter",
            "extra": "iterations: 42948\ncpu: 16.36700230511332 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16526.15204761787,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16525.833595238062 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 16.683994684005487,
            "unit": "us/iter",
            "extra": "iterations: 42137\ncpu: 16.682227116311104 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 654.2242497652352,
            "unit": "us/iter",
            "extra": "iterations: 1065\ncpu: 654.1424422535312 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 22.971383518687738,
            "unit": "us/iter",
            "extra": "iterations: 30932\ncpu: 22.971467380059053 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1129.183293354758,
            "unit": "us/iter",
            "extra": "iterations: 617\ncpu: 1129.1449967585122 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.274729145415147,
            "unit": "us/iter",
            "extra": "iterations: 30389\ncpu: 23.274168120043882 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1129.3996584159422,
            "unit": "us/iter",
            "extra": "iterations: 606\ncpu: 1129.364222772295 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.726572095040172,
            "unit": "us/iter",
            "extra": "iterations: 27651\ncpu: 25.724467867346636 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1303.2130111523184,
            "unit": "us/iter",
            "extra": "iterations: 538\ncpu: 1303.15332156134 us\nthreads: 1"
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
        "date": 1746625690484,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06752395535258171,
            "unit": "us/iter",
            "extra": "iterations: 10319343\ncpu: 0.06752084740278523 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2677960511720729,
            "unit": "us/iter",
            "extra": "iterations: 2569218\ncpu: 0.26777337578982974 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06414505907973111,
            "unit": "us/iter",
            "extra": "iterations: 10930312\ncpu: 0.06414215559446096 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.3212565809656053,
            "unit": "us/iter",
            "extra": "iterations: 2161271\ncpu: 0.32122184353558425 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.15830090987196807,
            "unit": "us/iter",
            "extra": "iterations: 4439306\ncpu: 0.1582941403453608 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.916991429330091,
            "unit": "us/iter",
            "extra": "iterations: 63939\ncpu: 10.916419868937696 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.34663879567188,
            "unit": "us/iter",
            "extra": "iterations: 42613\ncpu: 16.34646347358799 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16561.03723809381,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16560.242071428598 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.009368972386167,
            "unit": "us/iter",
            "extra": "iterations: 41144\ncpu: 17.007884260159603 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 666.7312288698915,
            "unit": "us/iter",
            "extra": "iterations: 1053\ncpu: 666.6569449192785 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.3051178273652,
            "unit": "us/iter",
            "extra": "iterations: 30341\ncpu: 23.30451863814608 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1238.7688294699958,
            "unit": "us/iter",
            "extra": "iterations: 604\ncpu: 1238.7197003311283 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 22.788043881965823,
            "unit": "us/iter",
            "extra": "iterations: 30263\ncpu: 22.787545682847586 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1163.6139041321476,
            "unit": "us/iter",
            "extra": "iterations: 605\ncpu: 1163.5147487603049 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.12491651099649,
            "unit": "us/iter",
            "extra": "iterations: 27836\ncpu: 25.123745329788687 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1324.2251730038397,
            "unit": "us/iter",
            "extra": "iterations: 526\ncpu: 1324.1454657794616 us\nthreads: 1"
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
        "date": 1746628449370,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06809098601608299,
            "unit": "us/iter",
            "extra": "iterations: 10411534\ncpu: 0.06808597023262854 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2680365103797892,
            "unit": "us/iter",
            "extra": "iterations: 2539497\ncpu: 0.26802913962883224 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06403904035363095,
            "unit": "us/iter",
            "extra": "iterations: 11003845\ncpu: 0.06403619343965665 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.32542037859195033,
            "unit": "us/iter",
            "extra": "iterations: 2172682\ncpu: 0.32539967100569633 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.1592505905942341,
            "unit": "us/iter",
            "extra": "iterations: 4411235\ncpu: 0.1592380596363598 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.9252629626716,
            "unit": "us/iter",
            "extra": "iterations: 64165\ncpu: 10.92455787423042 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.357744682334637,
            "unit": "us/iter",
            "extra": "iterations: 42970\ncpu: 16.356927065394633 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16541.441738094625,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16540.634238095226 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 16.97885254938414,
            "unit": "us/iter",
            "extra": "iterations: 41363\ncpu: 16.977488963566305 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 670.7864482756311,
            "unit": "us/iter",
            "extra": "iterations: 1044\ncpu: 670.711344827593 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 22.791102239604427,
            "unit": "us/iter",
            "extra": "iterations: 30184\ncpu: 22.788687185263743 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1253.3051766664964,
            "unit": "us/iter",
            "extra": "iterations: 600\ncpu: 1253.1842583333248 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 22.954974689824596,
            "unit": "us/iter",
            "extra": "iterations: 30225\ncpu: 22.952437253929023 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1168.246745424304,
            "unit": "us/iter",
            "extra": "iterations: 601\ncpu: 1168.2170083194303 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.77239212378883,
            "unit": "us/iter",
            "extra": "iterations: 27272\ncpu: 25.771325755353473 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1332.314742857783,
            "unit": "us/iter",
            "extra": "iterations: 525\ncpu: 1332.2346609524109 us\nthreads: 1"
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
        "date": 1746632558897,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06475528470009345,
            "unit": "us/iter",
            "extra": "iterations: 10882311\ncpu: 0.06474868509087822 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.27381743044226675,
            "unit": "us/iter",
            "extra": "iterations: 2544181\ncpu: 0.27380134039205395 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06087970177080102,
            "unit": "us/iter",
            "extra": "iterations: 11412296\ncpu: 0.06087721603084985 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.32330247664744516,
            "unit": "us/iter",
            "extra": "iterations: 2165387\ncpu: 0.32329555409725824 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.14879768043831215,
            "unit": "us/iter",
            "extra": "iterations: 4620873\ncpu: 0.14878277135077964 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.99735839587261,
            "unit": "us/iter",
            "extra": "iterations: 63561\ncpu: 10.996334151444978 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.28519077931041,
            "unit": "us/iter",
            "extra": "iterations: 42730\ncpu: 16.28375431780949 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16528.612023811158,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16526.395809523685 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 16.978611256385115,
            "unit": "us/iter",
            "extra": "iterations: 40919\ncpu: 16.977506366235943 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 671.5647643679868,
            "unit": "us/iter",
            "extra": "iterations: 1044\ncpu: 671.532265325667 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 22.550582046149028,
            "unit": "us/iter",
            "extra": "iterations: 30946\ncpu: 22.548413203645044 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1205.911627986057,
            "unit": "us/iter",
            "extra": "iterations: 586\ncpu: 1205.8000529010374 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 22.861824474091666,
            "unit": "us/iter",
            "extra": "iterations: 30138\ncpu: 22.86125880947595 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1213.0897482757848,
            "unit": "us/iter",
            "extra": "iterations: 580\ncpu: 1213.0732758620866 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.825116242867786,
            "unit": "us/iter",
            "extra": "iterations: 26978\ncpu: 25.821381607235665 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1363.3338070173982,
            "unit": "us/iter",
            "extra": "iterations: 513\ncpu: 1363.2869688109117 us\nthreads: 1"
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
        "date": 1746638647543,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06587689825765052,
            "unit": "us/iter",
            "extra": "iterations: 10859432\ncpu: 0.06587006889494773 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2735669216814623,
            "unit": "us/iter",
            "extra": "iterations: 2562204\ncpu: 0.27353761878445215 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06538548826954513,
            "unit": "us/iter",
            "extra": "iterations: 10704292\ncpu: 0.06538156872028546 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.33790045398245544,
            "unit": "us/iter",
            "extra": "iterations: 2144576\ncpu: 0.33788704667029607 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.15348537353773756,
            "unit": "us/iter",
            "extra": "iterations: 4558040\ncpu: 0.153473769865995 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.494585220266405,
            "unit": "us/iter",
            "extra": "iterations: 60813\ncpu: 11.493724746353486 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.28734419253482,
            "unit": "us/iter",
            "extra": "iterations: 43005\ncpu: 16.286271480060325 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16534.85023809069,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16533.818357142343 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 19.137854097012042,
            "unit": "us/iter",
            "extra": "iterations: 36490\ncpu: 19.137527295148644 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 699.2491377245361,
            "unit": "us/iter",
            "extra": "iterations: 1002\ncpu: 699.2208532934088 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 22.48592913841338,
            "unit": "us/iter",
            "extra": "iterations: 31117\ncpu: 22.4853091236302 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1210.767740103338,
            "unit": "us/iter",
            "extra": "iterations: 581\ncpu: 1210.6833666093214 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.268269523967536,
            "unit": "us/iter",
            "extra": "iterations: 30565\ncpu: 23.267409716996447 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1205.9196883561146,
            "unit": "us/iter",
            "extra": "iterations: 584\ncpu: 1205.8647842466062 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.474187644758462,
            "unit": "us/iter",
            "extra": "iterations: 27632\ncpu: 25.472863021134906 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1369.8752834644854,
            "unit": "us/iter",
            "extra": "iterations: 508\ncpu: 1369.7870472440973 us\nthreads: 1"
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
        "date": 1749827753880,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06853214104909915,
            "unit": "us/iter",
            "extra": "iterations: 10192480\ncpu: 0.06852663385162396 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2876522403629395,
            "unit": "us/iter",
            "extra": "iterations: 2514481\ncpu: 0.2876330419677066 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06025025561493505,
            "unit": "us/iter",
            "extra": "iterations: 11545687\ncpu: 0.060246351646290525 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.33755503967358713,
            "unit": "us/iter",
            "extra": "iterations: 2171470\ncpu: 0.33752291258916356 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.15391022500514534,
            "unit": "us/iter",
            "extra": "iterations: 4505230\ncpu: 0.15390022218621313 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.485688538056092,
            "unit": "us/iter",
            "extra": "iterations: 60871\ncpu: 11.484626340950573 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.318341865780955,
            "unit": "us/iter",
            "extra": "iterations: 42856\ncpu: 16.316140937091866 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16530.66754761312,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16529.377738095263 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.101034355682007,
            "unit": "us/iter",
            "extra": "iterations: 41245\ncpu: 17.098997405746385 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 671.4214255318027,
            "unit": "us/iter",
            "extra": "iterations: 1034\ncpu: 671.3674090909144 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 22.791898435935764,
            "unit": "us/iter",
            "extra": "iterations: 30050\ncpu: 22.791161131447033 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1194.30669217447,
            "unit": "us/iter",
            "extra": "iterations: 575\ncpu: 1194.2504243478177 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.392681250207147,
            "unit": "us/iter",
            "extra": "iterations: 30651\ncpu: 23.392078888127973 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1203.5603367699798,
            "unit": "us/iter",
            "extra": "iterations: 582\ncpu: 1203.517646048082 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.688471360107116,
            "unit": "us/iter",
            "extra": "iterations: 27130\ncpu: 25.686843420567985 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1370.6892173913118,
            "unit": "us/iter",
            "extra": "iterations: 506\ncpu: 1370.5151363636126 us\nthreads: 1"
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
        "date": 1749921453245,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.07057536791995829,
            "unit": "us/iter",
            "extra": "iterations: 10380179\ncpu: 0.07057363066667734 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.27212334055306925,
            "unit": "us/iter",
            "extra": "iterations: 2570736\ncpu: 0.2720940687803017 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06547744029440605,
            "unit": "us/iter",
            "extra": "iterations: 10693136\ncpu: 0.06547251479827815 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.3227762435989526,
            "unit": "us/iter",
            "extra": "iterations: 2144180\ncpu: 0.32276808710089694 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.1494590604287496,
            "unit": "us/iter",
            "extra": "iterations: 4691842\ncpu: 0.1494418467203286 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.012722793276742,
            "unit": "us/iter",
            "extra": "iterations: 64111\ncpu: 11.011261125235835 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.302070502863327,
            "unit": "us/iter",
            "extra": "iterations: 43133\ncpu: 16.300592168409587 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16537.359166672366,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16535.21692857125 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.20927446602929,
            "unit": "us/iter",
            "extra": "iterations: 40311\ncpu: 17.207484036615597 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 683.2468760974114,
            "unit": "us/iter",
            "extra": "iterations: 1025\ncpu: 683.2166360975574 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 22.825753844668583,
            "unit": "us/iter",
            "extra": "iterations: 30887\ncpu: 22.824437497976668 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1131.9640114752324,
            "unit": "us/iter",
            "extra": "iterations: 610\ncpu: 1131.9178442623397 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 22.884632464450394,
            "unit": "us/iter",
            "extra": "iterations: 30729\ncpu: 22.882383546487333 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1142.7565428111525,
            "unit": "us/iter",
            "extra": "iterations: 619\ncpu: 1142.6828675282597 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 24.859197982976045,
            "unit": "us/iter",
            "extra": "iterations: 27962\ncpu: 24.85774762177162 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1312.681917757613,
            "unit": "us/iter",
            "extra": "iterations: 535\ncpu: 1312.497586915869 us\nthreads: 1"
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
        "date": 1750176285347,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06845392755952082,
            "unit": "us/iter",
            "extra": "iterations: 10507963\ncpu: 0.06844896475177921 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2728705118594069,
            "unit": "us/iter",
            "extra": "iterations: 2573031\ncpu: 0.2728593639174968 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.07283155558996161,
            "unit": "us/iter",
            "extra": "iterations: 9714938\ncpu: 0.072826523854295 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.32492819427674713,
            "unit": "us/iter",
            "extra": "iterations: 2156388\ncpu: 0.3249110136951271 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.15237856652813642,
            "unit": "us/iter",
            "extra": "iterations: 4585622\ncpu: 0.15237359293897143 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.96361802413887,
            "unit": "us/iter",
            "extra": "iterations: 63881\ncpu: 10.963222476166612 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.386586728373622,
            "unit": "us/iter",
            "extra": "iterations: 42783\ncpu: 16.386169740317328 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16538.011333333696,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16536.80661904761 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.86329209473052,
            "unit": "us/iter",
            "extra": "iterations: 39227\ncpu: 17.86244622326464 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 664.2193444338004,
            "unit": "us/iter",
            "extra": "iterations: 1051\ncpu: 664.207460513789 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 22.580693744261822,
            "unit": "us/iter",
            "extra": "iterations: 30468\ncpu: 22.579655015097643 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1169.5776616666838,
            "unit": "us/iter",
            "extra": "iterations: 600\ncpu: 1169.5451600000222 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.333943581058104,
            "unit": "us/iter",
            "extra": "iterations: 30114\ncpu: 23.33300498107242 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1160.9880380796317,
            "unit": "us/iter",
            "extra": "iterations: 604\ncpu: 1160.9117930463515 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.599064574125652,
            "unit": "us/iter",
            "extra": "iterations: 27813\ncpu: 25.597566353863765 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1364.3056616258075,
            "unit": "us/iter",
            "extra": "iterations: 529\ncpu: 1364.1958752362752 us\nthreads: 1"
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
        "date": 1750863412380,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.07573786000996457,
            "unit": "us/iter",
            "extra": "iterations: 9869345\ncpu: 0.07572805794102852 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2726749945790388,
            "unit": "us/iter",
            "extra": "iterations: 2587243\ncpu: 0.27267489795121597 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06845309586773982,
            "unit": "us/iter",
            "extra": "iterations: 10271579\ncpu: 0.0684459933570099 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.32336179226542267,
            "unit": "us/iter",
            "extra": "iterations: 2164300\ncpu: 0.3233539989835042 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.15100406768745261,
            "unit": "us/iter",
            "extra": "iterations: 4628920\ncpu: 0.15100126789834248 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.504686855374294,
            "unit": "us/iter",
            "extra": "iterations: 60694\ncpu: 11.50438666095497 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.378050134857002,
            "unit": "us/iter",
            "extra": "iterations: 42266\ncpu: 16.37775128945261 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16515.281500005585,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16513.848904761882 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 16.88058759885885,
            "unit": "us/iter",
            "extra": "iterations: 41222\ncpu: 16.87921260491943 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 662.8788875235969,
            "unit": "us/iter",
            "extra": "iterations: 1058\ncpu: 662.8275727788242 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.174317761039934,
            "unit": "us/iter",
            "extra": "iterations: 30139\ncpu: 23.171787152858045 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1136.5177918035397,
            "unit": "us/iter",
            "extra": "iterations: 610\ncpu: 1136.443521311433 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.9126948107874,
            "unit": "us/iter",
            "extra": "iterations: 29041\ncpu: 23.911478668090076 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1133.4793030788262,
            "unit": "us/iter",
            "extra": "iterations: 617\ncpu: 1133.3613128039015 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 26.023603230590382,
            "unit": "us/iter",
            "extra": "iterations: 26930\ncpu: 26.021423431118013 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1312.2413780260597,
            "unit": "us/iter",
            "extra": "iterations: 537\ncpu: 1312.1538435753766 us\nthreads: 1"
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
        "date": 1752071920952,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06848245760547213,
            "unit": "us/iter",
            "extra": "iterations: 7968895\ncpu: 0.06847760988192216 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2768190411936343,
            "unit": "us/iter",
            "extra": "iterations: 2550901\ncpu: 0.27680174887226083 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06098295373150912,
            "unit": "us/iter",
            "extra": "iterations: 11560008\ncpu: 0.06097693902980016 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.3249427795796742,
            "unit": "us/iter",
            "extra": "iterations: 2156398\ncpu: 0.3249055132679549 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.15331388719457212,
            "unit": "us/iter",
            "extra": "iterations: 4534782\ncpu: 0.1533087449407705 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.906605168810145,
            "unit": "us/iter",
            "extra": "iterations: 64154\ncpu: 10.905942388627277 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.36155238117737,
            "unit": "us/iter",
            "extra": "iterations: 42773\ncpu: 16.36074051387535 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16560.407523808775,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16559.329000000183 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.39874947666931,
            "unit": "us/iter",
            "extra": "iterations: 40128\ncpu: 17.39622470594083 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 669.7020596152906,
            "unit": "us/iter",
            "extra": "iterations: 1040\ncpu: 669.6890615384468 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.3805577536281,
            "unit": "us/iter",
            "extra": "iterations: 30734\ncpu: 23.379321728379104 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1197.5520119453236,
            "unit": "us/iter",
            "extra": "iterations: 586\ncpu: 1197.4507559726887 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.39718020312513,
            "unit": "us/iter",
            "extra": "iterations: 30621\ncpu: 23.39686261062656 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1220.4797302404234,
            "unit": "us/iter",
            "extra": "iterations: 582\ncpu: 1220.3773591065517 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.86405579414749,
            "unit": "us/iter",
            "extra": "iterations: 27476\ncpu: 25.863667637210863 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1374.4812291260864,
            "unit": "us/iter",
            "extra": "iterations: 515\ncpu: 1374.3463786408054 us\nthreads: 1"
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
        "date": 1752241155992,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.0702559658790363,
            "unit": "us/iter",
            "extra": "iterations: 9513686\ncpu: 0.0702484696257581 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2688333178434044,
            "unit": "us/iter",
            "extra": "iterations: 2636119\ncpu: 0.2687975819756221 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06298598008588259,
            "unit": "us/iter",
            "extra": "iterations: 11122964\ncpu: 0.06298203788126999 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.3229547993786018,
            "unit": "us/iter",
            "extra": "iterations: 2166718\ncpu: 0.3229238562655643 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.14630793850107215,
            "unit": "us/iter",
            "extra": "iterations: 4728928\ncpu: 0.1463021902638395 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.965661073244341,
            "unit": "us/iter",
            "extra": "iterations: 63825\ncpu: 10.965400846063542 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.35127011263445,
            "unit": "us/iter",
            "extra": "iterations: 42349\ncpu: 16.34939148504104 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16671.300452382333,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16663.05490476207 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.48178463375925,
            "unit": "us/iter",
            "extra": "iterations: 40192\ncpu: 17.479663689291424 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 667.9335542858531,
            "unit": "us/iter",
            "extra": "iterations: 1050\ncpu: 667.8126609523766 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.19486773475144,
            "unit": "us/iter",
            "extra": "iterations: 30522\ncpu: 23.193846209291934 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1167.5769102989111,
            "unit": "us/iter",
            "extra": "iterations: 602\ncpu: 1167.4887757475067 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.05608893552532,
            "unit": "us/iter",
            "extra": "iterations: 30494\ncpu: 23.05360956253685 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1176.1614133335265,
            "unit": "us/iter",
            "extra": "iterations: 600\ncpu: 1176.046391666669 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.296791622657416,
            "unit": "us/iter",
            "extra": "iterations: 27455\ncpu: 25.29322873793423 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1325.4823840302536,
            "unit": "us/iter",
            "extra": "iterations: 526\ncpu: 1325.2833631178744 us\nthreads: 1"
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
        "date": 1758812353326,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06890034869959083,
            "unit": "us/iter",
            "extra": "iterations: 10624618\ncpu: 0.06889634930874693 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.27466258636185786,
            "unit": "us/iter",
            "extra": "iterations: 2539026\ncpu: 0.27464325453933847 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.061189163170651976,
            "unit": "us/iter",
            "extra": "iterations: 11495964\ncpu: 0.06118420473480949 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.3228977479815173,
            "unit": "us/iter",
            "extra": "iterations: 2171341\ncpu: 0.32287301579991556 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.14570360325229845,
            "unit": "us/iter",
            "extra": "iterations: 4813457\ncpu: 0.1456875827497796 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.010577963654542,
            "unit": "us/iter",
            "extra": "iterations: 63722\ncpu: 11.009918065974142 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.274176299773654,
            "unit": "us/iter",
            "extra": "iterations: 43046\ncpu: 16.27328248850075 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16512.720333328918,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16512.439119047427 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.327703730237637,
            "unit": "us/iter",
            "extra": "iterations: 40480\ncpu: 17.326752742094946 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 674.1498070176475,
            "unit": "us/iter",
            "extra": "iterations: 1026\ncpu: 674.1329142300136 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.417690781402797,
            "unit": "us/iter",
            "extra": "iterations: 29332\ncpu: 23.416039922269114 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1203.122156626273,
            "unit": "us/iter",
            "extra": "iterations: 581\ncpu: 1203.003753872632 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 24.06108179891073,
            "unit": "us/iter",
            "extra": "iterations: 30196\ncpu: 24.058597297655908 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1204.0028065628999,
            "unit": "us/iter",
            "extra": "iterations: 579\ncpu: 1203.9121174438767 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 26.621356417799603,
            "unit": "us/iter",
            "extra": "iterations: 27190\ncpu: 26.61959830820149 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1385.20700392924,
            "unit": "us/iter",
            "extra": "iterations: 509\ncpu: 1385.1353222003618 us\nthreads: 1"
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
        "date": 1759938065233,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06901656654318286,
            "unit": "us/iter",
            "extra": "iterations: 10564123\ncpu: 0.06881947872057151 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2758796892395787,
            "unit": "us/iter",
            "extra": "iterations: 2535459\ncpu: 0.2758518694248272 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06108177479611619,
            "unit": "us/iter",
            "extra": "iterations: 11475504\ncpu: 0.06107219003191459 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.3230612420638416,
            "unit": "us/iter",
            "extra": "iterations: 2162272\ncpu: 0.32304132551316167 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.1447371309407257,
            "unit": "us/iter",
            "extra": "iterations: 4837028\ncpu: 0.14472224928199737 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.959584330556966,
            "unit": "us/iter",
            "extra": "iterations: 63844\ncpu: 10.958811618946196 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.300303100172645,
            "unit": "us/iter",
            "extra": "iterations: 42933\ncpu: 16.29881375631797 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16521.579999995258,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16520.470714285788 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.395345487014026,
            "unit": "us/iter",
            "extra": "iterations: 40317\ncpu: 17.394435920331315 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 677.8970465567467,
            "unit": "us/iter",
            "extra": "iterations: 1031\ncpu: 677.8636382153368 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.340485231259052,
            "unit": "us/iter",
            "extra": "iterations: 30876\ncpu: 23.33844364555037 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1203.4815233159695,
            "unit": "us/iter",
            "extra": "iterations: 579\ncpu: 1203.365924006897 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.206319293798266,
            "unit": "us/iter",
            "extra": "iterations: 30699\ncpu: 23.205049056973113 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1201.384780068617,
            "unit": "us/iter",
            "extra": "iterations: 582\ncpu: 1201.2929089347044 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.782387807519207,
            "unit": "us/iter",
            "extra": "iterations: 27640\ncpu: 25.78097073082492 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1379.1480137249034,
            "unit": "us/iter",
            "extra": "iterations: 510\ncpu: 1379.0272686274345 us\nthreads: 1"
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
        "date": 1760035269140,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.07500386165945654,
            "unit": "us/iter",
            "extra": "iterations: 10683231\ncpu: 0.0749924476967689 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.27837173350295075,
            "unit": "us/iter",
            "extra": "iterations: 2512133\ncpu: 0.278363083085171 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06092986429635397,
            "unit": "us/iter",
            "extra": "iterations: 11429685\ncpu: 0.06092725180090233 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.32307750776289335,
            "unit": "us/iter",
            "extra": "iterations: 2148688\ncpu: 0.3230500961516971 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.14762301442095413,
            "unit": "us/iter",
            "extra": "iterations: 4757869\ncpu: 0.1476084482359622 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.903805224545462,
            "unit": "us/iter",
            "extra": "iterations: 64197\ncpu: 10.903051762543438 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.294434468066886,
            "unit": "us/iter",
            "extra": "iterations: 42712\ncpu: 16.29332075294996 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16526.969714282997,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16525.260000000635 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.061397684241943,
            "unit": "us/iter",
            "extra": "iterations: 40937\ncpu: 17.059784302709563 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 671.0830920420655,
            "unit": "us/iter",
            "extra": "iterations: 1043\ncpu: 671.0451054649977 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.225911515557183,
            "unit": "us/iter",
            "extra": "iterations: 30220\ncpu: 23.2246952680344 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1204.7236426114885,
            "unit": "us/iter",
            "extra": "iterations: 582\ncpu: 1204.6313453608489 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 22.766507309845466,
            "unit": "us/iter",
            "extra": "iterations: 30370\ncpu: 22.7651169245967 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1198.4495839042927,
            "unit": "us/iter",
            "extra": "iterations: 584\ncpu: 1198.3505376712571 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.743288583974024,
            "unit": "us/iter",
            "extra": "iterations: 27330\ncpu: 25.741504061471424 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1364.8791015623551,
            "unit": "us/iter",
            "extra": "iterations: 512\ncpu: 1364.8074160156343 us\nthreads: 1"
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
        "date": 1760855382222,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06603768621583819,
            "unit": "us/iter",
            "extra": "iterations: 9987604\ncpu: 0.06603369366666922 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2684379284129929,
            "unit": "us/iter",
            "extra": "iterations: 2593876\ncpu: 0.2684276892958636 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.0652850324018139,
            "unit": "us/iter",
            "extra": "iterations: 10707730\ncpu: 0.06528397372739157 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.3253726379469281,
            "unit": "us/iter",
            "extra": "iterations: 2164801\ncpu: 0.32536738665586495 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.1456918776870421,
            "unit": "us/iter",
            "extra": "iterations: 4807276\ncpu: 0.14568528975660988 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.923297099862543,
            "unit": "us/iter",
            "extra": "iterations: 63928\ncpu: 10.92282408334378 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.310956289753854,
            "unit": "us/iter",
            "extra": "iterations: 42919\ncpu: 16.310130990936646 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16538.730809527024,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16538.431833333383 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 16.709666206073265,
            "unit": "us/iter",
            "extra": "iterations: 41975\ncpu: 16.709314544371498 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 669.8356370581874,
            "unit": "us/iter",
            "extra": "iterations: 1047\ncpu: 669.800061127052 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.098591497229794,
            "unit": "us/iter",
            "extra": "iterations: 30296\ncpu: 23.098181971217425 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1139.159149750279,
            "unit": "us/iter",
            "extra": "iterations: 601\ncpu: 1139.069858569046 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.10641308664641,
            "unit": "us/iter",
            "extra": "iterations: 30214\ncpu: 23.10535162507443 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1129.406152103602,
            "unit": "us/iter",
            "extra": "iterations: 618\ncpu: 1129.3526504854674 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.51900168506831,
            "unit": "us/iter",
            "extra": "iterations: 27892\ncpu: 25.518192133944343 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1303.1702111111035,
            "unit": "us/iter",
            "extra": "iterations: 540\ncpu: 1303.0694351851619 us\nthreads: 1"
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
        "date": 1761580208590,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.05701283608310062,
            "unit": "us/iter",
            "extra": "iterations: 13698026\ncpu: 0.057007262506291054 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2385953503879066,
            "unit": "us/iter",
            "extra": "iterations: 2912458\ncpu: 0.23858087155248042 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.051723175370433805,
            "unit": "us/iter",
            "extra": "iterations: 13537419\ncpu: 0.05171653895029761 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.3036997243858997,
            "unit": "us/iter",
            "extra": "iterations: 2275646\ncpu: 0.3036863035814832 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.1362287891252963,
            "unit": "us/iter",
            "extra": "iterations: 5072457\ncpu: 0.13621348115913062 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.809617254546541,
            "unit": "us/iter",
            "extra": "iterations: 59196\ncpu: 11.808754037435053 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 14.77591287934327,
            "unit": "us/iter",
            "extra": "iterations: 47681\ncpu: 14.775401564564707 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 15304.042999999816,
            "unit": "us/iter",
            "extra": "iterations: 46\ncpu: 15303.465782608946 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 16.081412556056467,
            "unit": "us/iter",
            "extra": "iterations: 43485\ncpu: 16.079458502931846 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 661.9726913580313,
            "unit": "us/iter",
            "extra": "iterations: 1053\ncpu: 661.9404463437567 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 20.135849007739303,
            "unit": "us/iter",
            "extra": "iterations: 34366\ncpu: 20.134991881510924 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1245.947292334923,
            "unit": "us/iter",
            "extra": "iterations: 561\ncpu: 1245.8784812834192 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 20.024099222532968,
            "unit": "us/iter",
            "extra": "iterations: 34085\ncpu: 20.022015637376853 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1245.0306797151802,
            "unit": "us/iter",
            "extra": "iterations: 562\ncpu: 1244.977923487577 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 23.034158675090637,
            "unit": "us/iter",
            "extra": "iterations: 30553\ncpu: 23.03363087094544 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1420.3450346940374,
            "unit": "us/iter",
            "extra": "iterations: 490\ncpu: 1420.1980122448633 us\nthreads: 1"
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
        "date": 1761668673693,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.07294689912988936,
            "unit": "us/iter",
            "extra": "iterations: 10170097\ncpu: 0.07294303800642217 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.281401517564538,
            "unit": "us/iter",
            "extra": "iterations: 2489647\ncpu: 0.28137890472022703 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.07126596058536006,
            "unit": "us/iter",
            "extra": "iterations: 9816150\ncpu: 0.0712643072895178 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.32535166845903074,
            "unit": "us/iter",
            "extra": "iterations: 2136882\ncpu: 0.32532772001449006 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.150653441327664,
            "unit": "us/iter",
            "extra": "iterations: 4660120\ncpu: 0.15064087748813323 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.95171914250422,
            "unit": "us/iter",
            "extra": "iterations: 63534\ncpu: 10.950648440205425 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.256405039878686,
            "unit": "us/iter",
            "extra": "iterations: 43255\ncpu: 16.255276823488376 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16519.3266666609,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16518.621047619523 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.75400799816461,
            "unit": "us/iter",
            "extra": "iterations: 39384\ncpu: 17.752103976234128 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 697.8064821428883,
            "unit": "us/iter",
            "extra": "iterations: 1008\ncpu: 697.7307192460362 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.109878811751308,
            "unit": "us/iter",
            "extra": "iterations: 30465\ncpu: 23.108004431314168 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1133.0554486135761,
            "unit": "us/iter",
            "extra": "iterations: 613\ncpu: 1132.9492985318163 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 24.46298528337009,
            "unit": "us/iter",
            "extra": "iterations: 28743\ncpu: 24.46044487353469 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1136.4684740257942,
            "unit": "us/iter",
            "extra": "iterations: 616\ncpu: 1136.4172889610418 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.953201951542805,
            "unit": "us/iter",
            "extra": "iterations: 27363\ncpu: 25.952450096846412 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1306.6787439248258,
            "unit": "us/iter",
            "extra": "iterations: 535\ncpu: 1306.6237644859782 us\nthreads: 1"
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
        "date": 1762279049889,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.07163852004774773,
            "unit": "us/iter",
            "extra": "iterations: 8930072\ncpu: 0.07163127632117637 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.28251813827935307,
            "unit": "us/iter",
            "extra": "iterations: 2484304\ncpu: 0.2824963325744357 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06143668663938271,
            "unit": "us/iter",
            "extra": "iterations: 11665413\ncpu: 0.06143216138168457 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.3428639257343834,
            "unit": "us/iter",
            "extra": "iterations: 2114463\ncpu: 0.3428488751044581 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.14519180096411596,
            "unit": "us/iter",
            "extra": "iterations: 4820518\ncpu: 0.14518411050430624 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.980186784180734,
            "unit": "us/iter",
            "extra": "iterations: 63651\ncpu: 10.979950966991927 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.360626818320416,
            "unit": "us/iter",
            "extra": "iterations: 42553\ncpu: 16.35943719596737 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16542.167499995317,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16541.271619047395 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 18.06584862609985,
            "unit": "us/iter",
            "extra": "iterations: 38831\ncpu: 18.063553913110493 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 681.9029650146974,
            "unit": "us/iter",
            "extra": "iterations: 1029\ncpu: 681.8516909621028 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.417991034209493,
            "unit": "us/iter",
            "extra": "iterations: 30226\ncpu: 23.41629388605834 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1206.4497056795524,
            "unit": "us/iter",
            "extra": "iterations: 581\ncpu: 1206.3761359724724 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.271817183460538,
            "unit": "us/iter",
            "extra": "iterations: 30960\ncpu: 23.27042781007681 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1202.8770547942713,
            "unit": "us/iter",
            "extra": "iterations: 584\ncpu: 1202.7613150684983 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.651668841460452,
            "unit": "us/iter",
            "extra": "iterations: 27129\ncpu: 25.650440746065307 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1371.4583241651455,
            "unit": "us/iter",
            "extra": "iterations: 509\ncpu: 1371.3445677799477 us\nthreads: 1"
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
        "date": 1764872737382,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.07702049733651015,
            "unit": "us/iter",
            "extra": "iterations: 9261496\ncpu: 0.07701152707942649 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2874352004656646,
            "unit": "us/iter",
            "extra": "iterations: 2439570\ncpu: 0.2874248396233767 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06045407720574889,
            "unit": "us/iter",
            "extra": "iterations: 11518158\ncpu: 0.06045144631632979 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.32434764362641405,
            "unit": "us/iter",
            "extra": "iterations: 2155558\ncpu: 0.3243214281406509 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.15325721010022186,
            "unit": "us/iter",
            "extra": "iterations: 4581247\ncpu: 0.15325537762971572 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.51512993961591,
            "unit": "us/iter",
            "extra": "iterations: 59620\ncpu: 11.514675125796742 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.35798710981007,
            "unit": "us/iter",
            "extra": "iterations: 43056\ncpu: 16.357320884429747 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16672.114642855853,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16670.29988095252 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.85414752845617,
            "unit": "us/iter",
            "extra": "iterations: 39267\ncpu: 17.853344920671177 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 695.5205918164941,
            "unit": "us/iter",
            "extra": "iterations: 1002\ncpu: 695.4435538922085 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 24.024718394713933,
            "unit": "us/iter",
            "extra": "iterations: 29378\ncpu: 24.02150585472189 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1210.538044520487,
            "unit": "us/iter",
            "extra": "iterations: 584\ncpu: 1210.5209520547915 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 24.40806862710913,
            "unit": "us/iter",
            "extra": "iterations: 28735\ncpu: 24.40734859927002 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1201.0329067356868,
            "unit": "us/iter",
            "extra": "iterations: 579\ncpu: 1201.0194818652817 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 28.586375550613855,
            "unit": "us/iter",
            "extra": "iterations: 24745\ncpu: 28.58576407355017 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1372.6718375735607,
            "unit": "us/iter",
            "extra": "iterations: 511\ncpu: 1372.540455968728 us\nthreads: 1"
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
        "date": 1765505725364,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.07042301522964661,
            "unit": "us/iter",
            "extra": "iterations: 10645690\ncpu: 0.07041883776439105 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2798263882767658,
            "unit": "us/iter",
            "extra": "iterations: 2495828\ncpu: 0.27981473603148854 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.062013474600997494,
            "unit": "us/iter",
            "extra": "iterations: 11282412\ncpu: 0.062011083356999015 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.32387063252266407,
            "unit": "us/iter",
            "extra": "iterations: 2163148\ncpu: 0.32385635055946355 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.15062495689124872,
            "unit": "us/iter",
            "extra": "iterations: 4627828\ncpu: 0.15061942557069805 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.959911677209684,
            "unit": "us/iter",
            "extra": "iterations: 63868\ncpu: 10.959521701008153 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.354351627059696,
            "unit": "us/iter",
            "extra": "iterations: 42838\ncpu: 16.353889350576516 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16542.134095234793,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16540.477690476167 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 18.081341003699688,
            "unit": "us/iter",
            "extra": "iterations: 38677\ncpu: 18.080798355611616 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 688.7363221674856,
            "unit": "us/iter",
            "extra": "iterations: 1015\ncpu: 688.7140896551579 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.056566335158127,
            "unit": "us/iter",
            "extra": "iterations: 30768\ncpu: 23.054784126364684 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1132.9831239936466,
            "unit": "us/iter",
            "extra": "iterations: 621\ncpu: 1132.9419210949877 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 22.809703024479074,
            "unit": "us/iter",
            "extra": "iterations: 30154\ncpu: 22.808701863765986 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1136.4958522727654,
            "unit": "us/iter",
            "extra": "iterations: 616\ncpu: 1136.4676477272956 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.852682765460806,
            "unit": "us/iter",
            "extra": "iterations: 27207\ncpu: 25.852067592898734 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1302.954332713616,
            "unit": "us/iter",
            "extra": "iterations: 538\ncpu: 1302.8808996282785 us\nthreads: 1"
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
        "date": 1765557535946,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06693896837011198,
            "unit": "us/iter",
            "extra": "iterations: 10619002\ncpu: 0.06693593258575524 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2800773920551758,
            "unit": "us/iter",
            "extra": "iterations: 2485436\ncpu: 0.2800609015882913 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.062086578882649505,
            "unit": "us/iter",
            "extra": "iterations: 11283375\ncpu: 0.0620830316283917 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.32390891990547493,
            "unit": "us/iter",
            "extra": "iterations: 2162635\ncpu: 0.32388112325935586 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.14906500707348122,
            "unit": "us/iter",
            "extra": "iterations: 4634911\ncpu: 0.1490490361087837 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.96462538568848,
            "unit": "us/iter",
            "extra": "iterations: 63847\ncpu: 10.964508653499783 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.305890898508874,
            "unit": "us/iter",
            "extra": "iterations: 42960\ncpu: 16.305005400372483 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16533.362309528024,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16532.09495238071 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.844476936401193,
            "unit": "us/iter",
            "extra": "iterations: 39261\ncpu: 17.843190188737072 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 688.17510334638,
            "unit": "us/iter",
            "extra": "iterations: 1016\ncpu: 688.1386328740056 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 22.715050318921378,
            "unit": "us/iter",
            "extra": "iterations: 31042\ncpu: 22.71496047290791 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1140.4406596088863,
            "unit": "us/iter",
            "extra": "iterations: 614\ncpu: 1140.4089462540835 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.64127398906171,
            "unit": "us/iter",
            "extra": "iterations: 29972\ncpu: 23.63982456959813 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1139.1530858994622,
            "unit": "us/iter",
            "extra": "iterations: 617\ncpu: 1139.097233387378 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.84098528598453,
            "unit": "us/iter",
            "extra": "iterations: 27117\ncpu: 25.840206512520105 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1303.2467870369112,
            "unit": "us/iter",
            "extra": "iterations: 540\ncpu: 1303.0943981481375 us\nthreads: 1"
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
        "date": 1765564575165,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06852706640894617,
            "unit": "us/iter",
            "extra": "iterations: 10919402\ncpu: 0.0685072826332431 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2800662887047246,
            "unit": "us/iter",
            "extra": "iterations: 2503956\ncpu: 0.28004686703759973 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06933932724558667,
            "unit": "us/iter",
            "extra": "iterations: 10123605\ncpu: 0.06933728103773264 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.32407298019740965,
            "unit": "us/iter",
            "extra": "iterations: 2162340\ncpu: 0.3240501239398072 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.1512638138604792,
            "unit": "us/iter",
            "extra": "iterations: 4629173\ncpu: 0.15125482845424004 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.968699037649932,
            "unit": "us/iter",
            "extra": "iterations: 63802\ncpu: 10.968670355161228 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.35265337215622,
            "unit": "us/iter",
            "extra": "iterations: 42925\ncpu: 16.35156517181117 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16524.69252380905,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16523.462809523775 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 18.645916787344273,
            "unit": "us/iter",
            "extra": "iterations: 37290\ncpu: 18.645370769643712 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 690.2451449705005,
            "unit": "us/iter",
            "extra": "iterations: 1014\ncpu: 690.2068284023626 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 22.44491040031556,
            "unit": "us/iter",
            "extra": "iterations: 30201\ncpu: 22.44137747094437 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1137.8758995136754,
            "unit": "us/iter",
            "extra": "iterations: 617\ncpu: 1137.8000405186121 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.273423548884715,
            "unit": "us/iter",
            "extra": "iterations: 30804\ncpu: 23.27334278015777 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1130.037179611631,
            "unit": "us/iter",
            "extra": "iterations: 618\ncpu: 1130.02830258899 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.349055468156827,
            "unit": "us/iter",
            "extra": "iterations: 27331\ncpu: 25.347358933079494 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1300.9736567162133,
            "unit": "us/iter",
            "extra": "iterations: 536\ncpu: 1300.8383395522253 us\nthreads: 1"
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
        "date": 1765819027698,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06780241136756104,
            "unit": "us/iter",
            "extra": "iterations: 10275414\ncpu: 0.06779676526901982 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2806407877673209,
            "unit": "us/iter",
            "extra": "iterations: 2493782\ncpu: 0.2806255755314628 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06697833801107793,
            "unit": "us/iter",
            "extra": "iterations: 10479047\ncpu: 0.06697010424707538 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.323097299651808,
            "unit": "us/iter",
            "extra": "iterations: 2178682\ncpu: 0.32309059146768665 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.14944987816902575,
            "unit": "us/iter",
            "extra": "iterations: 4721705\ncpu: 0.14944536412164677 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.972093708917187,
            "unit": "us/iter",
            "extra": "iterations: 63900\ncpu: 10.97166187793435 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.335810449405546,
            "unit": "us/iter",
            "extra": "iterations: 42701\ncpu: 16.335213390787256 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16679.46364285572,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16679.23564285716 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 18.13872774079457,
            "unit": "us/iter",
            "extra": "iterations: 38456\ncpu: 18.137175577283013 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 688.0556208291097,
            "unit": "us/iter",
            "extra": "iterations: 989\ncpu: 688.0235712841177 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 22.880539048052544,
            "unit": "us/iter",
            "extra": "iterations: 30296\ncpu: 22.880167744916434 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1140.4184911146408,
            "unit": "us/iter",
            "extra": "iterations: 619\ncpu: 1140.3826122778862 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.03104093238559,
            "unit": "us/iter",
            "extra": "iterations: 30245\ncpu: 23.03069118862625 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1133.1911479673424,
            "unit": "us/iter",
            "extra": "iterations: 615\ncpu: 1133.107853658567 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 26.046611367633545,
            "unit": "us/iter",
            "extra": "iterations: 27288\ncpu: 26.044674435649576 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1306.4907792207516,
            "unit": "us/iter",
            "extra": "iterations: 539\ncpu: 1306.4082634508613 us\nthreads: 1"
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
        "date": 1767814580655,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06978963028963103,
            "unit": "us/iter",
            "extra": "iterations: 10498056\ncpu: 0.06978574014084131 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.2717825732383692,
            "unit": "us/iter",
            "extra": "iterations: 2578735\ncpu: 0.2717604050047812 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06747997424075369,
            "unit": "us/iter",
            "extra": "iterations: 10369869\ncpu: 0.06747237530194453 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.32527653810229384,
            "unit": "us/iter",
            "extra": "iterations: 2133847\ncpu: 0.32524189738064424 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.15011582000020696,
            "unit": "us/iter",
            "extra": "iterations: 4659273\ncpu: 0.150099684221121 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.506908561272212,
            "unit": "us/iter",
            "extra": "iterations: 60762\ncpu: 11.506094104868273 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.200209453322742,
            "unit": "us/iter",
            "extra": "iterations: 42969\ncpu: 16.199853336126075 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16521.73380952198,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16520.729166667064 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.88684516853551,
            "unit": "us/iter",
            "extra": "iterations: 39191\ncpu: 17.885155979688705 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 694.5516584400168,
            "unit": "us/iter",
            "extra": "iterations: 1013\ncpu: 694.455368213229 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 22.7827610286949,
            "unit": "us/iter",
            "extra": "iterations: 30874\ncpu: 22.779463820690836 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1142.507462662122,
            "unit": "us/iter",
            "extra": "iterations: 616\ncpu: 1142.4546899350735 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 22.988012283175276,
            "unit": "us/iter",
            "extra": "iterations: 30611\ncpu: 22.98653268432957 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1137.2546042345855,
            "unit": "us/iter",
            "extra": "iterations: 614\ncpu: 1137.2040602606169 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.497148584639856,
            "unit": "us/iter",
            "extra": "iterations: 27237\ncpu: 25.49560950178086 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1337.0566146620963,
            "unit": "us/iter",
            "extra": "iterations: 532\ncpu: 1336.964881578945 us\nthreads: 1"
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
        "date": 1768925438592,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.06531961452269414,
            "unit": "us/iter",
            "extra": "iterations: 11604626\ncpu: 0.06530283078489561 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.25096737618157994,
            "unit": "us/iter",
            "extra": "iterations: 2749954\ncpu: 0.250937156039701 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.06601428837910742,
            "unit": "us/iter",
            "extra": "iterations: 10609111\ncpu: 0.06601002911554092 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.32260821619703284,
            "unit": "us/iter",
            "extra": "iterations: 2179013\ncpu: 0.3225706758059772 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.1506718666910659,
            "unit": "us/iter",
            "extra": "iterations: 4667414\ncpu: 0.15065873050901435 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.498963782991844,
            "unit": "us/iter",
            "extra": "iterations: 60883\ncpu: 11.497588505822684 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.21060245220072,
            "unit": "us/iter",
            "extra": "iterations: 43308\ncpu: 16.20985489978735 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16535.541309524757,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16533.439166666412 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.63574682366023,
            "unit": "us/iter",
            "extra": "iterations: 39747\ncpu: 17.63312896570804 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 670.7765938698287,
            "unit": "us/iter",
            "extra": "iterations: 1044\ncpu: 670.720038314181 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.06264913294695,
            "unit": "us/iter",
            "extra": "iterations: 31140\ncpu: 23.061204720616622 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1109.5403264657034,
            "unit": "us/iter",
            "extra": "iterations: 631\ncpu: 1109.5131838351733 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.02425698045056,
            "unit": "us/iter",
            "extra": "iterations: 30084\ncpu: 23.022482316181392 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1107.3865094936427,
            "unit": "us/iter",
            "extra": "iterations: 632\ncpu: 1107.3249794303704 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.44158703286247,
            "unit": "us/iter",
            "extra": "iterations: 27053\ncpu: 25.43910948878155 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1280.184455373408,
            "unit": "us/iter",
            "extra": "iterations: 549\ncpu: 1280.126551912587 us\nthreads: 1"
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
        "date": 1778856936202,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.0980715167494172,
            "unit": "us/iter",
            "extra": "iterations: 6456907\ncpu: 0.09805303297693463 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.5316963081091417,
            "unit": "us/iter",
            "extra": "iterations: 1318728\ncpu: 0.5316343893509535 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.0803752420554881,
            "unit": "us/iter",
            "extra": "iterations: 8739732\ncpu: 0.08036926795924665 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.6109831076599339,
            "unit": "us/iter",
            "extra": "iterations: 1108017\ncpu: 0.6109502471532491 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.17648623266133645,
            "unit": "us/iter",
            "extra": "iterations: 3978692\ncpu: 0.17647215667862604 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 12.314681883724521,
            "unit": "us/iter",
            "extra": "iterations: 56866\ncpu: 12.312880561319483 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 17.706848026935194,
            "unit": "us/iter",
            "extra": "iterations: 39507\ncpu: 17.70586344192171 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 18741.552027031994,
            "unit": "us/iter",
            "extra": "iterations: 37\ncpu: 18739.753378378362 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.553797445257015,
            "unit": "us/iter",
            "extra": "iterations: 40004\ncpu: 17.552706629337074 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 700.0310009969331,
            "unit": "us/iter",
            "extra": "iterations: 1003\ncpu: 699.9830937188452 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.549631465226355,
            "unit": "us/iter",
            "extra": "iterations: 30084\ncpu: 23.54855105704021 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1193.8795349234902,
            "unit": "us/iter",
            "extra": "iterations: 587\ncpu: 1193.7764906303073 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.46345530735782,
            "unit": "us/iter",
            "extra": "iterations: 28875\ncpu: 23.461841939393565 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1202.008068143112,
            "unit": "us/iter",
            "extra": "iterations: 587\ncpu: 1201.8931345826034 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 26.086881495636007,
            "unit": "us/iter",
            "extra": "iterations: 26691\ncpu: 26.083532089467397 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1410.0405434780653,
            "unit": "us/iter",
            "extra": "iterations: 506\ncpu: 1409.872241106718 us\nthreads: 1"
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
        "date": 1779203679123,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.09184006772521965,
            "unit": "us/iter",
            "extra": "iterations: 8261028\ncpu: 0.09182255077697354 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.506155045543447,
            "unit": "us/iter",
            "extra": "iterations: 1383845\ncpu: 0.506134267927409 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.08563892863267589,
            "unit": "us/iter",
            "extra": "iterations: 8166200\ncpu: 0.08562737013543681 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.5751277654939011,
            "unit": "us/iter",
            "extra": "iterations: 1219312\ncpu: 0.575111901629778 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.17932804779743558,
            "unit": "us/iter",
            "extra": "iterations: 4015613\ncpu: 0.17931222978907818 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.98755697859881,
            "unit": "us/iter",
            "extra": "iterations: 59575\ncpu: 11.987042484263412 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.991516232892646,
            "unit": "us/iter",
            "extra": "iterations: 40997\ncpu: 16.989779910725343 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 17229.888595238663,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 17188.583261904743 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.711663439119196,
            "unit": "us/iter",
            "extra": "iterations: 39452\ncpu: 17.711078627192844 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 676.0561361308829,
            "unit": "us/iter",
            "extra": "iterations: 977\ncpu: 675.988145342894 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.10792174062737,
            "unit": "us/iter",
            "extra": "iterations: 29070\ncpu: 23.106012074302882 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1126.1507056962175,
            "unit": "us/iter",
            "extra": "iterations: 632\ncpu: 1125.9768575949581 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.819986846016903,
            "unit": "us/iter",
            "extra": "iterations: 30257\ncpu: 23.818938229170385 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1104.6536303998437,
            "unit": "us/iter",
            "extra": "iterations: 625\ncpu: 1104.5471359999738 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.854040801982975,
            "unit": "us/iter",
            "extra": "iterations: 27033\ncpu: 25.85208271372025 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1340.17530167571,
            "unit": "us/iter",
            "extra": "iterations: 537\ncpu: 1340.0944469273568 us\nthreads: 1"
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
        "date": 1779463085412,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.07778514434286836,
            "unit": "us/iter",
            "extra": "iterations: 9045268\ncpu: 0.0777783821330667 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.4800706018309312,
            "unit": "us/iter",
            "extra": "iterations: 1438178\ncpu: 0.4800447594108652 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.0741780064604096,
            "unit": "us/iter",
            "extra": "iterations: 9491369\ncpu: 0.07416917959885405 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.5492272441228597,
            "unit": "us/iter",
            "extra": "iterations: 1280790\ncpu: 0.5491950444647432 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.1636175070389932,
            "unit": "us/iter",
            "extra": "iterations: 4273344\ncpu: 0.16361017624605032 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 12.02148514373339,
            "unit": "us/iter",
            "extra": "iterations: 57989\ncpu: 12.02038041697548 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 14.686106859022965,
            "unit": "us/iter",
            "extra": "iterations: 47689\ncpu: 14.685999245108738 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 14955.636829785015,
            "unit": "us/iter",
            "extra": "iterations: 47\ncpu: 14953.322702127476 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 16.089262732545887,
            "unit": "us/iter",
            "extra": "iterations: 43432\ncpu: 16.0893327500458 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 682.8715273436981,
            "unit": "us/iter",
            "extra": "iterations: 1024\ncpu: 682.8644609375018 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 20.088986052789046,
            "unit": "us/iter",
            "extra": "iterations: 33340\ncpu: 20.088103929214302 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1225.68746302826,
            "unit": "us/iter",
            "extra": "iterations: 568\ncpu: 1225.5662183098323 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 21.103155822016028,
            "unit": "us/iter",
            "extra": "iterations: 34026\ncpu: 21.100369629107345 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1225.9848095241077,
            "unit": "us/iter",
            "extra": "iterations: 567\ncpu: 1225.8439259259146 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 23.340674718786076,
            "unit": "us/iter",
            "extra": "iterations: 30137\ncpu: 23.340148123569055 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1414.2611224897848,
            "unit": "us/iter",
            "extra": "iterations: 498\ncpu: 1414.1780722891654 us\nthreads: 1"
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
        "date": 1783521307779,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.08698808359948541,
            "unit": "us/iter",
            "extra": "iterations: 7694018\ncpu: 0.08698346767579697 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.507480615711806,
            "unit": "us/iter",
            "extra": "iterations: 1376553\ncpu: 0.5074476943495817 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.08213324565066454,
            "unit": "us/iter",
            "extra": "iterations: 8558133\ncpu: 0.08212815038046223 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.5685359278248403,
            "unit": "us/iter",
            "extra": "iterations: 1230119\ncpu: 0.5685130771900885 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.172001681488439,
            "unit": "us/iter",
            "extra": "iterations: 4085666\ncpu: 0.17198546773035112 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.244945670874511,
            "unit": "us/iter",
            "extra": "iterations: 62195\ncpu: 11.244057255406469 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.694926630756573,
            "unit": "us/iter",
            "extra": "iterations: 42143\ncpu: 16.69476126521651 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16543.505119048383,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16542.856023809534 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.224414156331743,
            "unit": "us/iter",
            "extra": "iterations: 40632\ncpu: 17.223479892694975 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 688.9157004925571,
            "unit": "us/iter",
            "extra": "iterations: 1015\ncpu: 688.8901201970443 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 24.243522701697614,
            "unit": "us/iter",
            "extra": "iterations: 30218\ncpu: 24.242492620292953 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1154.2975499999861,
            "unit": "us/iter",
            "extra": "iterations: 600\ncpu: 1154.2350266666783 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.247980098138783,
            "unit": "us/iter",
            "extra": "iterations: 29143\ncpu: 23.246811344061822 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1167.8681914189997,
            "unit": "us/iter",
            "extra": "iterations: 606\ncpu: 1167.8521369636974 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 26.69629161088018,
            "unit": "us/iter",
            "extra": "iterations: 26141\ncpu: 26.6945007842094 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1334.7131455940594,
            "unit": "us/iter",
            "extra": "iterations: 522\ncpu: 1334.6708371647544 us\nthreads: 1"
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
        "date": 1783850519271,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.09666070304926569,
            "unit": "us/iter",
            "extra": "iterations: 7820533\ncpu: 0.09665123272288474 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.5019848468274222,
            "unit": "us/iter",
            "extra": "iterations: 1398651\ncpu: 0.5019565610005653 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.08552040050052055,
            "unit": "us/iter",
            "extra": "iterations: 8250876\ncpu: 0.08551468850095469 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.5752327630816197,
            "unit": "us/iter",
            "extra": "iterations: 1217474\ncpu: 0.5752182609238409 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.17405098110476983,
            "unit": "us/iter",
            "extra": "iterations: 3989635\ncpu: 0.17403712144093472 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.259111752748602,
            "unit": "us/iter",
            "extra": "iterations: 61994\ncpu: 11.258450721037551 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 17.419132034847564,
            "unit": "us/iter",
            "extra": "iterations: 39944\ncpu: 17.417861330863488 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 17332.118550001494,
            "unit": "us/iter",
            "extra": "iterations: 40\ncpu: 17330.78164999995 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.614676975250454,
            "unit": "us/iter",
            "extra": "iterations: 39805\ncpu: 17.612628137168592 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 700.6951847391422,
            "unit": "us/iter",
            "extra": "iterations: 996\ncpu: 700.6366325301208 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.22561313676587,
            "unit": "us/iter",
            "extra": "iterations: 30388\ncpu: 23.22331216269547 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1153.208865352799,
            "unit": "us/iter",
            "extra": "iterations: 609\ncpu: 1153.0310788177194 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 24.363285689686148,
            "unit": "us/iter",
            "extra": "iterations: 29035\ncpu: 24.36163860857558 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1136.6907467320927,
            "unit": "us/iter",
            "extra": "iterations: 612\ncpu: 1136.581735294087 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 25.8335679613484,
            "unit": "us/iter",
            "extra": "iterations: 27111\ncpu: 25.83118885323282 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1321.895857678213,
            "unit": "us/iter",
            "extra": "iterations: 534\ncpu: 1321.900086142357 us\nthreads: 1"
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
        "date": 1784129924488,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.07593206860870139,
            "unit": "us/iter",
            "extra": "iterations: 9267630\ncpu: 0.07592487280998486 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.47546288466521425,
            "unit": "us/iter",
            "extra": "iterations: 1473717\ncpu: 0.4754120546889285 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.07769058995331067,
            "unit": "us/iter",
            "extra": "iterations: 8974812\ncpu: 0.07768177283267873 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.5456481064003859,
            "unit": "us/iter",
            "extra": "iterations: 1281950\ncpu: 0.5456085471352203 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.16748398925269012,
            "unit": "us/iter",
            "extra": "iterations: 4178537\ncpu: 0.16745463256637272 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.984993735154545,
            "unit": "us/iter",
            "extra": "iterations: 58102\ncpu: 11.98385537503014 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 14.765007997807526,
            "unit": "us/iter",
            "extra": "iterations: 47388\ncpu: 14.763578184350393 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 14941.336765961285,
            "unit": "us/iter",
            "extra": "iterations: 47\ncpu: 14939.785765957451 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 15.927173284215346,
            "unit": "us/iter",
            "extra": "iterations: 43974\ncpu: 15.925392709328044 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 682.5719200000227,
            "unit": "us/iter",
            "extra": "iterations: 1025\ncpu: 682.5062985365926 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 20.551288616167213,
            "unit": "us/iter",
            "extra": "iterations: 33082\ncpu: 20.549420198295337 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1260.101208928534,
            "unit": "us/iter",
            "extra": "iterations: 560\ncpu: 1259.9915482142978 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 21.10508143134802,
            "unit": "us/iter",
            "extra": "iterations: 32948\ncpu: 21.10377849945396 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1258.0172999999409,
            "unit": "us/iter",
            "extra": "iterations: 560\ncpu: 1256.3650553571242 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 23.86010045937725,
            "unit": "us/iter",
            "extra": "iterations: 29823\ncpu: 23.859208262079427 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1432.7654478523675,
            "unit": "us/iter",
            "extra": "iterations: 489\ncpu: 1432.6090306748793 us\nthreads: 1"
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
        "date": 1784662192565,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.08116414473242689,
            "unit": "us/iter",
            "extra": "iterations: 8660284\ncpu: 0.08115623794785481 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.5316243511886953,
            "unit": "us/iter",
            "extra": "iterations: 1319336\ncpu: 0.5316308127724861 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.08083236562538833,
            "unit": "us/iter",
            "extra": "iterations: 8733179\ncpu: 0.080828968924145 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.6172655368710547,
            "unit": "us/iter",
            "extra": "iterations: 1146756\ncpu: 0.6172120991736748 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.17866807632501572,
            "unit": "us/iter",
            "extra": "iterations: 3902837\ncpu: 0.17865831880757327 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 12.30315626428409,
            "unit": "us/iter",
            "extra": "iterations: 56878\ncpu: 12.302648194380893 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 17.68005271674146,
            "unit": "us/iter",
            "extra": "iterations: 39551\ncpu: 17.678934514930035 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 18790.368810813732,
            "unit": "us/iter",
            "extra": "iterations: 37\ncpu: 18789.718567567485 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 19.026301268416546,
            "unit": "us/iter",
            "extra": "iterations: 37133\ncpu: 19.024915600678554 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 735.8834531084211,
            "unit": "us/iter",
            "extra": "iterations: 949\ncpu: 735.7974531085307 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.297000347347236,
            "unit": "us/iter",
            "extra": "iterations: 28790\ncpu: 23.29599055227493 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1241.6719859155703,
            "unit": "us/iter",
            "extra": "iterations: 568\ncpu: 1241.5658221831425 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 24.70418668499333,
            "unit": "us/iter",
            "extra": "iterations: 28374\ncpu: 24.702107210827197 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1217.2299474607328,
            "unit": "us/iter",
            "extra": "iterations: 571\ncpu: 1217.2061068301227 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 26.32188360206605,
            "unit": "us/iter",
            "extra": "iterations: 26607\ncpu: 26.318730597211587 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1413.3716072874192,
            "unit": "us/iter",
            "extra": "iterations: 494\ncpu: 1413.2734251012448 us\nthreads: 1"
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
        "date": 1784754263636,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.08254699736152818,
            "unit": "us/iter",
            "extra": "iterations: 8684179\ncpu: 0.08254286110408365 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.5024408011786733,
            "unit": "us/iter",
            "extra": "iterations: 1393347\ncpu: 0.5023828055753524 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.08042487721852244,
            "unit": "us/iter",
            "extra": "iterations: 8691864\ncpu: 0.08041750837334782 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.5712460166304918,
            "unit": "us/iter",
            "extra": "iterations: 1220763\ncpu: 0.5711952737755027 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.17701442045886318,
            "unit": "us/iter",
            "extra": "iterations: 3983091\ncpu: 0.17700253848079162 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.249855073161749,
            "unit": "us/iter",
            "extra": "iterations: 62259\ncpu: 11.248401725051703 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 17.032224266224567,
            "unit": "us/iter",
            "extra": "iterations: 41259\ncpu: 17.03078109018657 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16544.069690477652,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16541.896380952418 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 16.56979105185665,
            "unit": "us/iter",
            "extra": "iterations: 42154\ncpu: 16.56869924562305 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 672.8740009624572,
            "unit": "us/iter",
            "extra": "iterations: 1039\ncpu: 672.8518411934751 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 24.01008076847521,
            "unit": "us/iter",
            "extra": "iterations: 30346\ncpu: 24.007445989586387 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1138.0539120519948,
            "unit": "us/iter",
            "extra": "iterations: 614\ncpu: 1137.8782247556687 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 24.422805953178298,
            "unit": "us/iter",
            "extra": "iterations: 29900\ncpu: 24.420395852843342 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1144.6347247557073,
            "unit": "us/iter",
            "extra": "iterations: 614\ncpu: 1144.516428338783 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 26.228450198005557,
            "unit": "us/iter",
            "extra": "iterations: 26766\ncpu: 26.225164798625045 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1319.8170321966486,
            "unit": "us/iter",
            "extra": "iterations: 528\ncpu: 1319.7712992424167 us\nthreads: 1"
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
        "date": 1784869821171,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.09488914358129522,
            "unit": "us/iter",
            "extra": "iterations: 7262791\ncpu: 0.09488287711982901 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.5056525819528359,
            "unit": "us/iter",
            "extra": "iterations: 1384243\ncpu: 0.5056450038035203 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.08214775811141158,
            "unit": "us/iter",
            "extra": "iterations: 8500244\ncpu: 0.08213965257938481 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.5685451985590616,
            "unit": "us/iter",
            "extra": "iterations: 1228048\ncpu: 0.568515772184806 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.17229967903340282,
            "unit": "us/iter",
            "extra": "iterations: 4075190\ncpu: 0.17229615428973766 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.180887391648016,
            "unit": "us/iter",
            "extra": "iterations: 62411\ncpu: 11.179730031564855 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 17.034972628048116,
            "unit": "us/iter",
            "extra": "iterations: 41137\ncpu: 17.03428021002998 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16536.690785712726,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16535.75304761899 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 16.525242513059816,
            "unit": "us/iter",
            "extra": "iterations: 42307\ncpu: 16.52443486893433 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 670.5514540229219,
            "unit": "us/iter",
            "extra": "iterations: 1044\ncpu: 670.5204885057456 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 24.7434126989782,
            "unit": "us/iter",
            "extra": "iterations: 28144\ncpu: 24.741547683342873 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1153.7967366666635,
            "unit": "us/iter",
            "extra": "iterations: 600\ncpu: 1153.7447083333063 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 24.959450277227255,
            "unit": "us/iter",
            "extra": "iterations: 28136\ncpu: 24.95726151549583 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1154.6395867768776,
            "unit": "us/iter",
            "extra": "iterations: 605\ncpu: 1154.552543801651 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 28.200156773886107,
            "unit": "us/iter",
            "extra": "iterations: 24934\ncpu: 28.199352971845766 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1328.7323676190897,
            "unit": "us/iter",
            "extra": "iterations: 525\ncpu: 1328.6477161904843 us\nthreads: 1"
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
        "date": 1785866388008,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.08562901041401706,
            "unit": "us/iter",
            "extra": "iterations: 7878426\ncpu: 0.08562347580595414 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.5310541300676331,
            "unit": "us/iter",
            "extra": "iterations: 1319821\ncpu: 0.5310147201779658 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.08052513491617522,
            "unit": "us/iter",
            "extra": "iterations: 8725790\ncpu: 0.080518711428994 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.6104111438437588,
            "unit": "us/iter",
            "extra": "iterations: 1143950\ncpu: 0.6103407482844613 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.17746845575451273,
            "unit": "us/iter",
            "extra": "iterations: 3936233\ncpu: 0.1774572780625538 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 12.31601643984568,
            "unit": "us/iter",
            "extra": "iterations: 56874\ncpu: 12.314559464781867 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 17.685394519027277,
            "unit": "us/iter",
            "extra": "iterations: 39628\ncpu: 17.68471679115787 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 18731.690352945618,
            "unit": "us/iter",
            "extra": "iterations: 34\ncpu: 18730.740588235552 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.963079099841902,
            "unit": "us/iter",
            "extra": "iterations: 40215\ncpu: 17.96112577396508 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 708.5557234043188,
            "unit": "us/iter",
            "extra": "iterations: 987\ncpu: 708.5241337386179 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.402254730857077,
            "unit": "us/iter",
            "extra": "iterations: 29910\ncpu: 23.401751822133708 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1218.3491426086496,
            "unit": "us/iter",
            "extra": "iterations: 575\ncpu: 1218.1974678260897 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 24.304979242128,
            "unit": "us/iter",
            "extra": "iterations: 28712\ncpu: 24.303481088047466 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1221.2307881943238,
            "unit": "us/iter",
            "extra": "iterations: 576\ncpu: 1221.1511614583533 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 26.2330490369096,
            "unit": "us/iter",
            "extra": "iterations: 26633\ncpu: 26.23144576277621 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1417.6208977954127,
            "unit": "us/iter",
            "extra": "iterations: 499\ncpu: 1417.4846452905347 us\nthreads: 1"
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
        "date": 1786133952899,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.08774921759686859,
            "unit": "us/iter",
            "extra": "iterations: 8180885\ncpu: 0.08774432839478859 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.5016473003837993,
            "unit": "us/iter",
            "extra": "iterations: 1392661\ncpu: 0.5016298029455861 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.08340497119208626,
            "unit": "us/iter",
            "extra": "iterations: 8368536\ncpu: 0.08339681552424448 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.5810618430047907,
            "unit": "us/iter",
            "extra": "iterations: 1231554\ncpu: 0.5810230635441157 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.18587346094351562,
            "unit": "us/iter",
            "extra": "iterations: 3765375\ncpu: 0.18586336925272817 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.258383963254046,
            "unit": "us/iter",
            "extra": "iterations: 62045\ncpu: 11.257990829236805 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.829948368121663,
            "unit": "us/iter",
            "extra": "iterations: 41486\ncpu: 16.82819066673097 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16544.41364285915,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16543.40319047622 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 16.808959194962657,
            "unit": "us/iter",
            "extra": "iterations: 41588\ncpu: 16.808480451091697 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 692.4004122893157,
            "unit": "us/iter",
            "extra": "iterations: 1009\ncpu: 692.3667284439857 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.14346387049348,
            "unit": "us/iter",
            "extra": "iterations: 29588\ncpu: 23.14264252399638 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1138.4469655172586,
            "unit": "us/iter",
            "extra": "iterations: 609\ncpu: 1138.3985615763456 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 22.65057935211307,
            "unit": "us/iter",
            "extra": "iterations: 29388\ncpu: 22.64983105349127 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1145.6078403908646,
            "unit": "us/iter",
            "extra": "iterations: 614\ncpu: 1145.5797491856429 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 26.549454463278373,
            "unit": "us/iter",
            "extra": "iterations: 26550\ncpu: 26.548603201506605 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1309.4081007463685,
            "unit": "us/iter",
            "extra": "iterations: 536\ncpu: 1309.3582873134674 us\nthreads: 1"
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
        "date": 1786733596749,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.08179677955852316,
            "unit": "us/iter",
            "extra": "iterations: 8096095\ncpu: 0.0817823344464214 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.5317630339320069,
            "unit": "us/iter",
            "extra": "iterations: 1315336\ncpu: 0.5317576953721322 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.08023655309063157,
            "unit": "us/iter",
            "extra": "iterations: 8759801\ncpu: 0.08022561711162186 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.614179798826448,
            "unit": "us/iter",
            "extra": "iterations: 1145280\ncpu: 0.6141615351704356 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.18429717835233592,
            "unit": "us/iter",
            "extra": "iterations: 3772583\ncpu: 0.184286578983152 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 12.319943860331005,
            "unit": "us/iter",
            "extra": "iterations: 56591\ncpu: 12.318459825767274 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 17.720790145382324,
            "unit": "us/iter",
            "extra": "iterations: 39413\ncpu: 17.719881485804166 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 18754.083972975717,
            "unit": "us/iter",
            "extra": "iterations: 37\ncpu: 18751.860999999906 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 17.65209781951841,
            "unit": "us/iter",
            "extra": "iterations: 39716\ncpu: 17.64983024473743 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 716.625173155671,
            "unit": "us/iter",
            "extra": "iterations: 976\ncpu: 716.4142459016327 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.655369878181194,
            "unit": "us/iter",
            "extra": "iterations: 29799\ncpu: 23.651915701868912 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1214.5158266896563,
            "unit": "us/iter",
            "extra": "iterations: 577\ncpu: 1214.3615892547482 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.518597591625905,
            "unit": "us/iter",
            "extra": "iterations: 28650\ncpu: 23.515156439790335 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1212.009596774333,
            "unit": "us/iter",
            "extra": "iterations: 558\ncpu: 1211.9163261648796 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 27.274525930278035,
            "unit": "us/iter",
            "extra": "iterations: 25530\ncpu: 27.270488601645404 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1419.8387330595401,
            "unit": "us/iter",
            "extra": "iterations: 487\ncpu: 1419.5420451745297 us\nthreads: 1"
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
        "date": 1786806992596,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.08672779389616149,
            "unit": "us/iter",
            "extra": "iterations: 8515823\ncpu: 0.08672148869228494 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.5020740386764346,
            "unit": "us/iter",
            "extra": "iterations: 1391597\ncpu: 0.5020496508687514 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.08264234577849947,
            "unit": "us/iter",
            "extra": "iterations: 8476623\ncpu: 0.08263982213199786 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.5702645314760546,
            "unit": "us/iter",
            "extra": "iterations: 1225839\ncpu: 0.5702419526544636 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.17886428186208225,
            "unit": "us/iter",
            "extra": "iterations: 3917973\ncpu: 0.17885246631357296 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 11.16949679221345,
            "unit": "us/iter",
            "extra": "iterations: 62660\ncpu: 11.168736897542448 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 16.378763639329694,
            "unit": "us/iter",
            "extra": "iterations: 42909\ncpu: 16.377573772401924 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16545.160238094813,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16543.030214285925 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 19.726234376759017,
            "unit": "us/iter",
            "extra": "iterations: 35524\ncpu: 19.724232209210573 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 708.8594863223256,
            "unit": "us/iter",
            "extra": "iterations: 987\ncpu: 708.83913171226 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 23.961246379224917,
            "unit": "us/iter",
            "extra": "iterations: 30035\ncpu: 23.95921358415239 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1228.1245304347976,
            "unit": "us/iter",
            "extra": "iterations: 575\ncpu: 1228.0789860869352 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 23.94353017547469,
            "unit": "us/iter",
            "extra": "iterations: 29577\ncpu: 23.94207556547308 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1214.5934017541406,
            "unit": "us/iter",
            "extra": "iterations: 570\ncpu: 1214.5469929824535 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 27.168001115688813,
            "unit": "us/iter",
            "extra": "iterations: 25993\ncpu: 27.16530519755277 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1385.5242084168267,
            "unit": "us/iter",
            "extra": "iterations: 499\ncpu: 1385.4214308617134 us\nthreads: 1"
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
        "date": 1787852010801,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.08377023817482539,
            "unit": "us/iter",
            "extra": "iterations: 8300835\ncpu: 0.08376332995415521 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.4353820235502944,
            "unit": "us/iter",
            "extra": "iterations: 1604477\ncpu: 0.4353595738673736 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.08267220936731905,
            "unit": "us/iter",
            "extra": "iterations: 8437343\ncpu: 0.08266600433335472 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.5091372460338012,
            "unit": "us/iter",
            "extra": "iterations: 1370852\ncpu: 0.5090629396900628 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.14785101923962568,
            "unit": "us/iter",
            "extra": "iterations: 4762521\ncpu: 0.14784771510718772 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 10.033069191552475,
            "unit": "us/iter",
            "extra": "iterations: 70023\ncpu: 10.03249595133045 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 13.076734977463458,
            "unit": "us/iter",
            "extra": "iterations: 53686\ncpu: 13.075396062287986 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 16522.89740475984,
            "unit": "us/iter",
            "extra": "iterations: 42\ncpu: 16521.948285714298 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 14.608151472650448,
            "unit": "us/iter",
            "extra": "iterations: 47771\ncpu: 14.607253542944587 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 579.707106699866,
            "unit": "us/iter",
            "extra": "iterations: 1209\ncpu: 579.69758229942 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 21.324774123258724,
            "unit": "us/iter",
            "extra": "iterations: 33961\ncpu: 21.324111009687226 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1595.4001599102658,
            "unit": "us/iter",
            "extra": "iterations: 444\ncpu: 1595.362216216225 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 20.746693913609544,
            "unit": "us/iter",
            "extra": "iterations: 33961\ncpu: 20.746577485940207 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1587.9657828052143,
            "unit": "us/iter",
            "extra": "iterations: 442\ncpu: 1587.9468167420728 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 23.45143972686032,
            "unit": "us/iter",
            "extra": "iterations: 29582\ncpu: 23.44965489148834 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1731.7283851854072,
            "unit": "us/iter",
            "extra": "iterations: 405\ncpu: 1731.740962962945 us\nthreads: 1"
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
        "date": 1788189774172,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.05921160906540435,
            "unit": "us/iter",
            "extra": "iterations: 11954020\ncpu: 0.05920805728951433 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.35948402650887157,
            "unit": "us/iter",
            "extra": "iterations: 1939119\ncpu: 0.3594611738629751 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.0510275331979031,
            "unit": "us/iter",
            "extra": "iterations: 14419284\ncpu: 0.051026155528943136 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.4043552534925004,
            "unit": "us/iter",
            "extra": "iterations: 1735693\ncpu: 0.4043248656300399 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.10284019904029346,
            "unit": "us/iter",
            "extra": "iterations: 6801436\ncpu: 0.10283445687057644 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 7.671452855301788,
            "unit": "us/iter",
            "extra": "iterations: 91654\ncpu: 7.6707540641980225 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 9.91360110453373,
            "unit": "us/iter",
            "extra": "iterations: 72791\ncpu: 9.912513621189321 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 12250.06710526207,
            "unit": "us/iter",
            "extra": "iterations: 57\ncpu: 12249.211964912052 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 10.281863441573574,
            "unit": "us/iter",
            "extra": "iterations: 69538\ncpu: 10.281051051223823 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 516.4693440594132,
            "unit": "us/iter",
            "extra": "iterations: 1212\ncpu: 516.4080981848058 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 15.693115797381772,
            "unit": "us/iter",
            "extra": "iterations: 46590\ncpu: 15.691821764326775 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1360.2735876686581,
            "unit": "us/iter",
            "extra": "iterations: 519\ncpu: 1360.1485086705038 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 15.133058960937952,
            "unit": "us/iter",
            "extra": "iterations: 46234\ncpu: 15.132386750011017 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1340.5442620421823,
            "unit": "us/iter",
            "extra": "iterations: 519\ncpu: 1340.450223506765 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 16.46346128891852,
            "unit": "us/iter",
            "extra": "iterations: 41306\ncpu: 16.46250982908043 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1458.7505530148055,
            "unit": "us/iter",
            "extra": "iterations: 481\ncpu: 1458.6930810810986 us\nthreads: 1"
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
        "date": 1797424701282,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "Core/BN/ModAdd/256",
            "value": 0.006096444547704888,
            "unit": "us/iter",
            "extra": "iterations: 117209954\ncpu: 0.006095376054835752 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModAdd/4096",
            "value": 0.37365011403235543,
            "unit": "us/iter",
            "extra": "iterations: 1867014\ncpu: 0.37361607090252136 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/256",
            "value": 0.005451492768345293,
            "unit": "us/iter",
            "extra": "iterations: 128705067\ncpu: 0.005450768733137752 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModSubtract/4096",
            "value": 0.4645069222011842,
            "unit": "us/iter",
            "extra": "iterations: 1523865\ncpu: 0.464459643734845 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/256",
            "value": 0.02551480365784198,
            "unit": "us/iter",
            "extra": "iterations: 27474257\ncpu: 0.025511298958876303 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModMultiply/4096",
            "value": 8.872372321085944,
            "unit": "us/iter",
            "extra": "iterations: 78110\ncpu: 8.87156060683652 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/256",
            "value": 11.723687841049097,
            "unit": "us/iter",
            "extra": "iterations: 59742\ncpu: 11.722321231294565 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModExponentiate/4096",
            "value": 13116.981132073324,
            "unit": "us/iter",
            "extra": "iterations: 53\ncpu: 13116.343094339616 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/256",
            "value": 2.882450021458797,
            "unit": "us/iter",
            "extra": "iterations: 242324\ncpu: 2.8822632137138715 us\nthreads: 1"
          },
          {
            "name": "Core/BN/ModInvert/4096",
            "value": 228.19964100898997,
            "unit": "us/iter",
            "extra": "iterations: 3092\ncpu: 228.18517884864158 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/256",
            "value": 19.99942979299219,
            "unit": "us/iter",
            "extra": "iterations: 36955\ncpu: 19.998351183872284 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD/4096",
            "value": 1212.0744611397224,
            "unit": "us/iter",
            "extra": "iterations: 579\ncpu: 1211.9478773747826 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/256",
            "value": 18.922651907781983,
            "unit": "us/iter",
            "extra": "iterations: 37085\ncpu: 18.920549710125393 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-RSA-Modulus/4096",
            "value": 1217.9629312169639,
            "unit": "us/iter",
            "extra": "iterations: 567\ncpu: 1217.8695432098734 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/256",
            "value": 19.363138286317017,
            "unit": "us/iter",
            "extra": "iterations: 35911\ncpu: 19.361591852078757 us\nthreads: 1"
          },
          {
            "name": "Core/BN/GCD-Batch(16)RSA-Modulus/4096",
            "value": 1369.7997784200052,
            "unit": "us/iter",
            "extra": "iterations: 519\ncpu: 1369.6641849710998 us\nthreads: 1"
          }
        ]
      }
    ]
  }
}