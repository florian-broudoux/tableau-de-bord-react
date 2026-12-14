import { useState } from 'react';
import NoteList from '../components/NoteList.jsx';
import useLocalStorage from '../hooks/useLocalStorage.js';

function Notes() {
    const [notes, setNotes] = useLocalStorage('dashboard-notes', []);
    const [texte, setTexte] = useState('');

    function handleSubmit(event) {
        event.preventDefault();
        const texteNettoye = texte.trim();
        if (texteNettoye === '') return;

        const nouvelleNote = {
            id: Date.now(),
            texte: texteNettoye,
            date: new Date().toLocaleDateString('fr-FR'),
        };
        setNotes([...notes, nouvelleNote]);
        setTexte('');
    }

    function supprimerNote(id) {
        setNotes(notes.filter((note) => note.id !== id));
    }

    return (
        <>
            <title>Notes – Mon tableau de bord</title>
            <h1>Mes notes</h1>
            <p className="muted">Vos notes sont enregistrées dans ce navigateur.</p>

            <form className="task-form" onSubmit={handleSubmit}>
                <div className="form-field">
                    <label htmlFor="texte-note" className="form-label">
                        Nouvelle note
                    </label>
                    <input
                        id="texte-note"
                        type="text"
                        className="form-input"
                        value={texte}
                        onChange={(e) => setTexte(e.target.value)}
                    />
                </div>
                <button type="submit" className="btn btn-primary">
                    Ajouter la note
                </button>
            </form>

            <NoteList notes={notes} onSupprimer={supprimerNote} />
        </>
    );
}

export default Notes;
