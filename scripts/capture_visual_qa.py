#!/usr/bin/env python3
"""Capture WebKit/Chromium visual QA PNGs for Legendary Adventurers."""
import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'tests' / 'legendary-adventurers'))
from browser_runtime import BrowserRuntime  # noqa: E402

SPEECH_HOLD_INIT = """
window.__heldUtterances = [];
window.SpeechSynthesisUtterance = function(t) { this.text = t; this.rate = 1; };
Object.defineProperty(window, 'speechSynthesis', {
  configurable: true,
  value: {
    paused: false,
    speaking: false,
    pending: false,
    resume() { this.paused = false; },
    cancel() {
      const prev = window.__heldUtterances.shift();
      this.speaking = false;
      if (prev && prev.onerror) prev.onerror({ error: 'canceled' });
    },
    speak(u) {
      window.__heldUtterances.push(u);
      this.speaking = true;
      if (u.onstart) u.onstart();
    }
  }
});
window.AudioContext = function() {
  return {
    state: 'running',
    currentTime: 0,
    destination: {},
    resume() { return Promise.resolve(); },
    createOscillator() {
      return { type: 'triangle', frequency: { setValueAtTime() {} }, connect() {}, start() {}, stop() {}, disconnect() {}, onended: null };
    },
    createGain() {
      return { gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {}, disconnect() {} };
    }
  };
};
window.webkitAudioContext = window.AudioContext;
"""


def git_short_rev():
    try:
        return subprocess.check_output(
            ['git', 'rev-parse', '--short', 'HEAD'], cwd=ROOT, text=True
        ).strip()
    except Exception:
        return 'working'


def seed_and_open(page, base_url, adventure_id, scene_id, completed=()):
    page.goto(base_url + '#home', wait_until='domcontentloaded')
    page.wait_for_function('() => !!window.AdventureCatalog && !!window.AdventureStore')
    page.evaluate(
        """({ adventureId, sceneId, completed }) => {
          const s = window.AdventureStore.fresh();
          s.activeAdventure = adventureId;
          const c = window.AdventureCatalog.campaigns.find(x => x.id === adventureId);
          if (!c) throw new Error('Missing adventure ' + adventureId);
          const a = window.AdventureStore.getAdventure(s, c);
          a.seed = 'visual-qa-seed-1';
          a.currentScene = sceneId;
          a.completedScenes = completed;
          a.puzzles = {};
          window.AdventureProgress.replace(s);
        }""",
        {'adventureId': adventure_id, 'sceneId': scene_id, 'completed': list(completed)},
    )
    page.goto(base_url + f'#adventure-{adventure_id}', wait_until='networkidle')
    page.wait_for_selector('#playScreen:not([hidden])')
    page.wait_for_selector('#puzzleControls > *')
    page.evaluate('() => document.fonts ? document.fonts.ready : Promise.resolve()')


def open_catalog_card(page, base_url, adventure_id):
    page.goto(base_url + '#map', wait_until='networkidle')
    page.wait_for_selector('#chooseScreen:not([hidden])')
    page.evaluate('() => document.fonts ? document.fonts.ready : Promise.resolve()')
    card = page.locator(f'.world-card[data-adventure-id="{adventure_id}"]')
    card.scroll_into_view_if_needed()
    return card


def capture_locator(loc, out_path):
    out_path.parent.mkdir(parents=True, exist_ok=True)
    loc.scroll_into_view_if_needed()
    loc.screenshot(path=str(out_path))


