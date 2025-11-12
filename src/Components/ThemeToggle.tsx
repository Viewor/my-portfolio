import { FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from './ThemeContext';

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  if (!theme) return null;

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
    // window.location.reload();
  };

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center justify-center p-2 md:p-3 rounded-full bg-sand text-ink shadow-md hover:scale-105 transition-transform duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight md:fixed md:bottom-6 md:right-6 z-50"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? (
        <FaMoon className="text-highlight text-lg" />
      ) : (
        <FaSun className="text-highlight text-lg" />
      )}
    </button>
  );
};

export default ThemeToggle;
