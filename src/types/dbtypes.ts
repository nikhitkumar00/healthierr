import { RecordModel } from "pocketbase";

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

export type User = {
  record: RecordModel;
  name: any;
  height: any;
  age: any;
  gender: any;
  target: any;
  friends: any;
  avatar: string | null;
};
