import useTheme from '../hooks/useTheme';

function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            type="button"
            aria-pressed={theme === 'dark'}
            on
            onClick={toggleTheme}
            className="btn"
        >
            <span aria-hidden="true">{theme === 'dark' ? '☀️' : '🌙'}</span>
            {theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
        </button>
    );
}

export default ThemeToggle;
