import { db } from './../../../db/client';
import { tasks } from './../../../db/schema';
import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';

export async function POST(req: Request) {
  const body = await req.json();

  const newTask = await db.insert(tasks).values({
    ...body,
    userId: 'test-user-id', // replace with actual supabase user id
  }).returning();

  return NextResponse.json(newTask[0]);
}
