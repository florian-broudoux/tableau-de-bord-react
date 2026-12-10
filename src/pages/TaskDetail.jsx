import { useNavigate, useParams, Link } from 'react-router';
import taches from '../data/taches';

function TaskDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const tache = taches.find((t) => t.id === Number(id));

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
        </>
    );
}

export default TaskDetail;
