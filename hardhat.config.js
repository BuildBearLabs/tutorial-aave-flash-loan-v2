require("@nomicfoundation/hardhat-toolbox");
// require("dotenv").config();
require("dotenv").config({ path: "../.env" });
/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.6.12",
  networks: {
    buildbear: {
      url: process.env.RPC_ENDPOINT,
      accounts: [process.env.PRIVATE_KEY],
    },
  },
  etherscan: {
    enable: true,
    apiKey: "verifyContract",
    customChains: [
      {
        chainId: 1,
        urls: {
          apiURL:
            "https://rpc.test.buildbear.io/verify/etherscan/selected-katebishop-e97a5cb0",
          browserURL:
            "https://explorer.test.buildbear.io/selected-katebishop-e97a5cb0",
        },
      },
    ],
  },
};
