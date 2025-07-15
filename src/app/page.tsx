import { db } from './../db/client';
import { tasks } from './../db/schema';

export default async function Home() {
  const allTasks = await db.select().from(tasks);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Tasks</h1>
      <a href="/new" className="btn mb-4">New Task</a>
      <ul>
        {allTasks.map(task => (
          <li key={task.id} className="border p-4 mb-2">
            <h2 className="font-bold">{task.title}</h2>
            <p>{task.description}</p>
            <p>Priority: {task.priority}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
