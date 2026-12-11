import { useReducer } from 'react';
import { initialState, tasksReducer } from './tasksReducer';
import { TasksContext } from './tasksContext';

function TasksProvider({ children }) {
    const [state, dispatch] = useReducer(tasksReducer, initialState);

    return <TasksContext value={{ state, dispatch }}>{children}</TasksContext>;
}

export default TasksProvider;
