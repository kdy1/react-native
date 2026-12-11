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

describe('Touchable', () => {
  test('logs feedback events', async ({app, device, screen}) => {
    await openExample(
      {app, device, screen},
      'TouchableExample/feedback-events',
      'touchable_feedback_events_button',
    );

    await screen.getByTestId('touchable_feedback_events_button').tap();

    await expect(
      screen.getByTestId('touchable_feedback_events_console'),
    ).toBeVisible();
  });

  test('calls onPress on TouchableHighlight', async ({app, device, screen}) => {
    await openExample(
      {app, device, screen},
      'TouchableExample/highlight',
      'touchable_highlight_text_button',
    );

    await screen.getByTestId('touchable_highlight_text_button').tap();

    await expect(screen.getByTestId('touchable_highlight_console')).toHaveText(
      'TouchableHighlight onPress',
    );
  });

  test('responds to a press inside its hit slop', async ({
    app,
    device,
    screen,
  }) => {
    await openExample(
      {app, device, screen},
      'TouchableExample/hit-slop',
      'touchable_hit_slop_button',
    );

    await screen.getByTestId('touchable_hit_slop_button').tap();

    await expect(screen.getByTestId('touchable_hit_slop')).toBeVisible();
  });

  test('calls onPress on TouchableWithoutFeedback', async ({
    app,
    device,
    screen,
  }) => {
    await openExample(
      {app, device, screen},
      'TouchableExample/without-feedback',
      'touchable_without_feedback_button',
    );

    await screen.getByTestId('touchable_without_feedback_button').tap();

    await expect(
      screen.getByTestId('touchable_without_feedback_console'),
    ).toHaveText('TouchableWithoutFeedback onPress');
  });
});
