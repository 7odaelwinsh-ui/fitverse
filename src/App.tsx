import { ErrorBoundary } from './components/common/ErrorBoundary/ErrorBoundary';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AppRouter } from './router/AppRouter';

export type { Theme } from './types/theme';

function AppShell() {
  const { theme } = useTheme();

  return (
    <div className="app-root" data-theme={theme}>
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
