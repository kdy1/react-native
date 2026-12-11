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

describe('Modal', () => {
  test('calls onShow once when the modal opens', async ({
    app,
    device,
    screen,
  }) => {
    await openExample({app, device, screen}, 'Modal/onShow', 'open-modal');

    await screen.getByTestId('open-modal').tap();

    await expect(screen.getByTestId('dismiss-modal')).toBeVisible();
    await expect(screen.getByTestId('modal-on-show-count')).toHaveText(
      'onShow is called 1 times',
    );
  });

  test('keeps the onShow count after the modal closes', async ({
    app,
    device,
    screen,
  }) => {
    const dismiss = screen.getByTestId('dismiss-modal');
    await openExample({app, device, screen}, 'Modal/onShow', 'open-modal');
    await screen.getByTestId('open-modal').tap();
    await dismiss.waitFor();

    await dismiss.tap();

    await expect(dismiss).toBeHidden();
    await expect(screen.getByTestId('on-show-count')).toHaveText(
      'onShow is called 1 times',
    );
  });
});
