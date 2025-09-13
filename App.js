import React, { useState } from "react";
import { ethers } from "ethers";

const CONTRACT_ADDRESS = "YOUR_ERA20_CONTRACT_ADDRESS";
const ABI = [
    "function balanceOf(address) view returns (uint256)",
    "function transfer(address to, uint256 amount)"
];

function App() {
    const [balance, setBalance] = useState(0);

    async function checkBalance() {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
        const bal = await contract.balanceOf(address);
        setBalance(ethers.formatUnits(bal, 18));
    }

    async function sendTokens(to, amount) {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
        const tx = await contract.transfer(to, ethers.parseUnits(amount, 18));
        await tx.wait();
        alert("Transaction Complete: " + tx.hash);
    }

    return (
        <div style={{ padding: "2rem" }}>
            <h1>ERA-20 dUSD Wallet</h1>
            <button onClick={checkBalance}>Check Balance</button>
            <p>Balance: {balance} dUSD</p>
            <div>
                <input id="to" placeholder="Recipient Address" />
                <input id="amount" placeholder="Amount" />
                <button onClick={() => sendTokens(
                    document.getElementById("to").value,
                    document.getElementById("amount").value
                )}>Send dUSD</button>
            </div>
        </div>
    );
}

export default App;