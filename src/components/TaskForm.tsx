'use client'

import { useState } from "react";
import type { TaskFormInput } from '../types/task';

type TaskFormProps = {
  onSubmit: (data: TaskFormInput) => void;
  defaultValues?: Partial<TaskFormInput>;
};

export default function TaskForm({ onSubmit, defaultValues = {} }: TaskFormProps) {
  const [title, setTitle] = useState(defaultValues.title ?? "");
  const [description, setDescription] = useState(defaultValues.description ?? "");
  const [priority, setPriority] = useState(defaultValues.priority ?? 1);

  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        onSubmit({ title, description, priority });
      }}
      className="space-y-4"
    >
      <input
        className="input"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Title"
        required
      />
      <textarea
        className="input"
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder="Description"
      />
      <select
        className="input"
        value={priority}
        onChange={e => setPriority(Number(e.target.value))}
      >
        <option value={1}>Low</option>
        <option value={2}>Medium</option>
        <option value={3}>High</option>
      </select>
      <button type="submit" className="btn">Save Task</button>
    </form>
  );
}
