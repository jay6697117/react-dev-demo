import { useState } from 'react';
import TaskApp from './TaskApp/TaskApp';
import Messenger from './Messenger/Messenger';
import TestDemo from './TestDemo';
import './DemoApp.css';

type DemoType = 'tasks' | 'messenger' | 'custom' | 'tests';

export default function DemoApp() {
  const [activeDemo, setActiveDemo] = useState<DemoType>('tasks');

  const renderDemo = () => {
    switch (activeDemo) {
      case 'tasks':
        return <TaskApp />;
      case 'messenger':
        return <Messenger />;
      case 'tests':
        return <TestDemo />;
      case 'custom':
        return (
          <div className="custom-demo">
            <h2>自定义 useReducer 实现</h2>
            <p>这个演示展示了如何从零实现 useReducer Hook。</p>
            <p>查看 <code>src/hooks/useCustomReducer.ts</code> 文件了解实现细节。</p>
            <div className="code-example">
              <h3>基础实现：</h3>
              <pre>{`function useCustomReducer(reducer, initialState) {
  const [state, setState] = useState(initialState);

  const dispatch = useCallback((action) => {
    setState((currentState) => reducer(currentState, action));
  }, [reducer]);

  return [state, dispatch];
}`}</pre>
            </div>
            <div className="features">
              <h3>增强功能：</h3>
              <ul>
                <li>✅ 带日志的 useReducer</li>
                <li>✅ 带状态验证的 useReducer</li>
                <li>✅ Redux DevTools 集成</li>
                <li>✅ 中间件支持</li>
              </ul>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="demo-app">
      <div className="demo-app-container">
        <header className="demo-header">
          <h1>React useReducer 演示应用</h1>
          <p>基于官方文档的完整示例集合</p>

          <nav className="demo-nav">
            <button
              className={`nav-button ${activeDemo === 'tasks' ? 'active' : ''}`}
              onClick={() => setActiveDemo('tasks')}
            >
              任务管理应用
            </button>
            <button
              className={`nav-button ${activeDemo === 'messenger' ? 'active' : ''}`}
              onClick={() => setActiveDemo('messenger')}
            >
              消息应用
            </button>
            <button
              className={`nav-button ${activeDemo === 'tests' ? 'active' : ''}`}
              onClick={() => setActiveDemo('tests')}
            >
              测试演示
            </button>
            <button
              className={`nav-button ${activeDemo === 'custom' ? 'active' : ''}`}
              onClick={() => setActiveDemo('custom')}
            >
              自定义实现
            </button>
          </nav>
        </header>

        <main className="demo-content">
          {renderDemo()}
        </main>

        <footer className="demo-footer">
          <p>
            📚 查看 <code>React-Reducer状态管理详解.md</code> 了解详细说明
          </p>
          <p>
            💻 源码位于 <code>src/components/</code> 目录
          </p>
        </footer>
      </div>
    </div>
  );
}
