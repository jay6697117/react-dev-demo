# React Reducer 状态管理详解

> 基于 React 官方文档：迁移状态逻辑至 Reducer 中
>
> 文档来源：https://zh-hans.react.dev/learn/extracting-state-logic-into-a-reducer

## 📖 概述

对于拥有许多状态更新逻辑的组件来说，过于分散的事件处理程序可能会令人不知所措。对于这种情况，你可以将组件的所有状态更新逻辑整合到一个外部函数中，这个函数叫作 **reducer**。

## 🎯 学习目标

- 什么是 reducer 函数
- 如何将 `useState` 重构成 `useReducer`
- 什么时候使用 reducer
- 如何编写一个好的 reducer

## 🔧 使用 Reducer 整合状态逻辑

### 问题场景

随着组件复杂度的增加，你将很难一眼看清所有的组件状态更新逻辑。例如，一个任务管理组件可能包含多个事件处理程序：

```javascript
// 传统的 useState 方式
export default function TaskApp() {
  const [tasks, setTasks] = useState(initialTasks);

  function handleAddTask(text) {
    setTasks([
      ...tasks,
      {
        id: nextId++,
        text: text,
        done: false,
      },
    ]);
  }

  function handleChangeTask(task) {
    setTasks(
      tasks.map((t) => {
        if (t.id === task.id) {
          return task;
        } else {
          return t;
        }
      })
    );
  }

  function handleDeleteTask(taskId) {
    setTasks(tasks.filter((t) => t.id !== taskId));
  }

  // ... 组件渲染逻辑
}
```

### 解决方案：三步迁移到 useReducer

Reducer 是处理状态的另一种方式。你可以通过三个步骤将 `useState` 迁移到 `useReducer`：

1. **将设置状态的逻辑修改成 dispatch 的一个 action**
2. **编写一个 reducer 函数**
3. **在你的组件中使用 reducer**

## 📝 实施步骤详解

### 第 1 步：将设置状态的逻辑修改成 dispatch 的一个 action

使用 reducer 管理状态与直接设置状态略有不同。它不是通过设置状态来告诉 React "要做什么"，而是通过事件处理程序 dispatch 一个 "action" 来指明 "用户刚刚做了什么"。

```javascript
// 修改前：直接设置状态
function handleAddTask(text) {
  setTasks([...tasks, { id: nextId++, text: text, done: false }]);
}

// 修改后：dispatch action
function handleAddTask(text) {
  dispatch({
    type: 'added',
    id: nextId++,
    text: text,
  });
}

function handleChangeTask(task) {
  dispatch({
    type: 'changed',
    task: task,
  });
}

function handleDeleteTask(taskId) {
  dispatch({
    type: 'deleted',
    id: taskId,
  });
}
```

#### Action 对象结构

你传递给 `dispatch` 的对象叫做 "action"：

```javascript
// action 对象示例
{
  type: 'deleted',    // 描述发生了什么事情
  id: taskId,         // 其他必要的数据
}
```

**💡 最佳实践：**
- 按照惯例，添加一个字符串类型的 `type` 字段来描述发生了什么
- `type` 是特定于组件的，选择能描述清楚发生事件的名字
- 通过其他字段传递额外的信息

### 第 2 步：编写一个 reducer 函数

reducer 函数就是你放置状态逻辑的地方。它接受两个参数，分别为当前 state 和 action 对象，并且返回更新后的 state：

```javascript
function yourReducer(state, action) {
  // 给 React 返回更新后的状态
}
```

#### 完整的 Reducer 实现

```javascript
function tasksReducer(tasks, action) {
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
      throw Error('未知 action: ' + action.type);
    }
  }
}
```

**💡 编写技巧：**
- 推荐使用 `switch` 语句而不是 `if/else`，更加清晰
- 将每个 case 块包装到 `{}` 花括号中，避免变量冲突
- 每个 case 通常应该以 `return` 结尾
- 在组件之外声明 reducer，减少缩进级别，提升可读性

