import { BrowserProvider, Contract, formatUnits } from 'ethers';
import { ERC20_ABI, VOTING_ABI } from '@/abi/contracts';
import { Candidate, ContractConfig } from '@/types';

declare global {
  interface Window {
    ethereum?: any;
  }
}

export async function getProvider() {
  if (typeof window === 'undefined') throw new Error('No window object');
  
  if (!window.ethereum) {
    throw new Error('MetaMask not installed');
  }
  
  return new BrowserProvider(window.ethereum);
}

export async function requestAccounts() {
  const accounts = await window.ethereum?.request({
    method: 'eth_requestAccounts',
  });
  return accounts || [];
}

export async function getCandidates(config: ContractConfig): Promise<Candidate[]> {
  try {
    const provider = await getProvider();
    const votingContract = new Contract(
      config.votingAddress,
      VOTING_ABI,
      provider
    );
    
    console.log('Fetching candidates from:', config.votingAddress);
    const candidatesData = await votingContract.getCandidates();
    console.log('Raw candidates data:', candidatesData);
    
    if (!candidatesData || candidatesData.length === 0) {
      console.warn('No candidates returned from contract');
      return [];
    }
    
    const totalVotes = candidatesData.reduce(
      (sum: number, c: any) => sum + Number(c.voteCount),
      0
    );
    
    return candidatesData.map((candidate: any, index: number) => ({
      id: Number(candidate.id) || index,
      name: candidate.name,
      voteCount: Number(candidate.voteCount),
      percentage: totalVotes > 0 ? (Number(candidate.voteCount) / totalVotes) * 100 : 0,
    }));
  } catch (error) {
    console.error('Error fetching candidates:', error);
    throw error;
  }
}

export async function getUserTokens(
  userAddress: string,
  config: ContractConfig
): Promise<number> {
  const provider = await getProvider();
  const tokenContract = new Contract(
    config.tokenAddress,
    ERC20_ABI,
    provider
  );
  
  const balance = await tokenContract.balanceOf(userAddress);
  return Number(formatUnits(balance, 18));
}

export async function checkIfVoted(
  userAddress: string,
  config: ContractConfig
): Promise<boolean> {
  const provider = await getProvider();
  const votingContract = new Contract(
    config.votingAddress,
    VOTING_ABI,
    provider
  );
  
  return votingContract.hasVoted(userAddress);
}

export async function castVote(
  candidateId: number,
  config: ContractConfig
): Promise<string> {
  const provider = await getProvider();
  const signer = await provider.getSigner();
  const votingContract = new Contract(
    config.votingAddress,
    VOTING_ABI,
    signer
  );
  
  const tx = await votingContract.vote(candidateId);
  const receipt = await tx.wait();
  return receipt?.hash || '';
}

export async function resetAllVotes(
  config: ContractConfig
): Promise<string> {
  const provider = await getProvider();
  const signer = await provider.getSigner();
  const votingContract = new Contract(
    config.votingAddress,
    VOTING_ABI,
    signer
  );
  
  const tx = await votingContract.resetAllVotes();
  const receipt = await tx.wait();
  return receipt?.hash || '';
}

export async function resetVoter(
  voterAddress: string,
  config: ContractConfig
): Promise<string> {
  const provider = await getProvider();
  const signer = await provider.getSigner();
  const votingContract = new Contract(
    config.votingAddress,
    VOTING_ABI,
    signer
  );
  
  const tx = await votingContract.resetVoter(voterAddress);
  const receipt = await tx.wait();
  return receipt?.hash || '';
}

export async function getChainId(): Promise<number> {
  const provider = await getProvider();
  const network = await provider.getNetwork();
  return Number(network.chainId);
}

export function formatAddress(address: string): string {
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
}
