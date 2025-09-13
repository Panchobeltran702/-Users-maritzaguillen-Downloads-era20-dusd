import "@nomiclabs/hardhat-ethers";
import { config as dotenvConfig } from "dotenv";
dotenvConfig();

export default {
    solidity: "0.8.20",
    networks: {
        mumbai: {
            url: process.env.RPC_URL,
            accounts: [process.env.PRIVATE_KEY]
        },
        polygon: {
            url: process.env.RPC_URL,
            accounts: [process.env.PRIVATE_KEY]
        }
    }
};