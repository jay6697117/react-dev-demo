import { tasksReducer } from '../reducers/tasksReducer';
import { Task, TaskAction } from '../types';

describe('tasksReducer', () => {
  const initialState: Task[] = [
    { id: 1, text: '学习React', done: false },
    { id: 2, text: '写文档', done: true },
  ];

  test('应该添加新任务', () => {
    const action: TaskAction = {
      type: 'added',
      id: 3,
      text: '测试代码',
    };
    
    const newState = tasksReducer(initialState, action);
    
    expect(newState).toHaveLength(3);
    expect(newState[2]).toEqual({
      id: 3,
      text: '测试代码',
      done: false,
    });
    
    // 确保原状态没有被修改
    expect(initialState).toHaveLength(2);
  });

  test('应该删除任务', () => {
    const action: TaskAction = {
      type: 'deleted',
      id: 1,
    };
    
    const newState = tasksReducer(initialState, action);
    
    expect(newState).toHaveLength(1);
    expect(newState.find(t => t.id === 1)).toBeUndefined();
    expect(newState[0].id).toBe(2);
  });

  test('应该更新任务', () => {
    const updatedTask: Task = {
      id: 1,
      text: '学习React Hooks',
      done: true,
    };
    
    const action: TaskAction = {
      type: 'changed',
      task: updatedTask,
    };
    
    const newState = tasksReducer(initialState, action);
    
    expect(newState[0]).toEqual(updatedTask);
    expect(newState[1]).toEqual(initialState[1]); // 其他任务不变
  });

  test('应该处理未知action', () => {
    const action = { type: 'unknown' } as any;
    
    expect(() => tasksReducer(initialState, action))
      .toThrow('未知 action: unknown');
  });

  test('应该保持状态不可变性', () => {
    const action: TaskAction = {
      type: 'added',
      id: 3,
      text: '新任务',
    };
    
    const newState = tasksReducer(initialState, action);
    
    // 新状态应该是不同的对象
    expect(newState).not.toBe(initialState);
    
    // 原状态应该保持不变
    expect(initialState).toEqual([
      { id: 1, text: '学习React', done: false },
      { id: 2, text: '写文档', done: true },
    ]);
  });
});
