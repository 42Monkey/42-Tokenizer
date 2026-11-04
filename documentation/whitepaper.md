# Monkey42 (MKY) - Technical Whitepaper

## Introduction

- **NodeJS (22) + TypeScript** for deployment scripts, running tests with type-safety, and managing development dependencies.
- **Solidity (0.8.24)** chosen for its built-in safety features and modern EVM compatibility.
- **Hardhat** as the development framework for compiling, testing, and deploying contracts locally and on-chain.
- **Ethereum Sepolia Testnet** as the public test network used to host the live contract safely and for free.

Solidity and Hardhat were mainly chosen because of their TypeScript native integration.

## Smart Contract

The `Monkey42` (`MKY`) smart contract is an `ERC-20` token built using OpenZeppelin standards and Solidity `0.8.24`.

It features a custom governance layer with a multi-signature validation for all future token issuance.

- **Name :** `Monkey42`
- **Ticker :** `MKY`
- **Standard :** ERC-20 (OpenZeppelin)
- **Compiler Version :** Solidity `^0.8.24`
- **Initial Supply :** 42,000,000 MKY minted directly to the deployer upon initialization.

## Multisig

- **Proposal :** an authorized admin calls `mint(address to, uint256 amount)` to suggest creating new tokens.
- **Approval :** another authorized admin calls the same function to agree with the requests.
- **State Tracking :** uses mapping lists `approvals` to track who voted, and flag `executed` to make sure actions only happens once.
- **Execution :** when the required number of approvals (`2 of 3`) is reached, tokens are minted in that same transaction

## Minting

- **Initial Deployment :** 42,000,000 MKY are created right away in the constructor and sent to the deployer.
- **Post-Deployment :** any new tokens can only be created by going through the multi-sig process.

## Security

- **Admin :** using `onlyAdmin` modifier so only registered addresses can call sensitive functions (`mint()`)
- **Zero Address :** the constructor loops through incoming admin addresses and check that none of them are set to `0x00...0`.
- **keccak256 :** is a hash function, converts data of any size to a permanent 256-bit unique ID. Preventing tampering and reuse.
- **Duplicate :** checks during initialization to ensure no admin address is added twice to the multisig.
- **Threshold :** number of required approval count (`3`).

## Deployment

- **Local :** deploys the contract to a temp local Hardhat network for testing and debugging.
- **Network :** deploys the contract live to the Sepolia testnet to validate real-world blockchain validation.
- **Remote :**  queries the live Sepolia contract state to check token details, balances and configuration.

## Files

- [Monkey42.sol](../code/Monkey42.sol) - Smart Contract
- [deploy.ts](../deployment/deploy.ts) - script to deploy the contract live to the Sepolia testnet
- [local.ts](../deployment/local.ts) - script to deploy and test the contract on a temp hardhat local network
- [remote.ts](../deployment/remote.ts) - script to validate the live Sepolia contract, reads state, token info, deployer/admin addresses and balances.
- [whitepaper.md](./whitepaper.md) - technical documentation
