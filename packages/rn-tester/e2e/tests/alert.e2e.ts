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

describe('Alert', () => {
  // Android shows button labels in upper case.
  test('shows an alert with a default button', async ({
    app,
    device,
    screen,
  }) => {
    await openExample(
      {app, device, screen},
      'AlertExample/default-button',
      'alert-with-default-button',
    );

    await screen.getByTestId('alert-with-default-button').tap();

    await expect(
      screen.getByText('An external USB drive has been detected!'),
    ).toBeVisible();
    await expect(screen.getByRole('button', /^OK$/i)).toBeVisible();
  });

  test('shows an alert with three buttons', async ({app, device, screen}) => {
    await openExample(
      {app, device, screen},
      'AlertExample/three-buttons',
      'alert-with-three-buttons',
    );

    await screen.getByTestId('alert-with-three-buttons').tap();

    await expect(
      screen.getByText('Do you want to save your changes?'),
    ).toBeVisible();
    await expect(screen.getByRole('button', /^Cancel$/i)).toBeVisible();
  });
});
