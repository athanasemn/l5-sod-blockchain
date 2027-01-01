
# Certificate Verification – Test Results

**Project:** Blockchain-Based Academic Certificate Verification System

**Testing tool:** Hardhat Local Network

| No. | Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| 1 | Register a new certificate | Certificate registered and event emitted | Passed | PASS |
| 2 | Verify correct document hash | Returns true | true | PASS |
| 3 | Verify modified document hash | Returns false | false | PASS |
| 4 | Register duplicate certificate ID | Transaction rejected | Reverted with duplicate message | PASS |
| 5 | Verify unknown certificate ID | Returns false | false | PASS |
| 6 | Register using another account | Transaction rejected | Reverted with admin message | PASS |

## Testing Summary

All six automated tests passed successfully.

The tests confirmed that the system can register certificates, verify document hashes, reject modified documents, prevent duplicate registration, and restrict registration to the administrator.

**Note:** These results were obtained using Hardhat's local testing environment. Remix VM testing and its required screenshots will be completed separately.
