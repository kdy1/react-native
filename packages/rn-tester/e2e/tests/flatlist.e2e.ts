/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 */

import {openComponentList} from './helpers/rntester.ts';
import {describe, test} from '@e2e-dev/mobile';
import {expect} from 'e2e';

describe('FlatList', () => {
  test('shows the empty component when the list is emptied', async ({
    app,
    device,
    screen,
  }) => {
    await openComponentList({app, device, screen});
    await screen.scrollUntilVisible(screen.getByTestId('FlatList'));
    await screen.getByTestId('FlatList').tap();
    await screen.getByTestId('Basic').tap();
    await screen.getByTestId('item_550').waitFor();
    await screen.getByText('Empty:').waitFor();

    await screen.getByTestId('switch_empty_option').tap();

    await expect(screen.getByText('The list is empty :o')).toBeVisible();
  });
});
