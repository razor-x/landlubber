import { test, type TestContext as NodeTestContext } from 'node:test'

import {
  type DefaultContext,
  defaultMiddleware,
  landlubber,
  type MiddlewareFunction,
} from 'landlubber'

import * as assertCommand from './fixtures/assert-command.ts'
import * as defaultCommand from './fixtures/default-command.ts'
import type { TestContext } from './fixtures/test-context.ts'

test('command runs with default context', async (t: NodeTestContext) => {
  t.plan(1)

  const argv = await landlubber([defaultCommand], {
    argv: ['', '', 'foo', 'bar'],
  }).parse()
  t.assert.ok(argv)
})

test('command runs with test context', async (t: NodeTestContext) => {
  t.plan(1)

  const testMiddleware: MiddlewareFunction = (argv) => {
    argv['t'] = t
  }

  await landlubber<TestContext>([assertCommand], {
    middleware: [testMiddleware],
    argv: ['', '', 'assert', 'bar'],
  }).parse()
})

test('runs multiple commands', async (t: NodeTestContext) => {
  t.plan(1)

  const testMiddleware: MiddlewareFunction = (argv) => {
    argv['t'] = t
  }

  await landlubber<TestContext>([defaultCommand, assertCommand], {
    middleware: [testMiddleware],
    argv: ['', '', 'foo', 'bar'],
  }).parse()

  await landlubber<TestContext>([defaultCommand, assertCommand], {
    middleware: [testMiddleware],
    argv: ['', '', 'assert', 'bar'],
  }).parse()
})

test('logger is in default context', async (t: NodeTestContext) => {
  t.plan(2)

  const testMiddleware: MiddlewareFunction = (argv) => {
    argv['t'] = t
    argv['assertion'] = (context: Partial<DefaultContext>) => {
      t.assert.ok(context.logger)
    }
  }

  await landlubber<TestContext>([assertCommand], {
    middleware: [...defaultMiddleware, testMiddleware],
    argv: ['', '', 'assert', 'bar'],
  }).parse()
})

test('logger is not in overridden context', async (t: NodeTestContext) => {
  t.plan(2)

  const testMiddleware: MiddlewareFunction = (argv) => {
    argv['t'] = t
    argv['assertion'] = (context: Partial<DefaultContext>) => {
      t.assert.strictEqual(context.logger, undefined)
    }
  }

  await landlubber<TestContext>([assertCommand], {
    middleware: [testMiddleware],
    argv: ['', '', 'assert', 'bar'],
  }).parse()
})
