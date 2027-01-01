import { createTaskSchema } from '@app/shared/tasks';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import CircularProgress from '@mui/material/CircularProgress';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { type SubmitEvent, useState } from 'react';
import { useCreateTask, useTasks, useUpdateTask } from './tasks.api';

export function TasksPage() {
  const [title, setTitle] = useState('');
  const tasks = useTasks();
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const input = createTaskSchema.safeParse({ title });
  const error = tasks.error ?? createTask.error ?? updateTask.error;

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    if (input.success) createTask.mutate(input.data, { onSuccess: () => setTitle('') });
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        Tasks
      </Typography>
      <Stack component="form" direction="row" spacing={1} onSubmit={handleSubmit}>
        <TextField
          label="New task"
          size="small"
          fullWidth
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <Button type="submit" variant="contained" disabled={!input.success || createTask.isPending}>
          Add
        </Button>
      </Stack>
      {error && <Alert severity="error">{error.message}</Alert>}
      {tasks.isPending && <CircularProgress aria-label="Loading tasks" />}
      {tasks.data?.length === 0 && <Typography>No tasks yet.</Typography>}
      <Stack>
        {tasks.data?.map(({ id, title, done }) => (
          <FormControlLabel
            key={id}
            label={title}
            control={
              <Checkbox
                checked={done}
                onChange={(event) => updateTask.mutate({ id, done: event.target.checked })}
              />
            }
          />
        ))}
      </Stack>
    </Stack>
  );
}
