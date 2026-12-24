import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validPosition, persist } from '../src/game/storage.ts'

test('resume inside world bounds', () => {
  const save = { x: 0, y: 1, z: 50, loop: { money: 350, inventory: ['tool'] } }
  const memory = new Map()
  Object.defineProperty(globalThis, 'localStorage', { value: { setItem: (k, v) => memory.set(k, v) } })
  assert.ok(persist('game', save))
  assert.deepEqual(JSON.parse(memory.get('game')), save)
  assert.ok(validPosition(save, 100))
  assert.equal(validPosition({ ...save, z: 51 }, 100), false)
  assert.equal(validPosition({ ...save, y: NaN }, 100), false)
  globalThis.localStorage.setItem = () => { throw Error('QuotaExceededError') }
  assert.equal(persist('game', save), false)
})
