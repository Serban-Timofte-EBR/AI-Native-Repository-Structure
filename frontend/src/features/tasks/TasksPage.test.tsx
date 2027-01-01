import type { Task } from '@app/shared/tasks';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import { renderWithClient } from '../../test/render';
import { TasksPage } from './TasksPage';

const task: Task = { id: '3f0e3c39-6f0c-4b52-9d0c-0c8a5a1a2b11', title: 'Write docs', done: false };

test('adds a task and shows it in the list', async () => {
  const fetchMock = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(Response.json([]))
    .mockResolvedValueOnce(Response.json(task, { status: 201 }))
    .mockResolvedValueOnce(Response.json([task]));
  vi.stubGlobal('fetch', fetchMock);
  renderWithClient(<TasksPage />);

  await screen.findByText('No tasks yet.');
  expect(screen.getByRole('button', { name: 'Add' })).toBeDisabled();
  await userEvent.type(screen.getByLabelText('New task'), 'Write docs{Enter}');

  expect(await screen.findByRole('checkbox', { name: 'Write docs' })).not.toBeChecked();
  expect(fetchMock).toHaveBeenNthCalledWith(
    2,
    '/api/tasks',
    expect.objectContaining({ method: 'POST', body: JSON.stringify({ title: 'Write docs' }) }),
  );
});

test('shows an error when tasks cannot be loaded', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 500 })),
  );
  renderWithClient(<TasksPage />);

  expect(await screen.findByRole('alert')).toHaveTextContent('Request failed with status 500');
});
