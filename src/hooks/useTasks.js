import { useContext } from 'react';
import { TasksContext } from '../context/tasksContext';

function useTasks() {
    const contexte = useContext(TasksContext);
    if (contexte === undefined) {
        throw new Error("useTheme doit être utilisé à l'intérieur de <TasksProvider>");
    }
    return contexte;
}

export default useTasks;
