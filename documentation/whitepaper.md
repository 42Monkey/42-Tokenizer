# Monkey42 (MKY) - Technical Whitepaper

## Introduction

- **NodeJS (22) + TypeScript** for deployment scripts, running tests with type-safety, and managing development dependencies.
- **Solidity (0.8.24)** chosen for its built-in safety features and modern EVM compatibility.
- **Hardhat** as the development framework for compiling, testing, and deploying contracts locally and on-chain.
- **Ethereum Sepolia Testnet** as the public test network used to host the live contract safely and for free.

Solidaity and Hardhat were mainly chosen because of their TypeScript native integration.

## Smart Contract

- **Name:** `Monkey42`
- **Ticker:** `MKY`
- **Initial Supply:** 42,000,000 tokens minted on deployment.
- **ERC-20:** Standard interface for balances, transfers, and allowances via OpenZeppelin.

## Multisig

1. **Proposal** by an authorized admin calling `mint()` with the target address and amount. The contract generates a unique action hash based on the parameters and chain ID.
2. **Approval** by a second authorized admin calling the same `mint()` function. The contract records their approval and increments the approval counter.
3. **Execution** once the 2-of-3 threshold is met, the contract executes the minting action instantly, updates the token supply, and emits execution events.

## Deployment

- **Tools:** Deployed using custom TypeScript Hardhat scripts (`deployment/deploy.ts`) for clean, automated, and script-driven deployment logs (in Terminal).
- **Security:** Private keys and credentials are isolated in `.env` and excluded via `.gitignore`.
