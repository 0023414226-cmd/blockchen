'use client';

import { Candidate } from '@/types';
import { useAccount } from 'wagmi';

interface VotingSummaryProps {
  candidates: Candidate[];
  hasVoted: boolean;
  userTokens: number;
  loading: boolean;
}

export function VotingSummary({
  candidates,
  hasVoted,
  userTokens,
  loading,
}: VotingSummaryProps) {
  const { isConnected } = useAccount();

  const totalVotes = candidates.reduce((sum, c) => sum + c.voteCount, 0);
  const winner = candidates.length > 0 
    ? candidates.reduce((max, c) => (c.voteCount > max.voteCount ? c : max))
    : null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {/* Status Card */}
      <div className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg">
        <h3 className="text-sm font-semibold opacity-90 mb-2">Voting Status</h3>
        <p className="text-2xl font-bold mb-2">
          {isConnected ? (
            hasVoted ? (
              <span className="text-green-300">✓ Voted</span>
            ) : (
              <span>Ready</span>
            )
          ) : (
            <span className="text-yellow-300">Not Connected</span>
          )}
        </p>
        <p className="text-xs opacity-75">
          {hasVoted
            ? 'Your vote has been recorded'
            : 'Connect wallet to vote'}
        </p>
      </div>

      {/* Token Balance Card */}
      <div className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg">
        <h3 className="text-sm font-semibold opacity-90 mb-2">
          Your Voting Power
        </h3>
        <p className="text-2xl font-bold mb-2">
          {loading ? 'Loading...' : userTokens.toFixed(2)}
        </p>
        <p className="text-xs opacity-75">Tokens = Votes</p>
      </div>

      {/* Total Votes Card */}
      <div className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg">
        <h3 className="text-sm font-semibold opacity-90 mb-2">Total Votes</h3>
        <p className="text-2xl font-bold mb-2">
          {loading ? 'Loading...' : totalVotes}
        </p>
        <p className="text-xs opacity-75">
          {winner ? `Winner: ${winner.name}` : 'No votes yet'}
        </p>
      </div>
    </div>
  );
}
