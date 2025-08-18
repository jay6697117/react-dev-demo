import { useReducer } from 'react';
import { tasksReducer, initialTasks } from '../../reducers/tasksReducer';
import AddTask from './AddTask';
import TaskList from './TaskList';
import './TaskApp.css';

let nextId = 3;

export default function TaskApp() {
  const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);

  function handleAddTask(text: string) {
    dispatch({
      type: 'added',
      id: nextId++,
      text: text,
    });
  }

  function handleChangeTask(task: any) {
    dispatch({
      type: 'changed',
      task: task,
    });
  }

  function handleDeleteTask(taskId: number) {
    dispatch({
      type: 'deleted',
      id: taskId,
    });
  }

  return (
    <div className="task-app">
      <h1>布拉格的行程安排</h1>
      <AddTask onAddTask={handleAddTask} />
      <TaskList
        tasks={tasks}
        onChangeTask={handleChangeTask}
        onDeleteTask={handleDeleteTask}
      />
      <div className="task-stats">
        <p>总任务: {tasks.length}</p>
        <p>已完成: {tasks.filter(t => t.done).length}</p>
        <p>待完成: {tasks.filter(t => !t.done).length}</p>
      </div>
    </div>
  );
}
