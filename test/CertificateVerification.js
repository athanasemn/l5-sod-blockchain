
const { expect } = require("chai");
const { ethers } = require("hardhat");
const crypto = require("crypto");

describe("CertificateVerification", function () {
  let contract;
  let admin;
  let otherUser;

  // Fictional certificate information.
  const certificateId = "CERT-2026-0001";
  const studentReference = "STU-2026-0001";

  // Generate SHA-256 document hashes.
  const documentHash =
    "0x" +
    crypto
      .createHash("sha256")
      .update("FICTIONAL CERTIFICATE 0001")
      .digest("hex");

  const modifiedHash =
    "0x" +
    crypto
      .createHash("sha256")
      .update("MODIFIED CERTIFICATE 0001")
      .digest("hex");

  // Deploy a fresh contract before every test.
  beforeEach(async function () {
    [admin, otherUser] = await ethers.getSigners();

    const Factory = await ethers.getContractFactory(
      "CertificateVerification"
    );

    contract = await Factory.deploy();
    await contract.waitForDeployment();
  });

  // Test 1: Register a certificate and check its event.
  it("registers a certificate and emits an event", async function () {
    await expect(
      contract.registerCertificate(
        certificateId,
        documentHash,
        studentReference
      )
    )
      .to.emit(contract, "CertificateRegistered")
      .withArgs(certificateId, studentReference, documentHash);
  });

  // Test 2: Verify the correct document hash.
  it("verifies a correct document hash", async function () {
    await contract.registerCertificate(
      certificateId,
      documentHash,
      studentReference
    );

    const result = await contract.verifyCertificate(
      certificateId,
      documentHash
    );

    expect(result).to.equal(true);
  });

  // Test 3: Reject a modified document hash.
  it("rejects a modified document hash", async function () {
    await contract.registerCertificate(
      certificateId,
      documentHash,
      studentReference
    );

    const result = await contract.verifyCertificate(
      certificateId,
      modifiedHash
    );

    expect(result).to.equal(false);
  });

  // Test 4: Prevent duplicate certificate registration.
  it("rejects duplicate certificate registration", async function () {
    await contract.registerCertificate(
      certificateId,
      documentHash,
      studentReference
    );

    await expect(
      contract.registerCertificate(
        certificateId,
        documentHash,
        studentReference
      )
    ).to.be.revertedWith("Certificate already registered");
  });

  // Test 5: Return false for an unknown certificate.
  it("returns false for an unknown certificate", async function () {
    const result = await contract.verifyCertificate(
      "UNKNOWN-001",
      documentHash
    );

    expect(result).to.equal(false);
  });

  // Test 6: Only the administrator can register certificates.
  it("prevents another account from registering certificates", async function () {
    await expect(
      contract.connect(otherUser).registerCertificate(
        certificateId,
        documentHash,
        studentReference
      )
    ).to.be.revertedWith("Only admin can register");
  });
});
