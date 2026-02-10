export interface Task {
  id: number;
  user_id: string;
  title: string;
  description?: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export type NewTask = Omit<Task, 'id' | 'user_id' | 'created_at' | 'updated_at'>;
