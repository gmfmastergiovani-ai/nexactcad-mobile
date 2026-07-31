export type NexactModuleId =
  | 'geometry-engine'
  | 'dnx-format'
  | 'identity'
  | 'licensing'
  | 'cloud'
  | 'artificial-intelligence'
  | 'format-translation'
  | 'updates'
  | 'telemetry'
  | 'user-settings';

export interface NexactModule {
  readonly id: NexactModuleId;
  readonly version: string;
  initialize(): Promise<void>;
  dispose(): Promise<void>;
}

export interface ModuleRegistry {
  register(module: NexactModule): void;
  resolve(id: NexactModuleId): NexactModule | undefined;
  initializeAll(): Promise<void>;
  disposeAll(): Promise<void>;
}
