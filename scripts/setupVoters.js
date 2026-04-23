const hre = require("hardhat");

// 2 voters cứng
const VOTERS = [
  "0x1234567890123456789012345678901234567890", // Voter 1
  "0x0987654321098765432109876543210987654321", // Voter 2
];

const TOKEN_ADDRESS = "0x6513e57F89B5929b481E71a7299cFc1edead64BD";
const VOTING_ADDRESS = "0x63b188c468f5D007EbB5CA53a4325bF0931FE1BD";

console.log(`
╔════════════════════════════════════════════════════════╗
║           SETUP 2 VOTERS CỨNG CHO BẦU CỬ              ║
╚════════════════════════════════════════════════════════╝

📝 2 VOTERS CỨNG:
  Voter 1: ${VOTERS[0]}
  Voter 2: ${VOTERS[1]}

🔄 CÁC BƯỚC TRÊN REMIX:
  
BƯỚC 1: RESET TẤT CẢ VOTES
  1. VotingContract → resetAllVotes()
  2. Click transact → Confirm MetaMask

BƯỚC 2: RESET VOTES CÓ NHÂN CỦA VOTER 1
  1. VotingContract → resetVoter(address _voter)
  2. Điền: ${VOTERS[0]}
  3. Click transact → Confirm

BƯỚC 3: RESET VOTES CÓ NHÂN CỦA VOTER 2
  1. VotingContract → resetVoter(address _voter)
  2. Điền: ${VOTERS[1]}
  3. Click transact → Confirm

BƯỚC 4: MINT TOKENS CHO VOTER 1
  1. VotingToken → mint()
  2. Điền:
     - to: ${VOTERS[0]}
     - amount: 2000000000000000000 (2 tokens)
  3. Click transact → Confirm

BƯỚC 5: MINT TOKENS CHO VOTER 2
  1. VotingToken → mint()
  2. Điền:
     - to: ${VOTERS[1]}
     - amount: 2000000000000000000 (2 tokens)
  3. Click transact → Confirm

✅ XONGDone! Giờ switch MetaMask sang từng voter account để test vote.

HOẶC: Dùng nút RESET trên Frontend (đã tạo sẵn)!
`);
