import { Task as TaskType } from '../../types';
import Task from './Task';

interface TaskListProps {
  tasks: TaskType[];
  onChangeTask: (task: TaskType) => void;
  onDeleteTask: (taskId: number) => void;
}

export default function TaskList({ tasks, onChangeTask, onDeleteTask }: TaskListProps) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id}>
          <Task 
            task={task} 
            onChange={onChangeTask} 
            onDelete={onDeleteTask} 
          />
        </li>
      ))}
    </ul>
  );
}
