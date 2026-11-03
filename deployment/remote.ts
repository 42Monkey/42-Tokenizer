import { network } from "hardhat";

async function main() {
  const { ethers } = await network.create();

  const contractAddress = "0xeCf7123e971628d1d89Ce81E239943C5EEFEeF31";

  console.log("Connecting to Monkey42 at:", contractAddress);
  const Monkey42 = await ethers.getContractFactory("Monkey42");
  const token = Monkey42.attach(contractAddress);

  // Read basic ERC20 info
  const name = await token.name();
  const symbol = await token.symbol();
  const decimals = await token.decimals();
  const totalSupply = await token.totalSupply();

  console.log(`\n  Name:          ${name}`);
  console.log(`  Symbol:        ${symbol}`);
  console.log(`  Decimals:      ${decimals}`);
  console.log(`  Total Supply:  ${ethers.formatUnits(totalSupply, decimals)} ${symbol}`);

  // check deployer balance
  const [deployer] = await ethers.getSigners();
  const balance = await token.balanceOf(deployer.address);
  console.log(`\n  Deployer Balance (${deployer.address}): ${ethers.formatUnits(balance, decimals)} ${symbol}`);

  // checks multisig threshold
  try {
    const threshold = await token.threshold();
    console.log(`\n  Multisig Threshold: ${threshold}\n`);
  } catch (err) {
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
