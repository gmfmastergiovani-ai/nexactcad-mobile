import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { DefaultModuleRegistry } from './module-registry';
import type { NexactModule } from '../contracts/module.types';

describe('DefaultModuleRegistry', () => {
  it('registers, resolves, and initializes a module', async () => {
    const registry = new DefaultModuleRegistry();
    let initializeCalls = 0;
    const module: NexactModule = {
      id: 'geometry-engine',
      version: '0.0.0',
      initialize: async () => {
        initializeCalls += 1;
      },
      dispose: async () => undefined,
    };

    registry.register(module);
    await registry.initializeAll();

    assert.equal(registry.resolve('geometry-engine'), module);
    assert.equal(initializeCalls, 1);
  });

  it('rejects duplicate registrations', () => {
    const registry = new DefaultModuleRegistry();
    const module: NexactModule = {
      id: 'dnx-format',
      version: '0.0.0',
      initialize: async () => undefined,
      dispose: async () => undefined,
    };

    registry.register(module);

    assert.throws(() => registry.register(module), /already registered/);
  });
});
