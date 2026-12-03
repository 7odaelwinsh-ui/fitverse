import { ErrorBoundary } from './components/common/ErrorBoundary/ErrorBoundary';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AppRouter } from './router/AppRouter';

export type { ColorMode, Theme } from './types/theme';

function AppShell() {
  const { theme, colorMode } = useTheme();

  return (
    <div className="app-root" data-theme={theme} data-mode={colorMode}>
      <ErrorBoundary>
        <AppRouter />
      </ErrorBoundary>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </ThemeProvider>
  );
}
