# ERA-20 Digital USD (dUSD)

## 1. Deploy Smart Contract
- Install dependencies: npm install --save-dev hardhat @nomiclabs/hardhat-ethers ethers
- Deploy: npx hardhat run contracts/deploy.js --network mumbai

## 2. Backend
- cd backend
- Copy .env.example → .env and fill RPC_URL, PRIVATE_KEY, CONTRACT_ADDRESS
- npm install
- npm start

## 3. Frontend
- cd frontend
- npm install
- Replace CONTRACT_ADDRESS in src/App.js
- npm start