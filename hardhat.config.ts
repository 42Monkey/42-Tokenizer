import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-ethers";
import "solidity-coverage";
import * as dotenv from "dotenv";

dotenv.config();

const accounts: string[] = [];

if (process.env.PRIVATE_KEY_1)
  accounts.push(process.env.PRIVATE_KEY_1);

if (process.env.PRIVATE_KEY_2)
  accounts.push(process.env.PRIVATE_KEY_2);

if (process.env.PRIVATE_KEY_3)
  accounts.push(process.env.PRIVATE_KEY_3);

// fallback if only one key is provided
if (process.env.PRIVATE_KEY && accounts.length === 0) {
  accounts.push(process.env.PRIVATE_KEY);
}

const config: HardhatUserConfig = {
  solidity: "0.8.24",
  paths: {
    sources: "./code",
  },
  networks: {
    sepolia: {
      url: "https://ethereum-sepolia-rpc.publicnode.com",
      accounts: accounts.length > 0 ? accounts : undefined,
    }
  },
};

export default config;
