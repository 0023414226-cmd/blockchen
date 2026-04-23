'use client';

import { useState, useEffect } from 'react';
import { WalletConnect } from '@/components/WalletConnect';
import { CandidateList } from '@/components/CandidateList';
import { VotingSummary } from '@/components/VotingSummary';
import { useVoting } from '@/hooks/useVoting';
import { ContractConfig } from '@/types';

// Configuration for smart contracts
const VOTING_CONFIG: ContractConfig = {
  tokenAddress: process.env.NEXT_PUBLIC_TOKEN_ADDRESS || '0x0000000000000000000000000000000000000000',
  votingAddress: process.env.NEXT_PUBLIC_VOTING_ADDRESS || '0x0000000000000000000000000000000000000000',
  chainId: parseInt(process.env.NEXT_PUBLIC_CHAIN_ID || '1'),
};

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const { candidates, hasVoted, userTokens, loading, error, selectedCandidate, castVote, refetch, resetAllVotes, timeRemaining, votingActive, winner } = useVoting(VOTING_CONFIG);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleResetVotes = async () => {
    if (window.confirm('🔄 Reset all votes? This action cannot be undone!')) {
      await resetAllVotes();
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      {/* Header */}
      <header className="mb-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                🗳️ Blockchain Voting System
              </h1>
              <p className="text-gray-600">
                Decentralized voting powered by ERC20 tokens on Ethereum
              </p>
            </div>
            <div className="flex gap-4 items-center flex-col">
              {/* Countdown Timer */}
              <div className={`text-center px-4 py-2 rounded-lg font-bold text-lg ${
                votingActive
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-red-100 text-red-700'
              }`}>
                <div className="text-2xl">
                  {String(Math.floor(timeRemaining / 60)).padStart(2, '0')}:
                  {String(timeRemaining % 60).padStart(2, '0')}
                </div>
                <div className="text-xs">
                  {votingActive ? '⏱️ Time Remaining' : '✓ Voting Ended'}
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={handleResetVotes}
                  className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-medium transition"
                  title="Admin only - Reset all votes"
                >
                  🔄 Reset
                </button>
                <WalletConnect />
              </div>
            </div>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg mb-4">
              {error}
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto">
        {loading && candidates.length === 0 ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 text-lg">Loading voting data...</p>
          </div>
        ) : (
          <>
            {/* Summary Cards */}
            <VotingSummary
              candidates={candidates}
              hasVoted={hasVoted}
              userTokens={userTokens}
              loading={loading}
            />

            {/* Candidates Section */}
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Candidates
              </h2>
              <CandidateList
                candidates={candidates}
                hasVoted={hasVoted}
                userTokens={userTokens}
                selectedCandidate={selectedCandidate}
                onVote={castVote}
                loading={loading}
                votingActive={votingActive}
              />
            </div>

            {/* Winner Section - Show when voting ends */}
            {!votingActive && winner && (
              <div className="bg-gradient-to-r from-yellow-100 to-amber-100 border-2 border-yellow-400 rounded-xl p-8 mb-8 shadow-lg">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-yellow-700 mb-3">
                    🎉 Election Results 🎉
                  </h2>
                  <div className="bg-white rounded-lg p-6">
                    <p className="text-gray-600 text-sm mb-2">Winner:</p>
                    <p className="text-4xl font-bold text-yellow-600 mb-4">
                      {winner.name}
                    </p>
                    <p className="text-xl text-gray-700">
                      Total Votes: <span className="font-bold">{winner.voteCount}</span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Info Section */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-blue-900 mb-2">ℹ️ How it works</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Connect your MetaMask wallet to access voting</li>
                <li>• Your voting power equals the number of tokens you hold</li>
                <li>• Each token represents one vote</li>
                <li>• Once you vote, your choice is recorded on the blockchain</li>
                <li>• Vote counts and percentages update in real-time</li>
              </ul>
            </div>

            {/* Contract Info */}
            <div className="bg-gray-100 rounded-lg p-4 text-sm text-gray-700">
              <p className="mb-2">
                <strong>Token Contract:</strong> {VOTING_CONFIG.tokenAddress.substring(0, 10)}...
              </p>
              <p>
                <strong>Voting Contract:</strong> {VOTING_CONFIG.votingAddress.substring(0, 10)}...
              </p>
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 text-center text-gray-600 text-sm">
        <p>Blockchain Voting System © 2024 | Powered by Ethereum & Next.js</p>
      </footer>
    </div>
  );
}
