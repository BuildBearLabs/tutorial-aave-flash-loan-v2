# Sample Hardhat Project

This project demonstrates a basic Hardhat use case. It comes with a sample contract, a test for that contract, and a script that deploys that contract.

Try running some of the following tasks:

```shell
npx hardhat help
npx hardhat test
REPORT_GAS=true npx hardhat test
npx hardhat node
npx hardhat run deploy/deploy.js
```

## Running Deploy Script on BuildBear Network

```bash
npx hardhat run deploy/deploy.js --network buildbear
```

## Running Flashloan Script on BuildBear Network

```bash
npx hardhat run scripts/flashloan.js --network buildbear
```

## Running Flashloan Arbitrage Script on BuildBear Network

```bash
npx hardhat run scripts/flashloanArb.js --network buildbear
```
