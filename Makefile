# Makefile for BuildBear Aave v2 Flashloan Project

# Variables
HARDHAT = npx hardhat
NETWORK = --network buildbear

# Targets
.PHONY: all deploy flashloan arbitrage

all: deploy flashloan arbitrage

deploy:
	$(HARDHAT) run deploy/deploy.js $(NETWORK)

flashloan:
	$(HARDHAT) run scripts/flashloan.js $(NETWORK)

arbitrage:
	$(HARDHAT) run scripts/flashloanArb.js $(NETWORK)
