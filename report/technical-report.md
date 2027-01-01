
# Blockchain-Based Academic Certificate Verification System

**Student:** Niyogisubizo Maniragaba Athanase  
**Class:** L5 SOD  
**Project:** Project Three – Blockchain-Based Academic Certificate Verification System  
**Programming Language:** Solidity  
**Testing Tool:** Hardhat  
**Date:** January 2027

---

## 1. Introduction

The Blockchain-Based Academic Certificate Verification System is a project designed to demonstrate how blockchain technology can help verify academic certificates.

The system allows an administrator to register a certificate using its certificate ID, document hash, and fictional student reference. A person can then submit a document hash to check whether it matches the registered certificate.

The main objective is to reduce certificate forgery and make certificate verification more reliable.

## 2. Task 1: Blockchain Fundamentals

### 2.1 What is blockchain?

Blockchain is a digital record-keeping technology that stores information in connected blocks. Information recorded on a blockchain is difficult to change without detection.

### 2.2 What is a block and a transaction?

A block is a collection of recorded information in a blockchain. A transaction is an action or operation recorded on the blockchain, such as registering a certificate.

### 2.3 What is hashing?

Hashing is the process of converting information into a fixed-length digital value. It helps verify documents because changing the original document produces a different hash.

### 2.4 What does decentralization mean?

Decentralization means that control is distributed among multiple computers or participants instead of depending on only one central authority.

### 2.5 What is a distributed ledger?

A distributed ledger is a digital record shared and maintained by multiple computers in a network.

### 2.6 What is a smart contract?

A smart contract is a program stored on a blockchain that executes instructions when specified conditions are met.

### 2.7 Difference between public and private blockchain

A public blockchain is generally open for anyone to participate in. A private blockchain restricts participation to approved users or organizations.

### 2.8 Applications of blockchain in education

1. Verifying academic certificates and qualifications.
2. Keeping records of academic achievements and educational credentials.

## 3. Task 2: Solidity Basics

### 3.1 What is Solidity?

Solidity is a programming language used to create smart contracts that run on blockchain platforms such as Ethereum.

### 3.2 Variables

Variables store information used by a smart contract. State variables are stored on the blockchain, while local variables are used temporarily inside functions.

### 3.3 Data types

The project uses several Solidity data types:

- `string`: Stores text such as certificate IDs.
- `bytes32`: Stores the document hash.
- `bool`: Stores true or false values.
- `address`: Stores an account address.
- `struct`: Groups related certificate information.
- `mapping`: Connects certificate IDs to certificate records.

### 3.4 Functions

Functions perform operations in a smart contract. The project uses functions to register certificates, verify documents, and retrieve certificate information.

A `view` function reads stored information without changing the blockchain state.

### 3.5 Constructor

A constructor runs once when the smart contract is deployed. In this project, it identifies the administrator who deploys the contract.

### 3.6 Mapping

A mapping stores information using key-value relationships. This project uses certificate IDs as keys to access certificate records.

### 3.7 Events

Events record important activities performed by a smart contract. The project emits a `CertificateRegistered` event when a certificate is successfully registered.

### 3.8 Require statement

The `require` statement checks whether a condition is true. If the condition is false, the transaction is rejected.

The project uses it to prevent duplicate registrations and restrict registration to the administrator.

### 3.9 Deployment

Deployment means putting a compiled smart contract onto a blockchain network. For this assignment, Remix VM provides a simulated blockchain environment for testing without real cryptocurrency.

## 4. System Design and Implementation

The project uses a Solidity smart contract named `CertificateVerification`.

The contract contains:

- A `Certificate` structure for storing certificate information.
- A mapping for connecting certificate IDs to records.
- An administrator address.
- An event for successful certificate registration.
- A registration function.
- A verification function.
- A function for retrieving certificate information.

### 4.1 How the system works

1. The administrator deploys the smart contract.
2. The administrator registers a fictional certificate.
3. The system stores its certificate ID, document hash, and student reference.
4. A verifier submits the certificate ID and document hash.
5. The system compares the submitted hash with the stored hash.
6. The system returns `true` when the hashes match and `false` when they do not.

### 4.2 Tools and technologies

| Tool | Purpose |
|---|---|
| Solidity | Writing the smart contract |
| Hardhat | Compiling and testing the contract locally |
| Node.js | Running the JavaScript testing environment |
| Visual Studio Code | Editing project files |
| Git and GitHub | Version control and project submission |
| Remix IDE | Required simulated blockchain deployment and testing |

## 5. Testing and Results

The contract was compiled successfully using Solidity version 0.8.24.

Six automated tests were executed using Hardhat.

| No. | Test | Expected Result | Actual Result |
|---|---|---|---|
| 1 | Register certificate | Event emitted | Passed |
| 2 | Verify correct hash | true | Passed |
| 3 | Verify modified hash | false | Passed |
| 4 | Register duplicate ID | Rejected | Passed |
| 5 | Verify unknown certificate | false | Passed |
| 6 | Register from another account | Rejected | Passed |

**Testing summary:** Six tests passed successfully.

The automated tests demonstrate that the contract performs the expected operations and applies the required registration restrictions.

**Remix VM testing:** To be completed and documented with the seven screenshots required by the assignment.

## 6. Security, Limitations and Ethical Considerations

The project uses an administrator restriction to prevent unauthorized accounts from registering certificates.

It also prevents duplicate certificate IDs and compares document hashes to detect changes.

However, the current project is a prototype. It does not connect to a real school database, and the fictional student references are used only for demonstration.

The project should not store unnecessary personal student information on a public blockchain. Real educational systems would also need proper access control, privacy protection, and institutional approval.

## 7. Conclusion

The project demonstrates how blockchain and smart contracts can support academic certificate verification.

The Solidity contract successfully implements certificate registration, hash verification, duplicate prevention, and administrator restrictions.

The six local automated tests passed successfully. The next stage is completing the required Remix VM deployment and screenshot evidence.

## 8. References

1. Solidity Documentation – https://docs.soliditylang.org/
2. Hardhat Documentation – https://hardhat.org/docs
3. Ethereum Documentation – https://ethereum.org/developers/docs/
4. Remix IDE – https://remix.ethereum.org/
5. OpenZeppelin Contracts Documentation – https://docs.openzeppelin.com/contracts/
