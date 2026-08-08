export const CYBER_TITLES = [
  "Student Founder / CEO",
  "Chief Chaos Officer",
  "Code Sorcerer",
  "Zero-Day Wizard",
  "Prompt Alchemist",
  "10x Bug Creator",
  "Late Night Shipper",
  "Smart Contract Specialist",
  "Kernel Panic Whisperer",
  "GPU Overclocker",
  "Coffee Transmuter",
  "DeFi Liquidity Nomad",
  "Neural Net Architect",
  "Fullstack Cyberpunk",
  "Bytecode Executioner",
  "Distributed Systems Monk",
  "Rust Safety Advocate",
  "Goa Coastal Shipper",
  "Hacker House Captain",
  "Protocol Architect",
  "ZK-Proof Researcher",
  "Web3 Infrastructure Lead",
  "Full-Chain Strategist",
  "Mainnet Deployer",
  "Vibe Coding Specialist",
  "Kernel Engineer",
  "Autonomous Agent Developer",
  "AI Research Fellow"
];

export function getRandomTitle(currentTitle = '') {
  const filtered = CYBER_TITLES.filter(t => t !== currentTitle);
  const randomIndex = Math.floor(Math.random() * filtered.length);
  return filtered[randomIndex];
}

export const SAMPLE_STACKS = [
  "AI Architect // Rust",
  "Solidity // Web3",
  "Fullstack // Next.js + TS",
  "Systems // C++ & WASM",
  "Design // Creative Tech",
  "Infra // Kubernetes + Go",
  "ML / Agentic AI // Python",
  "Security // Smart Contracts"
];

export function generateBadgeId() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `HHG-2026-${num}`;
}
