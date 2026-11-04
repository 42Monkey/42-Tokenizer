// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract Monkey42 is ERC20 {
    address[] public admins;
    uint256 public threshold;
    uint256 public nonce;

    mapping(address => bool) public isAdmin;
    mapping(bytes32 => mapping(address => bool)) public approvals;
    mapping(bytes32 => uint256) public approvalCounts;
    mapping(bytes32 => bool) public executed;

    event AdminActionApproved(bytes32 indexed actionHash, address indexed admin);
    event AdminActionExecuted(bytes32 indexed actionHash);

    modifier onlyAdmin() {
        require(isAdmin[msg.sender], "Not a designated admin");
        _;
    }

    constructor(
        address[] memory _admins,
        uint256 _threshold,
        uint256 initialSupply
    ) ERC20("Monkey42", "MKY") {
        require(_admins.length == 3, "Must have exactly 3 admins");
        require(_threshold == 2, "Threshold must be 2");

        for (uint256 i = 0; i < _admins.length; i++) {
            address admin = _admins[i];
            require(admin != address(0), "Invalid admin address");
            require(!isAdmin[admin], "Duplicate admin");

            isAdmin[admin] = true;
            admins.push(admin);
        }
        threshold = _threshold;

        _mint(msg.sender, initialSupply);
    }

    function mint(address to, uint256 amount) external onlyAdmin {
        bytes32 actionHash = keccak256(abi.encodePacked("MINT", to, amount, block.chainid, nonce));

        require(!executed[actionHash], "Action already executed");

        // records approval if this admin hasn't approved the current nonce yet
        if (!approvals[actionHash][msg.sender]) {
            approvals[actionHash][msg.sender] = true;
            approvalCounts[actionHash]++;
            emit AdminActionApproved(actionHash, msg.sender);
        }

        // executes if the threshold is met
        if (approvalCounts[actionHash] >= threshold) {
            executed[actionHash] = true;
            nonce++;
            _mint(to, amount);
            emit AdminActionExecuted(actionHash);
        }
    }
}
