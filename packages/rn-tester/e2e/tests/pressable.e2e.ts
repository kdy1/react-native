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

describe('Pressable', () => {
  test('counts each press', async ({app, device, screen}) => {
    const button = screen.getByTestId('one_press_me_button');
    const console = screen.getByTestId('pressable_press_console');
    await openExample(
      {app, device, screen},
      'PressableExample/content-press',
      'one_press_me_button',
    );
    await button.tap();
    await expect(console).toHaveText('onPress');

    await button.tap();

    await expect(console).toHaveText('2x onPress');
  });

  test('fires press and pressOut on a tap', async ({app, device, screen}) => {
    await openExample(
      {app, device, screen},
      'PressableExample/feedback-events',
      'pressable_feedback_events_button',
    );

    await screen.getByTestId('pressable_feedback_events_button').tap();

    await expect(screen.getByText('press').first()).toBeVisible();
    await expect(screen.getByText('pressOut').first()).toBeVisible();
  });

  test('fires pressIn, longPress, and pressOut on a long press', async ({
    app,
    device,
    screen,
  }) => {
    await openExample(
      {app, device, screen},
      'PressableExample/feedback-events',
      'pressable_feedback_events_button',
    );

    await screen.getByTestId('pressable_feedback_events_button').longPress();

    await expect(screen.getByText('pressIn').first()).toBeVisible();
    await expect(screen.getByText('longPress').first()).toBeVisible();
    await expect(screen.getByText('pressOut').first()).toBeVisible();
  });

  test('responds to a press inside its hit slop', async ({
    app,
    device,
    screen,
  }) => {
    await openExample(
      {app, device, screen},
      'PressableExample/hit-slop',
      'pressable_hit_slop_button',
    );

    await screen.getByTestId('pressable_hit_slop_button').tap();

    await expect(screen.getByTestId('pressable_hit_slop')).toBeVisible();
  });

  test('responds to a press on nested text', async ({app, device, screen}) => {
    await openExample(
      {app, device, screen},
      'PressableExample/text-press',
      'tappable_text',
    );

    await screen.getByTestId('tappable_text').tap();

    await expect(screen.getByTestId('tappable_text_console')).toHaveText(
      'text onPress',
    );
  });
});
