const hre = require("hardhat");
const fs = require("fs");

const { ethers } = hre;

async function main() {
  console.log("🚀 Bắt đầu deploy smart contracts...\n");

  const [deployer] = await ethers.getSigners();
  console.log(`📦 Deploying contracts with account: ${deployer.address}\n`);

  // Deploy VotingToken
  console.log("1️⃣  Deploy VotingToken...");
  const VotingToken = await ethers.getContractFactory("VotingToken");
  const votingToken = await VotingToken.deploy();
  await votingToken.waitForDeployment();
  const tokenAddress = await votingToken.getAddress();
  console.log(`✅ VotingToken deployed to: ${tokenAddress}\n`);

  // Deploy VotingContract
  console.log("2️⃣  Deploy VotingContract...");
  const VotingContract = await ethers.getContractFactory("VotingContract");
  const votingContract = await VotingContract.deploy(tokenAddress);
  await votingContract.waitForDeployment();
  const votingAddress = await votingContract.getAddress();
  console.log(`✅ VotingContract deployed to: ${votingAddress}\n`);

  // Add candidates
  console.log("3️⃣  Thêm thí sinh...");
  const candidates = ["Ứng viên A", "Ứng viên B", "Ứng viên C", "Ứng viên D"];
  
  for (const candidate of candidates) {
    const tx = await votingContract.addCandidate(candidate);
    await tx.wait();
    console.log(`   ✓ Thêm thí sinh: ${candidate}`);
  }
  console.log("");

  // Mint tokens
  console.log("4️⃣  Phát token cho người deploy...");
  const mintAmount = ethers.parseEther("1000"); // 1000 tokens
  const tx = await votingToken.mint(deployer.address, mintAmount);
  await tx.wait();
  console.log(`✅ Phát ${ethers.formatEther(mintAmount)} tokens cho ${deployer.address}\n`);

  // Save addresses to .env.local
  console.log("5️⃣  Cập nhật .env.local...\n");

  const envContent = `# Smart Contract Addresses
NEXT_PUBLIC_TOKEN_ADDRESS=${tokenAddress}
NEXT_PUBLIC_VOTING_ADDRESS=${votingAddress}
NEXT_PUBLIC_CHAIN_ID=31337

# WalletConnect Project ID (Get from https://cloud.walletconnect.com/)
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=your_project_id_here

# API Configuration (Optional)
NEXT_PUBLIC_API_URL=http://localhost:3001`;

  fs.writeFileSync(".env.local", envContent);
  console.log("✅ .env.local updated!\n");

  // Print summary
  console.log("═".repeat(70));
  console.log("📊 DEPLOYMENT SUMMARY");
  console.log("═".repeat(70));
  console.log(`VotingToken Address:    ${tokenAddress}`);
  console.log(`VotingContract Address: ${votingAddress}`);
  console.log(`Deployer Address:       ${deployer.address}`);
  console.log(`Your Tokens:            1000 VOTE`);
  console.log(`Candidates Added:       ${candidates.length}`);
  console.log("═".repeat(70));
  console.log("\n✨ Deploy thành công! Bạn có thể test ngay bây giờ.\n");
  console.log("👉 Tiếp theo: npm run dev\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
