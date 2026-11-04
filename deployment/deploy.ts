import hre from "hardhat";
const ethers = (hre as any).ethers;
const network = (hre as any).network;

async function main() {
    const signers = await ethers.getSigners();
    if (signers.length < 3) {
        throw new Error("Deployment requires at least 3 distinct signers in your .env");
    }

    const deployer = signers[0];

    console.log("Monkey42 Deployment");
    console.log("  Network:\t", network.name);
    console.log("  Deployer:\t", deployer.address);

    const ownerAddresses = [
        deployer.address,
        signers[1].address,
        signers[2].address
    ];
    const threshold = 2;

    console.log("  Owners:\t", ownerAddresses.join(", "));
    console.log("  Threshold:\t", `${threshold} of ${ownerAddresses.length}`);

    const initialSupply = ethers.parseEther("42000000");
    console.log("  Supply:\t", "42,000,000 MKY");

    console.log("\nSubmitting deployment transaction...");
    const monkey42 = await ethers.deployContract("Monkey42", [
        ownerAddresses,
        threshold,
        initialSupply
    ]);

    const transaction = monkey42.deploymentTransaction();
    if (transaction) {
        console.log("  Transaction Hash:\t", transaction.hash);
    }

    console.log("\nWaiting for block confirmations...");
    await monkey42.waitForDeployment();

    const address = await monkey42.getAddress();
    console.log("\n✅ Deployment Completed");
    console.log("  Contract:\t", address);
    if (address) {
        console.log("  Explorer:\t", `https://sepolia.etherscan.io/address/${address}\n`);
        console.log("  Update contractAddress in remote.ts")
    }
}

main().catch((error) => {
    console.error("\nDeployment failed:", error);
    process.exitCode = 1;
});
