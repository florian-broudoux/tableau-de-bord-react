import useTheme from '../hooks/useTheme';
import ThemeToggle from '../components/ThemeToggle';
import useLocalStorage from '../hooks/useLocalStorage';

function Settings() {
    const [prenom, setPrenom] = useLocalStorage('prenom', 'Visiteur');
    const { theme } = useTheme();

    return (
        <>
            <title>Paramètres – Mon tableau de bord</title>
            <h1>Paramètres</h1>

            <section className="card">
                <h2>Apparence</h2>
                <p>
                    Thème actuel : <strong>{theme === 'dark' ? 'Sombre' : 'Clair'}</strong>
                </p>
                <ThemeToggle />
            </section>

            <section className="card">
                <h2>Profil</h2>
                <div className="form-field">
                    <label htmlFor="prenom" className="form-label">
                        Votre prénom
                    </label>
                    <input
                        id="prenom"
                        type="text"
                        className="form-input"
                        autoComplete="given-name"
                        value={prenom}
                        onChange={(e) => setPrenom(e.target.value)}
                    />
                </div>
                <p>
                    Bonjour, <strong>{prenom}</strong> !
                </p>
            </section>
        </>
    );
}

export default Settings;
