export const benchmark = {
  title: 'When does partitioning pay off?',
  subtitle: 'A PostgreSQL hot-partition benchmark',
  status: 'Full write-up in progress',
  setup: [
    'PostgreSQL 15 in Docker',
    '50M rows per database',
    '4 GB RAM · 2 CPU cores',
    '105 weekly partitions',
    'pgbench · 20 clients',
  ],
  reads: {
    label: 'Read throughput (TPS)',
    normal: 20184,
    partitioned: 25753,
    delta: '+27.5%',
  },
  latency: {
    label: 'Average latency',
    normal: '0.991 ms',
    partitioned: '0.777 ms',
    delta: '−22%',
  },
  writes: {
    label: 'Updates that move rows between partitions (2 min)',
    durationSeconds: 120,
    normal: 262895,
    partitioned: 33,
  },
  takeaway:
    'Partitioning recent data made a read-heavy feed noticeably faster, and made updates to the partition key almost unusable. The win depends entirely on the workload.',
};

export const noteTopics = [
  { topic: 'Databases', count: 21 },
  { topic: 'Distributed systems', count: 12 },
  { topic: 'Algorithms', count: 8 },
  { topic: 'Data structures', count: 6 },
  { topic: 'Backend', count: 4 },
  { topic: 'Architecture', count: 3 },
  { topic: 'Cloud native', count: 3 },
  { topic: 'C++', count: 3 },
];

export const noteCount = 65;

const notesBase = 'https://github.com/Ahmed3656/Notes/blob/main/';

export const featuredNotes = [
  { title: 'Raft Consensus', topic: 'Distributed systems', path: 'Distributed Systems/04. Raft Consensus.md' },
  { title: 'Consistency Models', topic: 'Distributed systems', path: 'Distributed Systems/08. Consistency Models.md' },
  { title: 'Concurrency Control', topic: 'Databases', path: 'Database/07. Concurrency Control.md' },
  { title: 'Indexing', topic: 'Databases', path: 'Database/03. Indexing.md' },
  { title: 'Partitioning', topic: 'Databases', path: 'Database/05. Partitioning.md' },
  { title: 'Node.js Architecture', topic: 'Backend', path: 'Backend/0.01 Node.js Architecture.md' },
].map((note) => ({ ...note, href: notesBase + encodeURI(note.path) }));
