/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 */

import {describe, test} from '@e2e-dev/mobile';
import {expect} from 'e2e';

import {openExample} from './helpers/rntester.ts';

describe('Filter', () => {
  test('keeps the view visible while the blur animates', async ({
    app,
    device,
    screen,
  }) => {
    await openExample(
      {app, device, screen},
      'Filter/animated-blur',
      'animated-blur-button',
    );

    await screen.getByTestId('animated-blur-button').tap();

    await expect(screen.getByTestId('animated-blur-view')).toBeVisible();
  });
});
