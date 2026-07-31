import environmentsJson from '../../config/environments.json';

export type EnvironmentName = 'development' | 'beta' | 'production';
export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface FeatureFlags {
  readonly experimentalFeatures: boolean;
  readonly remoteTelemetry: boolean;
}

export interface BuildEnvironment {
  readonly name: EnvironmentName;
  readonly appName: string;
  readonly androidPackage: string;
  readonly iosBundleIdentifier: string;
  readonly apiUrl: string;
  readonly cloudUrl: string;
  readonly publicKey: string;
  readonly logLevel: LogLevel;
  readonly featureFlags: FeatureFlags;
}

const environments = environmentsJson as Record<EnvironmentName, BuildEnvironment>;

export function isEnvironmentName(value: string | undefined): value is EnvironmentName {
  return value === 'development' || value === 'beta' || value === 'production';
}

export function getBuildEnvironment(value: string | undefined): BuildEnvironment {
  return environments[isEnvironmentName(value) ? value : 'development'];
}
