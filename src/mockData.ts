import type { Course, Assignment } from './types';

export const SAMPLE_COURSES: Course[] = [
  {
    id: 'cs301',
    code: 'CS 301',
    name: 'Distributed Systems & Cloud Computing',
    professor: 'Dr. Evelyn Vance',
    email: 'evance@university.edu',
    officeHours: 'Tues & Thurs 2:00 PM - 4:00 PM (Science Hall 412)',
    color: '#0A84FF', // blue
    creditHours: 4,
    syllabusSummary: 'RPC protocols, Raft consensus algorithm, scalability, CAP theorem, and event-driven microservices.',
    gradingBreakdown: [
      { item: 'Raft Consensus Project', weight: 30 },
      { item: 'Midterm Exam', weight: 25 },
      { item: 'Final Exam', weight: 25 },
      { item: 'Weekly Labs', weight: 20 }
    ],
    keyTopics: ['Consensus & Raft', 'Fault Tolerance', 'Vector Clocks', 'Distributed Storage'],
    targetGrade: 'A',
    personalPriority: 'high',
    personalNotes: 'Focus on passing the Raft leader election test suites early.',
    targetBufferDays: 2
  },
  {
    id: 'math240',
    code: 'MATH 240',
    name: 'Linear Algebra & Matrix Decompositions',
    professor: 'Prof. Marcus Chen',
    email: 'mchen@university.edu',
    officeHours: 'Mon & Wed 10:00 AM - 12:00 PM (Math Tower 208)',
    color: '#5E5CE6', // purple
    creditHours: 3,
    syllabusSummary: 'Vector spaces, eigenvalues, SVD (Singular Value Decomposition), PCA, and matrix factorizations.',
    gradingBreakdown: [
      { item: 'Midterm Exam 1', weight: 20 },
      { item: 'Midterm Exam 2', weight: 20 },
      { item: 'Final Exam', weight: 35 },
      { item: 'Problem Sets', weight: 25 }
    ],
    keyTopics: ['Eigenvalues', 'Singular Value Decomposition', 'Projections', 'Spectral Theorem'],
    targetGrade: 'A-',
    personalPriority: 'high',
    personalNotes: 'Review proof techniques with math study group on Tuesdays.',
    targetBufferDays: 1
  },
  {
    id: 'ai415',
    code: 'AI 415',
    name: 'Generative AI & Transformer Models',
    professor: 'Dr. Tariq Al-Mansoor',
    email: 'talmansoor@university.edu',
    officeHours: 'Friday 1:00 PM - 3:00 PM (Turing Pavilion 102)',
    color: '#10b981', // emerald
    creditHours: 3,
    syllabusSummary: 'Multi-head attention, rotary positional embeddings, LoRA fine-tuning, and RAG architectures.',
    gradingBreakdown: [
      { item: 'Transformer Project', weight: 35 },
      { item: 'Midterm Research Exam', weight: 25 },
      { item: 'RAG Benchmark', weight: 25 },
      { item: 'Paper Critiques', weight: 15 }
    ],
    keyTopics: ['Multi-Head Attention', 'Rotary Embeddings', 'LoRA / QLoRA', 'RAG Retrieval'],
    targetGrade: 'A',
    personalPriority: 'high',
    personalNotes: 'Benchmark GPU inference memory usage on Google Colab.',
    targetBufferDays: 3
  },
  {
    id: 'bio210',
    code: 'BIO 210',
    name: 'Computational Genomics',
    professor: 'Dr. Sarah Jenkins',
    email: 'sjenkins@university.edu',
    officeHours: 'Wednesday 3:00 PM - 5:00 PM (BioCenter 304)',
    color: '#f59e0b', // amber
    creditHours: 4,
    syllabusSummary: 'Dynamic programming sequence alignment (Needleman-Wunsch, Smith-Waterman) and hidden Markov models.',
    gradingBreakdown: [
      { item: 'Alignment Benchmarks', weight: 30 },
      { item: 'Midterm Exam', weight: 25 },
      { item: 'Final Lab Paper', weight: 25 },
      { item: 'Homework Sets', weight: 20 }
    ],
    keyTopics: ['Smith-Waterman Alignment', 'Hidden Markov Models', 'Viterbi Algorithm'],
    targetGrade: 'B+',
    personalPriority: 'normal',
    personalNotes: 'Use Rust bindings for fast matrix computations.',
    targetBufferDays: 1
  }
];

