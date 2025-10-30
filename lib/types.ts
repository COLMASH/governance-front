export interface Proposal {
  id: string;  // Stored as string for Redux serialization
  title: string;
  description: string;
  proposer: string;
  timestamp: string;  // Stored as string for Redux serialization
}
