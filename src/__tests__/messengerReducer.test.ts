import { messengerReducer, initialState } from '../reducers/messengerReducer';
import { MessengerAction } from '../types';

describe('messengerReducer', () => {
  test('应该切换选中的联系人', () => {
    const action: MessengerAction = {
      type: 'changed_selection',
      contactId: 2,
    };
    
    const newState = messengerReducer(initialState, action);
    
    expect(newState.selectedId).toBe(2);
    expect(newState.messages).toEqual(initialState.messages);
  });

  test('应该编辑当前选中联系人的消息', () => {
    const action: MessengerAction = {
      type: 'edited_message',
      message: 'Hello, how are you?',
    };
    
    const newState = messengerReducer(initialState, action);
    
    expect(newState.selectedId).toBe(initialState.selectedId);
    expect(newState.messages[initialState.selectedId]).toBe('Hello, how are you?');
    
    // 其他联系人的消息应该保持不变
    expect(newState.messages[1]).toBe(initialState.messages[1]);
    expect(newState.messages[2]).toBe(initialState.messages[2]);
  });

  test('应该发送消息（清空输入框）', () => {
    const action: MessengerAction = {
      type: 'sent_message',
    };
    
    const newState = messengerReducer(initialState, action);
    
    expect(newState.selectedId).toBe(initialState.selectedId);
    expect(newState.messages[initialState.selectedId]).toBe('');
    
    // 其他联系人的消息应该保持不变
    expect(newState.messages[1]).toBe(initialState.messages[1]);
    expect(newState.messages[2]).toBe(initialState.messages[2]);
  });

  test('应该处理未知action', () => {
    const action = { type: 'unknown' } as any;
    
    expect(() => messengerReducer(initialState, action))
      .toThrow('未知 action：unknown');
  });

  test('应该保持状态不可变性', () => {
    const action: MessengerAction = {
      type: 'edited_message',
      message: 'New message',
    };
    
    const newState = messengerReducer(initialState, action);
    
    // 新状态应该是不同的对象
    expect(newState).not.toBe(initialState);
    expect(newState.messages).not.toBe(initialState.messages);
    
    // 原状态应该保持不变
    expect(initialState.messages[0]).toBe('Hello, Taylor');
  });
});
