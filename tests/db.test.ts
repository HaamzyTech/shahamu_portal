import { afterAll, describe, expect, it } from 'vitest'
import { eq } from 'drizzle-orm'
import { db, pool } from '../src/db'
import { todos } from '../src/db/schema'

describe('database', () => {
  afterAll(async () => {
    await pool.end()
  })

  it('inserts and reads a todo', async () => {
    const [created] = await db.insert(todos).values({ title: 'vitest todo' }).returning()
    expect(created.id).toBeTypeOf('number')
    expect(created.createdAt).toBeInstanceOf(Date)

    const [found] = await db.select().from(todos).where(eq(todos.id, created.id))
    expect(found.title).toBe('vitest todo')

    await db.delete(todos).where(eq(todos.id, created.id))
  })
})