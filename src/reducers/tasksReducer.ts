import { TasksState, TaskAction } from '../types';

export const initialTasks: TasksState = [
  { id: 0, text: '参观卡夫卡博物馆', done: true },
  { id: 1, text: '看木偶戏', done: false },
  { id: 2, text: '打卡列侬墙', done: false },
];

export function tasksReducer(tasks: TasksState, action: TaskAction): TasksState {
  switch (action.type) {
    case 'added': {
      return [
        ...tasks,
        {
          id: action.id,
          text: action.text,
          done: false,
        },
      ];
    }
    case 'changed': {
      return tasks.map((t) => {
        if (t.id === action.task.id) {
          return action.task;
        } else {
          return t;
        }
      });
    }
    case 'deleted': {
      return tasks.filter((t) => t.id !== action.id);
    }
    default: {
      throw Error('未知 action: ' + (action as any).type);
    }
  }
}

// 带日志的 reducer（调试用）
export function tasksReducerWithLogging(tasks: TasksState, action: TaskAction): TasksState {
  console.group(`Action: ${action.type}`);
  console.log('Previous State:', tasks);
  console.log('Action:', action);
  
  const newState = tasksReducer(tasks, action);
  
  console.log('Next State:', newState);
  console.groupEnd();
  
  return newState;
}
