import { defineConfig } from "hardhat/config";
import hardhatEthers from "@nomicfoundation/hardhat-ethers";
import * as dotenv from "dotenv";

dotenv.config();

const sepoliaConfig: any = {
  type: "http",
  url: process.env.SEPOLIA_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com",
};

const accounts: string[] = [];
if (process.env.PRIVATE_KEY_1)
  accounts.push(process.env.PRIVATE_KEY_1);

if (process.env.PRIVATE_KEY_2)
  accounts.push(process.env.PRIVATE_KEY_2);

if (process.env.PRIVATE_KEY_3)
  accounts.push(process.env.PRIVATE_KEY_3);

if (process.env.PRIVATE_KEY && accounts.length === 0) {
  accounts.push(process.env.PRIVATE_KEY);
}

if (accounts.length > 0) {
  sepoliaConfig.accounts = accounts;
}

export default defineConfig({
  plugins: [hardhatEthers],
  solidity: "0.8.24",
  paths: {
    sources: "./code",
  },
  networks: {
    sepolia: sepoliaConfig,
  },
  etherscan: {
    apiKey: process.env.ETHERSCAN_API_KEY || "",
  },
} as any);
