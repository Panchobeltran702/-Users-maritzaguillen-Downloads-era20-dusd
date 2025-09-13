import express from "express";
import { ethers } from "ethers";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
const contract = new ethers.Contract(process.env.CONTRACT_ADDRESS, [
    "function mint(address to, uint256 amount) external",
    "function burn(address from, uint256 amount) external"
], wallet);

app.post("/mint", async (req, res) => {
    const { address, amount } = req.body;
    try {
        const tx = await contract.mint(address, ethers.parseUnits(amount.toString(), 18));
        await tx.wait();
        res.send({ success: true, txHash: tx.hash });
    } catch (e) {
        res.status(500).send({ success: false, error: e.message });
    }
});

app.post("/burn", async (req, res) => {
    const { address, amount } = req.body;
    try {
        const tx = await contract.burn(address, ethers.parseUnits(amount.toString(), 18));
        await tx.wait();
        res.send({ success: true, txHash: tx.hash });
    } catch (e) {
        res.status(500).send({ success: false, error: e.message });
    }
});

app.listen(3000, () => console.log("Backend running on port 3000"));