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

describe('TextInput', () => {
  test('replaces the value of an uncontrolled input', async ({
    app,
    device,
    screen,
  }) => {
    const input = screen.getByTestId('uncontrolled-textinput');
    await openExample(
      {app, device, screen},
      'TextInput/uncontrolledComponent',
      'uncontrolled-textinput',
    );

    await input.fill('New value');

    await expect(input).toHaveValue('New value');
  });
});
