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
  test('wraps text with each width mode', async ({app, device, screen}) => {
    const example = screen.getByTestId('text-width-mode-example');
    await openModule({app, device, screen}, 'Text');
    await searchExamples({app, device, screen}, 'Wrapped text width mode');

    await screen.scrollUntilVisible(example, {timeout: 10_000});

    await expect(example).toHaveScreenshot('text-width-mode.png', {
      maxDiffPixelRatio: 0.05,
    });
  });
});
