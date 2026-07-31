import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { getBuildEnvironment } from './environment';

describe('getBuildEnvironment', () => {
  it('uses development as the safe default', () => {
    assert.equal(getBuildEnvironment(undefined).name, 'development');
    assert.equal(getBuildEnvironment('unknown').name, 'development');
  });

  it('selects beta and production explicitly', () => {
    assert.equal(getBuildEnvironment('beta').name, 'beta');
    assert.equal(getBuildEnvironment('production').featureFlags.experimentalFeatures, false);
  });
});
