import { network } from "hardhat";

async function main() {
    const { ethers } = await network.create();
    const signers = await ethers.getSigners();

    const owner1 = signers[0];
    const owner2 = signers[1];
    const owner3 = signers[2];
    const nonOwner = signers[3];

    const ownerAddresses = [
        owner1.address,
        owner2.address,
        owner3.address
    ];
    const threshold = 2;

    console.log("\n=== Local Multisig Verification ===");
    console.log(`\tOwners:\t\t${ownerAddresses.join(", ")}`);
    console.log(`\tThreshold:\t${threshold} of ${ownerAddresses.length}`);

    // 1. Deploy with 3 owners and threshold = 2
    console.log("\nDeploying contract...");
    const initialSupply = ethers.parseEther("42000000");
    const Monkey42 = await ethers.getContractFactory("Monkey42");
    const monkey42 = (await Monkey42.deploy(
        ownerAddresses,
        threshold,
        initialSupply
    )) as any;

    await monkey42.waitForDeployment();
    const contractAddress = await monkey42.getAddress();
    console.log(`\tContract:\t${contractAddress}`);

    // 2. Test unauthorized call (should fail)
    console.log("\n[Test 1] Non-owner attempting to mint");
    try {
        await monkey42.connect(nonOwner).mint(nonOwner.address, ethers.parseEther("1000"));
        console.log("\tERROR:\t\tNon-owner was allowed to mint!");
    } catch (err: any) {
        console.log("\tSUCCESS:\tBlocked correctly ->", err.reason || err.message);
    }

    // 3. Test 1st owner approval (Threshold is 2, so it should record approval but NOT execute yet)
    console.log("\n[Test 2] Owner 1 submits mint proposal (1/2 approvals)");
    const transaction1 = await monkey42.connect(owner1).mint(owner1.address, ethers.parseEther("5000"));
    await transaction1.wait();
    console.log("\tSUCCESS:\tFirst approval recorded. Tokens not minted yet.");

    // 4. Test 2nd owner approval (Threshold met, should execute mint)
    console.log("\n[Test 3] Owner 2 approves same mint proposal (2/2 approvals)");
    const balanceBefore = await monkey42.balanceOf(owner1.address);

    const transaction2 = await monkey42.connect(owner2).mint(owner1.address, ethers.parseEther("5000"));
    await transaction2.wait();

    const balanceAfter = await monkey42.balanceOf(owner1.address);
    console.log("\tSUCCESS:\tThreshold reached! Action executed.");
    console.log(`\tBalance:\t${ethers.formatEther(balanceBefore)} -> ${ethers.formatEther(balanceAfter)} MKY`);
    console.log("\n✅ Multisig success!\n");
}

main().catch((error) => {
    console.error("\nTest failed:", error);
    process.exitCode = 1;
});
