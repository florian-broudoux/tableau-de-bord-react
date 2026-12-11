import TaskForm from '../components/Taskform';
import TaskList from '../components/TaskList';

function Tasks() {
    return (
        <>
            <title>Tâches – Mon tableau de bord</title>
            <h1>Mes tâches</h1>
            <TaskForm />
            <TaskList />
        </>
    );
}

export default Tasks;
