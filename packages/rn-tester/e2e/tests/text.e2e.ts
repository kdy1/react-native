/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 */

import {openExample} from './helpers/rntester.ts';
import {describe, test} from '@e2e-dev/mobile';
import {expect} from 'e2e';

describe('Text', () => {
  test('renders background colors and borders', async ({
    app,
    device,
    screen,
  }) => {
    await openExample(
      {app, device, screen},
      'TextExample/background-border-width',
      screen.getByText('Text with background color only'),
    );

    for (const text of [
      'Text with background color only',
      'Text with background color and uniform borderRadii',
      'Text with background color and non-uniform borders',
      'Text with borderWidth',
      'Text with background AND borderWidth',
    ]) {
      await expect(screen.getByText(text)).toBeVisible();
    }
  });
});
