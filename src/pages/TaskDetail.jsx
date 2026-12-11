import { useNavigate, useParams, Link } from 'react-router';
import useTasks from '../hooks/useTasks';

function TaskDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { state, dispatch } = useTasks();

    const tache = state.tasks.find((t) => t.id === Number(id));

    if (!tache) {
        return (
            <>
                <title>Tâche introuvable – Mon tableau de bord</title>
                <h1>Tâche introuvable</h1>
                <p>Aucune tâche ne porte le numéro « {id} ».</p>
                <Link to="/tasks" className="btn">
                    Retour aux tâches
                </Link>
            </>
        );
    }

    function handleSupprimer() {
        dispatch({ type: 'SUPPRIMER', payload: tache.id });
        navigate('/tasks');
    }

    return (
        <>
            <title>{`${tache.titre} – Mon tableau de bord`}</title>
            <button type="button" className="btn" onClick={() => navigate(-1)}>
                ← Retour
            </button>

            <h1>{tache.titre}</h1>
            <p>
                <span className={tache.done ? 'badge badge-done' : 'badge badge-todo'}>
                    {tache.done ? 'Terminée' : 'À faire'}
                </span>
            </p>

            <section className="card">
                <h2>Description</h2>
                <p>{tache.description}</p>
            </section>

            <div className="actions">
                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => dispatch({ type: 'COMPLETER', payload: tache.id })}
                >
                    {tache.done ? 'Marquer comme à faire' : 'Marquer comme terminée'}
                </button>
                <button type="button" className="btn btn-danger" onClick={handleSupprimer}>
                    Supprimer la tâche
                </button>
            </div>
        </>
    );
}

export default TaskDetail;
