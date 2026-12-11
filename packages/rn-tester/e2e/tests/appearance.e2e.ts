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

describe('Appearance', () => {
  test('renders the useColorScheme example', async ({app, device, screen}) => {
    const heading = screen.getByText('useColorScheme hook');

    await openExample({app, device, screen}, 'AppearanceExample', heading);

    await expect(heading).toBeVisible();
  });
});
