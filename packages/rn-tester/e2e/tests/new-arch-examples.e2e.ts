/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 */

import {buttonLabel, openExample} from './helpers/rntester.ts';
import {describe, test} from '@e2e-dev/mobile';
import {expect} from 'e2e';

describe('New Architecture examples', () => {
  test.beforeEach(async ({app, device, screen}) => {
    await openExample(
      {app, device, screen},
      'NewArchitectureExample',
      screen.getByText('HSBA: h: 0, s: 0, b: 0, a: 0'),
    );
  });

  test('reads constants through the interop layer', async ({screen}) => {
    await expect(
      screen.getByText('Constants From Interop Layer: 3.14'),
    ).toBeVisible();
  });

  test('changes the background color', async ({screen}) => {
    await screen.getByText(buttonLabel('Change Background')).tap();

    await expect(
      screen.getByText('HSBA: h: 0, s: 1, b: 1, a: 255'),
    ).toBeVisible();
  });

  test('measures a view through the interop layer', async ({screen}) => {
    await screen.getByText('> Interop Layer Measurements <').waitFor();
    await screen.getByText('measure x: 0, y: 0, width: 0, height: 0').waitFor();

    await screen.getByText(buttonLabel('Console.log Measure')).tap();

    await expect(
      screen.getByText('measure x: 0, y: 0, width: 0, height: 0'),
    ).toBeHidden();
    await expect(
      screen.getByText('InWindow x: 0, y: 0, width: 0, height: 0'),
    ).toBeHidden();
    await expect(
      screen.getByText('InLayout x: 0, y: 0, width: 0, height: 0'),
    ).toBeHidden();
  });

  test('fires a legacy style event each time', async ({screen}) => {
    await screen.getByText('Legacy Style Event Fired 0 times').waitFor();

    for (let i = 0; i < 10; i++) {
      await screen.getByText(buttonLabel('Fire Legacy Style Event')).tap();
    }

    await expect(
      screen.getByText('Legacy Style Event Fired 10 times'),
    ).toBeVisible();
  });

  test('sets the opacity', async ({screen}) => {
    await screen.getByText('Opacity: 1.0').waitFor();

    await screen.getByText(buttonLabel('Set Opacity')).tap();

    await expect(screen.getByText('Opacity: 0.8')).toBeVisible();
  });
});
