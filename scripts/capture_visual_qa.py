#!/usr/bin/env python3
"""Capture WebKit/Chromium visual QA PNGs for modified Legendary Adventurers scenes."""
import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tests' / 'legendary-adventurers'))
from browser_runtime import BrowserRuntime  # noqa: E402


def git_short_rev():
    try:
        return subprocess.check_output(
            ['git', 'rev-parse', '--short', 'HEAD'], cwd=ROOT, text=True
        ).strip()
    except Exception:
        return 'working'


def open_scene(page, base_url, adventure_id, scene_id):
    page.goto(base_url + '#home', wait_until='domcontentloaded')
    page.wait_for_function('() => !!window.AdventureCatalog && !!window.AdventureStore')
    page.evaluate(
        """({ adventureId, sceneId }) => {
          const s = window.AdventureStore.fresh();
          s.activeAdventure = adventureId;
          const c = window.AdventureCatalog.campaigns.find(x => x.id === adventureId);
          if (!c) throw new Error('Missing adventure ' + adventureId);
          const a = window.AdventureStore.getAdventure(s, c);
          a.seed = 'visual-qa-seed-1';
          a.currentScene = sceneId;
          a.completedScenes = [];
          a.puzzles = {};
          window.AdventureProgress.replace(s);
        }""",
        {'adventureId': adventure_id, 'sceneId': scene_id},
    )
    page.goto(base_url + f'#adventure-{adventure_id}', wait_until='networkidle')
    page.wait_for_selector('#playScreen:not([hidden])')
    page.wait_for_selector('#puzzleControls > *')
    page.evaluate('() => document.fonts ? document.fonts.ready : Promise.resolve()')


def capture_challenge(page, out_path):
    out_path.parent.mkdir(parents=True, exist_ok=True)
    panel = page.locator('.adventure-challenge')
    panel.scroll_into_view_if_needed()
    panel.screenshot(path=str(out_path))


def run_capture():
    browser_name = os.environ.get('GAME_BROWSER', 'webkit')
    commit = git_short_rev()
    out_root = ROOT / 'artifacts' / 'adventurers-visual' / commit
    manifest = {
        'commit': commit,
        'browser': browser_name,
        'captures': [],
    }

    runtime = BrowserRuntime()
    try:
        # 1. Full iPhone portrait set (390x844)
        vp_name = '390x844'
        ctx = runtime.browser.new_context(viewport={'width': 390, 'height': 844})
        page = ctx.new_page()

        def record(scene, state):
            rel = f'{vp_name}/{scene}-{state}.png'
            capture_challenge(page, out_root / rel)
            manifest['captures'].append({
                'viewport': vp_name,
                'scene': scene,
                'state': state,
                'file': rel,
            })

        # Cart crossing: before, split, undo
        open_scene(page, runtime.base, 45, 'syrup-cart')
        record('syrup-cart', 'before')
        page.locator('.crossing-passenger').nth(0).click()
        page.locator('.crossing-passenger').nth(1).click()
        page.locator('#puzzleControls button.primary').click()
        record('syrup-cart', 'split')
        page.get_by_role('button', name='Undo').click()
        record('syrup-cart', 'undo')

        # Battery arrays: default and selected
        open_scene(page, runtime.base, 45, 'syrup-energy')
        record('syrup-energy', 'default')
        page.locator('.battery-pack').nth(0).click()
        page.locator('.battery-pack').nth(3).click()
        page.locator('.battery-pack').nth(5).click()
        record('syrup-energy', 'selected')

        # Syrup barrels: initial
        open_scene(page, runtime.base, 45, 'syrup-barrels')
        record('syrup-barrels', 'initial')

        # Trail grid: initial
        open_scene(page, runtime.base, 46, 'homework-footprints')
        record('homework-footprints', 'initial')

        # Torn note: initial and all upright
        open_scene(page, runtime.base, 46, 'homework-note')
        record('homework-note', 'initial')
        cards = page.locator('.rotate-fragment-card')
        for i in range(cards.count()):
            card = cards.nth(i)
            for _ in range(4):
                if card.get_attribute('data-turn') == '0':
                    break
                card.click()
        record('homework-note', 'upright')

        # Gears: default and selected direction
        open_scene(page, runtime.base, 46, 'homework-gears')
        record('homework-gears', 'default')
        page.locator('.gear-dir-btn').nth(1).click()
        record('homework-gears', 'selected')

        # Homework inspection: initial and inspected
        open_scene(page, runtime.base, 46, 'homework-investigation')
        record('homework-investigation', 'initial')
        page.locator('.inspection-object').nth(0).click()
        page.locator('.inspection-visual-card').nth(3).click()
        record('homework-investigation', 'inspected')

        # Golden mask grouped inspection: initial and inspected
        open_scene(page, runtime.base, 8, 'wizard')
        record('wizard', 'initial')
        page.locator('.inspection-object').nth(0).click()
        page.locator('.inspection-choices button').nth(0).click()
        record('wizard', 'inspected')

        # Multi-field grouped inspection: accuse
        open_scene(page, runtime.base, 7, 'accuse')
        record('accuse', 'initial')

        # Code inspection: island-escape-clues
        open_scene(page, runtime.base, 12, 'island-escape-clues')
        record('island-escape-clues', 'initial')

        # Owl logic typography
        open_scene(page, runtime.base, 8, 'owls')
        record('owls', 'initial')

        ctx.close()

        # 2. Representative iPad portrait (820x1180) and landscape (1180x820)
        for vp_name, vp in [('820x1180', {'width': 820, 'height': 1180}), ('1180x820', {'width': 1180, 'height': 820})]:
            ctx = runtime.browser.new_context(viewport=vp)
            page = ctx.new_page()

            def rec(scene, state):
                rel = f'{vp_name}/{scene}-{state}.png'
                capture_challenge(page, out_root / rel)
                manifest['captures'].append({
                    'viewport': vp_name,
                    'scene': scene,
                    'state': state,
                    'file': rel,
                })

            open_scene(page, runtime.base, 45, 'syrup-cart')
            rec('syrup-cart', 'before')

            open_scene(page, runtime.base, 45, 'syrup-energy')
            page.locator('.battery-pack').nth(0).click()
            rec('syrup-energy', 'selected')

            open_scene(page, runtime.base, 46, 'homework-gears')
            page.locator('.gear-dir-btn').nth(1).click()
            rec('homework-gears', 'selected')

            open_scene(page, runtime.base, 46, 'homework-investigation')
            page.locator('.inspection-object').nth(0).click()
            rec('homework-investigation', 'inspected')

            open_scene(page, runtime.base, 8, 'wizard')
            rec('wizard', 'initial')

            open_scene(page, runtime.base, 8, 'owls')
            rec('owls', 'initial')

            ctx.close()

        out_root.mkdir(parents=True, exist_ok=True)
        (out_root / 'manifest.json').write_text(json.dumps(manifest, indent=2))
        print(f'Captured {len(manifest["captures"])} screenshots into {out_root}')
    finally:
        runtime.close()


if __name__ == '__main__':
    run_capture()
