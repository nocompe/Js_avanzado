import { ThemeProvider } from './contexts/ThemeContext';
import TaskAppOriginal from './TaskApp';

/**
 * Wrapper para TaskApp que incluye el ThemeProvider necesario
 */
export default function TaskAppWrapper() {
    return (
        <ThemeProvider>
            <TaskAppOriginal />
        </ThemeProvider>
    );
}
