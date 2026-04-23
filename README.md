# 🗳️ Blockchain Voting System

A decentralized voting application built on Ethereum that uses ERC20 tokens to provide voting power. Users can vote with MetaMask, with each token representing one vote.

## 📋 Features

- **Decentralized Voting**: Built on Ethereum blockchain for transparency and security
- **Token-Based Voting Power**: ERC20 token holders get voting rights equal to their token balance
- **Real-Time Vote Tracking**: Live vote counts and percentages
- **MetaMask Integration**: Easy wallet connection via Rainbow Kit
- **Responsive Design**: Works on desktop and mobile devices
- **Vote History**: All votes are recorded on the blockchain immutably

## 🏗️ Architecture

The system consists of three main components:

### 1. **Token Contract (ERC20)**
- Distributes tokens to users
- Manages token balances
- Each token = 1 vote

### 2. **Voting Contract**
- Manages candidate list
- Records votes
- Tracks vote counts
- Prevents double voting

### 3. **Frontend (This Project)**
- Built with Next.js and React
- Uses wagmi for blockchain interaction
- Rainbow Kit for wallet connection
- Tailwind CSS for styling

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- MetaMask browser extension
- An Ethereum wallet with some ETH for gas fees

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd blockchen
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

4. **Fill in your contract addresses and configuration**
```env
# .env.local
NEXT_PUBLIC_TOKEN_ADDRESS=0x...
NEXT_PUBLIC_VOTING_ADDRESS=0x...
NEXT_PUBLIC_CHAIN_ID=11155111  # Sepolia testnet
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=your_project_id
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Main voting page
│   ├── providers.tsx       # Web3 provider configuration
│   └── globals.css         # Global styles
├── components/
│   ├── CandidateList.tsx   # Candidate display and voting
│   ├── VotingSummary.tsx   # Voting summary cards
│   └── WalletConnect.tsx   # Wallet connection component
├── lib/
│   └── blockchain.ts       # Blockchain interaction utilities
├── hooks/
│   └── useVoting.ts        # Custom hook for voting logic
├── types/
│   └── index.ts            # TypeScript type definitions
├── abi/
│   └── contracts.ts        # Smart contract ABIs
└── config/
    └── web3Config.ts       # Web3 configuration

```

## 🔧 Configuration

### Smart Contract Addresses

Update these in `.env.local`:

```env
NEXT_PUBLIC_TOKEN_ADDRESS=0x...      # ERC20 token contract
NEXT_PUBLIC_VOTING_ADDRESS=0x...     # Voting contract
NEXT_PUBLIC_CHAIN_ID=11155111        # Network ID (Sepolia = 11155111)
```

### Supported Networks

- **Ethereum Mainnet** (1)
- **Sepolia Testnet** (11155111) - Recommended for development
- **Hardhat Local** (31337)

## 🎯 How It Works

1. **Connect Wallet**: User clicks "Connect" and approves MetaMask connection
2. **Check Eligibility**: Frontend verifies token balance and voting status
3. **Display Candidates**: Shows all candidates with current vote counts
4. **Cast Vote**: User selects a candidate and confirms transaction
5. **Record Vote**: Smart contract records vote and updates counts
6. **Update UI**: Live update of vote counts and percentages

## 💡 Key Features

### Real-Time Updates
- Vote counts update every 5 seconds
- Live winner tracking
- Current vote percentages

### Vote Verification
- Prevents double voting
- Validates token balance
- Checks voting eligibility

### User Experience
- Loading states for better UX
- Error handling and user feedback
- Responsive design
- Clear voting instructions

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Web3**: wagmi, ethers.js, @rainbow-me/rainbowkit
- **State**: React Hooks, Custom Hooks
- **Network**: Ethereum blockchain

## 📦 Dependencies

Key packages:
- `next`: React framework
- `wagmi`: React hooks for Web3
- `viem`: Ethereum utilities
- `ethers`: Blockchain interaction
- `@rainbow-me/rainbowkit`: Wallet connection UI
- `tailwindcss`: Styling framework

## 🔐 Security Considerations

- All votes are recorded on immutable blockchain
- Smart contract handles vote validation
- Frontend provides additional UX validation
- MetaMask signs all transactions
- No centralized vote storage

## 🚢 Deployment

### Deploy to Vercel

```bash
npm run build
vercel --prod
```

### Environment Variables for Production

Make sure to set these in your Vercel project settings:
- `NEXT_PUBLIC_TOKEN_ADDRESS`
- `NEXT_PUBLIC_VOTING_ADDRESS`
- `NEXT_PUBLIC_CHAIN_ID`
- `NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID`

## 📝 Smart Contract Deployment

To deploy the contracts:

1. Write the contracts (ERC20 Token + Voting logic)
2. Use Remix IDE, Hardhat, or Foundry
3. Deploy to your target network
4. Update contract addresses in `.env.local`
5. Add contract ABIs to `src/abi/contracts.ts` if needed

## 🐛 Troubleshooting

### MetaMask not connecting
- Ensure MetaMask extension is installed
- Check if you're on a supported network
- Try clearing browser cache

### No candidates showing
- Verify contract address is correct
- Check if contract has candidates added
- Ensure you're on the correct network

### Can't vote
- Confirm you have tokens in your wallet
- Verify you haven't already voted
- Check gas balance for transaction fee

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [wagmi Documentation](https://wagmi.sh/)
- [ethers.js Documentation](https://docs.ethers.org/)
- [Ethereum DApp Guide](https://ethereum.org/developers/docs)
- [Solidity Documentation](https://docs.soliditylang.org/)

## 📄 License

This project uses MIT License - see LICENSE file for details.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue in the repository.

---

**Made with ❤️ for decentralized voting**
