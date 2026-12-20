import type { Builder, Command, Describe, Handler } from 'landlubber'

import type { TestContext } from './test-context.ts'

interface Options {
  input: string
}

export const command: Command = 'assert input'

export const describe: Describe = 'Command to test assertions'

export const builder: Builder = {
  input: {
    type: 'string',
  },
}

export const handler: Handler<Options, TestContext> = async ({
  input,
  assertion,
  t,
  ...args
}) => {
  const assert: TestContext['t']['assert'] = t.assert
  assert.strictEqual(input, 'bar')
  if (assertion != null) await assertion(args)
}
