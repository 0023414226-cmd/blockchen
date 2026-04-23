// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

interface IERC20 {
    function balanceOf(address account) external view returns (uint256);
}

contract VotingContract {
    struct Candidate {
        uint256 id;
        string name;
        uint256 voteCount;
    }
    
    IERC20 public votingToken;
    address public owner;
    
    Candidate[] public candidates;
    mapping(address => bool) public hasVoted;
    mapping(address => uint256) public voterTokens;
    mapping(address => uint256) public votedCandidateId;
    address[] private voters;
    
    event VoteCast(
        address indexed voter,
        uint256 indexed candidateId,
        uint256 voteWeight
    );
    
    event CandidateAdded(uint256 indexed candidateId, string name);
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this");
        _;
    }
    
    constructor(address _tokenAddress) {
        votingToken = IERC20(_tokenAddress);
        owner = msg.sender;

        // 2 ứng viên cứng (tự có sẵn sau khi deploy)
        candidates.push(Candidate({
            id: 0,
            name: unicode"NGƯỜI ĐƯỢC BẦU CỬ 1",
            voteCount: 0
        }));
        emit CandidateAdded(0, unicode"NGƯỜI ĐƯỢC BẦU CỬ 1");

        candidates.push(Candidate({
            id: 1,
            name: unicode"NGƯỜI ĐƯỢC BẦU CỬ 2",
            voteCount: 0
        }));
        emit CandidateAdded(1, unicode"NGƯỜI ĐƯỢC BẦU CỬ 2");
    }
    
    function addCandidate(string memory _name) public onlyOwner {
        uint256 candidateId = candidates.length;
        candidates.push(Candidate({
            id: candidateId,
            name: _name,
            voteCount: 0
        }));
        
        emit CandidateAdded(candidateId, _name);
    }
    
    function vote(uint256 _candidateId) public {
        require(_candidateId < candidates.length, "Invalid candidate");
        require(!hasVoted[msg.sender], "You already voted");
        
        uint256 tokenBalance = votingToken.balanceOf(msg.sender);
        require(tokenBalance > 0, "You have no voting tokens");

        voters.push(msg.sender);
        hasVoted[msg.sender] = true;
        voterTokens[msg.sender] = tokenBalance;
        votedCandidateId[msg.sender] = _candidateId;
        candidates[_candidateId].voteCount += tokenBalance;
        
        emit VoteCast(msg.sender, _candidateId, tokenBalance);
    }
    
    function revokeVote() public {
        require(hasVoted[msg.sender], "You haven't voted yet");

        uint256 candidateId = votedCandidateId[msg.sender];
        require(candidateId < candidates.length, "Invalid candidate");

        uint256 tokenBalance = voterTokens[msg.sender];
        hasVoted[msg.sender] = false;
        voterTokens[msg.sender] = 0;
        votedCandidateId[msg.sender] = 0;

        if (candidates[candidateId].voteCount >= tokenBalance) {
            candidates[candidateId].voteCount -= tokenBalance;
        } else {
            candidates[candidateId].voteCount = 0;
        }
    }
    
    function resetVoter(address _voter) public onlyOwner {
        if (hasVoted[_voter]) {
            uint256 candidateId = votedCandidateId[_voter];
            uint256 tokenBalance = voterTokens[_voter];

            if (candidateId < candidates.length && tokenBalance > 0) {
                if (candidates[candidateId].voteCount >= tokenBalance) {
                    candidates[candidateId].voteCount -= tokenBalance;
                } else {
                    candidates[candidateId].voteCount = 0;
                }
            }

            hasVoted[_voter] = false;
            voterTokens[_voter] = 0;
            votedCandidateId[_voter] = 0;
        }
    }
    
    function resetAllVotes() public onlyOwner {
        for (uint256 i = 0; i < candidates.length; i++) {
            candidates[i].voteCount = 0;
        }

        // allow all previous voters to vote again
        for (uint256 i = 0; i < voters.length; i++) {
            address v = voters[i];
            hasVoted[v] = false;
            voterTokens[v] = 0;
            votedCandidateId[v] = 0;
        }

        delete voters;
    }
    
    function getCandidates() public view returns (Candidate[] memory) {
        return candidates;
    }
    
    function getCandidateCount() public view returns (uint256) {
        return candidates.length;
    }
    
    function getVoterTokens(address _voter) public view returns (uint256) {
        return voterTokens[_voter];
    }
    
    function getTotalVotes() public view returns (uint256) {
        uint256 total = 0;
        for (uint256 i = 0; i < candidates.length; i++) {
            total += candidates[i].voteCount;
        }
        return total;
    }
}
