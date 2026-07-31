import Constants from 'expo-constants';

import { getBuildEnvironment, type BuildEnvironment } from './environment';

const extra = Constants.expoConfig?.extra;

export const runtimeConfig: BuildEnvironment = getBuildEnvironment(
  typeof extra?.environment === 'string' ? extra.environment : process.env.APP_ENV,
);
