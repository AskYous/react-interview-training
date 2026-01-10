import { useImmerReducer } from 'use-immer';
import { taskReducer, type Task } from './contexts/Tasks';

export function Tasks() {
  const [tasks, dispatch] = useImmerReducer(taskReducer, [] as Task[]);
  return <div>
    <button onClick={() => dispatch({ type: "added", name: window.prompt("New task name") ?? "" })}>New task</button>
    <hr />
    <ul style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
      {tasks.map(task => <div key={task.id} style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={e => dispatch({
            type: 'changed',
            isDone: e.target.checked,
            id: task.id
          })} />
        <span>{task.name}</span>
        <button onClick={() => dispatch({ type: 'deleted', id: task.id })}>Delete</button>
        <button onClick={() => dispatch({
          type: 'changed',
          id: task.id,
          name: window.prompt("Edit task name", task.name) || ""
        })}
        >
          Edit
        </button>
      </div>
      )}
    </ul>
  </div>;
}

