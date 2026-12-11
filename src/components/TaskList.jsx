import { Link } from 'react-router';
import useTasks from '../hooks/useTasks.js';

const FILTRES = [
    { valeur: 'all', libelle: 'Toutes' },
    { valeur: 'active', libelle: 'À faire' },
    { valeur: 'done', libelle: 'Terminées' },
];

function filtrer(tasks, filtre) {
    if (filtre === 'active') return tasks.filter((t) => !t.done);
    if (filtre === 'done') return tasks.filter((t) => t.done);
    return tasks;
}

function TaskList() {
    const { state, dispatch } = useTasks();
    const tachesFiltrees = filtrer(state.tasks, state.filter);

    return (
        <section aria-labelledby="titre-liste">
            <h2 id="titre-liste">Liste des tâches</h2>

            <div className="filter-group" role="group" aria-label="Filtrer les tâches">
                {FILTRES.map((filtre) => (
                    <button
                        key={filtre.valeur}
                        type="button"
                        className="filter-btn"
                        aria-pressed={state.filter === filtre.valeur}
                        onClick={() => dispatch({ type: 'FILTRER', payload: filtre.valeur })}
                    >
                        {filtre.libelle} ({filtrer(state.tasks, filtre.valeur).length})
                    </button>
                ))}
            </div>

            {tachesFiltrees.length === 0 ? (
                <p className="muted">Aucune tâche à afficher.</p>
            ) : (
                <ul className="task-list">
                    {tachesFiltrees.map((tache) => (
                        <li key={tache.id} className="task-item">
                            <input
                                type="checkbox"
                                checked={tache.done}
                                onChange={() => dispatch({ type: 'COMPLETER', payload: tache.id })}
                                aria-label={`Terminée : ${tache.titre}`}
                            />
                            <Link
                                to={`/tasks/${tache.id}`}
                                className={tache.done ? 'task-item-title done' : 'task-item-title'}
                            >
                                {tache.titre}
                            </Link>
                            <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => dispatch({ type: 'SUPPRIMER', payload: tache.id })}
                                aria-label={`Supprimer la tâche ${tache.titre}`}
                            >
                                Supprimer
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default TaskList;
