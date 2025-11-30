import { ethers } from "ethers";
import hre from "hardhat";

async function main() {
  console.log("🎲 Deploying Fortune Cipher contract...");
  
  // Deploy FortuneCipher contract
  const FortuneCipher = await hre.ethers.getContractFactory("FortuneCipher");
  const fortuneCipher = await FortuneCipher.deploy();
  await fortuneCipher.waitForDeployment();
  const contractAddress = await fortuneCipher.getAddress();
  
  console.log(`\n✅ Fortune Cipher contract deployed!`);
  console.log(`📍 Contract Address: ${contractAddress}`);
  console.log(`🔗 Sepolia Etherscan: https://sepolia.etherscan.io/address/${contractAddress}`);
  
  // Save deployment info
  const fs = require('fs');
  const deploymentInfo = {
    contractAddress: contractAddress,
    network: "sepolia",
    deployedAt: new Date().toISOString(),
    contractName: "FortuneCipher"
  };
  
  fs.writeFileSync(
    './deployment-info.json',
    JSON.stringify(deploymentInfo, null, 2)
  );
  
  console.log(`\n💾 Deployment info saved to deployment-info.json`);
}

// Export the main function for hardhat-deploy
export default main;

// Allow direct execution
if (require.main === module) {
  main()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}

