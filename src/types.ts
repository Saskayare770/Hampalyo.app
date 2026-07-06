export type Relationship = 'Waalid' | 'Walal' | 'Saaxib' | 'Xiriir' | 'Macallin' | 'Jaar';

export interface Message {
  id: string;
  name: string;
  relationship: Relationship;
  content: string;
  createdAt: any; // Firestore Timestamp
}

export const RELATIONSHIP_LABELS: Record<Relationship, string> = {
  Waalid: 'Waalid (Parent)',
  Walal: 'Walaal (Sibling)',
  Saaxib: 'Saaxiib (Friend)',
  Xiriir: 'Xiriir (Relative)',
  Macallin: 'Macallin (Teacher)',
  Jaar: 'Jaar (Neighbor)',
};

export const RELATIONSHIP_EMOJIS: Record<Relationship, string> = {
  Waalid: '❤️',
  Walal: '🌸',
  Saaxib: '✨',
  Xiriir: '💍',
  Macallin: '🎓',
  Jaar: '🏡',
};
