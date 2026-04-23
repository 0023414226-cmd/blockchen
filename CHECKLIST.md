# ✅ Workspace Setup Checklist

Complete these steps to get your blockchain voting system running:

## Phase 1: Smart Contracts Setup 📝

- [ ] Create ERC20 Token Contract
  - [ ] Deploy to testnet (Sepolia or Goerli)
  - [ ] Copy Token Contract Address
  - [ ] Mint test tokens to your wallet

- [ ] Create Voting Contract
  - [ ] Deploy to same network
  - [ ] Add candidates
  - [ ] Copy Voting Contract Address

**Resources**: See [SMART_CONTRACTS.md](./SMART_CONTRACTS.md)

## Phase 2: Frontend Configuration 🔧

- [ ] Set up environment variables
  ```bash
  cp .env.example .env.local
  ```
  
- [ ] Update `.env.local` with:
  - [ ] `NEXT_PUBLIC_TOKEN_ADDRESS` = Token contract address
  - [ ] `NEXT_PUBLIC_VOTING_ADDRESS` = Voting contract address
  - [ ] `NEXT_PUBLIC_CHAIN_ID` = 11155111 (for Sepolia)
  - [ ] `NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID` = Your WalletConnect ID

- [ ] Install dependencies
  ```bash
  npm install
  ```

## Phase 3: Testing & Development 🧪

- [ ] Start development server
  ```bash
  npm run dev
  ```

- [ ] Open http://localhost:3000 in browser

- [ ] Test wallet connection
  - [ ] Click "Connect" button
  - [ ] Select wallet (MetaMask)
  - [ ] Approve in wallet extension

- [ ] Test voting functionality
  - [ ] Verify candidates appear
  - [ ] Check token balance displays correctly
  - [ ] Cast a test vote
  - [ ] Verify vote count updates

- [ ] Test error states
  - [ ] Try voting twice (should fail)
  - [ ] Try voting without tokens (should show message)
  - [ ] Switch networks (should show error)

## Phase 4: Production Setup 🚀

- [ ] Build project
  ```bash
  npm run build
  ```

- [ ] Test production build
  ```bash
  npm start
  ```

- [ ] Deploy to Vercel or preferred hosting
  - [ ] Connect GitHub repository
  - [ ] Set environment variables in hosting platform
  - [ ] Deploy main branch

- [ ] Test production build
  - [ ] Verify all features work
  - [ ] Check performance
  - [ ] Test on mobile

## Phase 5: Launch & Monitoring 📊

- [ ] Verify all candidates added to contract
- [ ] Announce voting to participants
- [ ] Monitor voting progress
- [ ] Collect final results

## Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm start               # Start production server
npm run lint            # Check code quality

# Testing
npm test                # Run tests (if configured)

# Deployment
npm run build && npm start  # Test production locally
```

## Checklist for Each Voting Event

- [ ] Deploy new voting contracts
- [ ] Update environment variables
- [ ] Add new candidates
- [ ] Distribute voting tokens
- [ ] Announce voting period
- [ ] Monitor voting
- [ ] Announce results

## Important Files

| File | Purpose |
|------|---------|
| [README.md](./README.md) | Full documentation |
| [QUICKSTART.md](./QUICKSTART.md) | 5-minute quick start |
| [SMART_CONTRACTS.md](./SMART_CONTRACTS.md) | Smart contract setup |
| [.env.local](./.env.example) | Configuration |
| [src/app/page.tsx](./src/app/page.tsx) | Main voting interface |
| [src/hooks/useVoting.ts](./src/hooks/useVoting.ts) | Voting logic |

## Support Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Ethereum Docs**: https://ethereum.org/developers
- **Solidity Docs**: https://docs.soliditylang.org/
- **wagmi Docs**: https://wagmi.sh/
- **Remix IDE**: https://remix.ethereum.org/

## Troubleshooting Checklist

If something's not working:

- [ ] Check chain ID matches
- [ ] Verify contract addresses are correct
- [ ] Ensure you have test tokens
- [ ] Check MetaMask is on correct network
- [ ] Verify RPC endpoint is working
- [ ] Look at browser console for errors
- [ ] Check environment variables are set
- [ ] Restart development server

## Key Contacts & Links

- Smart Contract Audit: (if needed)
- Hosting Platform: Vercel
- Network: Ethereum Sepolia Testnet
- Wallet: MetaMask

---

**Current Status**: ⏳ Ready for Phase 1
**Last Updated**: 2024-04-20
**Next Action**: Deploy smart contracts