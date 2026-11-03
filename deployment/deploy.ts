// import { network } from "hardhat";

// async function main() {
// 	const { ethers, networkName } = await network.create();

// 	const [deployer] = await ethers.getSigners();
//   console.log("Monkey42 Deployment")
// 	console.log("  Network:\t", networkName);
// 	console.log("  Deployer:\t", deployer.address);

// 	const initialSupply = ethers.parseEther("42000000");
// 	console.log("  Supply:\t", "42,000,000 MKY");

// 	console.log("\nSubmitting deployment transaction...");
// 	const monkey42 = await ethers.deployContract("Monkey42", [initialSupply]);

// 	const transaction = monkey42.deploymentTransaction();
// 	if (transaction) {
// 		console.log("  transaction Hash:\t", transaction.hash);
// 	}

// 	console.log("\nWaiting for block confirmations...");
// 	await monkey42.waitForDeployment();

// 	const address = await monkey42.getAddress();
// 	console.log("\n ✅ Deployment Completed");
// 	console.log("  Contract:\t", address);
// 	if (transaction) {
// 		console.log("  Explorer:\t", `https://sepolia.etherscan.io/address/${address}\n`);
// 	}
// }

// main().catch((error) => {
// 	console.error("\nDeployment failed:", error);
// 	process.exitCode = 1;
// });

import { network } from "hardhat";

async function main() {
	const { ethers, networkName } = await network.create();

	const signers = await ethers.getSigners();
	const deployer = signers[0];

	console.log("Monkey42 Deployment")
	console.log("  Network:\t", networkName);
	console.log("  Deployer:\t", deployer.address);

	// Define 3 owners with a 2-of-3 threshold requirement
	// (For live Sepolia deployment, substitute secondary addresses as needed)
	const ownerAddresses = [
		deployer.address,
		signers[1] ? signers[1].address : deployer.address,
		signers[2] ? signers[2].address : deployer.address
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
	}
}

main().catch((error) => {
	console.error("\nDeployment failed:", error);
	process.exitCode = 1;
});
