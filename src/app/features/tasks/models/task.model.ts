export interface Task {
  id: string;
  title: string;
  completed: boolean;
  archived: boolean;
  energy: 'LOW' | 'MED' | 'HIGH';
  time: number;
}
