/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 */

import {openModule, searchExamples} from './helpers/rntester.ts';
import {describe, test} from '@e2e-dev/mobile';
import {expect} from 'e2e';

describe('Text', () => {
  test('renders background colors and borders', async ({
    app,
    device,
    screen,
  }) => {
    await openModule({app, device, screen}, 'Text');

    await searchExamples({app, device, screen}, 'Background Color');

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
