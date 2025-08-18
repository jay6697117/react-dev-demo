import { useState } from 'react';
import { Task as TaskType } from '../../types';

interface TaskProps {
  task: TaskType;
  onChange: (task: TaskType) => void;
  onDelete: (taskId: number) => void;
}

export default function Task({ task, onChange, onDelete }: TaskProps) {
  const [isEditing, setIsEditing] = useState(false);

  let taskContent;
  if (isEditing) {
    taskContent = (
      <>
        <input
          value={task.text}
          onChange={(e) => {
            onChange({
              ...task,
              text: e.target.value,
            });
          }}
          className="task-edit-input"
        />
        <button 
          onClick={() => setIsEditing(false)}
          className="save-button"
        >
          保存
        </button>
      </>
    );
  } else {
    taskContent = (
      <>
        <span className={`task-text ${task.done ? 'completed' : ''}`}>
          {task.text}
        </span>
        <button 
          onClick={() => setIsEditing(true)}
          className="edit-button"
        >
          编辑
        </button>
      </>
    );
  }

  return (
    <label className="task-item">
      <input
        type="checkbox"
        checked={task.done}
        onChange={(e) => {
          onChange({
            ...task,
            done: e.target.checked,
          });
        }}
        className="task-checkbox"
      />
      {taskContent}
      <button 
        onClick={() => onDelete(task.id)}
        className="delete-button"
      >
        删除
      </button>
    </label>
  );
}
