export interface Candidate {
  id: number;
  name: string;
  voteCount: number;
  percentage?: number;
}

export interface VotingState {
  candidates: Candidate[];
  hasVoted: boolean;
  userTokens: number;
  loading: boolean;
  error: string | null;
  selectedCandidate: number | null;
}

export interface VoteEvent {
  voter: string;
  candidateId: number;
  voteWeight: number;
  timestamp: number;
}

export interface ContractConfig {
  tokenAddress: string;
  votingAddress: string;
  chainId: number;
}
