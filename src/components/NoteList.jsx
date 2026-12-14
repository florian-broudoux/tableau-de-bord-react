function NoteList({ notes, onSupprimer }) {
    if (notes.length === 0) {
        return <p className="muted">Aucune note pour le moment.</p>;
    }

    return (
        <ul className="note-list">
            {notes.map((note) => (
                <li key={note.id} className="note-item">
                    <p>
                        {note.texte}
                        <br />
                        <small className="muted">Note du {note.date}</small>
                    </p>
                    <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => onSupprimer(note.id)}
                        aria-label={`Supprimer la note ${note.texte}`}
                    >
                        Supprimer
                    </button>
                </li>
            ))}
        </ul>
    );
}

export default NoteList;
