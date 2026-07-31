import type { ConfigContext, ExpoConfig } from 'expo/config';

import environmentsJson from './config/environments.json';

type EnvironmentName = keyof typeof environmentsJson;

function isEnvironmentName(value: string | undefined): value is EnvironmentName {
  return value === 'development' || value === 'beta' || value === 'production';
}

export default ({ config }: ConfigContext): ExpoConfig => {
  const environment =
    environmentsJson[isEnvironmentName(process.env.APP_ENV) ? process.env.APP_ENV : 'development'];

  return {
    ...config,
    name: environment.appName,
    slug: 'nexactcad-mobile',
    version: '0.1.0',
    orientation: 'default',
    userInterfaceStyle: 'automatic',
    scheme: 'nexactcad',
    ios: {
      supportsTablet: true,
      bundleIdentifier: environment.iosBundleIdentifier,
    },
    android: {
      package: environment.androidPackage,
      adaptiveIcon: {
        backgroundColor: '#08111f',
      },
    },
    web: {
      bundler: 'metro',
    },
    plugins: ['expo-secure-store'],
    extra: {
      environment: environment.name,
      apiUrl: environment.apiUrl,
      cloudUrl: environment.cloudUrl,
      logLevel: environment.logLevel,
      publicKey: environment.publicKey,
      featureFlags: environment.featureFlags,
    },
  };
};
