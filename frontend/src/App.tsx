import Container from '@mui/material/Container';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TasksPage } from './features/tasks/TasksPage';
import { theme } from './theme';

const queryClient = new QueryClient();

export function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
        <Container maxWidth="sm" component="main" sx={{ py: 4 }}>
          <TasksPage />
        </Container>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
