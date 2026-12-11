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

describe('Fabric interop layer', {platforms: ['ios']}, () => {
  test('adds a child to a legacy native view', async ({
    app,
    device,
    screen,
  }) => {
    await openExample(
      {app, device, screen},
      'FabricInteropLayer/add-children',
      'add-marker-btn',
    );
    for (let i = 0; i < 5; i++) {
      await screen.getByTestId(`marker_${i}`).waitFor();
    }
    await screen.getByTestId('marker_5').waitFor({state: 'hidden'});

    await screen.getByTestId('add-marker-btn').tap();

    await expect(screen.getByTestId('marker_5')).toBeVisible();
  });
});
