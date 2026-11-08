# 42 Advanced Core - Tokenizer

<p align="center">
  <img src="https://violet-recent-capybara-836.mypinata.cloud/ipfs/bafybeibk7xmruezmhfpww5ybgjcorh4nvwjpzt6xyjpvmmixwlg37uqmoy" alt="Monkey42 Token Icon" width="500" />
</p>


## Description

Tokenizer is an ERC-20 fungible token built for the 42 Advanced Core curriculum.

It follows the OpenZeppelin standard for asset tokenization, features 2-of-3 ownership logic, and includes TypeScript scripts for compiling, testing, and deploying both locally and on-chain.

## Project Structure

```
Tokenizer/
├── code/
│   └── Monkey42.sol         # ERC-20 smart contract
├── deployment/
│   ├── deploy.ts            # script for deployment
│   ├── local.ts             # script for local network deployment/testing
│   └── remote.ts            # script for testnet/mainnet deployment
├── documentation/
│   └── whitepaper.md        # technical architecture, design choices
├── hardhat.config.ts        # Hardhat network configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Project dependencies and npm script shortcuts
├── .env.example
└── .gitignore
```

## Execution
```bash
PRIVATE_KEY_1="your_wallet_private_key_1"
PRIVATE_KEY_2="your_wallet_private_key_2"
PRIVATE_KEY_2="your_wallet_private_key_3"
```

```bash
# Install dependencies
npm install

# Compile the smart contract
npm run compile

# Local deployment and testing
npm run local

# Deploy to Sepolia testnet
npm run deploy

# Query live Sepolia contract state
npm run remote
```

## Choices

- **NodeJS (22) + TypeScript** for deployment scripts, running tests with type-safety, and managing development dependencies.
- **Solidity (0.8.24)** chosen for its built-in safety features and modern EVM compatibility.
- **Hardhat** as the development framework for compiling, testing, and deploying contracts locally and on-chain.
- **Ethereum Sepolia Testnet** as the public test network used to host the live contract safely and for free.

---

## Documentation

- [Technical Whitepaper](./documentation/whitepaper.md)
