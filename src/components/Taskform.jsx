import { useState } from 'react';
import useTasks from '../hooks/useTasks.js';

const CHAMPS_VIDES = { titre: '', description: '' };

function validerChamp(nom, valeur) {
    const texte = valeur.trim();
    if (nom === 'titre') {
        if (texte === '') return 'Le titre est obligatoire.';
        if (texte.length < 3) return 'Le titre doit contenir au moins 3 caractères.';
        if (texte.length > 60) return 'Le titre ne doit pas dépasser 60 caractères.';
    }
    if (nom === 'description' && texte.length > 200) {
        return 'La description ne doit pas dépasser 200 caractères.';
    }
    return '';
}

function TaskForm() {
    const { dispatch } = useTasks();
    const [valeurs, setValeurs] = useState(CHAMPS_VIDES);
    const [erreurs, setErreurs] = useState(CHAMPS_VIDES);
    const [touches, setTouches] = useState({ titre: false, description: false });
    const [envoiEnCours, setEnvoiEnCours] = useState(false);
    const [message, setMessage] = useState('');

    function handleChange(event) {
        const { name, value } = event.target;
        setValeurs((avant) => ({ ...avant, [name]: value }));
        setMessage('');
        if (touches[name]) {
            setErreurs((avant) => ({ ...avant, [name]: validerChamp(name, value) }));
        }
    }

    function handleBlur(event) {
        const { name, value } = event.target;
        if (value === '' && !touches[name]) return;
        setTouches((avant) => ({ ...avant, [name]: true }));
        setErreurs((avant) => ({ ...avant, [name]: validerChamp(name, value) }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        const formulaire = event.currentTarget;

        const nouvellesErreurs = {
            titre: validerChamp('titre', valeurs.titre),
            description: validerChamp('description', valeurs.description),
        };
        setErreurs(nouvellesErreurs);
        setTouches({ titre: true, description: true });

        const premierChampEnErreur = Object.keys(nouvellesErreurs).find(
            (nom) => nouvellesErreurs[nom] !== '',
        );
        if (premierChampEnErreur) {
            formulaire.elements[premierChampEnErreur].focus();
            return;
        }

        // Envoi simulé
        setEnvoiEnCours(true);
        await new Promise((resolve) => setTimeout(resolve, 600));

        const titre = valeurs.titre.trim();
        dispatch({
            type: 'AJOUTER',
            payload: { titre, description: valeurs.description.trim() },
        });

        setValeurs(CHAMPS_VIDES);
        setErreurs(CHAMPS_VIDES);
        setTouches({ titre: false, description: false });
        setEnvoiEnCours(false);
        setMessage(`La tâche « ${titre} » a été ajoutée.`);
        formulaire.elements.titre.focus();
    }

    return (
        <form className="task-form" onSubmit={handleSubmit} noValidate>
            <p className="form-success" role="status">
                {message}
            </p>

            <div className="form-field">
                <label htmlFor="titre" className="form-label">
                    Titre de la tâche (obligatoire)
                </label>
                <input
                    id="titre"
                    name="titre"
                    type="text"
                    className="form-input"
                    required
                    value={valeurs.titre}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={erreurs.titre !== ''}
                    aria-describedby={erreurs.titre ? 'titre-erreur' : undefined}
                />
                {erreurs.titre && (
                    <p id="titre-erreur" className="form-error">
                        {erreurs.titre}
                    </p>
                )}
            </div>

            <div className="form-field">
                <label htmlFor="description" className="form-label">
                    Description (facultative)
                </label>
                <p id="description-aide" className="form-hint">
                    200 caractères au plus.
                </p>
                <textarea
                    id="description"
                    name="description"
                    className="form-textarea"
                    value={valeurs.description}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={erreurs.description !== ''}
                    aria-describedby={
                        erreurs.description
                            ? 'description-aide description-erreur'
                            : 'description-aide'
                    }
                />
                {erreurs.description && (
                    <p id="description-erreur" className="form-error">
                        {erreurs.description}
                    </p>
                )}
            </div>

            <button type="submit" className="btn btn-primary" disabled={envoiEnCours}>
                {envoiEnCours ? 'Ajout en cours…' : 'Ajouter la tâche'}
            </button>
        </form>
    );
}

export default TaskForm;
