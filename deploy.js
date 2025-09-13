import { ethers } from "hardhat";

async function main() {
    const ERA20USD = await ethers.getContractFactory("ERA20USD");
    const token = await ERA20USD.deploy();
    await token.deployed();
    console.log("ERA20USD deployed at:", token.address);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});