"""Run the same browser tests in one process, sharing only immutable server/browser setup.

Focused local unittest commands retain independent class-level setup as before.
"""
import argparse
from pathlib import Path
import sys
import time
import unittest

TESTS = Path(__file__).resolve().parents[1] / 'tests' / 'legendary-adventurers'

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--smoke', action='store_true', help='Existing Chromium smoke subset only')
    parser.add_argument('--list', action='store_true', help='List selected test IDs without launching a browser')
    args = parser.parse_args()
    sys.path.insert(0, str(TESTS))
    loader = unittest.TestLoader()
    if args.smoke:
        loader.testNamePatterns = ['*smoke*']
    suite = loader.discover(str(TESTS), pattern='test_bonus_mobile.py' if args.smoke else 'test_*.py')
    if loader.errors or not suite.countTestCases():
        raise RuntimeError('Browser test discovery failed or selected no tests')
    if args.list:
        def listing(group):
            for case in group:
                if isinstance(case, unittest.TestSuite):
                    yield from listing(case)
                else:
                    yield case.id()
        print('\n'.join(listing(suite)))
        return 0
    from browser_runtime import shared_browser
    started = time.monotonic()
    with shared_browser():
        print(f'Shared server/browser ready in {time.monotonic()-started:.3f}s; {suite.countTestCases()} tests', flush=True)
        result = unittest.TextTestRunner(verbosity=2).run(suite)
    print(f'Browser process elapsed: {time.monotonic()-started:.3f}s', flush=True)
    return 0 if result.wasSuccessful() else 1

if __name__ == '__main__':
    raise SystemExit(main())
