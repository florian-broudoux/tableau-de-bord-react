import { useEffect, useReducer } from 'react';
import { TasksContext } from './TasksContext.js';
import { initialState, tasksReducer } from './tasksReducer.js';

const CLE_STOCKAGE = 'dashboard-taches';

function lireTachesEnregistrees(etatParDefaut) {
    try {
        const texte = localStorage.getItem(CLE_STOCKAGE);
        if (texte !== null) {
            const etat = JSON.parse(texte);
            if (Array.isArray(etat.tasks) && typeof etat.nextId === 'number') {
                return etat;
            }
        }
    } catch (erreur) {
        console.warn('Tâches enregistrées illisibles :', erreur);
    }
    return etatParDefaut;
}

function TasksProvider({ children }) {
    const [state, dispatch] = useReducer(tasksReducer, initialState, lireTachesEnregistrees);

    useEffect(() => {
        localStorage.setItem(CLE_STOCKAGE, JSON.stringify(state));
    }, [state]);

    return <TasksContext value={{ state, dispatch }}>{children}</TasksContext>;
}

export default TasksProvider;