### 第 3 步：在组件中使用 reducer

```javascript
import { useReducer } from 'react';

export default function TaskApp() {
  // 替换 useState
  const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);

  function handleAddTask(text) {
    dispatch({
      type: 'added',
      id: nextId++,
      text: text,
    });
  }

  // ... 其他事件处理程序

  return (
    <>
      <h1>任务列表</h1>
      <AddTask onAddTask={handleAddTask} />
      <TaskList
        tasks={tasks}
        onChangeTask={handleChangeTask}
        onDeleteTask={handleDeleteTask}
      />
    </>
  );
}
```

#### useReducer Hook 参数和返回值

**参数：**
1. 一个 reducer 函数
2. 一个初始的 state

**返回值：**
1. 一个有状态的值
2. 一个 dispatch 函数（用来"派发"用户操作给 reducer）

## ⚖️ useState vs useReducer 对比

| 特性 | useState | useReducer |
|------|----------|------------|
| **代码体积** | 初期代码量少 | 需要预先编写 reducer 和 actions |
| **可读性** | 简单逻辑时可读性好 | 复杂逻辑时更清晰，分离关注点 |
| **可调试性** | 问题定位困难 | 可通过日志观察状态更新和原因 |
| **可测试性** | 与组件耦合 | reducer 是纯函数，可独立测试 |
| **适用场景** | 简单状态管理 | 复杂状态逻辑，多个相似的状态更新 |

## 📋 编写优秀 Reducer 的原则

### 1. Reducer 必须是纯粹的

- 当输入相同时，输出也是相同的
- 不应该包含异步请求、定时器或任何副作用
- 应该以不可变值的方式去更新对象和数组

### 2. 每个 action 都描述一个单一的用户交互

```javascript
// ✅ 好的做法：描述用户行为
dispatch({ type: 'reset_form' });

// ❌ 不好的做法：描述多个细节操作
dispatch({ type: 'set_field_1' });
dispatch({ type: 'set_field_2' });
dispatch({ type: 'set_field_3' });
```

## 🛠️ 使用 Immer 简化 Reducer

对于复杂的状态更新，可以使用 Immer 库来简化 reducer：

```javascript
import { useImmerReducer } from 'use-immer';

function tasksReducer(draft, action) {
  switch (action.type) {
    case 'added': {
      draft.push({
        id: action.id,
        text: action.text,
        done: false,
      });
      break;
    }
    case 'changed': {
      const index = draft.findIndex(t => t.id === action.task.id);
      draft[index] = action.task;
      break;
    }
    case 'deleted': {
      return draft.filter(t => t.id !== action.id);
    }
  }
}
```

## 🎯 何时使用 Reducer

**推荐使用 reducer 的场景：**
- 组件状态更新逻辑复杂
- 多个事件处理程序以相似方式修改 state
- 需要更好的调试和测试能力
- 状态更新经常出现问题

**可以继续使用 useState 的场景：**
- 简单的状态管理
- 状态更新逻辑简单明了
- 组件较小，逻辑不复杂

## 📚 总结

将 `useState` 转化为 `useReducer` 的核心步骤：

1. **通过事件处理函数 dispatch actions**
2. **编写一个 reducer 函数，接受 state 和 action，返回新的 state**
3. **使用 useReducer 替换 useState**

**关键要点：**
- Reducer 可能需要更多代码，但有利于调试和测试
- Reducer 必须是纯净的
- 每个 action 都描述一个单一的用户交互
- 可以使用 Immer 来简化 reducer 中的状态修改

## 🧩 实践示例：消息应用

### 基础消息应用结构

