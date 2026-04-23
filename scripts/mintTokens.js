const hre = require("hardhat");

async function main() {
  const TOKEN_ADDRESS = "0x6513e57F89B5929b481E71a7299cFc1edead64BD";
  const VOTER_ADDRESS = "0x"; // ← THAY ĐỔI WALLET ĐÓ
  const AMOUNT = hre.ethers.parseUnits("2", 18); // 2 tokens

  console.log("🔄 Minting tokens to:", VOTER_ADDRESS);

  // Không cần hardhat - dùng Remix thì làm bước dưới
  console.log(`
  ===== HƯỚNG DẪN REMIX =====
  1. Vào Remix → VotingToken contract
  2. Click "mint" function
  3. Điền:
     - to: ${VOTER_ADDRESS}
     - amount: ${AMOUNT}
  4. Click "transact" → Confirm MetaMask
  `);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
