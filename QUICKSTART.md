# 🚀 Quick Start Guide

Get your blockchain voting system running in 5 minutes!

## Step 1: Prerequisites ✅

- Node.js 18+ installed
- MetaMask browser extension
- Git installed

## Step 2: Clone & Install 📥

```bash
# Navigate to your workspace
cd blockchen

# Install dependencies
npm install
```

## Step 3: Configure Environment 🔧

```bash
# Copy example environment file
cp .env.example .env.local
```

Then edit `.env.local` and add:

```env
# Your deployed contract addresses
NEXT_PUBLIC_TOKEN_ADDRESS=0x1234567890123456789012345678901234567890
NEXT_PUBLIC_VOTING_ADDRESS=0x0987654321098765432109876543210987654321
NEXT_PUBLIC_CHAIN_ID=11155111  # Use 11155111 for Sepolia testnet

# Get from https://cloud.walletconnect.com/
NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID=your_project_id
```

## Step 4: Start Development Server 🏃

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Step 5: Connect Wallet 🔌

1. Click the "Connect" button in the top-right
2. Select your wallet provider (MetaMask, etc.)
3. Approve the connection in MetaMask
4. You're connected!

## Step 6: Start Voting 🗳️

1. View candidates on the page
2. Click "Vote" on your preferred candidate
3. Confirm transaction in MetaMask
4. Watch vote count update live!

## Network Setup 🌐

### For Sepolia Testnet:

1. Open MetaMask
2. Click network dropdown → Add Network
3. Use these settings:
   - **Network Name**: Sepolia
   - **RPC URL**: https://sepolia.infura.io/v3/YOUR_KEY
   - **Chain ID**: 11155111
   - **Currency**: SepoliaETH

4. Get test ETH from [Sepolia Faucet](https://sepoliafaucet.com)

### For Ethereum Mainnet:

- Use **Chain ID**: 1
- Update `NEXT_PUBLIC_CHAIN_ID=1` in `.env.local`

## Smart Contract Deployment 📝

### Option 1: Using Remix IDE (Easy)

1. Go to [remix.ethereum.org](https://remix.ethereum.org)
2. Create two contracts:
   - `VotingToken.sol` (ERC20)
   - `VotingContract.sol`
3. Deploy both to your chosen network
4. Copy contract addresses
5. Update `.env.local`

### Option 2: Using Hardhat (Advanced)

```bash
# Create Hardhat project
npm init -y
npm install hardhat @nomicfoundation/hardhat-toolbox

# Initialize Hardhat
npx hardhat

# Create contracts in contracts/ directory
# Deploy
npx hardhat run scripts/deploy.js --network sepolia
```

## Troubleshooting 🔧

### Issue: "Contract not found"
**Solution**: Check contract addresses in `.env.local` are correct

### Issue: "No voting power"
**Solution**: 
- Ensure you have tokens in your wallet
- Check you're on the correct network

### Issue: MetaMask won't connect
**Solution**:
- Clear browser cache
- Restart MetaMask
- Check browser extension is enabled

### Issue: Transaction rejected
**Solution**:
- Ensure you have enough ETH for gas
- Check you haven't already voted
- Verify contract addresses

## Project Commands 📋

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm run start           # Start production server
npm run lint            # Run ESLint
```

## File Structure 📂

```
src/
├── app/                 # Next.js app directory
│   ├── page.tsx        # Main voting interface
│   └── layout.tsx      # Layout with providers
├── components/          # React components
├── lib/                # Utility functions
├── hooks/              # Custom React hooks
├── types/              # TypeScript types
└── config/             # Configuration files
```

## Next Steps 🎯

1. **Customize**: Add your candidates and tokens
2. **Test**: Try voting on testnet first
3. **Deploy**: Deploy to Vercel or your server
4. **Share**: Share voting link with participants
5. **Monitor**: Watch votes come in real-time

## Need Help? 💬

Check the main [README.md](./README.md) for detailed documentation.

---

**Happy voting! 🗳️**