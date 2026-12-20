import type { TestContext as NodeTestContext } from 'node:test'

import type { DefaultContext } from 'landlubber'

export type TestContext = DefaultContext & {
  t: NodeTestContext
  assertion?: (context: Partial<DefaultContext>) => void | Promise<void>
}