def capture_challenge(page, out_path):
    capture_locator(page.locator('.adventure-challenge'), out_path)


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
        def new_ctx(w, h):
            ctx = runtime.browser.new_context(viewport={'width': w, 'height': h})
            ctx.add_init_script(SPEECH_HOLD_INIT)
            return ctx, ctx.new_page()

        def rec(vp_name, pg, scene, state, loc=None):
            rel = f'{vp_name}/{scene}-{state}.png'
            if loc is not None:
                capture_locator(loc, out_root / rel)
            else:
                capture_challenge(pg, out_root / rel)
            manifest['captures'].append({
                'viewport': vp_name,
                'scene': scene,
                'state': state,
                'file': rel,
            })

        # 1. Tight iPhone width (375x812)
        ctx, page = new_ctx(375, 812)
        card = open_catalog_card(page, runtime.base, 44)
        rec('375x812', page, 'catalog-44', 'card', card)

        seed_and_open(page, runtime.base, 44, 'spy-sounds')
        rec('375x812', page, 'spy-sounds', 'idle')
        page.locator('[data-tone-preview="Middle"]').click()
        rec('375x812', page, 'spy-sounds', 'test-playing')

        seed_and_open(page, runtime.base, 44, 'spy-investigation')
        rec('375x812', page, 'spy-investigation', 'idle')
        page.locator('[data-listening-play="w1"]').click()
        page.locator('[data-evidence-choice="fox"]').click()
        rec('375x812', page, 'spy-investigation', 'active')

        seed_and_open(page, runtime.base, 46, 'homework-gears')
        page.locator('.gear-dir-btn').nth(1).click()
        rec('375x812', page, 'homework-gears', 'selected')

        seed_and_open(page, runtime.base, 38, 'dragon-bath-jugs')
        rec('375x812', page, 'dragon-bath-jugs', 'initial')

        for cid, sid, st in [
            (19, 'rune-floor-followup-2', 'canal-maze'),
            (11, 'stamps', 'initial'),
            (11, 'cocoa', 'initial'),
            (9, 'snacks', 'initial'),
            (5, 'diary', 'initial'),
            (18, 'circuit', 'initial'),
            (33, 'tower-network-followup-1', 'initial'),
            (16, 'luggage', 'initial'),
            (15, 'keeper', 'initial'),
            (15, 'lock', 'initial'),
            (34, 'stone-bridge-followup-1', 'initial'),
            (43, 'rainbow', 'initial'),
        ]:
            seed_and_open(page, runtime.base, cid, sid)
            rec('375x812', page, sid, st)

        seed_and_open(page, runtime.base, 11, 'packing')
        page.get_by_role('button', name='Hide and recall', exact=True).click()
        rec('375x812', page, 'packing', 'recall')

        seed_and_open(page, runtime.base, 18, 'square')
        rec('375x812', page, 'square', 'initial')
        for idx, num in enumerate(['1', '4', '5']):
            page.locator(f'[data-assignment-piece="{num}"]').click()
            page.locator(f'[data-space="{idx}"]').click()
        rec('375x812', page, 'square', 'partial-sum')
        ctx.close()

        # 2. Primary iPhone portrait (390x844)
        ctx, page = new_ctx(390, 844)
        card = open_catalog_card(page, runtime.base, 44)
        rec('390x844', page, 'catalog-44', 'card', card)

        seed_and_open(page, runtime.base, 44, 'spy-entrance')
        rec('390x844', page, 'spy-entrance', 'idle')
        page.locator('[data-listening-play="main"]').click()
        rec('390x844', page, 'spy-entrance', 'playing')

        seed_and_open(page, runtime.base, 44, 'spy-entrance', completed=('spy-entrance',))
        rec('390x844', page, 'spy-entrance', 'solved-replayable')

        seed_and_open(page, runtime.base, 44, 'spy-sounds')
        rec('390x844', page, 'spy-sounds', 'idle')
        page.locator('[data-listening-play="main"]').click()
        rec('390x844', page, 'spy-sounds', 'playing')

        seed_and_open(page, runtime.base, 44, 'spy-investigation')
        rec('390x844', page, 'spy-investigation', 'idle')
        page.locator('[data-listening-play="w1"]').click()
        rec('390x844', page, 'spy-investigation', 'w1-playing')
        page.locator('[data-listening-play="w2"]').click()
        rec('390x844', page, 'spy-investigation', 'w2-switched')
        page.locator('[data-evidence-choice="fox"]').click()
        rec('390x844', page, 'spy-investigation', 'fox-selected')

        seed_and_open(page, runtime.base, 8, 'wizard')
        rec('390x844', page, 'wizard', 'initial')

        seed_and_open(page, runtime.base, 8, 'owls')
        rec('390x844', page, 'owls', 'initial')

        seed_and_open(page, runtime.base, 46, 'homework-gears')
        page.locator('.gear-dir-btn').nth(1).click()
        rec('390x844', page, 'homework-gears', 'selected')

        seed_and_open(page, runtime.base, 20, 'ghost-mirror')
        rec('390x844', page, 'ghost-mirror', 'active-tool')

        seed_and_open(page, runtime.base, 45, 'syrup-energy')
        page.locator('[data-subset-item="A"]').click()
        rec('390x844', page, 'syrup-energy', 'selected')

        seed_and_open(page, runtime.base, 5, 'diary')
        rec('390x844', page, 'diary', 'initial')

        seed_and_open(page, runtime.base, 38, 'dragon-bath-jugs')
        rec('390x844', page, 'dragon-bath-jugs', 'initial')

        for cid, sid, st in [
            (19, 'rune-floor-followup-2', 'canal-maze'),
            (11, 'stamps', 'initial'),
            (11, 'cocoa', 'initial'),
            (9, 'snacks', 'initial'),
            (18, 'circuit', 'initial'),
            (33, 'tower-network-followup-1', 'initial'),
            (16, 'luggage', 'initial'),
            (15, 'keeper', 'initial'),
            (15, 'lock', 'initial'),
            (34, 'stone-bridge-followup-1', 'initial'),
            (43, 'rainbow', 'initial'),
        ]:
            seed_and_open(page, runtime.base, cid, sid)
            rec('390x844', page, sid, st)

        seed_and_open(page, runtime.base, 16, 'luggage')
        page.locator('[data-switch="S1"]').click()
        page.get_by_role('button', name='Check answer', exact=True).click()
        page.wait_for_selector('.railway-status p:nth-child(2)')
        rec('390x844', page, 'luggage', 'checked-wrong')

        seed_and_open(page, runtime.base, 15, 'keeper')
        page.locator('[data-switch-toggle="A"]').click()
        page.locator('[data-switch-toggle="B"]').click()
        rec('390x844', page, 'keeper', 'ab-selected')

        seed_and_open(page, runtime.base, 11, 'packing')
        page.get_by_role('button', name='Hide and recall', exact=True).click()
        rec('390x844', page, 'packing', 'recall')

        seed_and_open(page, runtime.base, 18, 'square')
        rec('390x844', page, 'square', 'initial')
        for idx, num in enumerate(['1', '4', '5']):
            page.locator(f'[data-assignment-piece="{num}"]').click()
            page.locator(f'[data-space="{idx}"]').click()
        rec('390x844', page, 'square', 'partial-sum')
        ctx.close()

        # 3. iPad portrait (820x1180) and landscape (1180x820)
        for vp_name, w, h in [('820x1180', 820, 1180), ('1180x820', 1180, 820)]:
            ctx, page = new_ctx(w, h)
            card = open_catalog_card(page, runtime.base, 44)
            rec(vp_name, page, 'catalog-44', 'card', card)

            seed_and_open(page, runtime.base, 44, 'spy-sounds')
            page.locator('[data-tone-preview="High"]').click()
            rec(vp_name, page, 'spy-sounds', 'active')

            seed_and_open(page, runtime.base, 44, 'spy-investigation')
            page.locator('[data-listening-play="w1"]').click()
            page.locator('[data-evidence-choice="fox"]').click()
            rec(vp_name, page, 'spy-investigation', 'active')

            seed_and_open(page, runtime.base, 8, 'wizard')
            rec(vp_name, page, 'wizard', 'initial')

            seed_and_open(page, runtime.base, 8, 'owls')
            rec(vp_name, page, 'owls', 'initial')

            seed_and_open(page, runtime.base, 46, 'homework-gears')
            page.locator('.gear-dir-btn').nth(1).click()
            rec(vp_name, page, 'homework-gears', 'selected')

            seed_and_open(page, runtime.base, 38, 'dragon-bath-jugs')
            rec(vp_name, page, 'dragon-bath-jugs', 'initial')

            for cid, sid, st in [
                (19, 'rune-floor-followup-2', 'canal-maze'),
                (11, 'stamps', 'initial'),
                (18, 'square', 'initial'),
                (18, 'circuit', 'initial'),
                (33, 'tower-network-followup-1', 'initial'),
                (16, 'luggage', 'initial'),
                (15, 'keeper', 'initial'),
                (15, 'lock', 'initial'),
                (34, 'stone-bridge-followup-1', 'initial'),
                (43, 'rainbow', 'initial'),
            ]:
                seed_and_open(page, runtime.base, cid, sid)
                rec(vp_name, page, sid, st)

            seed_and_open(page, runtime.base, 11, 'packing')
            page.get_by_role('button', name='Hide and recall', exact=True).click()
            rec(vp_name, page, 'packing', 'recall')
            ctx.close()

        # 4. Desktop spot check (1280x860)
        ctx, page = new_ctx(1280, 860)
        seed_and_open(page, runtime.base, 44, 'spy-sounds')
        rec('1280x860', page, 'spy-sounds', 'idle')
        seed_and_open(page, runtime.base, 44, 'spy-investigation')
        page.locator('[data-listening-play="w1"]').click()
        page.locator('[data-evidence-choice="fox"]').click()
        rec('1280x860', page, 'spy-investigation', 'active')
        ctx.close()

        out_root.mkdir(parents=True, exist_ok=True)
        (out_root / 'manifest.json').write_text(json.dumps(manifest, indent=2))
        print(f'Captured {len(manifest["captures"])} screenshots into {out_root}')
    finally:
        runtime.close()


if __name__ == '__main__':
    run_capture()
