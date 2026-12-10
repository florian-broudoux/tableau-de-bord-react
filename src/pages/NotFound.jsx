import { Link } from 'react-router';

function NotFound() {
    return (
        <div className="not-found">
            <title>Page introuvable - Mon tableau de bord</title>
            <h1>Page introuvable</h1>
            <p>L'adresse demandée ne correspond à aucune page du tableau de bord (erreur 404).</p>
            <Link to="/" className="btn btn-primary">
                Retour à l'accueil
            </Link>
        </div>
    );
}

export default NotFound;
