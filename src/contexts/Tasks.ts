
export interface Task {
  id: number;
  name: string;
  isDone: boolean;
}

type AddAction = { type: "added"; name: string; };
type ChangeAction = { type: "changed"; id: number; } & Partial<Task>;
type DeleteAction = { type: "deleted"; id: number; };
type Action = AddAction | ChangeAction | DeleteAction;
export function taskReducer(draft: Task[], action: Action) {
  switch (action.type) {
    case "added": {
      draft.push({
        id: new Date().getTime(),
        name: action.name,
        isDone: false,
      });
      break;
    }
    case "changed": {
      const task = draft.find(t => t.id === action.id);
      if (!task) throw Error("Attempted to edit a non-existant task");
      Object.assign(task, action);
      break;
    }
    case "deleted": {
      return draft.filter(t => t.id !== action.id);
    }
    default: {
      throw new Error("Invalid action type.");
    }
  }
}

