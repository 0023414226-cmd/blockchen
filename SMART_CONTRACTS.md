# 📝 Smart Contract Setup Guide

This guide explains how to create and deploy the smart contracts needed for the voting system.

## Smart Contract Requirements

You need to deploy two smart contracts:

1. **ERC20 Token Contract** - For distributing voting tokens
2. **Voting Contract** - For managing voting logic

## Quick Deploy with Remix IDE (Recommended for beginners)

### Step 1: Create Token Contract

1. Go to [remix.ethereum.org](https://remix.ethereum.org)
2. Create a new file: `VotingToken.sol`
3. Paste this code:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract VotingToken is ERC20, Ownable {
    constructor() ERC20("Voting Token", "VOTE") {}

    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }

    function burn(uint256 amount) public {
        _burn(msg.sender, amount);
    }
}
```

### Step 2: Create Voting Contract

Create another file: `VotingContract.sol`

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

struct Candidate {
    uint256 id;
    string name;
    uint256 voteCount;
}

contract VotingContract is Ownable {
    IERC20 public votingToken;
    
    Candidate[] public candidates;
    mapping(address => bool) public hasVoted;
    mapping(address => uint256) public voterTokens;

    event VoteCast(
        address indexed voter,
        uint256 indexed candidateId,
        uint256 voteWeight
    );

    constructor(address _tokenAddress) {
        votingToken = IERC20(_tokenAddress);
    }

    function addCandidate(string memory _name) public onlyOwner {
        candidates.push(Candidate({
            id: candidates.length,
            name: _name,
            voteCount: 0
        }));
    }

    function vote(uint256 _candidateId) public {
        require(_candidateId < candidates.length, "Invalid candidate");
        require(!hasVoted[msg.sender], "Already voted");
        
        uint256 tokenBalance = votingToken.balanceOf(msg.sender);
        require(tokenBalance > 0, "No voting tokens");

        hasVoted[msg.sender] = true;
        voterTokens[msg.sender] = tokenBalance;
        candidates[_candidateId].voteCount += tokenBalance;

        emit VoteCast(msg.sender, _candidateId, tokenBalance);
    }

    function getCandidates() public view returns (Candidate[] memory) {
        return candidates;
    }

    function getVoterTokens(address _voter) public view returns (uint256) {
        return voterTokens[_voter];
    }

    function candidateCount() public view returns (uint256) {
        return candidates.length;
    }
}
```

### Step 3: Compile and Deploy

1. Open the Solidity Compiler on the left sidebar
2. Select compiler version `0.8.0` or higher
3. Click "Compile VotingToken.sol"
4. Click "Compile VotingContract.sol"
5. Open the Deploy tab
6. Deploy VotingToken first:
   - Select "VotingToken" in the contract dropdown
   - Click "Deploy"
   - Copy the contract address

7. Deploy VotingContract:
   - Select "VotingContract" in the dropdown
   - In the constructor field, paste the Token address
   - Click "Deploy"
   - Copy the Voting contract address

### Step 4: Add Candidates

In Remix, under the VotingContract:
1. Click the "addCandidate" function
2. Enter candidate names one by one
3. Click transact for each

Example candidates:
- "Alice"
- "Bob"
- "Charlie"

### Step 5: Distribute Tokens

In Remix, under the VotingToken:
1. Click the "mint" function
2. Enter:
   - **to**: Your wallet address (to test)
   - **amount**: 1000000000000000000 (1 token with 18 decimals)
3. Click transact

## Advanced Deployment with Hardhat

### Prerequisites

```bash
npm install -g hardhat
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
```

### Create Project Structure

```bash
npx hardhat init
```

### Create Contracts Directory

Create `contracts/VotingToken.sol` and `contracts/VotingContract.sol` with the code above.

### Create Deploy Script

Create `scripts/deploy.js`:

```javascript
async function main() {
  // Deploy Token
  const VotingToken = await ethers.getContractFactory("VotingToken");
  const token = await VotingToken.deploy();
  await token.deployed();
  console.log("VotingToken deployed to:", token.address);

  // Deploy Voting Contract
  const VotingContract = await ethers.getContractFactory("VotingContract");
  const voting = await VotingContract.deploy(token.address);
  await voting.deployed();
  console.log("VotingContract deployed to:", voting.address);

  // Add candidates
  await voting.addCandidate("Alice");
  await voting.addCandidate("Bob");
  await voting.addCandidate("Charlie");
  console.log("Candidates added");

  // Mint tokens to sender
  const [signer] = await ethers.getSigners();
  await token.mint(signer.address, ethers.utils.parseEther("100"));
  console.log("Tokens minted to:", signer.address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
```

### Deploy to Sepolia Testnet

1. Create `.env` in the hardhat project:
```
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY
PRIVATE_KEY=your_wallet_private_key
```

2. Update `hardhat.config.js`:
```javascript
require("@nomiclabs/hardhat-ethers");
require("dotenv").config();

module.exports = {
  solidity: "0.8.0",
  networks: {
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL,
      accounts: [process.env.PRIVATE_KEY],
    },
  },
};
```

3. Deploy:
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

## After Deployment

1. Copy the contract addresses from deployment output
2. Update `.env.local` in your Next.js project:
```env
NEXT_PUBLIC_TOKEN_ADDRESS=0x...
NEXT_PUBLIC_VOTING_ADDRESS=0x...
```

3. Run the frontend:
```bash
npm run dev
```

4. Connect MetaMask to the same network
5. Start voting!

## Testnet Faucets

Get test tokens here:
- **Sepolia**: [sepoliafaucet.com](https://sepoliafaucet.com)
- **Goerli**: [goerlifaucet.com](https://goerlifaucet.com)

## Troubleshooting

**"Token balance is 0"**
- Make sure you minted tokens to your wallet address
- Check you're on the correct network

**"Contract not found at address"**
- Verify the contract address is correct
- Check you're on the right network
- Ensure contract was deployed successfully

**"Transaction reverted"**
- Check gas balance
- Ensure you have voting tokens
- Verify contract addresses are correct

## Security Notes

- For production, add access controls
- Consider adding voting periods/deadlines
- Implement vote delegation if needed
- Add contract upgradability if desired (advanced)

---

**Next Step**: Update your `.env.local` and start the voting system! 🚀