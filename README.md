# React useReducer 演示项目

这个项目包含了基于React官方文档的完整useReducer示例集合，展示了如何在实际项目中使用useReducer进行状态管理。

## 📁 项目结构

```
src/
├── components/           # 组件目录
│   ├── DemoApp.tsx      # 主演示应用
│   ├── DemoApp.css      # 主应用样式
│   ├── TaskApp/         # 任务管理应用
│   │   ├── TaskApp.tsx  # 主组件
│   │   ├── TaskApp.css  # 样式文件
│   │   ├── AddTask.tsx  # 添加任务组件
│   │   ├── Task.tsx     # 单个任务组件
│   │   └── TaskList.tsx # 任务列表组件
│   └── Messenger/       # 消息应用
│       ├── Messenger.tsx    # 主组件
│       ├── Messenger.css    # 样式文件
│       ├── ContactList.tsx  # 联系人列表
│       └── Chat.tsx         # 聊天组件
├── reducers/            # Reducer函数
│   ├── tasksReducer.ts  # 任务管理reducer
│   └── messengerReducer.ts # 消息应用reducer
├── types/               # TypeScript类型定义
│   └── index.ts         # 所有类型定义
├── hooks/               # 自定义Hooks
│   └── useCustomReducer.ts # 自定义useReducer实现
├── utils/               # 工具函数
├── assets/              # 静态资源
│   └── react.svg        # React图标
├── App.tsx              # 主应用组件
├── App.css              # 主应用样式
├── main.tsx             # 应用入口
├── index.css            # 全局样式
└── vite-env.d.ts        # Vite类型定义
```

## 🚀 快速开始

1. **安装依赖**
   ```bash
   pnpm install
   ```

2. **启动开发服务器**
   ```bash
   pnpm dev
   ```

3. **代码检查**
   ```bash
   pnpm lint
   ```

4. **构建项目**
   ```bash
   pnpm build
   ```

## 📚 演示内容

### 1. 任务管理应用 (TaskApp)
- 展示基础的useReducer用法
- 包含添加、编辑、删除、完成任务功能
- 演示如何处理复杂的状态更新逻辑

### 2. 消息应用 (Messenger)
- 展示多联系人消息管理
- 演示如何处理嵌套状态结构
- 展示状态在组件间的传递

### 3. 自定义实现
- 从零实现useReducer Hook
- 展示带日志功能的useReducer
- 展示带验证功能的useReducer

## 🔧 技术特性

- **TypeScript支持**: 完整的类型定义
- **现代构建工具**: 使用Vite进行快速开发和构建
- **代码质量**: ESLint配置确保代码规范
- **响应式设计**: 适配移动端和桌面端
- **模块化架构**: 清晰的文件组织结构
- **最佳实践**: 遵循React和TypeScript最佳实践

## 📖 学习资源

- 查看 `React-Reducer状态管理详解.md` 了解详细的理论知识
- 查看源码了解实际实现
- 参考文档中的测试示例了解如何测试reducer

## 🎯 核心概念演示

1. **Reducer纯函数**: 所有reducer都是纯函数，相同输入产生相同输出
2. **不可变更新**: 使用扩展运算符和数组方法进行不可变更新
3. **Action设计**: 描述用户行为而不是状态变化
4. **类型安全**: 使用TypeScript确保类型安全
5. **组件分离**: 状态逻辑与UI逻辑清晰分离

## 🔍 代码亮点

- 完整的TypeScript类型定义
- 模块化的组件设计
- 可复用的reducer模式
- 完善的错误处理
- 响应式UI设计

这个项目是学习React useReducer的完整参考实现，可以作为实际项目的起点或学习材料。
