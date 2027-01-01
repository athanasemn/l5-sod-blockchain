
# Blockchain-Based Academic Certificate Verification System

## Project Overview

This project demonstrates how blockchain technology and smart contracts can be used to verify academic certificates.

The system allows an administrator to register certificates using a certificate ID, document hash, and fictional student reference. It also allows users to verify certificates by comparing submitted document hashes with registered hashes.

## Project Objectives

- Understand blockchain fundamentals.
- Learn Solidity smart contract development.
- Register academic certificates securely.
- Verify certificates using document hashes.
- Prevent duplicate certificate registration.
- Restrict certificate registration to the administrator.

## Technologies Used

- Solidity 0.8.24
- Hardhat
- JavaScript
- Node.js
- Visual Studio Code
- Git and GitHub
- Remix IDE

## Project Structure

```text
l5-sod-blockchain/
│
├── contracts/
│   └── CertificateVerification.sol
│
├── test/
│   └── CertificateVerification.js
│
├── report/
│   ├── technical-report.md
│   └── test-results.md
│
├── screenshots/
│
├── hardhat.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Smart Contract Features

1. Register a new academic certificate.
2. Store certificate information using a mapping.
3. Prevent duplicate certificate registration.
4. Verify document hashes.
5. Return true for a matching hash.
6. Return false for an incorrect or unknown certificate.
7. Restrict registration to the administrator.
8. Emit an event after successful registration.

## Installation

Make sure Node.js and npm are installed.

Clone the repository:

```bash
git clone https://github.com/athanasemn/l5-sod-blockchain.git
```

Enter the project folder:

```bash
cd l5-sod-blockchain
```

Install dependencies:

```bash
npm install
```

## Compile the Smart Contract

```bash
npx hardhat compile
```

## Run Automated Tests

```bash
npx hardhat test
```

## Test Results

Six automated tests passed successfully.

| Test | Result |
|---|---|
| Certificate registration | PASS |
| Correct hash verification | PASS |
| Modified hash verification | PASS |
| Duplicate registration prevention | PASS |
| Unknown certificate verification | PASS |
| Administrator access restriction | PASS |

## Testing Environment

Automated tests were performed using Hardhat's local testing environment.

Remix VM deployment and testing evidence will be included in the screenshots folder after completion.

## Security and Ethics

- Only fictional student information is used.
- Registration is restricted to the administrator.
- Duplicate certificate IDs are rejected.
- No real cryptocurrency or paid blockchain services are required.
- Personal student information should not be unnecessarily exposed.

## Author

**Student:** Niyogisubizo Maniragaba Athanase

**Class:** L5 SOD

**Project:** Project Three – Blockchain-Based Academic Certificate Verification System

## License

This project was developed for educational purposes.
