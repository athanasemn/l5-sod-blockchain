
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract CertificateVerification {

    struct Certificate {
        bytes32 documentHash;
        string studentReference;
        bool exists;
    }

    mapping(string => Certificate) private certificates;

    address public admin;

    event CertificateRegistered(
        string certificateId,
        string studentReference,
        bytes32 documentHash
    );

    constructor() {
        admin = msg.sender;
    }

    function registerCertificate(
        string memory certificateId,
        bytes32 documentHash,
        string memory studentReference
    ) public {
        require(msg.sender == admin, "Only admin can register");
        require(bytes(certificateId).length > 0, "Certificate ID is empty");
        require(!certificates[certificateId].exists, "Certificate already registered");
        require(bytes(studentReference).length > 0, "Student reference is empty");

        certificates[certificateId] = Certificate({
            documentHash: documentHash,
            studentReference: studentReference,
            exists: true
        });

        emit CertificateRegistered(
            certificateId,
            studentReference,
            documentHash
        );
    }

    function verifyCertificate(
        string memory certificateId,
        bytes32 submittedHash
    ) public view returns (bool) {
        if (!certificates[certificateId].exists) {
            return false;
        }

        return certificates[certificateId].documentHash == submittedHash;
    }

    function getCertificate(
        string memory certificateId
    ) public view returns (
        bytes32 documentHash,
        string memory studentReference,
        bool exists
    ) {
        Certificate memory certificate = certificates[certificateId];

        return (
            certificate.documentHash,
            certificate.studentReference,
            certificate.exists
        );
    }
}
