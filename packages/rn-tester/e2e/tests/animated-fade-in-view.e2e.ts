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

describe('Animated fade-in view', () => {
  test('hides and shows the view with the toggle button', async ({
    app,
    device,
    screen,
  }) => {
    const view = screen.getByTestId('fade-in-view');
    const toggle = screen.getByTestId('toggle-button');
    await openExample(
      {app, device, screen},
      'Animated/fadeInView',
      'toggle-button',
    );
    await view.waitFor();
    await toggle.tap();
    await view.waitFor({state: 'hidden'});

    await toggle.tap();

    await expect(view).toBeVisible();
  });
});
