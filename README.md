# 42 Advanced Core - Tokenizer

## Description

`Monkey42` (`MKY`) is an ERC20 token built with Hardhat and Solidity.

It includes a simple 2-of-3 multisig system so that creating new tokens requires approval from multiple admins.

## Commands

```bash
# Install dependencies
npm install

# Compile smart contract
npx hardhat compile

# Local deployment
npx hardhat run deployment/local.ts

# Network deployment
npx hardhat run deployment/deploy.ts --network sepolia

# Remote contract verification (after network deployment)
npx hardhat run deployment/remote.ts --network sepolia
```

## Web3 101

### What's `Ethereum`?

- It is a decentralized, open-source blockchain network.
- It was designed to be programmable, allowing developers to build and run decentralized apps, smart contracts and digital assets without a central authority or corporate server.

### What's `Hardhat`? Why?

- It is a development environment and framework for building, testing, compiling and deploying Ethereum smart contracts.
- It was chosen for its TypeScript integration, powerful local network simulation and test runner.
- [Choosing the right ethereum development tool (MetaMask)](https://metamask.com/news/hardhat-vs-foundry-choosing-the-right-ethereum-development-tool)

### What's `ERC-20`?

- It is the standard used for fungible tokens on the `Ethereum` blockchain.
- It standardizes rules like `transfer`, `transferFrom`, `approve`, `allowance`, `balanceOf` and `totalSupply`.
- I chose OpenZeppelin as it is the gold standard for secure smart contract development in production. Easier than writing a custom one from scratch.

### What's a `fungible token`?

- It means that one token is exactly equal in value and type to another token (similar to fiat currency (EURO, THAI BATH...)), meaning they are mutually interchangeable. `1 MKY` = `1 MKY`.

### What's a `smart contract`?

- It is a self-executing program stored on the blockchain that automatically runs when pre-conditions are met. Once deployed, its code is immutable and transparent.
- It removes intermediaries, executing transactions, minting rules, and access permissions strictly according to its programmed logic.

### What's a `multisig`? (Bonus)

- It is a security mechanism that requires more than one private key to authorize a blockchain transaction.
- Instead of a single owner holding everything, the contract implements a lean 2-of-3 multisig proposal flow. An admin proposes a mint, and a different admin must approve it before the tokens are actually created and assigned.

### What's `minting`?

- It is the process of generating new tokens and introducing them into circulation, increasing the total token supply.
- In standard `ERC20` tokens, minting is typically unrestricted or tied to a single owner. For `Monkey42`, minting is guarded by our `multisig` system, requiring approval from multiple admins before new tokens can be created.

---

```typescript
// Multisig snippet
pragma solidity 0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract Monkey42 is ERC20 {
    address[] public admins;
    uint256 public threshold;
    // ... multisig mapping and proposal logic ...

    constructor(
        address[] memory ownerAddresses,
        uint256 requiredThreshold,
        uint256 initialSupply
    ) ERC20("Monkey42", "MKY") {
        // ... initialization logic ...
        _mint(msg.sender, initialSupply);
    }
}
```

- [Sepolia PoW Faucet](https://sepolia-faucet.pk910.de/#/)
- [Google Cloud Web3 Faucet](https://cloud.google.com/application/web3/faucet/ethereum/sepolia)
- [OpenZeppelin Docs - ERC-20](https://docs.openzeppelin.com/contracts/5.x/erc20)
