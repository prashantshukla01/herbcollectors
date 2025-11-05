import hre from "hardhat";
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// __dirname replacement for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function main() {
  // `hre` may not have typed `ethers` available depending on installed plugins.
  // Use a runtime cast to `any` to access `ethers` if present.
  const ethers = (hre as any).ethers;
  if (!ethers) {
    throw new Error("ethers is not available on the Hardhat runtime. Install hardhat-ethers or use the viem plugin to deploy.");
  }

  const HerbChain = await ethers.getContractFactory("HerbChain");
  const herbChain = await HerbChain.deploy();

  await herbChain.waitForDeployment();
  const contractAddress = await herbChain.getAddress();
  console.log("✅ HerbChain deployed at:", contractAddress);

  // Save contract address
  const addressFile = join(__dirname, "..", "utils", "Address.json");
  writeFileSync(
    addressFile,
    JSON.stringify({ HerbChain: contractAddress }, null, 2)
  );
  console.log("📝 Contract address saved to:", addressFile);

  // Etherscan verification removed per request — deployment only saves address.
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
