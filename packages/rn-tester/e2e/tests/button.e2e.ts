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

import {openComponentList} from './helpers/rntester.ts';

describe('Button', () => {
  test('shows an alert when the default button is pressed', async ({
    app,
    device,
    screen,
  }) => {
    await openComponentList({app, device, screen});
    await screen.scrollUntilVisible(screen.getByTestId('Button'));
    await screen.getByTestId('Button').tap();

    await screen.getByTestId('button_default_styling').tap();

    await expect(
      screen.getByText('Your application has been submitted!'),
    ).toBeVisible();
  });
});
