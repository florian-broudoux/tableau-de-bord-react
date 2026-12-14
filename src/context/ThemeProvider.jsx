import { useEffect } from 'react';
import { ThemeContext } from './ThemeContext';
import useLocalStorage from '../hooks/useLocalStorage';

function ThemeProvider({ children }) {
    const [theme, setTheme] = useLocalStorage('theme', 'light');

    function toggleTheme() {
        setTheme((ancien) => (ancien === 'light' ? 'dark' : 'light'));
    }

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    });

    return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>;
}

export default ThemeProvider;
