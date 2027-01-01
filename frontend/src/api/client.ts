import type { ZodType } from 'zod';

export async function request<T>(
  schema: ZodType<T>,
  path: string,
  init?: { method: 'POST' | 'PATCH' | 'PUT' | 'DELETE'; body?: unknown },
): Promise<T> {
  const response = await fetch(`/api${path}`, {
    method: init?.method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(init?.body),
  });
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
  return schema.parse(await response.json());
}
