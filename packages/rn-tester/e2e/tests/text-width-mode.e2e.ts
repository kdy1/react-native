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
  test('wraps text with each width mode', async ({app, device, screen}) => {
    const example = screen.getByTestId('text-width-mode-example');
    await openExample(
      {app, device, screen},
      'TextExample/textWidthMode',
      example,
    );

    await expect(example).toHaveScreenshot('text-width-mode.png', {
      maxDiffPixelRatio: 0.05,
    });
  });
});
