/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 */

import {openModule, searchExamples} from './helpers/rntester.ts';
import {describe, test} from '@e2e-dev/mobile';
import {expect} from 'e2e';

describe('Image', () => {
  test('resolves the size of a source with Image.getSize', async ({
    app,
    device,
    screen,
  }) => {
    await openModule({app, device, screen}, 'Image');
    await screen.getByText('Plain Network Image with `source` prop.').waitFor();
    await searchExamples({app, device, screen}, 'Image.getSize');

    await screen.getByTestId('platform-test-results').tap();

    await expect(
      screen.getByText('Image.getSize resolves source dimensions'),
    ).toBeVisible({timeout: 30_000});
    // iOS shows the counts in the summary row and again in the results it
    // expands. Android shows the results over the row.
    await expect(
      screen.getByTestId('platform-test-pass-count-1').first(),
    ).toBeVisible();
    await expect(
      screen.getByTestId('platform-test-fail-count-0').first(),
    ).toBeVisible();
  });

  test(
    'loads a progressive JPEG',
    {platforms: ['android']},
    async ({app, device, screen}) => {
      await openModule({app, device, screen}, 'Image');
      await searchExamples({app, device, screen}, 'Progressive JPEG');

      await screen.scrollUntilVisible(
        screen.getByTestId('image-progressive-jpeg'),
      );

      // loadStart fires on mount, which proves the progressive load path ran.
      await expect(
        screen.getByTestId('progressive-jpeg-loadstart'),
      ).toBeVisible({timeout: 15_000});
      await expect(screen.getByTestId('progressive-jpeg-load')).toBeVisible({
        timeout: 20_000,
      });
    },
  );

  test(
    'resolves the size of local drawables with Image.getSize',
    {platforms: ['android']},
    async ({app, device, screen}) => {
      // RNTester appends " (android only)" to platform-specific titles.
      const example = screen.getByText(/^Image\.getSize with local drawables/);
      await openModule({app, device, screen}, 'Image');
      await searchExamples({app, device, screen}, 'local drawables');
      await screen.scrollUntilVisible(example);
      await example.tap();

      await screen
        .getByText('Run Image.getSize on local drawable resources')
        .tap();

      await expect(screen.getByText('24x24 dp')).toBeVisible({
        timeout: 10_000,
      });
      // Two of the drawables are 108x108 dp.
      await expect(screen.getByText('108x108 dp').first()).toBeVisible();
      // The results render in callback order, so the error for the missing
      // resource can land below the fold.
      await screen.scrollUntilVisible(screen.getByText(/^error:/), {
        timeout: 10_000,
      });
    },
  );

  // Color fidelity is checked against a screenshot taken on the API 35 sRGB
  // emulator. Flaky on iOS, so it runs on Android only.
  test(
    'renders alpha, sRGB, and Display P3 images',
    {platforms: ['android']},
    async ({app, device, screen}) => {
      const example = screen.getByTestId('image-wide-gamut');
      await openModule({app, device, screen}, 'Image');
      await searchExamples({app, device, screen}, 'Wide Gamut');
      await screen.scrollUntilVisible(example, {timeout: 10_000});
      await screen.getByText('alpha: loaded').waitFor({timeout: 15_000});
      await screen.scrollUntilVisible(screen.getByText('sRGB: loaded'), {
        timeout: 20_000,
      });

      await screen.scrollUntilVisible(screen.getByText('P3: loaded'), {
        timeout: 20_000,
      });

      await expect(example).toHaveScreenshot('image-wide-gamut.png', {
        maxDiffPixelRatio: 0.05,
      });
    },
  );

  // A prefetched image rendered with blurRadius applies the blur to the
  // bitmap that is already decoded. Flaky on iOS, so it runs on Android only.
  test(
    'blurs a prefetched image',
    {platforms: ['android']},
    async ({app, device, screen}) => {
      const example = screen.getByTestId('image-blur-prefetch');
      await openModule({app, device, screen}, 'Image');
      await searchExamples({app, device, screen}, 'Blur Radius with Prefetch');
      await screen.scrollUntilVisible(example, {timeout: 10_000});

      await screen.getByText('prefetch: ok').waitFor({timeout: 20_000});
      await screen
        .getByText('blurred image: loaded')
        .waitFor({timeout: 20_000});

      await expect(example).toHaveScreenshot('image-blur-prefetch.png', {
        maxDiffPixelRatio: 0.05,
      });
    },
  );
});
