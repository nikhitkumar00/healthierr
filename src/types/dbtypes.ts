export type Weight = {
  collectionId: string;
  collectionName: string;
  created: string;
  date: string;
  id: string;
  updated: string;
  user: string;
  weight: string;
};

export type User = {
  id: string;
  collectionId: string;
  collectionName: string;
  created: string;
  updated: string;
  email: string;
  emailVisibility: boolean;
  verified: boolean;
  name: string;
  avatar?: string;
};
