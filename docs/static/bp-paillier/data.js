window.BENCHMARK_DATA = {
  "lastUpdate": 1797424714983,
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
        "date": 1742577982896,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 50677.50133332538,
            "unit": "us/iter",
            "extra": "iterations: 12\ncpu: 50674.83366666667 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4510.268438711899,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4510.072058064515 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8584.010170735137,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8582.526256097559 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4524.982877419168,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4524.702199999997 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.027765286831732,
            "unit": "us/iter",
            "extra": "iterations: 63486\ncpu: 11.026958211259174 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 13.040747751883424,
            "unit": "us/iter",
            "extra": "iterations: 54490\ncpu: 13.040027069187001 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8316.324238096839,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8315.720809523813 us\nthreads: 1"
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
        "date": 1742998245618,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 58909.9236470461,
            "unit": "us/iter",
            "extra": "iterations: 17\ncpu: 58906.11223529412 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4533.6724155861575,
            "unit": "us/iter",
            "extra": "iterations: 154\ncpu: 4533.391642857143 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8571.411950616033,
            "unit": "us/iter",
            "extra": "iterations: 81\ncpu: 8571.125172839505 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4527.029290323798,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4526.520645161295 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.128012522614132,
            "unit": "us/iter",
            "extra": "iterations: 63006\ncpu: 11.127469320382183 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.850512530064387,
            "unit": "us/iter",
            "extra": "iterations: 54469\ncpu: 12.848788044575821 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8323.063285713162,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8320.815785714292 us\nthreads: 1"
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
        "date": 1746512430114,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 60140.76599999498,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 60136.13710000001 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4513.253161290308,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4512.994432258063 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8557.377414634662,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8556.884792682928 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4500.025677419128,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4499.731709677418 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.046545496240894,
            "unit": "us/iter",
            "extra": "iterations: 63225\ncpu: 11.045676615262959 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.78564396641748,
            "unit": "us/iter",
            "extra": "iterations: 54669\ncpu: 12.78454707421024 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8318.898964283844,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8318.350392857137 us\nthreads: 1"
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
        "date": 1746541579765,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 44971.63306250229,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 44965.390250000004 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4514.073954838281,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4513.4220774193545 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8574.59604878009,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8573.51118292683 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4507.924025806314,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4507.347587096777 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.122463114558974,
            "unit": "us/iter",
            "extra": "iterations: 63399\ncpu: 11.12076326125018 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.81618958413544,
            "unit": "us/iter",
            "extra": "iterations: 54609\ncpu: 12.814603087403174 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8374.6170119038,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8373.667238095237 us\nthreads: 1"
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
        "date": 1746544410014,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 49553.290352939846,
            "unit": "us/iter",
            "extra": "iterations: 17\ncpu: 49547.30300000001 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4514.022535947327,
            "unit": "us/iter",
            "extra": "iterations: 153\ncpu: 4513.76677124183 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8566.131036587183,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8564.867756097563 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4501.10781290248,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4501.053948387097 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.042495684962136,
            "unit": "us/iter",
            "extra": "iterations: 63383\ncpu: 11.041912089992591 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.795051484204667,
            "unit": "us/iter",
            "extra": "iterations: 54541\ncpu: 12.793535285381639 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8323.17454761605,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8322.434726190468 us\nthreads: 1"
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
        "date": 1746625696908,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 39363.290199995994,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 39360.849733333336 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4511.582109677375,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4510.954129032257 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8564.847804877456,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8564.55119512195 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4500.486897434724,
            "unit": "us/iter",
            "extra": "iterations: 156\ncpu: 4499.959621794873 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.01972305793887,
            "unit": "us/iter",
            "extra": "iterations: 63219\ncpu: 11.018196665559413 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.825125633770496,
            "unit": "us/iter",
            "extra": "iterations: 54436\ncpu: 12.824073774707912 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8319.172440478507,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8318.212035714283 us\nthreads: 1"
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
        "date": 1746628454668,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 45570.44354545393,
            "unit": "us/iter",
            "extra": "iterations: 11\ncpu: 45567.12290909091 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4512.240451614132,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4511.707032258064 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8574.397109752194,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8573.558560975609 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4510.661380643269,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4510.360432258065 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.023678769942276,
            "unit": "us/iter",
            "extra": "iterations: 63509\ncpu: 11.022226456092834 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.831933150956843,
            "unit": "us/iter",
            "extra": "iterations: 54466\ncpu: 12.831045386112434 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8329.465916663788,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8328.269607142862 us\nthreads: 1"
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
        "date": 1746632564861,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 45065.71627777905,
            "unit": "us/iter",
            "extra": "iterations: 18\ncpu: 45063.23383333333 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4520.631425805644,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4520.337838709676 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8567.43902439054,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8567.00007317073 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4507.8451290318035,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4507.722877419352 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.083187838566044,
            "unit": "us/iter",
            "extra": "iterations: 63134\ncpu: 11.080738112585921 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.879516654410516,
            "unit": "us/iter",
            "extra": "iterations: 54400\ncpu: 12.87914516544119 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8326.565607143537,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8326.29253571429 us\nthreads: 1"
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
        "date": 1746638652969,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 55144.30350001476,
            "unit": "us/iter",
            "extra": "iterations: 12\ncpu: 55138.673 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4517.251470968169,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4516.967690322582 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8574.949625000272,
            "unit": "us/iter",
            "extra": "iterations: 80\ncpu: 8574.485275 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4528.255651612492,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4527.751606451611 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.586435686982167,
            "unit": "us/iter",
            "extra": "iterations: 60431\ncpu: 11.585846469527224 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 13.416013134866756,
            "unit": "us/iter",
            "extra": "iterations: 51999\ncpu: 13.4147881497721 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8317.634654761583,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8317.308440476188 us\nthreads: 1"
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
        "date": 1749827760604,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 57691.18068752732,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 57688.532 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4519.8814387086095,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4519.590941935484 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8568.689060977216,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8568.522707317074 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4618.674664514754,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4618.280922580648 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.579555172817198,
            "unit": "us/iter",
            "extra": "iterations: 60383\ncpu: 11.579317556265837 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 13.398695787118603,
            "unit": "us/iter",
            "extra": "iterations: 52197\ncpu: 13.397940667088161 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8346.721719512638,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8346.399231707323 us\nthreads: 1"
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
        "date": 1749921459593,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 58599.31831578012,
            "unit": "us/iter",
            "extra": "iterations: 19\ncpu: 58591.42536842105 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4515.479529031689,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4514.95895483871 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8558.220646341952,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8557.943134146344 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4516.255116129375,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4515.823574193546 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.012066133941389,
            "unit": "us/iter",
            "extra": "iterations: 63447\ncpu: 11.011125348716257 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.813641250428283,
            "unit": "us/iter",
            "extra": "iterations: 54637\ncpu: 12.81299888354045 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8329.374535714167,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8328.026738095237 us\nthreads: 1"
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
        "date": 1750176292125,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 44687.29235713909,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 44682.55471428572 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4511.142574196011,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4510.774161290324 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8577.591926828838,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8576.86074390244 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4505.112735484046,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4504.98069032258 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.041194142667242,
            "unit": "us/iter",
            "extra": "iterations: 63237\ncpu: 11.040466467416236 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.89370993450973,
            "unit": "us/iter",
            "extra": "iterations: 54205\ncpu: 12.892964523567928 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8322.761084340285,
            "unit": "us/iter",
            "extra": "iterations: 83\ncpu: 8322.320903614447 us\nthreads: 1"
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
        "date": 1750863418711,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 60341.758374988785,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 60336.51775 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4511.030219354354,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4510.535535483871 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8564.077170731474,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8563.731743902443 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4507.022993549336,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4506.793587096775 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.572580948434783,
            "unit": "us/iter",
            "extra": "iterations: 60310\ncpu: 11.572097347040286 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 13.425945784746624,
            "unit": "us/iter",
            "extra": "iterations: 52144\ncpu: 13.425365986498923 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8324.878156627274,
            "unit": "us/iter",
            "extra": "iterations: 83\ncpu: 8324.734662650604 us\nthreads: 1"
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
        "date": 1752071928183,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 72881.78312498417,
            "unit": "us/iter",
            "extra": "iterations: 8\ncpu: 72880.14600000001 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4515.407954838133,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4515.091516129031 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8565.272768292722,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8564.981414634145 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4504.869870967717,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4504.730238709674 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 10.998039081545143,
            "unit": "us/iter",
            "extra": "iterations: 63585\ncpu: 10.996983124950841 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.818252424504424,
            "unit": "us/iter",
            "extra": "iterations: 54341\ncpu: 12.817521190261488 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8320.895285713787,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8320.114023809516 us\nthreads: 1"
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
        "date": 1752241164448,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 62199.445600003855,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 62197.76250000001 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4510.910638710782,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4510.764703225806 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8575.980914634429,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8575.016109756098 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4513.576200000193,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4513.554290322583 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.125948061621774,
            "unit": "us/iter",
            "extra": "iterations: 63094\ncpu: 11.12464784290106 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.874430180180338,
            "unit": "us/iter",
            "extra": "iterations: 54168\ncpu: 12.87335893885689 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8318.606166667343,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8317.422797619045 us\nthreads: 1"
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
        "date": 1758812360018,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 43825.319999996274,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 43822.04386666666 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4510.019148386663,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4509.548677419354 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8557.754658534954,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8557.307853658534 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4503.321722580539,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4502.91218064516 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.078710488823456,
            "unit": "us/iter",
            "extra": "iterations: 63172\ncpu: 11.077697935794339 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.845788270083846,
            "unit": "us/iter",
            "extra": "iterations: 54442\ncpu: 12.845282575952389 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8333.15214285741,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8332.380904761907 us\nthreads: 1"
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
        "date": 1759938074328,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 50331.43306667019,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 50326.605866666665 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4515.24827096892,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4514.963599999999 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 9108.022999997756,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 9107.37081707317 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4608.709394735917,
            "unit": "us/iter",
            "extra": "iterations: 152\ncpu: 4608.382157894736 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.065716540705079,
            "unit": "us/iter",
            "extra": "iterations: 62718\ncpu: 11.065127236200144 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.890754846067923,
            "unit": "us/iter",
            "extra": "iterations: 54374\ncpu: 12.889821219700595 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8325.17157142493,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8324.78863095238 us\nthreads: 1"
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
        "date": 1760035276822,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 49690.802500013626,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 49688.10964285714 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4512.201290322815,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4511.643761290321 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8569.22930487843,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8568.580304878049 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4507.320864516465,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4507.065864516127 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 10.987369542735182,
            "unit": "us/iter",
            "extra": "iterations: 63814\ncpu: 10.986818503776602 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.824127227441707,
            "unit": "us/iter",
            "extra": "iterations: 54603\ncpu: 12.82322343094702 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8317.024321429688,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8316.789964285712 us\nthreads: 1"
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
        "date": 1760855391236,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 43473.37790909478,
            "unit": "us/iter",
            "extra": "iterations: 22\ncpu: 43469.55677272727 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4513.558864516287,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4513.268941935484 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8567.661182926313,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8566.92564634146 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4508.907967947496,
            "unit": "us/iter",
            "extra": "iterations: 156\ncpu: 4508.78461538462 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.002235224827828,
            "unit": "us/iter",
            "extra": "iterations: 63671\ncpu: 11.001579353237737 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.823773949027498,
            "unit": "us/iter",
            "extra": "iterations: 54616\ncpu: 12.822514794199506 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8320.5599880947,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8320.29455952382 us\nthreads: 1"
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
        "date": 1761580217126,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 44946.91742856308,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 44941.23071428571 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4082.6666959059876,
            "unit": "us/iter",
            "extra": "iterations: 171\ncpu: 4082.476853801169 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 7766.219200001009,
            "unit": "us/iter",
            "extra": "iterations: 90\ncpu: 7765.532666666669 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4067.7803255813305,
            "unit": "us/iter",
            "extra": "iterations: 172\ncpu: 4067.6070058139558 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.869051479328718,
            "unit": "us/iter",
            "extra": "iterations: 58878\ncpu: 11.86871148816196 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 13.840671256385463,
            "unit": "us/iter",
            "extra": "iterations: 50693\ncpu: 13.839548024382053 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 7535.566537633771,
            "unit": "us/iter",
            "extra": "iterations: 93\ncpu: 7535.333999999996 us\nthreads: 1"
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
        "date": 1761668680115,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 45044.56126666507,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 45041.003000000004 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4513.363825806723,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4512.71201935484 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8595.48854877974,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8594.289024390244 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4509.449141935494,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4509.236535483869 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.01861591421945,
            "unit": "us/iter",
            "extra": "iterations: 63327\ncpu: 11.017524199788408 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.84105421078141,
            "unit": "us/iter",
            "extra": "iterations: 54491\ncpu: 12.840264869427992 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8326.24830952357,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8325.343904761907 us\nthreads: 1"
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
        "date": 1762279056403,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 59223.399166664116,
            "unit": "us/iter",
            "extra": "iterations: 12\ncpu: 59216.022999999994 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4514.874432257901,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4514.785806451611 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8589.308814817392,
            "unit": "us/iter",
            "extra": "iterations: 81\ncpu: 8588.693172839508 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4499.638941935347,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4499.308761290326 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.02194306504636,
            "unit": "us/iter",
            "extra": "iterations: 63353\ncpu: 11.021474657869408 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.8575214025686,
            "unit": "us/iter",
            "extra": "iterations: 54386\ncpu: 12.856111186702448 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8328.311988095937,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8327.869571428573 us\nthreads: 1"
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
        "date": 1764872746489,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 59427.61300000256,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 59418.253500000006 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4512.917858063438,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4512.4586451612895 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8589.624234566796,
            "unit": "us/iter",
            "extra": "iterations: 81\ncpu: 8588.554802469136 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4516.699612902871,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4516.182561290327 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.586077105911432,
            "unit": "us/iter",
            "extra": "iterations: 60164\ncpu: 11.58519036300777 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 13.45358850168768,
            "unit": "us/iter",
            "extra": "iterations: 52112\ncpu: 13.45143924623887 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8327.588547618212,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8326.516821428566 us\nthreads: 1"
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
        "date": 1765505734362,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 54630.620526304,
            "unit": "us/iter",
            "extra": "iterations: 19\ncpu: 54626.30857894737 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4525.606380646482,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4525.208161290321 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8573.39068292964,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8573.104597560978 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4507.329651612728,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4506.93515483871 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.049703037870323,
            "unit": "us/iter",
            "extra": "iterations: 63301\ncpu: 11.048795485063419 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.902415554573526,
            "unit": "us/iter",
            "extra": "iterations: 54402\ncpu: 12.885456214845034 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8345.935904761365,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8345.767845238095 us\nthreads: 1"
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
        "date": 1765557542220,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 44368.80908330446,
            "unit": "us/iter",
            "extra": "iterations: 12\ncpu: 44368.38508333333 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4509.768812902386,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4509.512038709676 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8576.935743898192,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8576.584207317073 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4506.567516129448,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4506.398941935482 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.054906804551274,
            "unit": "us/iter",
            "extra": "iterations: 63340\ncpu: 11.054242927060315 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.854428558311099,
            "unit": "us/iter",
            "extra": "iterations: 54478\ncpu: 12.85405523330519 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8334.3528809521,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8333.927738095244 us\nthreads: 1"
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
        "date": 1765564582787,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 57095.10540000338,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 57080.857500000006 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4560.19413548259,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4549.737554838709 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8565.53422222308,
            "unit": "us/iter",
            "extra": "iterations: 81\ncpu: 8564.521419753084 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4516.268116128318,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4516.121129032258 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.095781433516983,
            "unit": "us/iter",
            "extra": "iterations: 63006\ncpu: 11.094905866107997 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.835658935352633,
            "unit": "us/iter",
            "extra": "iterations: 54497\ncpu: 12.834331376039042 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8324.500750001378,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8323.62838095238 us\nthreads: 1"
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
        "date": 1765819035901,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 45061.73928571332,
            "unit": "us/iter",
            "extra": "iterations: 21\ncpu: 45058.04809523809 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4595.407458065248,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4595.166632258066 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8586.708378377783,
            "unit": "us/iter",
            "extra": "iterations: 74\ncpu: 8585.74672972973 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4505.442571429113,
            "unit": "us/iter",
            "extra": "iterations: 154\ncpu: 4505.195207792203 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.02395750547436,
            "unit": "us/iter",
            "extra": "iterations: 63467\ncpu: 11.023327146391035 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.847817804393639,
            "unit": "us/iter",
            "extra": "iterations: 54436\ncpu: 12.846973106032772 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8323.627619047005,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8323.152333333328 us\nthreads: 1"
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
        "date": 1767814587561,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 57592.81099999498,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 57588.74820000001 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4514.838051610212,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4514.612432258064 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8577.556073172362,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8576.466109756097 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4512.656754838145,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4512.561148387094 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.587897690158764,
            "unit": "us/iter",
            "extra": "iterations: 60004\ncpu: 11.587091027264856 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 13.442733458781662,
            "unit": "us/iter",
            "extra": "iterations: 52082\ncpu: 13.442043796321183 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8327.665630953821,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8327.354333333336 us\nthreads: 1"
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
        "date": 1768925446013,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 56525.919846150755,
            "unit": "us/iter",
            "extra": "iterations: 13\ncpu: 56520.991307692304 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4515.673516129203,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4515.497509677419 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8586.64171951149,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8585.676121951217 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4738.602114864657,
            "unit": "us/iter",
            "extra": "iterations: 148\ncpu: 4738.203425675673 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.568973197796861,
            "unit": "us/iter",
            "extra": "iterations: 60107\ncpu: 11.568544728567398 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 13.373036765408065,
            "unit": "us/iter",
            "extra": "iterations: 52223\ncpu: 13.371858070198957 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8340.068190475016,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8339.955511904764 us\nthreads: 1"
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
        "date": 1778856943832,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 62099.36699997343,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 62090.04890000001 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 5103.995525547547,
            "unit": "us/iter",
            "extra": "iterations: 137\ncpu: 5103.50097810219 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 9956.232785712667,
            "unit": "us/iter",
            "extra": "iterations: 70\ncpu: 9954.294685714287 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 5334.223740455924,
            "unit": "us/iter",
            "extra": "iterations: 131\ncpu: 5333.609969465651 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 12.383485352461072,
            "unit": "us/iter",
            "extra": "iterations: 56460\ncpu: 12.381355915692525 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 14.812302162832765,
            "unit": "us/iter",
            "extra": "iterations: 47299\ncpu: 14.810441489249255 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 9425.820310808203,
            "unit": "us/iter",
            "extra": "iterations: 74\ncpu: 9424.554027027021 us\nthreads: 1"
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
        "date": 1779203688780,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 62249.243299993395,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 62245.31710000001 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4590.213722581065,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4590.0196645161295 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8588.697950618092,
            "unit": "us/iter",
            "extra": "iterations: 81\ncpu: 8587.561975308641 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4745.71754421668,
            "unit": "us/iter",
            "extra": "iterations: 147\ncpu: 4745.451823129251 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.835085185123654,
            "unit": "us/iter",
            "extra": "iterations: 59177\ncpu: 11.833854926745191 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 14.056178731801353,
            "unit": "us/iter",
            "extra": "iterations: 49661\ncpu: 14.055313445158177 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8338.214428568963,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8337.54032142857 us\nthreads: 1"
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
        "date": 1779463095315,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 57009.70170000801,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 57002.448300000004 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4182.928742515189,
            "unit": "us/iter",
            "extra": "iterations: 167\ncpu: 4182.688802395211 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 7960.926670454621,
            "unit": "us/iter",
            "extra": "iterations: 88\ncpu: 7960.4617272727255 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4304.669546013568,
            "unit": "us/iter",
            "extra": "iterations: 163\ncpu: 4304.362429447854 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 12.035492923393434,
            "unit": "us/iter",
            "extra": "iterations: 58220\ncpu: 12.035255719683954 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 14.30240395897365,
            "unit": "us/iter",
            "extra": "iterations: 48750\ncpu: 14.300525538461546 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 7707.878604393484,
            "unit": "us/iter",
            "extra": "iterations: 91\ncpu: 7707.580175824176 us\nthreads: 1"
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
        "date": 1783521315260,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 38756.318266678136,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 38753.05733333333 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4519.432141936,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4519.190664516131 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8586.335670731674,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8585.284219512196 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4741.825087839478,
            "unit": "us/iter",
            "extra": "iterations: 148\ncpu: 4741.317006756759 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.387247028719791,
            "unit": "us/iter",
            "extra": "iterations: 61758\ncpu: 11.386030522361482 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 13.591351230342294,
            "unit": "us/iter",
            "extra": "iterations: 51368\ncpu: 13.590782432642893 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8328.294285715423,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8327.708392857141 us\nthreads: 1"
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
        "date": 1783850528270,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 68539.69999999662,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 68539.10620000001 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4522.062258064902,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4521.315703225807 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8574.583950618304,
            "unit": "us/iter",
            "extra": "iterations: 81\ncpu: 8574.147296296298 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4744.0118378382385,
            "unit": "us/iter",
            "extra": "iterations: 148\ncpu: 4743.535 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.352351088288625,
            "unit": "us/iter",
            "extra": "iterations: 57843\ncpu: 11.351766903514683 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 13.624141646536074,
            "unit": "us/iter",
            "extra": "iterations: 51332\ncpu: 13.62349970778463 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8329.846023809208,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8328.86825 us\nthreads: 1"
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
        "date": 1784129936098,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 46635.36906665892,
            "unit": "us/iter",
            "extra": "iterations: 15\ncpu: 46631.505733333324 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4082.010308138706,
            "unit": "us/iter",
            "extra": "iterations: 172\ncpu: 4081.276197674419 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 7802.768622221063,
            "unit": "us/iter",
            "extra": "iterations: 90\ncpu: 7801.7005222222215 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4424.2823037971975,
            "unit": "us/iter",
            "extra": "iterations: 158\ncpu: 4423.896696202532 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 12.08499688349193,
            "unit": "us/iter",
            "extra": "iterations: 57757\ncpu: 12.083941340443587 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 14.40835874199578,
            "unit": "us/iter",
            "extra": "iterations: 48553\ncpu: 14.407108314625248 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 7717.824780219426,
            "unit": "us/iter",
            "extra": "iterations: 91\ncpu: 7716.8089560439585 us\nthreads: 1"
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
        "date": 1784662200515,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 73344.90279999955,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 73342.61260000002 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 5108.6870145981975,
            "unit": "us/iter",
            "extra": "iterations: 137\ncpu: 5108.252284671533 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 9691.79008333438,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9691.583513888892 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 5338.053488550163,
            "unit": "us/iter",
            "extra": "iterations: 131\ncpu: 5337.299900763361 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 12.402346700202985,
            "unit": "us/iter",
            "extra": "iterations: 56458\ncpu: 12.402538417938999 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 14.948578867585836,
            "unit": "us/iter",
            "extra": "iterations: 46838\ncpu: 14.946317648063541 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 9434.749013513972,
            "unit": "us/iter",
            "extra": "iterations: 74\ncpu: 9433.969283783783 us\nthreads: 1"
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
        "date": 1784754273361,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 41916.3064999907,
            "unit": "us/iter",
            "extra": "iterations: 20\ncpu: 41913.227750000005 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4519.953799999418,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4519.541096774193 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8576.009060974928,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8574.298756097563 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4730.466702702919,
            "unit": "us/iter",
            "extra": "iterations: 148\ncpu: 4729.913500000005 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.385758819705163,
            "unit": "us/iter",
            "extra": "iterations: 61510\ncpu: 11.385314306616818 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 13.678355942130741,
            "unit": "us/iter",
            "extra": "iterations: 51219\ncpu: 13.676631718698133 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8331.953059523368,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8331.200964285714 us\nthreads: 1"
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
        "date": 1784869831856,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 40138.56643749136,
            "unit": "us/iter",
            "extra": "iterations: 16\ncpu: 40135.1520625 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4517.17653548463,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4516.720361290321 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8570.520695121648,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8570.054048780485 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4750.616911564202,
            "unit": "us/iter",
            "extra": "iterations: 147\ncpu: 4749.923136054424 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.260285891070087,
            "unit": "us/iter",
            "extra": "iterations: 62223\ncpu: 11.259614097680933 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 13.584501115920517,
            "unit": "us/iter",
            "extra": "iterations: 51527\ncpu: 13.582715430745054 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8326.125428571428,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8325.409964285715 us\nthreads: 1"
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
        "date": 1785866396384,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 66623.28479999359,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 66610.4213 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 5117.236554744429,
            "unit": "us/iter",
            "extra": "iterations: 137\ncpu: 5117.027270072992 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 9686.876152774934,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9685.541291666666 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 5332.784755725996,
            "unit": "us/iter",
            "extra": "iterations: 131\ncpu: 5332.336702290076 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 12.432141901960211,
            "unit": "us/iter",
            "extra": "iterations: 56384\ncpu: 12.430907828461976 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 14.959009174902118,
            "unit": "us/iter",
            "extra": "iterations: 46867\ncpu: 14.958839716644956 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 9436.42249999787,
            "unit": "us/iter",
            "extra": "iterations: 74\ncpu: 9435.120364864866 us\nthreads: 1"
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
        "date": 1786133965991,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 50890.159652177004,
            "unit": "us/iter",
            "extra": "iterations: 23\ncpu: 50887.06595652173 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4518.147503226682,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4517.997567741936 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8571.133878046745,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8570.849280487804 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4740.250986487439,
            "unit": "us/iter",
            "extra": "iterations: 148\ncpu: 4740.010128378379 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.371954177244563,
            "unit": "us/iter",
            "extra": "iterations: 61847\ncpu: 11.37155157081185 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 13.60935133713824,
            "unit": "us/iter",
            "extra": "iterations: 51341\ncpu: 13.608468027502393 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8323.287630952607,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8323.040369047623 us\nthreads: 1"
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
        "date": 1786733605557,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 53008.04949999929,
            "unit": "us/iter",
            "extra": "iterations: 10\ncpu: 53005.4402 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 5110.466671532485,
            "unit": "us/iter",
            "extra": "iterations: 137\ncpu: 5110.206715328468 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 9696.740500001195,
            "unit": "us/iter",
            "extra": "iterations: 72\ncpu: 9695.748986111106 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 5346.949847328598,
            "unit": "us/iter",
            "extra": "iterations: 131\ncpu: 5346.1618244274805 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 12.456831012678737,
            "unit": "us/iter",
            "extra": "iterations: 56306\ncpu: 12.456785884275217 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 15.057848014779303,
            "unit": "us/iter",
            "extra": "iterations: 46544\ncpu: 15.057023160880032 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 9433.341391891681,
            "unit": "us/iter",
            "extra": "iterations: 74\ncpu: 9433.209662162168 us\nthreads: 1"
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
        "date": 1786807003366,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 45102.827823537904,
            "unit": "us/iter",
            "extra": "iterations: 17\ncpu: 45098.296705882356 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4512.703142857142,
            "unit": "us/iter",
            "extra": "iterations: 154\ncpu: 4512.377025974025 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8566.449060977659,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8565.976463414634 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4741.064148648806,
            "unit": "us/iter",
            "extra": "iterations: 148\ncpu: 4740.713283783788 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 11.265767154411341,
            "unit": "us/iter",
            "extra": "iterations: 62054\ncpu: 11.265526009604544 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 13.55287003393238,
            "unit": "us/iter",
            "extra": "iterations: 51575\ncpu: 13.55187732428502 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8336.016511905307,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8335.02689285715 us\nthreads: 1"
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
        "date": 1787852022668,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 48022.57592856611,
            "unit": "us/iter",
            "extra": "iterations: 14\ncpu: 48021.446214285716 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 4342.711869565121,
            "unit": "us/iter",
            "extra": "iterations: 161\ncpu: 4342.365863354038 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 8514.912829269168,
            "unit": "us/iter",
            "extra": "iterations: 82\ncpu: 8514.441670731703 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 4539.129135482946,
            "unit": "us/iter",
            "extra": "iterations: 155\ncpu: 4538.690129032262 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 10.059077785613516,
            "unit": "us/iter",
            "extra": "iterations: 69473\ncpu: 10.058625293279405 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 12.170121929105104,
            "unit": "us/iter",
            "extra": "iterations: 57353\ncpu: 12.169843687339808 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 8315.705583332343,
            "unit": "us/iter",
            "extra": "iterations: 84\ncpu: 8315.008952380962 us\nthreads: 1"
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
        "date": 1788189785948,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 37582.27178260985,
            "unit": "us/iter",
            "extra": "iterations: 23\ncpu: 37580.62917391304 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 3344.171227906351,
            "unit": "us/iter",
            "extra": "iterations: 215\ncpu: 3343.9209069767435 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 7282.364229167134,
            "unit": "us/iter",
            "extra": "iterations: 96\ncpu: 7281.96847916667 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 3356.2582628857067,
            "unit": "us/iter",
            "extra": "iterations: 194\ncpu: 3356.05606185567 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 7.687753541385922,
            "unit": "us/iter",
            "extra": "iterations: 91066\ncpu: 7.687535249159946 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 10.131302083195829,
            "unit": "us/iter",
            "extra": "iterations: 75125\ncpu: 10.130453870216298 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 6220.546982302168,
            "unit": "us/iter",
            "extra": "iterations: 113\ncpu: 6220.1386460177055 us\nthreads: 1"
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
        "date": 1797424714372,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BP/Paillier/Gen",
            "value": 43620.41357894429,
            "unit": "us/iter",
            "extra": "iterations: 19\ncpu: 43614.382000000005 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Enc",
            "value": 3596.046625640762,
            "unit": "us/iter",
            "extra": "iterations: 195\ncpu: 3595.7264461538466 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Pub-Enc",
            "value": 6884.720663366703,
            "unit": "us/iter",
            "extra": "iterations: 101\ncpu: 6883.760742574256 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Dec",
            "value": 3664.185594737702,
            "unit": "us/iter",
            "extra": "iterations: 190\ncpu: 3663.991763157895 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add",
            "value": 9.297540360835683,
            "unit": "us/iter",
            "extra": "iterations: 76101\ncpu: 9.296361269891337 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Add-Scalar",
            "value": 11.077716876820451,
            "unit": "us/iter",
            "extra": "iterations: 63128\ncpu: 11.076875285134967 us\nthreads: 1"
          },
          {
            "name": "BP/Paillier/Mul-Scalar",
            "value": 6740.944725490908,
            "unit": "us/iter",
            "extra": "iterations: 102\ncpu: 6740.125372549021 us\nthreads: 1"
          }
        ]
      }
    ]
  }
}