import { Link } from 'react-router';
import taches from '../data/taches';

function Tasks() {
    return (
        <>
            <title>Tâches – Mon tableau de bord</title>
            <h1>Mes tâches</h1>

            <ul className="task-list">
                {taches.map((tache) => (
                    <li key={tache.id} className="task-item">
                        <Link to={`/tasks/${tache.id}`} className="task-item-title">
                            {tache.titre}
                        </Link>
                        <span className={tache.done ? 'badge badge-done' : 'badge badge-todo'}>
                            {tache.done ? 'Terminée' : 'A faire'}{' '}
                        </span>
                    </li>
                ))}
            </ul>
        </>
    );
}

export default Tasks;
