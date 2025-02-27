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

export type WeightData = {
  id: string;
  date: string;
  weight: number;
  bmi: number;
  change: number | null;
};
