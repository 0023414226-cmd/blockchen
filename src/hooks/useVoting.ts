'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  getCandidates,
  getUserTokens,
  checkIfVoted,
  castVote as castVoteFunc,
  resetAllVotes as resetAllVotesFunc,
} from '@/lib/blockchain';
import { useAccount } from 'wagmi';
import { Candidate, ContractConfig, VotingState } from '@/types';

export function useVoting(config: ContractConfig) {
  const { address } = useAccount();
  const [state, setState] = useState<VotingState>({
    candidates: [],
    hasVoted: false,
    userTokens: 0,
    loading: true,
    error: null,
    selectedCandidate: null,
  });
  
  // Timer state - 3 minutes = 180 seconds
  const [timeRemaining, setTimeRemaining] = useState(180);
  const [votingActive, setVotingActive] = useState(true);

  const fetchVotingData = useCallback(async () => {
    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      const [candidates, hasVoted, userTokens] = await Promise.all([
        getCandidates(config),
        address ? checkIfVoted(address, config) : Promise.resolve(false),
        address ? getUserTokens(address, config) : Promise.resolve(0),
      ]);

      setState((prev) => ({
        ...prev,
        candidates,
        hasVoted,
        userTokens,
        loading: false,
      }));
    } catch (error) {
      console.error('Error fetching voting data:', error);
      setState((prev) => ({
        ...prev,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch voting data',
        loading: false,
      }));
    }
  }, [address, config]);

  // Refetch immediately when wallet address changes - CRITICAL
  useEffect(() => {
    console.log('Address changed to:', address);
    // Reset state and refetch when address changes
    setState((prev) => ({
      ...prev,
      selectedCandidate: null,
      error: null,
    }));
    if (address) {
      fetchVotingData();
    }
  }, [address]);

  // Poll every 5 seconds
  useEffect(() => {
    fetchVotingData();
    const interval = setInterval(fetchVotingData, 5000);
    return () => clearInterval(interval);
  }, [fetchVotingData]);

  // Countdown timer - 3 minutes
  useEffect(() => {
    if (!votingActive) return;
    
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setVotingActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [votingActive]);

  const castVote = useCallback(
    async (candidateId: number) => {
      if (!address) {
        setState((prev) => ({
          ...prev,
          error: 'Please connect your wallet',
        }));
        return;
      }

      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));
        await castVoteFunc(candidateId, config);
        setState((prev) => ({ ...prev, selectedCandidate: candidateId }));

        // Wait a bit for blockchain to confirm and update
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Refetch data multiple times to ensure it's updated
        for (let i = 0; i < 3; i++) {
          try {
            await fetchVotingData();
            break;
          } catch (err) {
            if (i < 2) {
              await new Promise(resolve => setTimeout(resolve, 1000));
            } else {
              throw err;
            }
          }
        }
      } catch (error) {
        console.error('Error casting vote:', error);
        setState((prev) => ({
          ...prev,
          error:
            error instanceof Error
              ? error.message
              : 'Failed to cast vote',
          loading: false,
        }));
      }
    },
    [address, config, fetchVotingData]
  );

  const resetAllVotes = useCallback(async () => {
    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      await resetAllVotesFunc(config);
      await fetchVotingData();
      setState((prev) => ({ ...prev, error: null }));
    } catch (error) {
      console.error('Error resetting votes:', error);
      setState((prev) => ({
        ...prev,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to reset votes. Only owner can do this!',
        loading: false,
      }));
    }
  }, [config, fetchVotingData]);

  // Calculate winner
  const winner = state.candidates.length > 0
    ? state.candidates.reduce((prev, current) =>
        current.voteCount > prev.voteCount ? current : prev
      )
    : null;

  return { 
    ...state, 
    castVote, 
    refetch: fetchVotingData, 
    resetAllVotes,
    timeRemaining,
    votingActive,
    winner,
  };
}
