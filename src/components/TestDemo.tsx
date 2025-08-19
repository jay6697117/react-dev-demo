import { useState } from 'react';
import { testRunner, test, expect, describe } from '../utils/testRunner';
import { tasksReducer } from '../reducers/tasksReducer';
import { messengerReducer, initialState } from '../reducers/messengerReducer';
import type { Task, TaskAction, MessengerAction } from '../types';

export default function TestDemo() {
  const [testResults, setTestResults] = useState<any[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const runTests = () => {
    setIsRunning(true);
    testRunner.clear();

    // 任务管理器测试
    describe('tasksReducer', () => {
      const initialTasks: Task[] = [
        { id: 1, text: '学习React', done: false },
        { id: 2, text: '写文档', done: true },
      ];

      test('应该添加新任务', () => {
        const action: TaskAction = {
          type: 'added',
          id: 3,
          text: '测试代码',
        };

        const newState = tasksReducer(initialTasks, action);

        expect(newState).toHaveLength(3);
        expect(newState[2]).toEqual({
          id: 3,
          text: '测试代码',
          done: false,
        });
      });

      test('应该删除任务', () => {
        const action: TaskAction = {
          type: 'deleted',
          id: 1,
        };

        const newState = tasksReducer(initialTasks, action);

        expect(newState).toHaveLength(1);
        expect(newState.find(t => t.id === 1)).toBeUndefined();
      });

      test('应该处理未知action', () => {
        const action = { type: 'unknown' } as any;

        expect(() => tasksReducer(initialTasks, action)).toThrow('未知 action');
      });
    });

    // 消息应用测试
    describe('messengerReducer', () => {
      test('应该切换选中的联系人', () => {
        const action: MessengerAction = {
          type: 'changed_selection',
          contactId: 2,
        };

        const newState = messengerReducer(initialState, action);

        expect(newState.selectedId).toBe(2);
      });

      test('应该编辑消息', () => {
        const action: MessengerAction = {
          type: 'edited_message',
          message: 'Hello, world!',
        };

        const newState = messengerReducer(initialState, action);

        expect(newState.messages[initialState.selectedId]).toBe('Hello, world!');
      });
    });

    const results = testRunner.run();
    setTestResults(results);
    setIsRunning(false);
  };

  const styles = {
    testDemo: {
      padding: '20px',
      maxWidth: '100%',
      margin: 0,
      color: '#333'
    },
    runTestsButton: {
      padding: '12px 24px',
      backgroundColor: isRunning ? '#6c757d' : '#007bff',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      cursor: isRunning ? 'not-allowed' : 'pointer',
      fontSize: '16px',
      margin: '20px 0'
    },
    testResults: {
      background: '#f8f9fa',
      borderRadius: '8px',
      padding: '20px',
      margin: '20px 0'
    },
    resultsSummary: {
      display: 'flex',
      gap: '20px',
      marginBottom: '15px',
      fontWeight: 'bold'
    },
    passed: {
      color: '#28a745'
    },
    failed: {
      color: '#dc3545'
    },
    testList: {
      listStyle: 'none',
      padding: 0
    },
    testItem: {
      padding: '10px',
      margin: '5px 0',
      borderRadius: '4px',
      borderLeft: '4px solid'
    },
    testItemPassed: {
      background: '#d4edda',
      borderColor: '#28a745'
    },
    testItemFailed: {
      background: '#f8d7da',
      borderColor: '#dc3545'
    },
    testName: {
      fontWeight: '500',
      color: '#333'
    },
    errorMessage: {
      color: '#721c24',
      fontSize: '14px',
      marginTop: '5px',
      fontFamily: 'monospace'
    },
    testInfo: {
      background: '#e7f3ff',
      borderRadius: '8px',
      padding: '20px',
      margin: '20px 0'
    },
    testInfoUl: {
      margin: '10px 0',
      paddingLeft: '20px'
    },
    testInfoLi: {
      margin: '8px 0',
      color: '#495057'
    }
  };

  return (
    <div style={styles.testDemo}>
      <h2>测试演示</h2>
      <p>这里演示了如何测试 reducer 函数。点击运行测试查看结果。</p>

      <button
        onClick={runTests}
        disabled={isRunning}
        style={styles.runTestsButton}
      >
        {isRunning ? '运行中...' : '运行测试'}
      </button>

      {testResults.length > 0 && (
        <div style={styles.testResults}>
          <h3>测试结果</h3>
          <div style={styles.resultsSummary}>
            <span style={styles.passed}>
              ✅ 通过: {testResults.filter(r => r.passed).length}
            </span>
            <span style={styles.failed}>
              ❌ 失败: {testResults.filter(r => !r.passed).length}
            </span>
          </div>

          <ul style={styles.testList}>
            {testResults.map((result, index) => (
              <li
                key={index}
                style={{
                  ...styles.testItem,
                  ...(result.passed ? styles.testItemPassed : styles.testItemFailed)
                }}
              >
                <span style={styles.testName}>{result.name}</span>
                {result.error && (
                  <div style={styles.errorMessage}>{result.error}</div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div style={styles.testInfo}>
        <h3>测试最佳实践</h3>
        <ul style={styles.testInfoUl}>
          <li style={styles.testInfoLi}>✅ 测试 reducer 函数的纯函数特性</li>
          <li style={styles.testInfoLi}>✅ 验证状态的不可变性</li>
          <li style={styles.testInfoLi}>✅ 测试所有可能的 action 类型</li>
          <li style={styles.testInfoLi}>✅ 测试错误处理</li>
          <li style={styles.testInfoLi}>✅ 使用描述性的测试名称</li>
        </ul>
      </div>


    </div>
  );
}
