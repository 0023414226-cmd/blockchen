# 🧪 Testing Guide

Complete testing procedures for the blockchain voting system.

## Unit Test Setup (Optional)

Add Jest for component testing:

```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
```

## Manual Testing Checklist

### 1. Wallet Connection Testing

**Test**: Connect wallet
- [ ] Click "Connect" button
- [ ] Select MetaMask
- [ ] Approve connection
- [ ] Address should display formatted (0x...xxxx)
- [ ] Disconnect button should appear

**Test**: Wrong network
- [ ] Switch MetaMask to different network
- [ ] Error message should display
- [ ] Cannot vote

**Test**: No wallet
- [ ] Remove MetaMask extension
- [ ] "Connect MetaMask" button stays disabled
- [ ] Shows helpful message

### 2. Voting Interface Testing

**Test**: Display candidates
- [ ] All candidates appear
- [ ] Vote counts display
- [ ] Percentages calculate correctly
- [ ] Progress bars show proportions

**Test**: Token balance display
- [ ] Your voting power shows
- [ ] Updates when tokens received
- [ ] Shows 0 if no tokens

**Test**: Voting buttons
- [ ] Button says "Vote (X tokens)" when ready
- [ ] Button disabled if no tokens
- [ ] Button disabled if already voted
- [ ] Button disabled if disconnected

### 3. Voting Transaction Testing

**Test**: Successful vote
- [ ] Click vote button
- [ ] MetaMask popup appears
- [ ] Transaction shows correct details
- [ ] Vote count increases after confirmation
- [ ] Vote confirmed message appears

**Test**: Multiple votes
- [ ] First vote succeeds
- [ ] Second vote attempt shows error
- [ ] "Already Voted" displays

**Test**: Insufficient tokens
- [ ] Connect wallet with 0 tokens
- [ ] Buttons are disabled
- [ ] Message shows "No Voting Tokens"

### 4. Real-Time Updates Testing

**Test**: Live vote counts
- [ ] Vote in one browser window
- [ ] Check update in another window
- [ ] Updates within 5 seconds
- [ ] Percentages recalculate

**Test**: Vote percentages
- [ ] Verify calculations are correct
- [ ] Progress bars update
- [ ] Percentages sum to 100%

### 5. Error Handling Testing

**Test**: Network errors
- [ ] Disconnect internet
- [ ] Try to load page
- [ ] Should show error message
- [ ] Reconnect network
- [ ] Page recovers

**Test**: Invalid contract addresses
- [ ] Use wrong contract address in .env
- [ ] Should show error
- [ ] Check console for details

**Test**: Transaction failures
- [ ] Abort MetaMask transaction
- [ ] Error message displays
- [ ] Can retry

### 6. UI/UX Testing

**Test**: Responsive design
- [ ] Test on desktop (1920x1080)
- [ ] Test on tablet (768x1024)
- [ ] Test on mobile (375x667)
- [ ] All elements visible
- [ ] Text readable
- [ ] Buttons clickable

**Test**: Loading states
- [ ] Page loads candidates
- [ ] Loading spinner appears
- [ ] Disappears when done
- [ ] Voting in progress shows spinner

**Test**: Accessibility
- [ ] Tab through all buttons
- [ ] Enter key activates buttons
- [ ] Screen reader friendly (alt text)
- [ ] Color contrast sufficient

### 7. Performance Testing

**Test**: Page load time
```bash
# Run in browser DevTools Lighthouse
- Performance: > 80
- Accessibility: > 90
- Best Practices: > 80
- SEO: > 90
```

**Test**: Voting transaction speed
- [ ] Transaction confirmation < 1 minute
- [ ] UI updates within 5 seconds

### 8. Browser Compatibility

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Chrome
- [ ] Mobile Safari

### 9. Network Testing

**Test**: Ethereum Mainnet (production)
- [ ] Set NEXT_PUBLIC_CHAIN_ID=1
- [ ] Verify contract addresses
- [ ] Test with real ETH gas fees
- [ ] Verify voting works

**Test**: Sepolia Testnet
- [ ] Set NEXT_PUBLIC_CHAIN_ID=11155111
- [ ] Get test ETH from faucet
- [ ] Test complete workflow
- [ ] Verify all features

**Test**: Hardhat Local
- [ ] Run `npx hardhat node`
- [ ] Set NEXT_PUBLIC_CHAIN_ID=31337
- [ ] Deploy contracts locally
- [ ] Test with local blockchain

## Automated Testing Examples

### Component Test Example

```typescript
import { render, screen } from '@testing-library/react';
import { CandidateList } from '@/components/CandidateList';

describe('CandidateList', () => {
  it('renders candidates', () => {
    const candidates = [
      { id: 1, name: 'Alice', voteCount: 10, percentage: 50 },
      { id: 2, name: 'Bob', voteCount: 10, percentage: 50 },
    ];
    
    render(
      <CandidateList
        candidates={candidates}
        hasVoted={false}
        userTokens={100}
        selectedCandidate={null}
        onVote={jest.fn()}
        loading={false}
      />
    );
    
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
  });
});
```

### Blockchain Function Test

```typescript
import { formatAddress } from '@/lib/blockchain';

describe('formatAddress', () => {
  it('formats address correctly', () => {
    const address = '0x1234567890123456789012345678901234567890';
    const formatted = formatAddress(address);
    expect(formatted).toBe('0x1234...7890');
  });
});
```

## Performance Optimization Checklist

- [ ] Images optimized
- [ ] Code split implemented
- [ ] Lazy loading enabled
- [ ] Cache headers set
- [ ] CDN configured
- [ ] Database queries optimized
- [ ] API responses cached

## Security Testing

- [ ] XSS prevention verified
- [ ] CSRF tokens implemented
- [ ] Sensitive data not logged
- [ ] No private keys in code
- [ ] Environment variables secure
- [ ] Smart contract audited
- [ ] Rate limiting implemented

## Production Checklist

- [ ] All tests pass
- [ ] No console errors
- [ ] Performance metrics meet requirements
- [ ] Security audit complete
- [ ] Monitoring set up
- [ ] Backup procedures ready
- [ ] Recovery plan documented

---

**Testing Status**: Ready to test
**Last Updated**: 2024-04-20