'use client'

import TaskForm from '../../components/TaskForm';
import { useRouter } from 'next/navigation';
import type { TaskFormInput } from '../../types/task';

export default function NewTaskPage() {
  const router = useRouter();

  async function handleSubmit(data: TaskFormInput) {
    await fetch('/api/tasks', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' },
    });

    router.push('/');
  }

  return (
    <main className="p-6">
      <h1 className="text-xl mb-4">Create Task</h1>
      <TaskForm onSubmit={handleSubmit} />
    </main>
  );
}
