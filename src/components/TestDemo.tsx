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

  return (
    <div className="test-demo">
      <h2>测试演示</h2>
      <p>这里演示了如何测试 reducer 函数。点击运行测试查看结果。</p>

      <button
        onClick={runTests}
        disabled={isRunning}
        className="run-tests-button"
      >
        {isRunning ? '运行中...' : '运行测试'}
      </button>

      {testResults.length > 0 && (
        <div className="test-results">
          <h3>测试结果</h3>
          <div className="results-summary">
            <span className="passed">
              ✅ 通过: {testResults.filter(r => r.passed).length}
            </span>
            <span className="failed">
              ❌ 失败: {testResults.filter(r => !r.passed).length}
            </span>
          </div>

          <ul className="test-list">
            {testResults.map((result, index) => (
              <li
                key={index}
                className={`test-item ${result.passed ? 'passed' : 'failed'}`}
              >
                <span className="test-name">{result.name}</span>
                {result.error && (
                  <div className="error-message">{result.error}</div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="test-info">
        <h3>测试最佳实践</h3>
        <ul>
          <li>✅ 测试 reducer 函数的纯函数特性</li>
          <li>✅ 验证状态的不可变性</li>
          <li>✅ 测试所有可能的 action 类型</li>
          <li>✅ 测试错误处理</li>
          <li>✅ 使用描述性的测试名称</li>
        </ul>
      </div>

      <style jsx>{`
        .test-demo {
          padding: 20px;
          max-width: 100%; /* 使用父容器的全部宽度 */
          margin: 0;
          color: #333; /* 确保主要文本有足够的对比度 */
        }

        .run-tests-button {
          padding: 12px 24px;
          background-color: #007bff;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 16px;
          margin: 20px 0;
        }

        .run-tests-button:hover:not(:disabled) {
          background-color: #0056b3;
        }

        .run-tests-button:disabled {
          background-color: #6c757d;
          cursor: not-allowed;
        }

        .test-results {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 20px;
          margin: 20px 0;
        }

        .results-summary {
          display: flex;
          gap: 20px;
          margin-bottom: 15px;
          font-weight: bold;
        }

        .passed {
          color: #28a745;
        }

        .failed {
          color: #dc3545;
        }

        .test-list {
          list-style: none;
          padding: 0;
        }

        .test-item {
          padding: 10px;
          margin: 5px 0;
          border-radius: 4px;
          border-left: 4px solid;
        }

        .test-item.passed {
          background: #d4edda;
          border-color: #28a745;
        }

        .test-item.failed {
          background: #f8d7da;
          border-color: #dc3545;
        }

        .test-name {
          font-weight: 500;
          color: #333; /* 确保测试名称清晰可见 */
        }

        .error-message {
          color: #721c24;
          font-size: 14px;
          margin-top: 5px;
          font-family: monospace;
        }

        .test-info {
          background: #e7f3ff;
          border-radius: 8px;
          padding: 20px;
          margin: 20px 0;
        }

        .test-info ul {
          margin: 10px 0;
          padding-left: 20px;
        }

        .test-info li {
          margin: 8px 0;
          color: #495057;
        }
      `}</style>
    </div>
  );
}
