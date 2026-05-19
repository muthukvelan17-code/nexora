module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",     // Localhost (Ganache)
      port: 8545,            // Ganache default port
      network_id: "*"        // Accepts any network ID
    }
  },
  compilers: {
    solc: {
      version: "0.8.20"     // Adjust based on your Solidity version
    }
  }
};
