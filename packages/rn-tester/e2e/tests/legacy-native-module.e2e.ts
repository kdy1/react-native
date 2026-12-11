/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @format
 */

import {openExample} from './helpers/rntester.ts';
import {describe, test} from '@e2e-dev/mobile';
import {expect} from 'e2e';

// What each method of the sample legacy module shows after "Run all tests",
// keyed by the test id of its result. `null` checks that the result shows.
type Results = ReadonlyArray<[string, string | RegExp | null]>;

const IOS_RESULTS: Results = [
  ['voidFunc-result', null],
  ['getBool-result', 'true'],
  ['getEnum-result', '1'],
  ['getNumber-result', '99.95'],
  ['getFloat-result', '99.94999694824219'],
  ['getInt-result', '99'],
  ['getLongLong-result', '99'],
  ['getUnsignedLongLong-result', '99'],
  ['getNSInteger-result', '99'],
  ['getNSUInteger-result', '99'],
  ['getArray-result', /foo/],
  ['getObject-result', /foo/],
  ['getString-result', /Hello/],
  ['getNullString-result', 'null'],
  ['getNSNumber-result', '20'],
  ['getUnsafeObject-result', /foo/],
  ['getRootTag-result', '11'],
  ['getValue-result', /test/],
  ['callback-result', /value from callback!/],
  ['promise-result', /result!/],
  ['rejectPromise-result', /intentional promise rejection/],
  ['getConstants-result', /something/],
  ['getConst1-result', 'true'],
  ['getConst2-result', '390'],
  ['getConst3-result', /something/],
];

const ANDROID_RESULTS: Results = [
  ['voidFunc-result', null],
  ['getBool-result', 'true'],
  ['getEnum-result', '1'],
  ['getDouble-result', '99.95'],
  ['getInt-result', '99'],
  ['getFloat-result', '99.94999694824219'],
  ['getObjectDouble-result', '99.95'],
  ['getObjectInteger-result', '99'],
  ['getObjectFloat-result', '99.94999694824219'],
  ['getString-result', /Hello/],
  ['getRootTag-result', '11'],
  ['getObject-result', /foo/],
  ['getUnsafeObject-result', /foo/],
  ['getValue-result', /test/],
  ['getDynamicWithNull-result', /Null/],
  ['getDynamicWithBoolean-result', /Boolean/],
  ['getDynamicWithNumber-result', /42/],
  ['getDynamicWithString-result', /The answer is 42/],
  ['getDynamicWithArray-result', /the/],
  ['getDynamicWithMap-result', /answer/],
  ['callback-result', /Value From Callback/],
  ['getArray-result', /foo/],
  ['promise-result', /result/],
  ['rejectPromise-result', /intentional promise rejection/],
  ['getConstants-result', /something/],
  ['getConst1-result', 'true'],
  ['getConst2-result', '390'],
  ['getConst3-result', /something/],
];

describe('Legacy native module', () => {
  for (const [platform, results] of [
    ['ios', IOS_RESULTS],
    ['android', ANDROID_RESULTS],
  ] as const) {
    test(
      `returns the expected value from each method on ${platform}`,
      {platforms: [platform]},
      async ({app, device, screen}) => {
        await openExample(
          {app, device, screen},
          'LegacyModule/SampleLegacyModule',
          'run-all-tests',
        );

        await screen.getByTestId('run-all-tests').tap();

        for (const [testId, expected] of results) {
          const result = screen.getByTestId(testId);
          await screen.scrollUntilVisible(result);
          if (expected == null) {
            await expect(result).toBeVisible();
          } else {
            await expect(result).toHaveText(expected);
          }
        }
      },
    );
  }
});
