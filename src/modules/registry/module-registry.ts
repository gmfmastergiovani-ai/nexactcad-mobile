import type { ModuleRegistry, NexactModule, NexactModuleId } from '../contracts/module.types';

export class DefaultModuleRegistry implements ModuleRegistry {
  private readonly modules = new Map<NexactModuleId, NexactModule>();

  register(module: NexactModule): void {
    if (this.modules.has(module.id)) {
      throw new Error(`Module "${module.id}" is already registered.`);
    }
    this.modules.set(module.id, module);
  }

  resolve(id: NexactModuleId): NexactModule | undefined {
    return this.modules.get(id);
  }

  async initializeAll(): Promise<void> {
    await Promise.all([...this.modules.values()].map((module) => module.initialize()));
  }

  async disposeAll(): Promise<void> {
    await Promise.all([...this.modules.values()].map((module) => module.dispose()));
  }
}

export const moduleRegistry = new DefaultModuleRegistry();
