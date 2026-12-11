/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 */

import type {E2EConfig} from 'e2e';

import {mobile} from '@e2e-dev/mobile';

// RNTester tests run without a model: every step is an exact locator action
// or assertion, so a run needs no API key and gives the same result each time.
export default {
  tests: 'tests/**/*.e2e.ts',
  targets: [
    {
      name: 'ios',
      engine: mobile({platform: 'ios', device: process.env.E2E_IOS_DEVICE}),
      app: {
        bundleId: 'com.meta.RNTester.localDevelopment',
        linkBase: 'rntester://',
      },
    },
    {
      name: 'android',
      engine: mobile({
        platform: 'android',
        device: process.env.E2E_ANDROID_DEVICE,
      }),
      app: {bundleId: 'com.facebook.react.uiapp', linkBase: 'rntester://'},
    },
  ],
  workers: 1,
} satisfies E2EConfig;
