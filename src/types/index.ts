// 任务相关类型定义
export interface Task {
  id: number;
  text: string;
  done: boolean;
}

export type TasksState = Task[];

export type TaskAction = 
  | { type: 'added'; id: number; text: string }
  | { type: 'changed'; task: Task }
  | { type: 'deleted'; id: number };

// 消息应用相关类型定义
export interface Contact {
  id: number;
  name: string;
  email: string;
}

export interface MessengerState {
  selectedId: number;
  messages: Record<number, string>;
}

export type MessengerAction =
  | { type: 'changed_selection'; contactId: number }
  | { type: 'edited_message'; message: string }
  | { type: 'sent_message' };

// 应用状态类型（复杂示例）
export interface AppState {
  tasks: Task[];
  filter: 'all' | 'active' | 'completed';
  loading: boolean;
  error: string | null;
}

export type AppAction =
  | { type: 'tasks/add'; payload: Omit<Task, 'id'> }
  | { type: 'tasks/toggle'; payload: { id: number } }
  | { type: 'tasks/delete'; payload: { id: number } }
  | { type: 'filter/set'; payload: AppState['filter'] }
  | { type: 'loading/set'; payload: boolean }
  | { type: 'error/set'; payload: string | null };
