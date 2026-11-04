import hre from "hardhat";
const ethers = (hre as any).ethers;
const network = (hre as any).network;

async function main() {
  const contractAddress = "0xE6bb409C9290883DfbD2B85280c1051AEB379b50";

  console.log("Connecting to Monkey42 at:", contractAddress);

  const token = await ethers.getContractAt("Monkey42", contractAddress);

  const address = await token.getAddress();
  if (address) {
    console.log("\n  Explorer:\t", `https://sepolia.etherscan.io/address/${address}\n`);
  }

  // reads basic ERC20 info
  const name = await token.name();
  const symbol = await token.symbol();
  const decimals = await token.decimals();
  const totalSupply = await token.totalSupply();

  console.log(`  Name:          ${name}`);
  console.log(`  Symbol:        ${symbol}`);
  console.log(`  Decimals:      ${decimals}`);
  console.log(`  Total Supply:  ${ethers.formatUnits(totalSupply, decimals)} ${symbol}`);

  // checks deployer balance
  const signers = await ethers.getSigners();
  if (signers.length > 0 && signers[0]) {
      const deployer = signers[0];
      const balance = await token.balanceOf(deployer.address);
      console.log(`\n  Deployer Balance (${deployer.address}): ${ethers.formatUnits(balance, decimals)} ${symbol}`);
  } else {
      console.log(`\n  no private key configured in .env`);
  }

  // Lists multisig admins
  console.log("\n  Multisig Admins");
  for (let i = 0; i < 3; i++) {
      const adminAddr = await token.admins(i);
      console.log(`  Admin ${i + 1}:\t ${adminAddr}`);
  }

  // Checks multisig threshold
  try {
    const threshold = await token.threshold();
    console.log(`\n  Multisig Threshold: ${threshold}\n`);
  } catch (err) {
    console.error("  Could not fetch threshold:", err);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
