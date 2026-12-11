// Conference tracks aligned with the AIQSEC theme: AI, quantum computing and security (IEEE proposal, para 5).
//
// TODO(organisers): IEEE asks for a named domain expert as chair of each track.
// Add confirmed chairs (with email consent on file) to `chairs`, e.g.
//   { name: 'Dr. A. Example', affiliation: 'Institute, City', country: 'India', scopusId: '57190000000' }
// Pages show "Track chairs to be announced" while a track's list is empty.

export const TRACKS = [
  {
    id: 'ai',
    code: 'T1',
    title: 'Artificial Intelligence & Machine Learning',
    summary:
      'Learning systems that are accurate, explainable and dependable enough to be trusted in critical settings.',
    topics: [
      'Foundation models and large language models',
      'Explainable and interpretable AI',
      'Trustworthy, fair and responsible AI',
      'Federated and privacy-preserving learning',
      'Edge AI and efficient inference',
      'Computer vision and multimodal learning',
      'AI for healthcare, agriculture and smart cities',
    ],
    chairs: [],
  },
  {
    id: 'quantum',
    code: 'T2',
    title: 'Quantum Computing & Quantum Information',
    summary:
      'Algorithms, software and hardware that move quantum computing from the laboratory to useful applications.',
    topics: [
      'Quantum algorithms and complexity',
      'Quantum machine learning',
      'Quantum software, compilers and simulation',
      'Noisy intermediate-scale quantum (NISQ) applications',
      'Quantum error correction and fault tolerance',
      'Quantum networks and the quantum internet',
      'Hybrid quantum–classical computing',
    ],
    chairs: [],
  },
  {
    id: 'security',
    code: 'T3',
    title: 'Cyber Security, Privacy & Digital Forensics',
    summary:
      'Defending systems, networks and data, and investigating incidents when defences fail.',
    topics: [
      'Network and system security',
      'Zero-trust architectures',
      'Cyber threat intelligence and malware analysis',
      'Intrusion detection and incident response',
      'Digital and memory forensics',
      'Privacy engineering and data protection',
      'Security of critical infrastructure',
    ],
    chairs: [],
  },
  {
    id: 'crypto',
    code: 'T4',
    title: 'Post-Quantum & Applied Cryptography',
    summary:
      'Cryptography that stays secure once large quantum computers exist, and the systems that deploy it.',
    topics: [
      'Lattice-, code- and hash-based cryptography',
      'Migration to post-quantum standards',
      'Quantum key distribution',
      'Homomorphic encryption and secure computation',
      'Zero-knowledge proofs',
      'Blockchain and distributed-ledger security',
      'Lightweight cryptography for IoT',
    ],
    chairs: [],
  },
  {
    id: 'ai-security',
    code: 'T5',
    title: 'AI for Security & Security of AI',
    summary:
      'Using AI to detect and stop attacks, and protecting AI models themselves from attack and misuse.',
    topics: [
      'AI-driven anomaly and intrusion detection',
      'Adversarial machine learning and robustness',
      'Security and safety of large language models',
      'Deepfake and synthetic-media detection',
      'Model privacy, watermarking and provenance',
      'Fraud and misinformation detection',
      'AI-assisted vulnerability discovery',
    ],
    chairs: [],
  },
  {
    id: 'systems',
    code: 'T6',
    title: 'Secure Intelligent Systems & Infrastructure',
    summary:
      'Cloud, edge, IoT and cyber-physical systems that combine intelligence with security by design.',
    topics: [
      'IoT and cyber-physical system security',
      'Cloud, edge and fog computing security',
      '5G/6G and software-defined network security',
      'Smart-grid and industrial control system security',
      'Secure autonomous and robotic systems',
      'Trusted hardware and hardware security',
      'Resilient and self-healing systems',
    ],
    chairs: [],
  },
];
