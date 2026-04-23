'use client';

import { Candidate } from '@/types';
import { useAccount } from 'wagmi';

interface CandidateListProps {
  candidates: Candidate[];
  hasVoted: boolean;
  userTokens: number;
  selectedCandidate: number | null;
  onVote: (candidateId: number) => Promise<void>;
  loading: boolean;
  votingActive: boolean;
}

export function CandidateList({
  candidates,
  hasVoted,
  userTokens,
  selectedCandidate,
  onVote,
  loading,
  votingActive,
}: CandidateListProps) {
  const { isConnected } = useAccount();

  if (candidates.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No candidates found
      </div>
    );
  }

  const totalVotes = candidates.reduce((sum, c) => sum + c.voteCount, 0);

  return (
    <div className="space-y-4">
      {candidates.map((candidate) => (
        <div
          key={candidate.id}
          className="p-6 border border-gray-200 rounded-lg hover:border-blue-400 transition"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                {candidate.name}
              </h3>
              <p className="text-sm text-gray-500">ID: {candidate.id}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-blue-600">
                {candidate.voteCount}
              </p>
              <p className="text-sm text-gray-500">
                {candidate.percentage?.toFixed(1)}%
              </p>
            </div>
          </div>

          {/* Vote bar */}
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden mb-4">
            <div
              className="bg-blue-600 h-full transition-all duration-300"
              style={{
                width: `${
                  totalVotes > 0
                    ? (candidate.voteCount / totalVotes) * 100
                    : 0
                }%`,
              }}
            ></div>
          </div>

          {/* Vote button */}
          <button
            onClick={() => onVote(candidate.id)}
            disabled={
              !isConnected ||
              !votingActive ||
              hasVoted ||
              loading ||
              userTokens === 0 ||
              selectedCandidate === candidate.id
            }
            className={`w-full py-2 rounded-lg font-semibold transition ${
              !isConnected || userTokens === 0
                ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                : !votingActive
                  ? 'bg-red-400 text-white cursor-not-allowed'
                  : hasVoted
                    ? selectedCandidate === candidate.id
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-400 text-gray-600 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer'
            }`}
          >
            {!isConnected
              ? 'Connect Wallet'
              : !votingActive
                ? 'Voting Ended'
                : userTokens === 0
                  ? 'No Voting Tokens'
                  : hasVoted
                    ? selectedCandidate === candidate.id
                      ? '✓ Voted'
                      : 'Already Voted'
                    : loading
                      ? 'Voting...'
                      : `Vote (${userTokens.toFixed(2)} tokens)`}
          </button>
        </div>
      ))}
    </div>
  );
}
