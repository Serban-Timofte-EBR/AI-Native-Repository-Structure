import { type CreateTask, taskSchema, type UpdateTask } from '@app/shared/tasks';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { request } from '../../api/client';

const queryKey = ['tasks'];

export function useTasks() {
  return useQuery({ queryKey, queryFn: () => request(taskSchema.array(), '/tasks') });
}

export function useCreateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateTask) => request(taskSchema, '/tasks', { method: 'POST', body }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  });
}

export function useUpdateTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...body }: UpdateTask & { id: string }) =>
      request(taskSchema, `/tasks/${id}`, { method: 'PATCH', body }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
  });
}