```javascript
// App.js
import { useReducer } from 'react';
import Chat from './Chat.js';
import ContactList from './ContactList.js';
import { initialState, messengerReducer } from './messengerReducer';

export default function Messenger() {
  const [state, dispatch] = useReducer(messengerReducer, initialState);
  const message = state.message;
  const contact = contacts.find((c) => c.id === state.selectedId);

  return (
    <div>
      <ContactList
        contacts={contacts}
        selectedId={state.selectedId}
        dispatch={dispatch}
      />
      <Chat
        key={contact.id}
        message={message}
        contact={contact}
        dispatch={dispatch}
      />
    </div>
  );
}

const contacts = [
  {id: 0, name: 'Taylor', email: 'taylor@mail.com'},
  {id: 1, name: 'Alice', email: 'alice@mail.com'},
  {id: 2, name: 'Bob', email: 'bob@mail.com'},
];
```

### Reducer 实现

```javascript
// messengerReducer.js
export const initialState = {
  selectedId: 0,
  messages: {
    0: 'Hello, Taylor',
    1: 'Hello, Alice',
    2: 'Hello, Bob',
  },
};

export function messengerReducer(state, action) {
  switch (action.type) {
    case 'changed_selection': {
      return {
        ...state,
        selectedId: action.contactId,
      };
    }
    case 'edited_message': {
      return {
        ...state,
        messages: {
          ...state.messages,
          [state.selectedId]: action.message,
        },
      };
    }
    case 'sent_message': {
      return {
        ...state,
        messages: {
          ...state.messages,
          [state.selectedId]: '',
        },
      };
    }
    default: {
      throw Error('未知 action：' + action.type);
    }
  }
}
```

### 组件实现

```javascript
// ContactList.js
export default function ContactList({contacts, selectedId, dispatch}) {
  return (
    <section className="contact-list">
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <button
              onClick={() => {
                dispatch({
                  type: 'changed_selection',
                  contactId: contact.id,
                });
              }}>
              {selectedId === contact.id ? <b>{contact.name}</b> : contact.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Chat.js
export default function Chat({contact, message, dispatch}) {
  return (
    <section className="chat">
      <textarea
        value={message}
        placeholder={'和 ' + contact.name + ' 聊天'}
        onChange={(e) => {
          dispatch({
            type: 'edited_message',
            message: e.target.value,
          });
        }}
      />
      <br />
      <button
        onClick={() => {
          alert(`正在发送 "${message}" 到 ${contact.email}`);
          dispatch({
            type: 'sent_message',
          });
        }}>
        发送到 {contact.email}
      </button>
    </section>
  );
}
```

## 🔬 深入理解：为什么叫 Reducer？

Reducer 的命名来源于数组的 `reduce()` 方法：

```javascript
const arr = [1, 2, 3, 4, 5];
const sum = arr.reduce((result, number) => result + number); // 15
```

React 中的 reducer 和这个概念相似：
- 都接受**当前结果**和**当前值**
- 都返回**下一个结果**
- Actions 会随着时间推移累积到状态中

你甚至可以使用 `reduce()` 方法来模拟 React 的行为：

```javascript
let initialState = [];
let actions = [
  {type: 'added', id: 1, text: '参观博物馆'},
  {type: 'added', id: 2, text: '看木偶戏'},
  {type: 'deleted', id: 1},
  {type: 'added', id: 3, text: '打卡列侬墙'},
];

let finalState = actions.reduce(tasksReducer, initialState);
console.log(finalState);
// 输出: [{id: 2, text: '看木偶戏', done: false}, {id: 3, text: '打卡列侬墙', done: false}]
```

## 🏗️ 从零实现 useReducer

理解 `useReducer` 的内部工作原理：

```javascript
import { useState } from 'react';

export function useReducer(reducer, initialState) {
  const [state, setState] = useState(initialState);

  function dispatch(action) {
    const nextState = reducer(state, action);
    setState(nextState);
  }

  return [state, dispatch];
}
```

更准确的实现（考虑状态更新队列）：

```javascript
function dispatch(action) {
  setState((s) => reducer(s, action));
}
```

## 🎯 最佳实践模式

