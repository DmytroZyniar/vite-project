export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string; 
  tags: string[];
  priority: Priority;
  projectId?: string;
}

export interface Project {
  id: string;
  name: string;
}
