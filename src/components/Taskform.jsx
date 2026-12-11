import { useState } from 'react';
import useTasks from '../hooks/useTasks.js';

function TaskForm() {
    const { dispatch } = useTasks();
    const [titre, setTitre] = useState('');

    function handleSubmit(event) {
        event.preventDefault();
        const titreNettoye = titre.trim();
        if (titreNettoye === '') return;

        dispatch({ type: 'AJOUTER', payload: { titre: titreNettoye } });
        setTitre('');
    }

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <div className="form-field">
                <label htmlFor="titre" className="form-label">
                    Nouvelle tâche
                </label>
                <input
                    id="titre"
                    type="text"
                    className="form-input"
                    value={titre}
                    onChange={(e) => setTitre(e.target.value)}
                />
            </div>
            <button type="submit" className="btn btn-primary">
                Ajouter la tâche
            </button>
        </form>
    );
}

export default TaskForm;
