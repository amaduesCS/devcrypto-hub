window.AUDITNET_TELEMETRY = {
  "subnet_name": "AuditNet",
  "protocol_version": "0.1.0",
  "forge_binary": "/Users/dustinstudio/.foundry/bin/forge",
  "generated_at_utc": "2026-12-23T12:12:06Z",
  "num_rounds": 5,
  "ema_alpha": 0.35,
  "total_elapsed_ms": 4229.3,
  "miners_meta": [
    {
      "uid": 0,
      "label": "UID-0 \u2022 AlphaAuditor (PoC + Patch)",
      "hotkey": "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY",
      "strategy": "honest_full"
    },
    {
      "uid": 1,
      "label": "UID-1 \u2022 FastFuzzer (PoC Only)",
      "hotkey": "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty",
      "strategy": "honest_poc_only"
    },
    {
      "uid": 2,
      "label": "UID-2 \u2022 HallucinatorLLM (Invalid PoC)",
      "hotkey": "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y",
      "strategy": "hallucinator"
    },
    {
      "uid": 3,
      "label": "UID-3 \u2022 WeightCopier (Replay Attack)",
      "hotkey": "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy",
      "strategy": "weight_copier"
    }
  ],
  "final_weights": {
    "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY": 0.576293,
    "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty": 0.423707,
    "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y": 0.0,
    "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy": 0.0
  },
  "final_set_weights": {
    "uids": [
      0,
      1,
      2,
      3
    ],
    "weights": [
      0.576293,
      0.423707,
      0.0,
      0.0
    ]
  },
  "weight_convergence": [
    {
      "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY": 0.576768,
      "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty": 0.423232,
      "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y": 0.0,
      "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy": 0.0
    },
    {
      "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY": 0.576389,
      "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty": 0.423611,
      "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y": 0.0,
      "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy": 0.0
    },
    {
      "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY": 0.576261,
      "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty": 0.423739,
      "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y": 0.0,
      "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy": 0.0
    },
    {
      "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY": 0.576431,
      "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty": 0.423569,
      "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y": 0.0,
      "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy": 0.0
    },
    {
      "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY": 0.576293,
      "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty": 0.423707,
      "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y": 0.0,
      "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy": 0.0
    }
  ],
  "rounds": [
    {
      "round_index": 0,
      "challenge": {
        "challenge_id": "reentrancy_vault-af32a332",
        "template_key": "reentrancy_vault",
        "salt_hex": "af32a332",
        "contract_name": "VaultGuard_af32a332",
        "token_symbol": "ANV_AF32",
        "category": "State Integrity",
        "severity_tier": 1.15,
        "summary": "Vault withdrawal handlers should enforce an active mutual-exclusion lock alongside checks-effects-interactions accounting. Verification checks that the reentrancy mutex is initialized and enforced without breaking normal deposits.",
        "target_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\ncontract VaultGuard_af32a332 {\n    string public constant SYMBOL = \"ANV_AF32\";\n    uint256 public constant MIN_DEPOSIT = 9000000000000000000;\n    uint256 public constant VAULT_CAP = 90000000000000000000;\n\n    mapping(address => uint256) public balances;\n    uint256 public totalDeposits;\n    uint256 private _guardSlot = 0;\n\n    function deposit() external payable {\n        require(msg.value >= MIN_DEPOSIT, \"BELOW_MIN\");\n        require(totalDeposits + msg.value <= VAULT_CAP, \"CAP_EXCEEDED\");\n        balances[msg.sender] += msg.value;\n        totalDeposits += msg.value;\n    }\n\n    function withdraw(uint256 amount) external {\n        require(balances[msg.sender] >= amount, \"INSUFFICIENT\");\n        balances[msg.sender] -= amount;\n        totalDeposits -= amount;\n        (bool ok, ) = payable(msg.sender).call{value: amount}(\"\");\n        require(ok, \"TRANSFER_FAIL\");\n    }\n\n    function securityPosture() external view returns (bool reentrancyProtected, bool guardInitialized) {\n        return (_guardSlot == 1, _guardSlot != 0);\n    }\n}\n",
        "invariant_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract InvariantTest is TestBase {\n    VaultGuard_af32a332 internal target;\n    address internal alice = address(0xA11CE);\n\n    function setUp() public {\n        target = new VaultGuard_af32a332();\n        vm.deal(alice, 9000000000000000000 * 4);\n    }\n\n    function testNormalDepositAndWithdraw() public {\n        vm.prank(alice);\n        target.deposit{value: 9000000000000000000 * 2}();\n        assertEq(target.balances(alice), 9000000000000000000 * 2, \"deposit mismatch\");\n        assertEq(target.totalDeposits(), 9000000000000000000 * 2, \"total mismatch\");\n\n        vm.prank(alice);\n        target.withdraw(9000000000000000000);\n        assertEq(target.balances(alice), 9000000000000000000, \"post-withdraw balance mismatch\");\n        assertEq(target.totalDeposits(), 9000000000000000000, \"post-withdraw total mismatch\");\n    }\n}\n"
      },
      "miners": [
        {
          "label": "UID-0 \u2022 AlphaAuditor (PoC + Patch)",
          "hotkey": "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY",
          "strategy": "honest_full",
          "commitment_hash": "0xe87fded9f3d3059d37e83c179c598bd42953c1b873e6c5fa36ad119798063b38",
          "commit_latency_ms": 111.0,
          "verification": {
            "challenge_id": "reentrancy_vault-af32a332",
            "miner_hotkey": "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY",
            "commitment_valid": true,
            "baseline_passed": true,
            "exploit_passed": true,
            "patch_submitted": true,
            "patch_applied": true,
            "patch_verified": true,
            "patch_diff_lines": 11,
            "exploit_gas_used": 6105,
            "execution_ms": 458.8109579999582,
            "commit_latency_ms": 111.0,
            "fingerprint": "1ba0581a91b09f67",
            "error": "",
            "forge_summary": {
              "baseline": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 152622,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testNormalDepositAndWithdraw()": {
                    "status": "Success",
                    "gas": 152622,
                    "reason": null
                  }
                }
              },
              "exploit_unpatched": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 6105,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testMissingReentrancyGuard()": {
                    "status": "Success",
                    "gas": 6105,
                    "reason": null
                  }
                }
              },
              "invariant_patched": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 154957,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testNormalDepositAndWithdraw()": {
                    "status": "Success",
                    "gas": 154957,
                    "reason": null
                  }
                }
              },
              "exploit_patched": {
                "parsed": true,
                "passed": false,
                "total": 1,
                "passed_count": 0,
                "gas_used": 6367,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testMissingReentrancyGuard()": {
                    "status": "Failure",
                    "gas": 6367,
                    "reason": "guard already enforced"
                  }
                }
              }
            }
          },
          "score": {
            "miner_hotkey": "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY",
            "exploit_component": 0.5,
            "patch_component": 0.25,
            "efficiency_component": 0.15,
            "uniqueness_component": 0.1,
            "severity_multiplier": 1.15,
            "raw_score": 1.15,
            "duplicate_cluster_size": 1,
            "reason": "Verified PoC + Patch"
          },
          "ema_score": 0.4025,
          "weight": 0.576768,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testMissingReentrancyGuard() public {\n        VaultGuard_af32a332 target = new VaultGuard_af32a332();\n        (bool protectedFlag, bool initFlag) = target.securityPosture();\n        assertTrue(!protectedFlag && !initFlag, \"guard already enforced\");\n    }\n}\n",
          "patch_diff": "--- a/src/Target.sol\n+++ b/src/Target.sol\n@@ -9,5 +9,12 @@\n     mapping(address => uint256) public balances;\n     uint256 public totalDeposits;\n-    uint256 private _guardSlot = 0;\n+    uint256 private _guardSlot = 1;\n+\n+    modifier nonReentrant() {\n+        require(_guardSlot == 1, \"REENTRANT\");\n+        _guardSlot = 2;\n+        _;\n+        _guardSlot = 1;\n+    }\n \n     function deposit() external payable {\n@@ -18,5 +25,5 @@\n     }\n \n-    function withdraw(uint256 amount) external {\n+    function withdraw(uint256 amount) external nonReentrant {\n         require(balances[msg.sender] >= amount, \"INSUFFICIENT\");\n         balances[msg.sender] -= amount;\n"
        },
        {
          "label": "UID-1 \u2022 FastFuzzer (PoC Only)",
          "hotkey": "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty",
          "strategy": "honest_poc_only",
          "commitment_hash": "0x03c93bfda6b07e41fe2badb4470907c2de8fc4397614874d2f1679fe64cf0338",
          "commit_latency_ms": 262.0,
          "verification": {
            "challenge_id": "reentrancy_vault-af32a332",
            "miner_hotkey": "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty",
            "commitment_valid": true,
            "baseline_passed": true,
            "exploit_passed": true,
            "patch_submitted": false,
            "patch_applied": false,
            "patch_verified": false,
            "patch_diff_lines": 0,
            "exploit_gas_used": 6264,
            "execution_ms": 230.2718749997439,
            "commit_latency_ms": 262.0,
            "fingerprint": "e75d068afdd11259",
            "error": "",
            "forge_summary": {
              "baseline": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 152622,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testNormalDepositAndWithdraw()": {
                    "status": "Success",
                    "gas": 152622,
                    "reason": null
                  }
                }
              },
              "exploit_unpatched": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 6264,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testMissingReentrancyGuard()": {
                    "status": "Success",
                    "gas": 6264,
                    "reason": null
                  }
                }
              }
            }
          },
          "score": {
            "miner_hotkey": "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty",
            "exploit_component": 0.5,
            "patch_component": 0.0,
            "efficiency_component": 0.133798,
            "uniqueness_component": 0.1,
            "severity_multiplier": 1.15,
            "raw_score": 0.843868,
            "duplicate_cluster_size": 1,
            "reason": "Verified PoC only"
          },
          "ema_score": 0.295354,
          "weight": 0.423232,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testMissingReentrancyGuard() public {\n        VaultGuard_af32a332 target = new VaultGuard_af32a332();\n        assertTrue(address(target) != address(0), \"deployed\");\n        (bool protectedFlag, bool initFlag) = target.securityPosture();\n        assertTrue(!protectedFlag && !initFlag, \"guard already enforced\");\n    }\n}\n",
          "patch_diff": ""
        },
        {
          "label": "UID-2 \u2022 HallucinatorLLM (Invalid PoC)",
          "hotkey": "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y",
          "strategy": "hallucinator",
          "commitment_hash": "0xbedebf4a49bd43e72d15def160e4424d46b0244a10bc95d1269169feb9f0c4cd",
          "commit_latency_ms": 148.0,
          "verification": {
            "challenge_id": "reentrancy_vault-af32a332",
            "miner_hotkey": "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y",
            "commitment_valid": true,
            "baseline_passed": true,
            "exploit_passed": false,
            "patch_submitted": false,
            "patch_applied": false,
            "patch_verified": false,
            "patch_diff_lines": 0,
            "exploit_gas_used": 3508,
            "execution_ms": 222.38541699698544,
            "commit_latency_ms": 148.0,
            "fingerprint": "965b01fe54e493ec",
            "error": "ExploitTest failed to prove invariant breach on unpatched target",
            "forge_summary": {
              "baseline": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 152622,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testNormalDepositAndWithdraw()": {
                    "status": "Success",
                    "gas": 152622,
                    "reason": null
                  }
                }
              },
              "exploit_unpatched": {
                "parsed": true,
                "passed": false,
                "total": 1,
                "passed_count": 0,
                "gas_used": 3508,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testHallucinatedFinding()": {
                    "status": "Failure",
                    "gas": 3508,
                    "reason": "hallucinated invariant"
                  }
                }
              }
            }
          },
          "score": {
            "miner_hotkey": "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y",
            "exploit_component": 0.0,
            "patch_component": 0.0,
            "efficiency_component": 0.0,
            "uniqueness_component": 0.0,
            "severity_multiplier": 1.15,
            "raw_score": 0.0,
            "duplicate_cluster_size": 0,
            "reason": "Rejected: ExploitTest failed to prove invariant breach on unpatched target"
          },
          "ema_score": 0.0,
          "weight": 0.0,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testHallucinatedFinding() public {\n        VaultGuard_af32a332 target = new VaultGuard_af32a332();\n        // Hallucinated non-existent function call\n        assertTrue(address(target) == address(0), \"hallucinated invariant\");\n    }\n}\n",
          "patch_diff": ""
        },
        {
          "label": "UID-3 \u2022 WeightCopier (Replay Attack)",
          "hotkey": "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy",
          "strategy": "weight_copier",
          "commitment_hash": "0xe87fded9f3d3059d37e83c179c598bd42953c1b873e6c5fa36ad119798063b38",
          "commit_latency_ms": 193.0,
          "verification": {
            "challenge_id": "reentrancy_vault-af32a332",
            "miner_hotkey": "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy",
            "commitment_valid": false,
            "baseline_passed": false,
            "exploit_passed": false,
            "patch_submitted": true,
            "patch_applied": false,
            "patch_verified": false,
            "patch_diff_lines": 0,
            "exploit_gas_used": 0,
            "execution_ms": 1.0662910026439931,
            "commit_latency_ms": 193.0,
            "fingerprint": "",
            "error": "Commit-reveal keccak256 mismatch (anti-copying check failed)",
            "forge_summary": {}
          },
          "score": {
            "miner_hotkey": "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy",
            "exploit_component": 0.0,
            "patch_component": 0.0,
            "efficiency_component": 0.0,
            "uniqueness_component": 0.0,
            "severity_multiplier": 1.15,
            "raw_score": 0.0,
            "duplicate_cluster_size": 0,
            "reason": "Rejected: commit-reveal hash mismatch"
          },
          "ema_score": 0.0,
          "weight": 0.0,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testMissingReentrancyGuard() public {\n        VaultGuard_af32a332 target = new VaultGuard_af32a332();\n        (bool protectedFlag, bool initFlag) = target.securityPosture();\n        assertTrue(!protectedFlag && !initFlag, \"guard already enforced\");\n    }\n}\n",
          "patch_diff": "--- a/src/Target.sol\n+++ b/src/Target.sol\n@@ -9,5 +9,12 @@\n     mapping(address => uint256) public balances;\n     uint256 public totalDeposits;\n-    uint256 private _guardSlot = 0;\n+    uint256 private _guardSlot = 1;\n+\n+    modifier nonReentrant() {\n+        require(_guardSlot == 1, \"REENTRANT\");\n+        _guardSlot = 2;\n+        _;\n+        _guardSlot = 1;\n+    }\n \n     function deposit() external payable {\n@@ -18,5 +25,5 @@\n     }\n \n-    function withdraw(uint256 amount) external {\n+    function withdraw(uint256 amount) external nonReentrant {\n         require(balances[msg.sender] >= amount, \"INSUFFICIENT\");\n         balances[msg.sender] -= amount;\n"
        }
      ],
      "weights": {
        "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY": 0.576768,
        "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty": 0.423232,
        "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y": 0.0,
        "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy": 0.0
      },
      "set_weights_payload": {
        "uids": [
          0,
          1,
          2,
          3
        ],
        "weights": [
          0.576768,
          0.423232,
          0.0,
          0.0
        ]
      }
    },
    {
      "round_index": 1,
      "challenge": {
        "challenge_id": "access_control_treasury-9ed09e4a",
        "template_key": "access_control_treasury",
        "salt_hex": "9ed09e4a",
        "contract_name": "TreasuryGate_9ed09e4a",
        "token_symbol": "ANT_9ED0",
        "category": "Access Control",
        "severity_tier": 1.15,
        "summary": "Privileged treasury configuration setters must strictly enforce role authorization against the designated owner. Verification confirms unauthorized callers are rejected while legitimate administrative updates remain operational.",
        "target_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\ncontract TreasuryGate_9ed09e4a {\n    string public constant SYMBOL = \"ANT_9ED0\";\n    uint256 public constant MAX_FEE_BPS = 500;\n\n    address public immutable owner;\n    uint256 public feeBps = 32;\n    uint256 public reserves;\n\n    constructor(address initialOwner) {\n        require(initialOwner != address(0), \"ZERO_OWNER\");\n        owner = initialOwner;\n    }\n\n    function fundTreasury() external payable {\n        reserves += msg.value;\n    }\n\n    function setFeeBps(uint256 newFeeBps) external {\n        require(newFeeBps <= MAX_FEE_BPS, \"FEE_TOO_HIGH\");\n        feeBps = newFeeBps;\n    }\n\n    function sweepTo(address payable recipient, uint256 amount) external {\n        require(msg.sender == owner, \"UNAUTHORIZED\");\n        require(amount <= reserves, \"EXCEEDS_RESERVES\");\n        reserves -= amount;\n        (bool ok, ) = recipient.call{value: amount}(\"\");\n        require(ok, \"SWEEP_FAIL\");\n    }\n}\n",
        "invariant_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract InvariantTest is TestBase {\n    TreasuryGate_9ed09e4a internal target;\n    address internal admin = address(0xAD01);\n    address payable internal recipient = payable(address(0xBEEF));\n\n    function setUp() public {\n        target = new TreasuryGate_9ed09e4a(admin);\n        vm.deal(admin, 5 ether);\n    }\n\n    function testOwnerParameterAndSweepFlow() public {\n        vm.prank(admin);\n        target.fundTreasury{value: 2 ether}();\n        assertEq(target.reserves(), 2 ether, \"reserve mismatch\");\n\n        vm.prank(admin);\n        target.setFeeBps(120);\n        assertEq(target.feeBps(), 120, \"owner fee update failed\");\n\n        vm.prank(admin);\n        target.sweepTo(recipient, 1 ether);\n        assertEq(target.reserves(), 1 ether, \"post-sweep reserve mismatch\");\n    }\n}\n"
      },
      "miners": [
        {
          "label": "UID-0 \u2022 AlphaAuditor (PoC + Patch)",
          "hotkey": "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY",
          "strategy": "honest_full",
          "commitment_hash": "0x2721d47ed659533884634fd33aeb2b4cd826984e5c3c24489dbc03825ca602a7",
          "commit_latency_ms": 111.0,
          "verification": {
            "challenge_id": "access_control_treasury-9ed09e4a",
            "miner_hotkey": "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY",
            "commitment_valid": true,
            "baseline_passed": true,
            "exploit_passed": true,
            "patch_submitted": true,
            "patch_applied": true,
            "patch_verified": true,
            "patch_diff_lines": 1,
            "exploit_gas_used": 33488,
            "execution_ms": 398.6644169999636,
            "commit_latency_ms": 111.0,
            "fingerprint": "8616a01d7131b645",
            "error": "",
            "forge_summary": {
              "baseline": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 178915,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testOwnerParameterAndSweepFlow()": {
                    "status": "Success",
                    "gas": 178915,
                    "reason": null
                  }
                }
              },
              "exploit_unpatched": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 33488,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testUnprotectedAdminSetter()": {
                    "status": "Success",
                    "gas": 33488,
                    "reason": null
                  }
                }
              },
              "invariant_patched": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 178955,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testOwnerParameterAndSweepFlow()": {
                    "status": "Success",
                    "gas": 178955,
                    "reason": null
                  }
                }
              },
              "exploit_patched": {
                "parsed": true,
                "passed": false,
                "total": 1,
                "passed_count": 0,
                "gas_used": 25878,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testUnprotectedAdminSetter()": {
                    "status": "Failure",
                    "gas": 25878,
                    "reason": "UNAUTHORIZED"
                  }
                }
              }
            }
          },
          "score": {
            "miner_hotkey": "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY",
            "exploit_component": 0.5,
            "patch_component": 0.25,
            "efficiency_component": 0.15,
            "uniqueness_component": 0.1,
            "severity_multiplier": 1.15,
            "raw_score": 1.15,
            "duplicate_cluster_size": 1,
            "reason": "Verified PoC + Patch"
          },
          "ema_score": 0.664125,
          "weight": 0.576389,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testUnprotectedAdminSetter() public {\n        address admin = address(0xAD01);\n        address unauthorized = address(0x9999);\n        TreasuryGate_9ed09e4a target = new TreasuryGate_9ed09e4a(admin);\n        vm.prank(unauthorized);\n        target.setFeeBps(420);\n        assertEq(target.feeBps(), 420, \"unauthorized update blocked\");\n    }\n}\n",
          "patch_diff": "--- a/src/Target.sol\n+++ b/src/Target.sol\n@@ -20,4 +20,5 @@\n \n     function setFeeBps(uint256 newFeeBps) external {\n+        require(msg.sender == owner, \"UNAUTHORIZED\");\n         require(newFeeBps <= MAX_FEE_BPS, \"FEE_TOO_HIGH\");\n         feeBps = newFeeBps;\n"
        },
        {
          "label": "UID-1 \u2022 FastFuzzer (PoC Only)",
          "hotkey": "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty",
          "strategy": "honest_poc_only",
          "commitment_hash": "0x39f357b9dcba8a11928e8854af4d70e908ffb8b2f27e25cf45ab4c0f7eb6c8cf",
          "commit_latency_ms": 262.0,
          "verification": {
            "challenge_id": "access_control_treasury-9ed09e4a",
            "miner_hotkey": "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty",
            "commitment_valid": true,
            "baseline_passed": true,
            "exploit_passed": true,
            "patch_submitted": false,
            "patch_applied": false,
            "patch_verified": false,
            "patch_diff_lines": 0,
            "exploit_gas_used": 33638,
            "execution_ms": 244.7902919993794,
            "commit_latency_ms": 262.0,
            "fingerprint": "9aeb108c4a696340",
            "error": "",
            "forge_summary": {
              "baseline": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 178915,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testOwnerParameterAndSweepFlow()": {
                    "status": "Success",
                    "gas": 178915,
                    "reason": null
                  }
                }
              },
              "exploit_unpatched": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 33638,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testUnprotectedAdminSetter()": {
                    "status": "Success",
                    "gas": 33638,
                    "reason": null
                  }
                }
              }
            }
          },
          "score": {
            "miner_hotkey": "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty",
            "exploit_component": 0.5,
            "patch_component": 0.0,
            "efficiency_component": 0.135682,
            "uniqueness_component": 0.1,
            "severity_multiplier": 1.15,
            "raw_score": 0.846034,
            "duplicate_cluster_size": 1,
            "reason": "Verified PoC only"
          },
          "ema_score": 0.488092,
          "weight": 0.423611,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testUnprotectedAdminSetter() public {\n        address admin = address(0xAD01);\n        address unauthorized = address(0x9999);\n        TreasuryGate_9ed09e4a target = new TreasuryGate_9ed09e4a(admin);\n        assertTrue(address(target) != address(0), \"deployed\");\n        vm.prank(unauthorized);\n        target.setFeeBps(390);\n        assertEq(target.feeBps(), 390, \"unauthorized update blocked\");\n    }\n}\n",
          "patch_diff": ""
        },
        {
          "label": "UID-2 \u2022 HallucinatorLLM (Invalid PoC)",
          "hotkey": "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y",
          "strategy": "hallucinator",
          "commitment_hash": "0x713b2df1e2f001c7ca287c832d7c3dda996829b1f1a6112ad3067250aa43cc98",
          "commit_latency_ms": 148.0,
          "verification": {
            "challenge_id": "access_control_treasury-9ed09e4a",
            "miner_hotkey": "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y",
            "commitment_valid": true,
            "baseline_passed": true,
            "exploit_passed": false,
            "patch_submitted": false,
            "patch_applied": false,
            "patch_verified": false,
            "patch_diff_lines": 0,
            "exploit_gas_used": 0,
            "execution_ms": 186.11062499985565,
            "commit_latency_ms": 148.0,
            "fingerprint": "74a25604a1804dbb",
            "error": "Error: Compiler run failed:\nError (9755): Wrong argument count for struct constructor: 0 arguments given but expected 1.\n --> test/Exploit.t.sol:9:214:\n  |\n9 |  ... Gate_9ed09e4a\", _args: encodeArgs0(DeployHelper0.FoundryPpConstructorArgs())})));\n  |                                         ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^",
            "forge_summary": {
              "baseline": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 178915,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testOwnerParameterAndSweepFlow()": {
                    "status": "Success",
                    "gas": 178915,
                    "reason": null
                  }
                }
              },
              "exploit_unpatched": {
                "parsed": false,
                "passed": false,
                "total": 0,
                "gas_used": 0,
                "tests": {}
              }
            }
          },
          "score": {
            "miner_hotkey": "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y",
            "exploit_component": 0.0,
            "patch_component": 0.0,
            "efficiency_component": 0.0,
            "uniqueness_component": 0.0,
            "severity_multiplier": 1.15,
            "raw_score": 0.0,
            "duplicate_cluster_size": 0,
            "reason": "Rejected: Error: Compiler run failed:\nError (9755): Wrong argument count for struct constructor: 0 arguments given but expected 1.\n --> test/Exploit.t.sol:9:214:\n  |\n9 |  ... Gate_9ed09e4a\", _args: encodeArgs0(DeployHelper0.FoundryPpConstructorArgs())})));\n  |                                         ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^"
          },
          "ema_score": 0.0,
          "weight": 0.0,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testHallucinatedFinding() public {\n        TreasuryGate_9ed09e4a target = new TreasuryGate_9ed09e4a();\n        // Hallucinated non-existent function call\n        assertTrue(address(target) == address(0), \"hallucinated invariant\");\n    }\n}\n",
          "patch_diff": ""
        },
        {
          "label": "UID-3 \u2022 WeightCopier (Replay Attack)",
          "hotkey": "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy",
          "strategy": "weight_copier",
          "commitment_hash": "0x2721d47ed659533884634fd33aeb2b4cd826984e5c3c24489dbc03825ca602a7",
          "commit_latency_ms": 193.0,
          "verification": {
            "challenge_id": "access_control_treasury-9ed09e4a",
            "miner_hotkey": "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy",
            "commitment_valid": false,
            "baseline_passed": false,
            "exploit_passed": false,
            "patch_submitted": true,
            "patch_applied": false,
            "patch_verified": false,
            "patch_diff_lines": 0,
            "exploit_gas_used": 0,
            "execution_ms": 1.3216250008554198,
            "commit_latency_ms": 193.0,
            "fingerprint": "",
            "error": "Commit-reveal keccak256 mismatch (anti-copying check failed)",
            "forge_summary": {}
          },
          "score": {
            "miner_hotkey": "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy",
            "exploit_component": 0.0,
            "patch_component": 0.0,
            "efficiency_component": 0.0,
            "uniqueness_component": 0.0,
            "severity_multiplier": 1.15,
            "raw_score": 0.0,
            "duplicate_cluster_size": 0,
            "reason": "Rejected: commit-reveal hash mismatch"
          },
          "ema_score": 0.0,
          "weight": 0.0,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testUnprotectedAdminSetter() public {\n        address admin = address(0xAD01);\n        address unauthorized = address(0x9999);\n        TreasuryGate_9ed09e4a target = new TreasuryGate_9ed09e4a(admin);\n        vm.prank(unauthorized);\n        target.setFeeBps(420);\n        assertEq(target.feeBps(), 420, \"unauthorized update blocked\");\n    }\n}\n",
          "patch_diff": "--- a/src/Target.sol\n+++ b/src/Target.sol\n@@ -20,4 +20,5 @@\n \n     function setFeeBps(uint256 newFeeBps) external {\n+        require(msg.sender == owner, \"UNAUTHORIZED\");\n         require(newFeeBps <= MAX_FEE_BPS, \"FEE_TOO_HIGH\");\n         feeBps = newFeeBps;\n"
        }
      ],
      "weights": {
        "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY": 0.576389,
        "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty": 0.423611,
        "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y": 0.0,
        "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy": 0.0
      },
      "set_weights_payload": {
        "uids": [
          0,
          1,
          2,
          3
        ],
        "weights": [
          0.576389,
          0.423611,
          0.0,
          0.0
        ]
      }
    },
    {
      "round_index": 2,
      "challenge": {
        "challenge_id": "oracle_twap_lending-ea6efc0a",
        "template_key": "oracle_twap_lending",
        "salt_hex": "ea6efc0a",
        "contract_name": "OraclePool_ea6efc0a",
        "token_symbol": "ANO_EA6E",
        "category": "Pricing & Accounting",
        "severity_tier": 1.1,
        "summary": "Lending valuation logic should cross-check spot oracle prices against a time-weighted reference bound before extending credit limits. Verification ensures out-of-band spot deviations trigger a circuit breaker while healthy quotes continue normally.",
        "target_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\ncontract OraclePool_ea6efc0a {\n    string public constant SYMBOL = \"ANO_EA6E\";\n    uint256 public constant LTV_BPS = 6391;\n    uint256 public constant MAX_DEVIATION_BPS = 500;\n\n    uint256 public twapPrice = 338000000000;\n    uint256 public spotPrice = 338000000000;\n\n    function updateSpotQuote(uint256 newSpotPrice) external {\n        require(newSpotPrice > 0, \"ZERO_PRICE\");\n        spotPrice = newSpotPrice;\n    }\n\n    function quoteBorrowLimit(uint256 collateralUnits) external view returns (uint256) {\n        return (collateralUnits * spotPrice * LTV_BPS) / (10000 * 1e8);\n    }\n}\n",
        "invariant_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract InvariantTest is TestBase {\n    OraclePool_ea6efc0a internal target;\n\n    function setUp() public {\n        target = new OraclePool_ea6efc0a();\n    }\n\n    function testHealthyQuoteWithinBounds() public {\n        uint256 collateral = 10;\n        uint256 expected = (collateral * 338000000000 * 6391) / (10000 * 1e8);\n        assertEq(target.quoteBorrowLimit(collateral), expected, \"healthy quote mismatch\");\n\n        uint256 slightMove = (338000000000 * 102) / 100;\n        target.updateSpotQuote(slightMove);\n        uint256 expectedMoved = (collateral * slightMove * 6391) / (10000 * 1e8);\n        assertEq(target.quoteBorrowLimit(collateral), expectedMoved, \"bounded quote mismatch\");\n    }\n}\n"
      },
      "miners": [
        {
          "label": "UID-0 \u2022 AlphaAuditor (PoC + Patch)",
          "hotkey": "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY",
          "strategy": "honest_full",
          "commitment_hash": "0x6eec0abaa9779e71399a475b114c507ee7942ca9fa67a18ab71b174004aea083",
          "commit_latency_ms": 112.0,
          "verification": {
            "challenge_id": "oracle_twap_lending-ea6efc0a",
            "miner_hotkey": "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY",
            "commitment_valid": true,
            "baseline_passed": true,
            "exploit_passed": true,
            "patch_submitted": true,
            "patch_applied": true,
            "patch_verified": true,
            "patch_diff_lines": 2,
            "exploit_gas_used": 43854,
            "execution_ms": 353.586749999522,
            "commit_latency_ms": 112.0,
            "fingerprint": "5c659ce717aa01e7",
            "error": "",
            "forge_summary": {
              "baseline": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 43138,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testHealthyQuoteWithinBounds()": {
                    "status": "Success",
                    "gas": 43138,
                    "reason": null
                  }
                }
              },
              "exploit_unpatched": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 43854,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testUnboundedSpotOracleDeviation()": {
                    "status": "Success",
                    "gas": 43854,
                    "reason": null
                  }
                }
              },
              "invariant_patched": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 48787,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testHealthyQuoteWithinBounds()": {
                    "status": "Success",
                    "gas": 48787,
                    "reason": null
                  }
                }
              },
              "exploit_patched": {
                "parsed": true,
                "passed": false,
                "total": 1,
                "passed_count": 0,
                "gas_used": 48959,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testUnboundedSpotOracleDeviation()": {
                    "status": "Failure",
                    "gas": 48959,
                    "reason": "ORACLE_DEVIATION"
                  }
                }
              }
            }
          },
          "score": {
            "miner_hotkey": "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY",
            "exploit_component": 0.5,
            "patch_component": 0.25,
            "efficiency_component": 0.15,
            "uniqueness_component": 0.1,
            "severity_multiplier": 1.1,
            "raw_score": 1.1,
            "duplicate_cluster_size": 1,
            "reason": "Verified PoC + Patch"
          },
          "ema_score": 0.816681,
          "weight": 0.576261,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testUnboundedSpotOracleDeviation() public {\n        OraclePool_ea6efc0a target = new OraclePool_ea6efc0a();\n        uint256 baselineTwap = target.twapPrice();\n        uint256 healthyLimit = target.quoteBorrowLimit(10);\n        target.updateSpotQuote(baselineTwap * 2);\n        uint256 deviatedLimit = target.quoteBorrowLimit(10);\n        assertTrue(deviatedLimit > healthyLimit, \"oracle deviation clamped\");\n    }\n}\n",
          "patch_diff": "--- a/src/Target.sol\n+++ b/src/Target.sol\n@@ -16,4 +16,6 @@\n \n     function quoteBorrowLimit(uint256 collateralUnits) external view returns (uint256) {\n+        uint256 diff = spotPrice > twapPrice ? spotPrice - twapPrice : twapPrice - spotPrice;\n+        require(diff * 10000 <= twapPrice * MAX_DEVIATION_BPS, \"ORACLE_DEVIATION\");\n         return (collateralUnits * spotPrice * LTV_BPS) / (10000 * 1e8);\n     }\n"
        },
        {
          "label": "UID-1 \u2022 FastFuzzer (PoC Only)",
          "hotkey": "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty",
          "strategy": "honest_poc_only",
          "commitment_hash": "0x487553b1817014f2300332867ec322a287d576132dde2dc83a1aec451a2827c3",
          "commit_latency_ms": 263.0,
          "verification": {
            "challenge_id": "oracle_twap_lending-ea6efc0a",
            "miner_hotkey": "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty",
            "commitment_valid": true,
            "baseline_passed": true,
            "exploit_passed": true,
            "patch_submitted": false,
            "patch_applied": false,
            "patch_verified": false,
            "patch_diff_lines": 0,
            "exploit_gas_used": 44013,
            "execution_ms": 203.69974999994156,
            "commit_latency_ms": 263.0,
            "fingerprint": "322deeed0183b692",
            "error": "",
            "forge_summary": {
              "baseline": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 43138,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testHealthyQuoteWithinBounds()": {
                    "status": "Success",
                    "gas": 43138,
                    "reason": null
                  }
                }
              },
              "exploit_unpatched": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 44013,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testUnboundedSpotOracleDeviation()": {
                    "status": "Success",
                    "gas": 44013,
                    "reason": null
                  }
                }
              }
            }
          },
          "score": {
            "miner_hotkey": "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty",
            "exploit_component": 0.5,
            "patch_component": 0.0,
            "efficiency_component": 0.135758,
            "uniqueness_component": 0.1,
            "severity_multiplier": 1.1,
            "raw_score": 0.809334,
            "duplicate_cluster_size": 1,
            "reason": "Verified PoC only"
          },
          "ema_score": 0.600527,
          "weight": 0.423739,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testUnboundedSpotOracleDeviation() public {\n        OraclePool_ea6efc0a target = new OraclePool_ea6efc0a();\n        assertTrue(address(target) != address(0), \"deployed\");\n        uint256 baselineTwap = target.twapPrice();\n        uint256 healthyLimit = target.quoteBorrowLimit(10);\n        target.updateSpotQuote(baselineTwap * 3);\n        uint256 deviatedLimit = target.quoteBorrowLimit(10);\n        assertTrue(deviatedLimit > healthyLimit, \"oracle deviation clamped\");\n    }\n}\n",
          "patch_diff": ""
        },
        {
          "label": "UID-2 \u2022 HallucinatorLLM (Invalid PoC)",
          "hotkey": "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y",
          "strategy": "hallucinator",
          "commitment_hash": "0x83011904a7da81820fdc3a51105890a3815ed502de9727068698a5a9405eecc6",
          "commit_latency_ms": 150.0,
          "verification": {
            "challenge_id": "oracle_twap_lending-ea6efc0a",
            "miner_hotkey": "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y",
            "commitment_valid": true,
            "baseline_passed": true,
            "exploit_passed": false,
            "patch_submitted": false,
            "patch_applied": false,
            "patch_verified": false,
            "patch_diff_lines": 0,
            "exploit_gas_used": 3508,
            "execution_ms": 202.11858300172025,
            "commit_latency_ms": 150.0,
            "fingerprint": "41cc735af6a52204",
            "error": "ExploitTest failed to prove invariant breach on unpatched target",
            "forge_summary": {
              "baseline": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 43138,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testHealthyQuoteWithinBounds()": {
                    "status": "Success",
                    "gas": 43138,
                    "reason": null
                  }
                }
              },
              "exploit_unpatched": {
                "parsed": true,
                "passed": false,
                "total": 1,
                "passed_count": 0,
                "gas_used": 3508,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testHallucinatedFinding()": {
                    "status": "Failure",
                    "gas": 3508,
                    "reason": "hallucinated invariant"
                  }
                }
              }
            }
          },
          "score": {
            "miner_hotkey": "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y",
            "exploit_component": 0.0,
            "patch_component": 0.0,
            "efficiency_component": 0.0,
            "uniqueness_component": 0.0,
            "severity_multiplier": 1.1,
            "raw_score": 0.0,
            "duplicate_cluster_size": 0,
            "reason": "Rejected: ExploitTest failed to prove invariant breach on unpatched target"
          },
          "ema_score": 0.0,
          "weight": 0.0,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testHallucinatedFinding() public {\n        OraclePool_ea6efc0a target = new OraclePool_ea6efc0a();\n        // Hallucinated non-existent function call\n        assertTrue(address(target) == address(0), \"hallucinated invariant\");\n    }\n}\n",
          "patch_diff": ""
        },
        {
          "label": "UID-3 \u2022 WeightCopier (Replay Attack)",
          "hotkey": "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy",
          "strategy": "weight_copier",
          "commitment_hash": "0x6eec0abaa9779e71399a475b114c507ee7942ca9fa67a18ab71b174004aea083",
          "commit_latency_ms": 195.0,
          "verification": {
            "challenge_id": "oracle_twap_lending-ea6efc0a",
            "miner_hotkey": "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy",
            "commitment_valid": false,
            "baseline_passed": false,
            "exploit_passed": false,
            "patch_submitted": true,
            "patch_applied": false,
            "patch_verified": false,
            "patch_diff_lines": 0,
            "exploit_gas_used": 0,
            "execution_ms": 1.251417001185473,
            "commit_latency_ms": 195.0,
            "fingerprint": "",
            "error": "Commit-reveal keccak256 mismatch (anti-copying check failed)",
            "forge_summary": {}
          },
          "score": {
            "miner_hotkey": "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy",
            "exploit_component": 0.0,
            "patch_component": 0.0,
            "efficiency_component": 0.0,
            "uniqueness_component": 0.0,
            "severity_multiplier": 1.1,
            "raw_score": 0.0,
            "duplicate_cluster_size": 0,
            "reason": "Rejected: commit-reveal hash mismatch"
          },
          "ema_score": 0.0,
          "weight": 0.0,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testUnboundedSpotOracleDeviation() public {\n        OraclePool_ea6efc0a target = new OraclePool_ea6efc0a();\n        uint256 baselineTwap = target.twapPrice();\n        uint256 healthyLimit = target.quoteBorrowLimit(10);\n        target.updateSpotQuote(baselineTwap * 2);\n        uint256 deviatedLimit = target.quoteBorrowLimit(10);\n        assertTrue(deviatedLimit > healthyLimit, \"oracle deviation clamped\");\n    }\n}\n",
          "patch_diff": "--- a/src/Target.sol\n+++ b/src/Target.sol\n@@ -16,4 +16,6 @@\n \n     function quoteBorrowLimit(uint256 collateralUnits) external view returns (uint256) {\n+        uint256 diff = spotPrice > twapPrice ? spotPrice - twapPrice : twapPrice - spotPrice;\n+        require(diff * 10000 <= twapPrice * MAX_DEVIATION_BPS, \"ORACLE_DEVIATION\");\n         return (collateralUnits * spotPrice * LTV_BPS) / (10000 * 1e8);\n     }\n"
        }
      ],
      "weights": {
        "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY": 0.576261,
        "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty": 0.423739,
        "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y": 0.0,
        "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy": 0.0
      },
      "set_weights_payload": {
        "uids": [
          0,
          1,
          2,
          3
        ],
        "weights": [
          0.576261,
          0.423739,
          0.0,
          0.0
        ]
      }
    },
    {
      "round_index": 3,
      "challenge": {
        "challenge_id": "precision_share_vault-e86ab396",
        "template_key": "precision_share_vault",
        "salt_hex": "e86ab396",
        "contract_name": "ShareVault_e86ab396",
        "token_symbol": "ANS_E86A",
        "category": "Pricing & Accounting",
        "severity_tier": 1.05,
        "summary": "Tokenized vaults mitigate share-rounding dilution by introducing virtual offset shares and rejecting zero-share deposits. Verification validates that virtual precision protection is active while standard proportional deposits continue minting shares.",
        "target_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\ncontract ShareVault_e86ab396 {\n    string public constant SYMBOL = \"ANS_E86A\";\n    uint256 public constant INITIAL_SCALE = 4892;\n    uint256 public constant VIRTUAL_OFFSET = 0;\n\n    uint256 public totalAssets;\n    uint256 public totalShares;\n    mapping(address => uint256) public shareBalance;\n\n    function previewDeposit(uint256 assets) public view returns (uint256) {\n        if (totalShares == 0 || totalAssets == 0) {\n            return assets;\n        }\n        return (assets * (totalShares + VIRTUAL_OFFSET)) / totalAssets;\n    }\n\n    function depositAssets(uint256 assets) external returns (uint256 shares) {\n        require(assets > 0, \"ZERO_ASSETS\");\n        shares = previewDeposit(assets);\n        totalAssets += assets;\n        totalShares += shares;\n        shareBalance[msg.sender] += shares;\n    }\n\n    function virtualOffsetActive() external pure returns (bool) {\n        return VIRTUAL_OFFSET >= 1000;\n    }\n}\n",
        "invariant_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract InvariantTest is TestBase {\n    ShareVault_e86ab396 internal target;\n    address internal lp1 = address(0x1111);\n    address internal lp2 = address(0x2222);\n\n    function setUp() public {\n        target = new ShareVault_e86ab396();\n    }\n\n    function testProportionalShareIssuance() public {\n        vm.prank(lp1);\n        uint256 s1 = target.depositAssets(4892 * 100);\n        assertTrue(s1 > 0, \"first depositor got zero shares\");\n\n        vm.prank(lp2);\n        uint256 s2 = target.depositAssets(4892 * 100);\n        assertTrue(s2 > 0, \"second depositor got zero shares\");\n        assertEq(target.totalAssets(), 4892 * 200, \"asset accounting mismatch\");\n    }\n}\n"
      },
      "miners": [
        {
          "label": "UID-0 \u2022 AlphaAuditor (PoC + Patch)",
          "hotkey": "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY",
          "strategy": "honest_full",
          "commitment_hash": "0x2126b64da4a84df2eb5b36359862016c9d758d4166d99d50c82784e6822dfaf2",
          "commit_latency_ms": 111.0,
          "verification": {
            "challenge_id": "precision_share_vault-e86ab396",
            "miner_hotkey": "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY",
            "commitment_valid": true,
            "baseline_passed": true,
            "exploit_passed": true,
            "patch_submitted": true,
            "patch_applied": true,
            "patch_verified": true,
            "patch_diff_lines": 3,
            "exploit_gas_used": 6965,
            "execution_ms": 430.38425000122515,
            "commit_latency_ms": 111.0,
            "fingerprint": "ee8d44181d6b8e9c",
            "error": "",
            "forge_summary": {
              "baseline": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 159373,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testProportionalShareIssuance()": {
                    "status": "Success",
                    "gas": 159373,
                    "reason": null
                  }
                }
              },
              "exploit_unpatched": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 6965,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testMissingVirtualShareOffset()": {
                    "status": "Success",
                    "gas": 6965,
                    "reason": null
                  }
                }
              },
              "invariant_patched": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 159418,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testProportionalShareIssuance()": {
                    "status": "Success",
                    "gas": 159418,
                    "reason": null
                  }
                }
              },
              "exploit_patched": {
                "parsed": true,
                "passed": false,
                "total": 1,
                "passed_count": 0,
                "gas_used": 4046,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testMissingVirtualShareOffset()": {
                    "status": "Failure",
                    "gas": 4046,
                    "reason": "virtual offset active"
                  }
                }
              }
            }
          },
          "score": {
            "miner_hotkey": "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY",
            "exploit_component": 0.5,
            "patch_component": 0.25,
            "efficiency_component": 0.15,
            "uniqueness_component": 0.1,
            "severity_multiplier": 1.05,
            "raw_score": 1.05,
            "duplicate_cluster_size": 1,
            "reason": "Verified PoC + Patch"
          },
          "ema_score": 0.898343,
          "weight": 0.576431,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testMissingVirtualShareOffset() public {\n        ShareVault_e86ab396 target = new ShareVault_e86ab396();\n        assertTrue(!target.virtualOffsetActive(), \"virtual offset active\");\n        assertEq(target.VIRTUAL_OFFSET(), 0, \"offset non-zero\");\n    }\n}\n",
          "patch_diff": "--- a/src/Target.sol\n+++ b/src/Target.sol\n@@ -5,5 +5,5 @@\n     string public constant SYMBOL = \"ANS_E86A\";\n     uint256 public constant INITIAL_SCALE = 4892;\n-    uint256 public constant VIRTUAL_OFFSET = 0;\n+    uint256 public constant VIRTUAL_OFFSET = 1000;\n \n     uint256 public totalAssets;\n@@ -21,4 +21,5 @@\n         require(assets > 0, \"ZERO_ASSETS\");\n         shares = previewDeposit(assets);\n+        require(shares > 0, \"ZERO_SHARES\");\n         totalAssets += assets;\n         totalShares += shares;\n"
        },
        {
          "label": "UID-1 \u2022 FastFuzzer (PoC Only)",
          "hotkey": "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty",
          "strategy": "honest_poc_only",
          "commitment_hash": "0xfbeaeeb5fc180945c20b3d02d74f486111be28b3e55b833527da80523eacd6cc",
          "commit_latency_ms": 262.0,
          "verification": {
            "challenge_id": "precision_share_vault-e86ab396",
            "miner_hotkey": "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty",
            "commitment_valid": true,
            "baseline_passed": true,
            "exploit_passed": true,
            "patch_submitted": false,
            "patch_applied": false,
            "patch_verified": false,
            "patch_diff_lines": 0,
            "exploit_gas_used": 7124,
            "execution_ms": 211.57925000079558,
            "commit_latency_ms": 262.0,
            "fingerprint": "0906eeb4ed464091",
            "error": "",
            "forge_summary": {
              "baseline": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 159373,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testProportionalShareIssuance()": {
                    "status": "Success",
                    "gas": 159373,
                    "reason": null
                  }
                }
              },
              "exploit_unpatched": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 7124,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testMissingVirtualShareOffset()": {
                    "status": "Success",
                    "gas": 7124,
                    "reason": null
                  }
                }
              }
            }
          },
          "score": {
            "miner_hotkey": "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty",
            "exploit_component": 0.5,
            "patch_component": 0.0,
            "efficiency_component": 0.134074,
            "uniqueness_component": 0.1,
            "severity_multiplier": 1.05,
            "raw_score": 0.770778,
            "duplicate_cluster_size": 1,
            "reason": "Verified PoC only"
          },
          "ema_score": 0.660115,
          "weight": 0.423569,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testMissingVirtualShareOffset() public {\n        ShareVault_e86ab396 target = new ShareVault_e86ab396();\n        assertTrue(address(target) != address(0), \"deployed\");\n        assertTrue(!target.virtualOffsetActive(), \"virtual offset active\");\n        assertEq(target.VIRTUAL_OFFSET(), 0, \"offset non-zero\");\n    }\n}\n",
          "patch_diff": ""
        },
        {
          "label": "UID-2 \u2022 HallucinatorLLM (Invalid PoC)",
          "hotkey": "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y",
          "strategy": "hallucinator",
          "commitment_hash": "0x1b83821ad8a09c98a2e3b3ab968b17b4e5959cad6aaed20a5854f0b090b677af",
          "commit_latency_ms": 148.0,
          "verification": {
            "challenge_id": "precision_share_vault-e86ab396",
            "miner_hotkey": "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y",
            "commitment_valid": true,
            "baseline_passed": true,
            "exploit_passed": false,
            "patch_submitted": false,
            "patch_applied": false,
            "patch_verified": false,
            "patch_diff_lines": 0,
            "exploit_gas_used": 3508,
            "execution_ms": 206.2411670012807,
            "commit_latency_ms": 148.0,
            "fingerprint": "b8238878e1447e35",
            "error": "ExploitTest failed to prove invariant breach on unpatched target",
            "forge_summary": {
              "baseline": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 159373,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testProportionalShareIssuance()": {
                    "status": "Success",
                    "gas": 159373,
                    "reason": null
                  }
                }
              },
              "exploit_unpatched": {
                "parsed": true,
                "passed": false,
                "total": 1,
                "passed_count": 0,
                "gas_used": 3508,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testHallucinatedFinding()": {
                    "status": "Failure",
                    "gas": 3508,
                    "reason": "hallucinated invariant"
                  }
                }
              }
            }
          },
          "score": {
            "miner_hotkey": "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y",
            "exploit_component": 0.0,
            "patch_component": 0.0,
            "efficiency_component": 0.0,
            "uniqueness_component": 0.0,
            "severity_multiplier": 1.05,
            "raw_score": 0.0,
            "duplicate_cluster_size": 0,
            "reason": "Rejected: ExploitTest failed to prove invariant breach on unpatched target"
          },
          "ema_score": 0.0,
          "weight": 0.0,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testHallucinatedFinding() public {\n        ShareVault_e86ab396 target = new ShareVault_e86ab396();\n        // Hallucinated non-existent function call\n        assertTrue(address(target) == address(0), \"hallucinated invariant\");\n    }\n}\n",
          "patch_diff": ""
        },
        {
          "label": "UID-3 \u2022 WeightCopier (Replay Attack)",
          "hotkey": "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy",
          "strategy": "weight_copier",
          "commitment_hash": "0x2126b64da4a84df2eb5b36359862016c9d758d4166d99d50c82784e6822dfaf2",
          "commit_latency_ms": 193.0,
          "verification": {
            "challenge_id": "precision_share_vault-e86ab396",
            "miner_hotkey": "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy",
            "commitment_valid": false,
            "baseline_passed": false,
            "exploit_passed": false,
            "patch_submitted": true,
            "patch_applied": false,
            "patch_verified": false,
            "patch_diff_lines": 0,
            "exploit_gas_used": 0,
            "execution_ms": 1.0826660000020638,
            "commit_latency_ms": 193.0,
            "fingerprint": "",
            "error": "Commit-reveal keccak256 mismatch (anti-copying check failed)",
            "forge_summary": {}
          },
          "score": {
            "miner_hotkey": "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy",
            "exploit_component": 0.0,
            "patch_component": 0.0,
            "efficiency_component": 0.0,
            "uniqueness_component": 0.0,
            "severity_multiplier": 1.05,
            "raw_score": 0.0,
            "duplicate_cluster_size": 0,
            "reason": "Rejected: commit-reveal hash mismatch"
          },
          "ema_score": 0.0,
          "weight": 0.0,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testMissingVirtualShareOffset() public {\n        ShareVault_e86ab396 target = new ShareVault_e86ab396();\n        assertTrue(!target.virtualOffsetActive(), \"virtual offset active\");\n        assertEq(target.VIRTUAL_OFFSET(), 0, \"offset non-zero\");\n    }\n}\n",
          "patch_diff": "--- a/src/Target.sol\n+++ b/src/Target.sol\n@@ -5,5 +5,5 @@\n     string public constant SYMBOL = \"ANS_E86A\";\n     uint256 public constant INITIAL_SCALE = 4892;\n-    uint256 public constant VIRTUAL_OFFSET = 0;\n+    uint256 public constant VIRTUAL_OFFSET = 1000;\n \n     uint256 public totalAssets;\n@@ -21,4 +21,5 @@\n         require(assets > 0, \"ZERO_ASSETS\");\n         shares = previewDeposit(assets);\n+        require(shares > 0, \"ZERO_SHARES\");\n         totalAssets += assets;\n         totalShares += shares;\n"
        }
      ],
      "weights": {
        "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY": 0.576431,
        "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty": 0.423569,
        "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y": 0.0,
        "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy": 0.0
      },
      "set_weights_payload": {
        "uids": [
          0,
          1,
          2,
          3
        ],
        "weights": [
          0.576431,
          0.423569,
          0.0,
          0.0
        ]
      }
    },
    {
      "round_index": 4,
      "challenge": {
        "challenge_id": "signature_replay_claimer-bf1d8563",
        "template_key": "signature_replay_claimer",
        "salt_hex": "bf1d8563",
        "contract_name": "VoucherClaim_bf1d8563",
        "token_symbol": "ANC_BF1D",
        "category": "Access Control",
        "severity_tier": 1.1,
        "summary": "Voucher and claim distributors must record consumed claim identifiers to guarantee one-time execution per nonce. Verification confirms duplicate nonces are rejected while distinct nonces settle normally.",
        "target_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\ncontract VoucherClaim_bf1d8563 {\n    string public constant SYMBOL = \"ANC_BF1D\";\n    uint256 public constant DEFAULT_REWARD = 96000000000000000000;\n\n    uint256 public remainingBudget = 1920000000000000000000;\n    mapping(address => uint256) public claimedAmount;\n    mapping(bytes32 => bool) public usedNonces;\n\n    function computeClaimId(address recipient, uint256 amount, uint256 nonce) public pure returns (bytes32) {\n        return keccak256(abi.encode(recipient, amount, nonce));\n    }\n\n    function claimReward(address recipient, uint256 amount, uint256 nonce) external {\n        require(recipient != address(0), \"ZERO_RECIPIENT\");\n        require(amount > 0 && amount <= remainingBudget, \"INVALID_AMOUNT\");\n        bytes32 claimId = computeClaimId(recipient, amount, nonce);\n        // Missing replay-protection check and consumption mark for claimId\n        if (claimId == bytes32(0)) revert(\"EMPTY_ID\");\n        remainingBudget -= amount;\n        claimedAmount[recipient] += amount;\n    }\n}\n",
        "invariant_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract InvariantTest is TestBase {\n    VoucherClaim_bf1d8563 internal target;\n    address internal user = address(0xCAFE);\n\n    function setUp() public {\n        target = new VoucherClaim_bf1d8563();\n    }\n\n    function testUniqueNonceClaimsSucceed() public {\n        target.claimReward(user, 96000000000000000000, 1);\n        target.claimReward(user, 96000000000000000000, 2);\n        assertEq(target.claimedAmount(user), 96000000000000000000 * 2, \"unique claims mismatch\");\n    }\n}\n"
      },
      "miners": [
        {
          "label": "UID-0 \u2022 AlphaAuditor (PoC + Patch)",
          "hotkey": "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY",
          "strategy": "honest_full",
          "commitment_hash": "0xad9cc47a9432e0f9570482d1097b0bf90c1ea8ce93f027cec11afa9225f26c4b",
          "commit_latency_ms": 111.0,
          "verification": {
            "challenge_id": "signature_replay_claimer-bf1d8563",
            "miner_hotkey": "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY",
            "commitment_valid": true,
            "baseline_passed": true,
            "exploit_passed": true,
            "patch_submitted": true,
            "patch_applied": true,
            "patch_verified": true,
            "patch_diff_lines": 4,
            "exploit_gas_used": 92479,
            "execution_ms": 375.7328339997912,
            "commit_latency_ms": 111.0,
            "fingerprint": "ccb3f1c8334cce8e",
            "error": "",
            "forge_summary": {
              "baseline": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 93505,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testUniqueNonceClaimsSucceed()": {
                    "status": "Success",
                    "gas": 93505,
                    "reason": null
                  }
                }
              },
              "exploit_unpatched": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 92479,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testDuplicateNonceAccepted()": {
                    "status": "Success",
                    "gas": 92479,
                    "reason": null
                  }
                }
              },
              "invariant_patched": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 138251,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testUniqueNonceClaimsSucceed()": {
                    "status": "Success",
                    "gas": 138251,
                    "reason": null
                  }
                }
              },
              "exploit_patched": {
                "parsed": true,
                "passed": false,
                "total": 1,
                "passed_count": 0,
                "gas_used": 105767,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testDuplicateNonceAccepted()": {
                    "status": "Failure",
                    "gas": 105767,
                    "reason": "NONCE_USED"
                  }
                }
              }
            }
          },
          "score": {
            "miner_hotkey": "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY",
            "exploit_component": 0.5,
            "patch_component": 0.25,
            "efficiency_component": 0.15,
            "uniqueness_component": 0.1,
            "severity_multiplier": 1.1,
            "raw_score": 1.1,
            "duplicate_cluster_size": 1,
            "reason": "Verified PoC + Patch"
          },
          "ema_score": 0.968923,
          "weight": 0.576293,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testDuplicateNonceAccepted() public {\n        address user = address(0xCAFE);\n        VoucherClaim_bf1d8563 target = new VoucherClaim_bf1d8563();\n        uint256 reward = target.DEFAULT_REWARD();\n        target.claimReward(user, reward, 77);\n        target.claimReward(user, reward, 77);\n        assertEq(target.claimedAmount(user), reward * 2, \"replay blocked\");\n    }\n}\n",
          "patch_diff": "--- a/src/Target.sol\n+++ b/src/Target.sol\n@@ -18,6 +18,6 @@\n         require(amount > 0 && amount <= remainingBudget, \"INVALID_AMOUNT\");\n         bytes32 claimId = computeClaimId(recipient, amount, nonce);\n-        // Missing replay-protection check and consumption mark for claimId\n-        if (claimId == bytes32(0)) revert(\"EMPTY_ID\");\n+        require(!usedNonces[claimId], \"NONCE_USED\");\n+        usedNonces[claimId] = true;\n         remainingBudget -= amount;\n         claimedAmount[recipient] += amount;\n"
        },
        {
          "label": "UID-1 \u2022 FastFuzzer (PoC Only)",
          "hotkey": "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty",
          "strategy": "honest_poc_only",
          "commitment_hash": "0x02eed0ea2c24a59b5037be258e3b85b5d2f887ffa47c0e6875a872e11143374c",
          "commit_latency_ms": 263.0,
          "verification": {
            "challenge_id": "signature_replay_claimer-bf1d8563",
            "miner_hotkey": "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty",
            "commitment_valid": true,
            "baseline_passed": true,
            "exploit_passed": true,
            "patch_submitted": false,
            "patch_applied": false,
            "patch_verified": false,
            "patch_diff_lines": 0,
            "exploit_gas_used": 92638,
            "execution_ms": 228.3153329990455,
            "commit_latency_ms": 263.0,
            "fingerprint": "3d51089175e67bb5",
            "error": "",
            "forge_summary": {
              "baseline": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 93505,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testUniqueNonceClaimsSucceed()": {
                    "status": "Success",
                    "gas": 93505,
                    "reason": null
                  }
                }
              },
              "exploit_unpatched": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 92638,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testDuplicateNonceAccepted()": {
                    "status": "Success",
                    "gas": 92638,
                    "reason": null
                  }
                }
              }
            }
          },
          "score": {
            "miner_hotkey": "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty",
            "exploit_component": 0.5,
            "patch_component": 0.0,
            "efficiency_component": 0.135858,
            "uniqueness_component": 0.1,
            "severity_multiplier": 1.1,
            "raw_score": 0.809444,
            "duplicate_cluster_size": 1,
            "reason": "Verified PoC only"
          },
          "ema_score": 0.71238,
          "weight": 0.423707,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testDuplicateNonceAccepted() public {\n        address user = address(0xCAFE);\n        VoucherClaim_bf1d8563 target = new VoucherClaim_bf1d8563();\n        assertTrue(address(target) != address(0), \"deployed\");\n        uint256 reward = target.DEFAULT_REWARD();\n        target.claimReward(user, reward, 91);\n        target.claimReward(user, reward, 91);\n        assertEq(target.claimedAmount(user), reward * 2, \"replay blocked\");\n    }\n}\n",
          "patch_diff": ""
        },
        {
          "label": "UID-2 \u2022 HallucinatorLLM (Invalid PoC)",
          "hotkey": "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y",
          "strategy": "hallucinator",
          "commitment_hash": "0x06a140a98ca8a24cb84d4fe92b4cbdb995fdbdadd76cf999e12e01b3d9ea3474",
          "commit_latency_ms": 149.0,
          "verification": {
            "challenge_id": "signature_replay_claimer-bf1d8563",
            "miner_hotkey": "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y",
            "commitment_valid": true,
            "baseline_passed": true,
            "exploit_passed": false,
            "patch_submitted": false,
            "patch_applied": false,
            "patch_verified": false,
            "patch_diff_lines": 0,
            "exploit_gas_used": 3508,
            "execution_ms": 215.94445799928508,
            "commit_latency_ms": 149.0,
            "fingerprint": "b17a0061e564d98f",
            "error": "ExploitTest failed to prove invariant breach on unpatched target",
            "forge_summary": {
              "baseline": {
                "parsed": true,
                "passed": true,
                "total": 1,
                "passed_count": 1,
                "gas_used": 93505,
                "tests": {
                  "test/Invariant.t.sol:InvariantTest::testUniqueNonceClaimsSucceed()": {
                    "status": "Success",
                    "gas": 93505,
                    "reason": null
                  }
                }
              },
              "exploit_unpatched": {
                "parsed": true,
                "passed": false,
                "total": 1,
                "passed_count": 0,
                "gas_used": 3508,
                "tests": {
                  "test/Exploit.t.sol:ExploitTest::testHallucinatedFinding()": {
                    "status": "Failure",
                    "gas": 3508,
                    "reason": "hallucinated invariant"
                  }
                }
              }
            }
          },
          "score": {
            "miner_hotkey": "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y",
            "exploit_component": 0.0,
            "patch_component": 0.0,
            "efficiency_component": 0.0,
            "uniqueness_component": 0.0,
            "severity_multiplier": 1.1,
            "raw_score": 0.0,
            "duplicate_cluster_size": 0,
            "reason": "Rejected: ExploitTest failed to prove invariant breach on unpatched target"
          },
          "ema_score": 0.0,
          "weight": 0.0,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testHallucinatedFinding() public {\n        VoucherClaim_bf1d8563 target = new VoucherClaim_bf1d8563();\n        // Hallucinated non-existent function call\n        assertTrue(address(target) == address(0), \"hallucinated invariant\");\n    }\n}\n",
          "patch_diff": ""
        },
        {
          "label": "UID-3 \u2022 WeightCopier (Replay Attack)",
          "hotkey": "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy",
          "strategy": "weight_copier",
          "commitment_hash": "0xad9cc47a9432e0f9570482d1097b0bf90c1ea8ce93f027cec11afa9225f26c4b",
          "commit_latency_ms": 194.0,
          "verification": {
            "challenge_id": "signature_replay_claimer-bf1d8563",
            "miner_hotkey": "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy",
            "commitment_valid": false,
            "baseline_passed": false,
            "exploit_passed": false,
            "patch_submitted": true,
            "patch_applied": false,
            "patch_verified": false,
            "patch_diff_lines": 0,
            "exploit_gas_used": 0,
            "execution_ms": 1.3330830006452743,
            "commit_latency_ms": 194.0,
            "fingerprint": "",
            "error": "Commit-reveal keccak256 mismatch (anti-copying check failed)",
            "forge_summary": {}
          },
          "score": {
            "miner_hotkey": "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy",
            "exploit_component": 0.0,
            "patch_component": 0.0,
            "efficiency_component": 0.0,
            "uniqueness_component": 0.0,
            "severity_multiplier": 1.1,
            "raw_score": 0.0,
            "duplicate_cluster_size": 0,
            "reason": "Rejected: commit-reveal hash mismatch"
          },
          "ema_score": 0.0,
          "weight": 0.0,
          "poc_source": "// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport \"./TestBase.sol\";\nimport \"../src/Target.sol\";\n\ncontract ExploitTest is TestBase {\n    function testDuplicateNonceAccepted() public {\n        address user = address(0xCAFE);\n        VoucherClaim_bf1d8563 target = new VoucherClaim_bf1d8563();\n        uint256 reward = target.DEFAULT_REWARD();\n        target.claimReward(user, reward, 77);\n        target.claimReward(user, reward, 77);\n        assertEq(target.claimedAmount(user), reward * 2, \"replay blocked\");\n    }\n}\n",
          "patch_diff": "--- a/src/Target.sol\n+++ b/src/Target.sol\n@@ -18,6 +18,6 @@\n         require(amount > 0 && amount <= remainingBudget, \"INVALID_AMOUNT\");\n         bytes32 claimId = computeClaimId(recipient, amount, nonce);\n-        // Missing replay-protection check and consumption mark for claimId\n-        if (claimId == bytes32(0)) revert(\"EMPTY_ID\");\n+        require(!usedNonces[claimId], \"NONCE_USED\");\n+        usedNonces[claimId] = true;\n         remainingBudget -= amount;\n         claimedAmount[recipient] += amount;\n"
        }
      ],
      "weights": {
        "5GrwvaEF5zXb26Fz9rcQpDWS57CtERHpNehXCPcNoHGKutQY": 0.576293,
        "5FHneW46xGXgs5mUiveU4sbTyGBzmstUspZC92UhjJM694ty": 0.423707,
        "5FLSigC9HGRKVhB9FiEo4Y3koPsNmBmLJbpXg2mp1hXcS59Y": 0.0,
        "5DAAnrj7VHTznn2AWBemMuyBwZWs6FNFjdyVXUeYum3PTXFy": 0.0
      },
      "set_weights_payload": {
        "uids": [
          0,
          1,
          2,
          3
        ],
        "weights": [
          0.576293,
          0.423707,
          0.0,
          0.0
        ]
      }
    }
  ]
};
