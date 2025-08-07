require(`@nomicfoundation/hardhat-toolbox`);
// require("dotenv").config();
require("dotenv").config({ path: "./.env" });
/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.6.12",
  networks: {
    buildbear: {
      url: `https://rpc.buildbear.io/${process.env.BUILDBEAR_SANDBOX_ID}`,
      accounts: [process.env.PRIVATE_KEY],
    },
  },
  etherscan: {
    enable: true,
    apiKey: "verifyContract",
    customChains: [
      {
        chainId: +process.env.SANDBOX_CHAIN_ID,
        urls: {
          apiURL: `https://rpc.buildbear.io/verify/etherscan/${process.env.BUILDBEAR_SANDBOX_ID}`,
          browserURL: `https://explorer.buildbear.io/${process.env.BUILDBEAR_SANDBOX_ID}`,
        },
      },
    ],
  },
};