export const SAMPLE_ASSIGNMENTS: Assignment[] = [
  // Week 3
  {
    id: 'asg-w3',
    courseId: 'cs301',
    courseCode: 'CS 301',
    courseName: 'Distributed Systems',
    courseColor: '#0A84FF',
    title: 'Lab 1: RPC Network Protocols & Sockets',
    type: 'lab',
    dueDate: '2026-09-18', // Week 3
    dueTime: '11:59 PM',
    weightPercentage: 5,
    estimatedHours: 8,
    difficulty: 'medium',
    completed: true,
    notes: 'Socket communication and byte serialization in Go/Python.',
    rubricCriteria: ['Graceful error recovery', 'Thread safety']
  },
  // Week 6
  {
    id: 'asg-w6',
    courseId: 'math240',
    courseCode: 'MATH 240',
    courseName: 'Linear Algebra',
    courseColor: '#5E5CE6',
    title: 'Problem Set 3: Subspaces & Gram-Schmidt',
    type: 'homework',
    dueDate: '2026-10-09', // Week 6
    dueTime: '5:00 PM',
    weightPercentage: 5,
    estimatedHours: 10,
    difficulty: 'medium',
    completed: true,
    notes: 'Orthogonal projections and QR decomposition proofs.',
    rubricCriteria: ['Step-by-step proof logic', 'Matrix calculation accuracy']
  },
  // Week 8 (Midterms)
  {
    id: 'asg-w8-1',
    courseId: 'cs301',
    courseCode: 'CS 301',
    courseName: 'Distributed Systems',
    courseColor: '#0A84FF',
    title: 'Midterm Exam: RPC & Vector Clocks',
    type: 'exam',
    dueDate: '2026-10-23', // Week 8
    dueTime: '10:00 AM',
    weightPercentage: 25,
    estimatedHours: 18,
    difficulty: 'critical',
    completed: true,
    notes: 'In-person closed-book 80-minute exam in Science Hall.',
    rubricCriteria: ['Lamport timestamps', 'Failure scenarios']
  },
  {
    id: 'asg-w8-2',
    courseId: 'ai415',
    courseCode: 'AI 415',
    courseName: 'Generative AI',
    courseColor: '#10b981',
    title: 'Paper Critique: Attention Is All You Need',
    type: 'paper',
    dueDate: '2026-10-23', // Week 8
    dueTime: '11:59 PM',
    weightPercentage: 10,
    estimatedHours: 6,
    difficulty: 'low',
    completed: true,
    notes: 'Critical analysis of scaled dot-product vs additive attention.',
    rubricCriteria: ['Comparative analysis', 'Clarity']
  },
  // Week 10
  {
    id: 'asg-w10',
    courseId: 'ai415',
    courseCode: 'AI 415',
    courseName: 'Generative AI',
    courseColor: '#10b981',
    title: 'Project 1: PyTorch Self-Attention from Scratch',
    type: 'project',
    dueDate: '2026-11-06', // Week 10
    dueTime: '11:59 PM',
    weightPercentage: 20,
    estimatedHours: 16,
    difficulty: 'high',
    completed: false,
    notes: 'Implement scaled dot-product attention with causal mask without using torch.nn.MultiheadAttention.',
    rubricCriteria: ['Correct causal masking', 'Output match with PyTorch within 1e-5']
  },
  // Week 12
  {
    id: 'asg-w12',
    courseId: 'bio210',
    courseCode: 'BIO 210',
    courseName: 'Computational Genomics',
    courseColor: '#f59e0b',
    title: 'Smith-Waterman Local Sequence Alignment',
    type: 'lab',
    dueDate: '2026-11-20', // Week 12
    dueTime: '11:59 PM',
    weightPercentage: 15,
    estimatedHours: 12,
    difficulty: 'medium',
    completed: false,
    notes: 'Dynamic programming matrix and traceback for local alignment.',
    rubricCriteria: ['Affine gap penalty', 'Execution speed']
  },
  // Week 14 (Crunch Deadlock Week)
  {
    id: 'asg-w14-1',
    courseId: 'cs301',
    courseCode: 'CS 301',
    courseName: 'Distributed Systems',
    courseColor: '#0A84FF',
    title: 'Raft Consensus: Leader Election & Log Replication',
    type: 'project',
    dueDate: '2026-12-04', // Week 14
    dueTime: '11:59 PM',
    weightPercentage: 15,
    estimatedHours: 20,
    difficulty: 'critical',
    completed: false,
    notes: 'Pass all 2A and 2B unit tests with network partition failures.',
    rubricCriteria: ['Election safety', 'Log matching invariant']
  },
  {
    id: 'asg-w14-2',
    courseId: 'math240',
    courseCode: 'MATH 240',
    courseName: 'Linear Algebra',
    courseColor: '#5E5CE6',
    title: 'Midterm Exam 2: Spectral Theorem & SVD',
    type: 'exam',
    dueDate: '2026-12-05', // Week 14
    dueTime: '10:00 AM',
    weightPercentage: 20,
    estimatedHours: 16,
    difficulty: 'critical',
    completed: false,
    notes: 'Comprehensive exam covering symmetric matrices, SVD, and PCA.',
    rubricCriteria: ['Spectral decomposition proofs', 'Rayleigh quotient']
  },
  {
    id: 'asg-w14-3',
    courseId: 'ai415',
    courseCode: 'AI 415',
    courseName: 'Generative AI',
    courseColor: '#10b981',
    title: 'RAG Retrieval Benchmark Report',
    type: 'project',
    dueDate: '2026-12-05', // Week 14
    dueTime: '11:59 PM',
    weightPercentage: 15,
    estimatedHours: 12,
    difficulty: 'high',
    completed: false,
    notes: 'Dense passage retrieval vs BM25 evaluation benchmark on SQuAD dataset.',
    rubricCriteria: ['Recall@10 metric', 'Ablation study']
  },
  // Week 16 (Finals Week)
  {
    id: 'asg-w16-1',
    courseId: 'math240',
    courseCode: 'MATH 240',
    courseName: 'Linear Algebra',
    courseColor: '#5E5CE6',
    title: 'Comprehensive Final Examination',
    type: 'exam',
    dueDate: '2026-12-18', // Week 16
    dueTime: '9:00 AM',
    weightPercentage: 35,
    estimatedHours: 25,
    difficulty: 'critical',
    completed: false,
    notes: '3-hour cumulative examination in Math Tower Room 101.',
    rubricCriteria: ['Complete semester concepts', 'Proof rigor']
  },
  {
    id: 'asg-w16-2',
    courseId: 'cs301',
    courseCode: 'CS 301',
    courseName: 'Distributed Systems',
    courseColor: '#0A84FF',
    title: 'Final Capstone: Fault-Tolerant Key-Value Store',
    type: 'project',
    dueDate: '2026-12-18', // Week 16
    dueTime: '11:59 PM',
    weightPercentage: 25,
    estimatedHours: 22,
    difficulty: 'critical',
    completed: false,
    notes: 'Final storage benchmark and snapshotting implementation.',
    rubricCriteria: ['Zero data loss on node failure', 'Linearizable reads']
  }
];
