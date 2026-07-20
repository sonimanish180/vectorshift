export const applyInitialTheme = () => {
    try {
        const storedTheme = localStorage.getItem('vs-theme');
        const preferredTheme = storedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

        if (preferredTheme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    } catch (error) {
        console.error('Failed to apply initial theme', error);
    }
};