### 1. Action 类型常量化

```javascript
// actionTypes.js
export const TASK_ACTIONS = {
  ADD: 'added',
  CHANGE: 'changed',
  DELETE: 'deleted',
};

// 使用
dispatch({
  type: TASK_ACTIONS.ADD,
  id: nextId++,
  text: text,
});
```

### 2. Action 创建函数

```javascript
// actionCreators.js
export const taskActions = {
  add: (id, text) => ({
    type: 'added',
    id,
    text,
  }),
  change: (task) => ({
    type: 'changed',
    task,
  }),
  delete: (id) => ({
    type: 'deleted',
    id,
  }),
};

// 使用
dispatch(taskActions.add(nextId++, text));
```

### 3. 复杂状态结构

```javascript
const initialState = {
  tasks: [],
  filter: 'all', // 'all' | 'active' | 'completed'
  loading: false,
  error: null,
};

function appReducer(state, action) {
  switch (action.type) {
    case 'tasks/add': {
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };
    }
    case 'filter/set': {
      return {
        ...state,
        filter: action.payload,
      };
    }
    case 'loading/set': {
      return {
        ...state,
        loading: action.payload,
      };
    }
    default:
      return state;
  }
}
```

## ⚠️ 常见陷阱和注意事项

### 1. 避免在 Reducer 中产生副作用

```javascript
// ❌ 错误：在 reducer 中产生副作用
function badReducer(state, action) {
  switch (action.type) {
    case 'user_logged_in':
      localStorage.setItem('user', action.user); // 副作用！
      return { ...state, user: action.user };
  }
}

// ✅ 正确：在事件处理程序中处理副作用
function handleLogin(user) {
  localStorage.setItem('user', user); // 副作用在这里处理
  dispatch({ type: 'user_logged_in', user });
}
```

### 2. 确保状态不可变性

```javascript
// ❌ 错误：直接修改状态
function badReducer(state, action) {
  switch (action.type) {
    case 'add_item':
      state.items.push(action.item); // 直接修改！
      return state;
  }
}

// ✅ 正确：返回新的状态对象
function goodReducer(state, action) {
  switch (action.type) {
    case 'add_item':
      return {
        ...state,
        items: [...state.items, action.item],
      };
  }
}
```

### 3. 处理未知 Action

```javascript
function reducer(state, action) {
  switch (action.type) {
    case 'known_action':
      return { ...state, /* 更新 */ };
    default:
      // 总是包含 default case
      throw Error('未知 action: ' + action.type);
      // 或者返回当前状态
      // return state;
  }
}
```

## 📊 性能优化技巧

### 1. 使用 useMemo 优化派生状态

```javascript
function TaskApp() {
  const [state, dispatch] = useReducer(tasksReducer, initialState);

  const completedTasks = useMemo(() =>
    state.tasks.filter(task => task.done),
    [state.tasks]
  );

  const activeTasks = useMemo(() =>
    state.tasks.filter(task => !task.done),
    [state.tasks]
  );

  return (
    <div>
      <TaskStats completed={completedTasks.length} active={activeTasks.length} />
      <TaskList tasks={state.tasks} dispatch={dispatch} />
    </div>
  );
}
```

### 2. 使用 useCallback 优化事件处理程序

```javascript
function TaskApp() {
  const [state, dispatch] = useReducer(tasksReducer, initialState);

  const handleAddTask = useCallback((text) => {
    dispatch({ type: 'added', id: Date.now(), text });
  }, []);

  const handleToggleTask = useCallback((id) => {
    dispatch({ type: 'toggled', id });
  }, []);

  return (
    <div>
      <AddTask onAdd={handleAddTask} />
      <TaskList tasks={state.tasks} onToggle={handleToggleTask} />
    </div>
  );
}
```

---

*本文档基于 React 官方文档整理，旨在帮助开发者更好地理解和使用 useReducer Hook 进行状态管理。*
