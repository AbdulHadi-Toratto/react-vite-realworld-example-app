import assert from 'node:assert/strict'
import test from 'node:test'
import { getStageState } from '../src/pipeline.js'

test('marks a completed stage as complete', () => {
  assert.equal(getStageState(1, 2, [0, 1]), 'complete')
})

test('marks the active stage as running', () => {
  assert.equal(getStageState(2, 2, [0, 1]), 'running')
})

test('marks an untouched stage as pending', () => {
  assert.equal(getStageState(3, 2, [0, 1]), 'pending')
})