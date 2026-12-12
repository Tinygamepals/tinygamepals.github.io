import re
import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile


class Batch4AdventuresUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        mobile.BonusMobileTests.setUpClass.__func__(cls)

    @classmethod
    def tearDownClass(cls):
        mobile.BonusMobileTests.tearDownClass.__func__(cls)

    def setUp(self):
        mobile.BonusMobileTests.setUp(self)
        self.page.add_init_script(
            """
            window.__mockAudio = {
                holdSpeech: false,
                failNextSpeech: false,
                failResume: false,
                pendingUtterances: [],
                oscLog: [],
                completeSpeech() {
                    window.speechSynthesis.speaking = false;
                    while (this.pendingUtterances.length) {
                        const u = this.pendingUtterances.shift();
                        try { u.onend && u.onend(); } catch (e) {}
                    }
                },
                failSpeech(code = 'synthesis-failed') {
                    window.speechSynthesis.speaking = false;
                    while (this.pendingUtterances.length) {
                        const u = this.pendingUtterances.shift();
                        try { u.onerror && u.onerror({ error: code }); } catch (e) {}
                    }
                }
            };
            window.spokenLog = [];
            window.speechCancelCount = 0;
            window.SpeechSynthesisUtterance = function(t) {
                this.text = t;
                this.rate = 1;
                this.onstart = null;
                this.onend = null;
                this.onerror = null;
            };
            Object.defineProperty(window, 'speechSynthesis', {
                configurable: true,
                value: {
                    speaking: false,
                    pending: false,
                    paused: false,
                    cancel() {
                        window.speechCancelCount++;
                        window.speechSynthesis.speaking = false;
                        window.__mockAudio.pendingUtterances.length = 0;
                    },
                    speak(u) {
                        window.spokenLog.push({ text: u.text, rate: u.rate });
                        window.lastSpoken = u.text;
                        window.speechSynthesis.speaking = true;
                        setTimeout(() => { if (u.onstart) u.onstart(); }, 0);
                        if (window.__mockAudio.failNextSpeech) {
                            window.__mockAudio.failNextSpeech = false;
                            setTimeout(() => {
                                window.speechSynthesis.speaking = false;
                                if (u.onerror) u.onerror({ error: 'synthesis-failed' });
                            }, 5);
                            return;
                        }
                        if (window.__mockAudio.holdSpeech) {
                            window.__mockAudio.pendingUtterances.push(u);
                        } else {
                            setTimeout(() => {
                                window.speechSynthesis.speaking = false;
                                if (u.onend) u.onend();
                            }, 15);
                        }
                    }
                }
            });
            window.AudioContext = function() {
                this.state = window.__mockAudio.failResume ? 'suspended' : 'running';
                this.destination = {};
                this.resume = () => window.__mockAudio.failResume
                    ? Promise.reject(new Error('blocked'))
                    : Promise.resolve().then(() => { this.state = 'running'; });
                this.createOscillator = () => ({
                    type: 'sine',
                    frequency: { setValueAtTime(v, t) { window.__mockAudio.oscLog.push({ freq: v, t }); } },
                    connect() {},
                    start(t) { window.__mockAudio.oscLog.push({ op: 'start', t }); },
                    stop(t) { window.__mockAudio.oscLog.push({ op: 'stop', t }); }
                });
                this.createGain = () => ({
                    gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {}, linearRampToValueAtTime() {} },
                    connect() {}
                });
                this.close = () => {};
            };
            Object.defineProperty(window.AudioContext.prototype, 'currentTime', {
                get() { return performance.now() / 1000; }
            });
            window.webkitAudioContext = window.AudioContext;
            """
        )

    def tearDown(self):
        mobile.BonusMobileTests.tearDown(self)

    def assert_no_overflow(self):
        self.assertFalse(self.page.evaluate('document.documentElement.scrollWidth > window.innerWidth + 1'))

    def seed_adventure(self, adventure_id, seed='batch4-ui-seed'):
        p = self.page
        p.goto(self.base + '#home')
        p.evaluate(
            """([id, seed]) => {
                const s = AdventureStore.fresh();
                s.activeAdventure = id;
                const c = AdventureCatalog.campaigns.find(x => x.id === id);
                const a = AdventureStore.getAdventure(s, c);
                a.seed = seed;
                a.currentScene = c.scenes[0].id;
                a.completedScenes = [];
                a.puzzles = {};
                AdventureProgress.replace(s);
            }""",
            [adventure_id, seed],
        )
        p.goto(self.base + f'#adventure-{adventure_id}')

    def test_spy_school_listening_first_playthrough_and_privacy(self):
        p = self.page
        p.set_viewport_size({'width': 375, 'height': 812})
        self.seed_adventure(44, 'spy-run-1')

        # Ch 1: The Secret Entrance — audio-only Listen replay, no transcripts, interruption, failure recovery, enabled after solve
        expect(p.locator('#sceneTitle')).to_have_text('The Secret Entrance')
        # Seed legacy transcript flag, reopen adventure, and confirm no transcript/tone-pattern DOM ever renders
        p.goto(self.base + '#home')
        p.evaluate("""() => {
            const s = AdventureStore.fresh();
            s.activeAdventure = 44;
            const c = AdventureCatalog.campaigns.find(x => x.id === 44);
            const a = AdventureStore.getAdventure(s, c);
            a.seed = 'spy-run-1';
            a.currentScene = 'spy-entrance';
            a.completedScenes = [];
            a.puzzles = {};
            a.local = { listening: { transcript: true } };
            AdventureProgress.replace(s);
        }""")
        p.goto(self.base + '#adventure-44')
        expect(p.locator('#sceneTitle')).to_have_text('The Secret Entrance')
        expect(p.locator('.listening-transcript')).to_have_count(0)
        expect(p.locator('[data-listening-transcript]')).to_have_count(0)
        expect(p.locator('.tone-pattern-fallback')).to_have_count(0)
        expect(p.locator('.tone-bar')).to_have_count(0)
        data = p.evaluate('AdventureProgress.resolved()')
        secret_text = data['listening']['text']
        # General Read aloud must NOT leak hidden spoken clue
        p.locator('#readAloud').tap()
        self.assertNotIn(secret_text, p.evaluate('window.lastSpoken || ""'))
        p.locator('#readAloud').tap()
        expect(p.locator('[data-listening-speed]')).to_have_count(0)
        expect(p.locator('.listening-status')).to_have_count(0)
        play_btn = p.locator('[data-listening-play="main"]')
        expect(play_btn).to_contain_text('Listen')
        rect_idle = play_btn.bounding_box()
        p.evaluate('window.__mockAudio.holdSpeech = true')
        # Rapid restarts stay labeled Listen with identical geometry
        play_btn.tap()
        expect(play_btn).to_contain_text('Listen')
        expect(play_btn).not_to_contain_text('Stop')
        rect_playing = play_btn.bounding_box()
        self.assertLess(abs(rect_idle['width'] - rect_playing['width']), 0.5)
        self.assertLess(abs(rect_idle['height'] - rect_playing['height']), 0.5)
        play_btn.tap()
        expect(play_btn).to_contain_text('Listen')
        # Read aloud interrupts Listen, and Listen interrupts Read aloud
        c_before = p.evaluate('window.speechCancelCount')
        p.locator('#readAloud').tap()
        self.assertGreater(p.evaluate('window.speechCancelCount'), c_before)
        p.wait_for_function("!document.querySelector('[data-listening-play=\"main\"]')?.classList.contains('is-playing')")
        c_before2 = p.evaluate('window.speechCancelCount')
        play_btn.tap()
        self.assertGreater(p.evaluate('window.speechCancelCount'), c_before2)
        p.evaluate('window.__mockAudio.completeSpeech()')
        # Speech error shows accessible status without leaking secret text
        p.evaluate('window.__mockAudio.failNextSpeech = true')
        play_btn.tap()
        err_box = p.locator('.listening-error')
        expect(err_box).to_have_text("Couldn't play audio. Tap Listen to try again.")
        self.assertNotIn(secret_text, err_box.inner_text())
        p.evaluate('window.__mockAudio.holdSpeech = false')
        play_btn.tap()
        rates = p.evaluate('window.spokenLog.map(x => x.rate)')
        self.assertIn(0.9, rates)
        for item in data['answer']:
            p.locator(f'.lineup-palette button[data-card-value="{item}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        # Completed chapter keeps Listen button outside disabled fieldset and replayable
        expect(play_btn).to_be_enabled()
        log_len = p.evaluate('window.spokenLog.length')
        play_btn.tap()
        self.assertGreater(p.evaluate('window.spokenLog.length'), log_len)
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 2: The Sound Laboratory — 4 tones + 1-row Test strip at 375px and 390px (no fallback bars)
        expect(p.locator('#sceneTitle')).to_have_text('The Sound Laboratory')
        data = p.evaluate('AdventureProgress.resolved()')
        expect(p.locator('.listening-transcript')).to_have_count(0)
        expect(p.locator('.tone-pattern-fallback')).to_have_count(0)
        for vw in (375, 390):
            p.set_viewport_size({'width': vw, 'height': 812 if vw == 375 else 844})
            row_info = p.evaluate("""() => {
                const row = document.querySelector('.tone-preview-row');
                const lbl = row?.querySelector('.tone-preview-label');
                const btns = [...(row?.querySelectorAll('button') || [])];
                const rects = [lbl, ...btns].map(el => el.getBoundingClientRect());
                const ys = rects.map(r => Math.round(r.top + r.height / 2));
                return {
                    label: lbl?.textContent?.trim(),
                    btnCount: btns.length,
                    minH: Math.min(...btns.map(b => b.getBoundingClientRect().height)),
                    spreadY: Math.max(...ys) - Math.min(...ys),
                    clipped: row.scrollWidth > row.clientWidth + 1
                };
            }""")
            self.assertEqual(row_info['label'], 'Test:')
            self.assertEqual(row_info['btnCount'], 3)
            self.assertGreaterEqual(row_info['minH'], 44)
            self.assertLessEqual(row_info['spreadY'], 4)
            self.assertFalse(row_info['clipped'])
            self.assert_no_overflow()
        p.set_viewport_size({'width': 375, 'height': 812})
        # Answer buttons (including repeated Low and when full) must be silent; only Test buttons play frequencies
        p.evaluate('window.__mockAudio.oscLog.length = 0')
        for tone in ('Low', 'Low', 'Middle', 'High'):
            p.locator(f'.tone-pad button[data-card-value="{tone}"]').tap()
        self.assertEqual(p.evaluate('window.__mockAudio.oscLog.length'), 0)
        p.locator('.tone-pad button[data-card-value="Low"]').tap()  # 5th tap when slots full
        self.assertEqual(p.evaluate('window.__mockAudio.oscLog.length'), 0)
        self.assertEqual(p.locator('.tone-slot.is-filled .tone-slot-label').all_inner_texts(), ['Low', 'Low', 'Middle', 'High'])
        p.get_by_role('button', name='Undo', exact=True).tap()
        p.get_by_role('button', name='Reset puzzle', exact=True).tap()
        p.reload()
        expect(p.locator('#sceneTitle')).to_have_text('The Sound Laboratory')
        self.assertEqual(p.evaluate('window.__mockAudio.oscLog.length'), 0)
        for tone, freq in (('Low', 330), ('Middle', 550), ('High', 880)):
            p.locator(f'[data-tone-preview="{tone}"]').tap()
            freqs = p.evaluate('window.__mockAudio.oscLog.map(x => x.freq).filter(Boolean)')
            self.assertIn(freq, freqs)
            self.assertEqual(p.locator('.tone-slot.is-filled').count(), 0)
        # During main Listen playback, editing answer triggers no preview and leaves activeSession intact
        p.evaluate('window.__mockAudio.oscLog.length = 0')
        p.locator('[data-listening-play="main"]').tap()
        main_freqs = p.evaluate('window.__mockAudio.oscLog.map(x => x.freq).filter(Boolean)')
        self.assertEqual(len(main_freqs), 4)
        self.assertIsNotNone(p.evaluate('AdventureListening.activeSession()'))
        p.locator('.tone-pad button[data-card-value="Low"]').tap()
        self.assertEqual(p.locator('.tone-slot.is-filled').count(), 1)
        self.assertEqual(p.evaluate('window.__mockAudio.oscLog.map(x => x.freq).filter(Boolean).length'), 4)
        self.assertIsNotNone(p.evaluate('AdventureListening.activeSession()'))
        p.get_by_role('button', name='Reset puzzle', exact=True).tap()
        p.evaluate('AdventureListening.stop(); window.__mockAudio.oscLog.length = 0;')
        for tone in data['answer']:
            p.locator(f'.tone-pad button[data-card-value="{tone}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        self.assertEqual(p.evaluate('window.__mockAudio.oscLog.length'), 0)
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 3: The Whispering Hallway — ordered 5x5 floor map + Undo/Reset
        expect(p.locator('#sceneTitle')).to_have_text('The Whispering Hallway')
        p.set_viewport_size({'width': 820, 'height': 1180})
        data = p.evaluate('AdventureProgress.resolved()')
        p.get_by_role('button', name='Up', exact=True).tap()
        p.get_by_role('button', name='Undo', exact=True).tap()
        for mv in data['expectedMoves']:
            p.get_by_role('button', name=mv.capitalize(), exact=True).tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 4: The Radio Code — 3-digit code
        expect(p.locator('#sceneTitle')).to_have_text('The Radio Code')
        data = p.evaluate('AdventureProgress.resolved()')
        p.locator('#answer').fill(data['answer'])
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 5: The Missing Whistle — two witness clips, inline clues, compact cards, 12/12/8 spacing
        expect(p.locator('#sceneTitle')).to_have_text('The Missing Whistle')
        expect(p.locator('[data-listening-play]')).to_have_count(2)
        expect(p.locator('[data-inspect]')).to_have_count(0)
        expect(p.locator('.inspection-inline-clue')).to_have_count(3)
        p.evaluate('window.__mockAudio.holdSpeech = true')
        w1 = p.locator('[data-listening-play="w1"]')
        w2 = p.locator('[data-listening-play="w2"]')
        w1.tap()
        expect(w1).to_contain_text('Listen')
        expect(w1).to_have_class(re.compile(r'is-playing'))
        w2.tap()
        expect(w1).not_to_have_class(re.compile(r'is-playing'))
        expect(w2).to_have_class(re.compile(r'is-playing'))
        expect(w2).to_contain_text('Listen')
        p.evaluate('window.__mockAudio.completeSpeech(); window.__mockAudio.holdSpeech = false')
        inv_layout = p.evaluate("""() => {
            const ev = document.querySelector('.inspection-inline-evidence');
            const div = document.querySelector('.inspection-divider');
            const q = document.querySelector('.inspection-question');
            const row = document.querySelector('.compact-card-row');
            const cards = [...(row?.querySelectorAll('button') || [])];
            const tops = cards.map(c => Math.round(c.getBoundingClientRect().top));
            return {
                gapAbove: ev && div ? div.getBoundingClientRect().top - ev.getBoundingClientRect().bottom : -1,
                gapBelow: div && q ? q.getBoundingClientRect().top - div.getBoundingClientRect().bottom : -1,
                gapQuestion: q && row ? row.getBoundingClientRect().top - q.getBoundingClientRect().bottom : -1,
                cardCount: cards.length,
                sameRow: tops.length === 3 && Math.max(...tops) - Math.min(...tops) <= 2
            };
        }""")
        self.assertAlmostEqual(inv_layout['gapAbove'], 12, delta=1.5)
        self.assertAlmostEqual(inv_layout['gapBelow'], 12, delta=1.5)
        self.assertAlmostEqual(inv_layout['gapQuestion'], 8, delta=1.5)
        self.assertEqual(inv_layout['cardCount'], 3)
        self.assertTrue(inv_layout['sameRow'])
        p.locator('[data-evidence-choice="fox"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 6: The Final Spy Mission — shuffled hiding boxes + 2 reminders
        expect(p.locator('#sceneTitle')).to_have_text('The Final Spy Mission')
        data = p.evaluate('AdventureProgress.resolved()')
        ans = data['answers'][0]
        p.locator(f'[data-choice-value="{ans}"]').tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        expect(p.locator('#completionAdventure')).to_have_text("🕵️ Oops! I'm a Spy! 🔊")
        expect(p.locator('#completionStars')).to_have_text('★ 6 / 6')
        expect(p.locator('#maxStars')).to_have_text('169')

    def test_maple_syrup_full_playthrough_attribution_and_dual_pipes(self):
        p = self.page
        p.set_viewport_size({'width': 375, 'height': 812})
        self.seed_adventure(45, 'syrup-run-1')

        # Ch 1: Flour recipe (no chapter-1 attribution; 4 equal-width cards on one row)
        expect(p.locator('#sceneTitle')).to_have_text('The Stickiest Place on Earth')
        expect(p.locator('#storyAttribution')).to_have_count(0)
        expect(p.locator('.scoop-card')).to_have_count(4)
        scoop_boxes = p.evaluate("()=>[...document.querySelectorAll('.scoop-card')].map(e=>e.getBoundingClientRect().toJSON())")
        self.assertEqual(len({round(b['y']) for b in scoop_boxes}), 1)
        self.assertLessEqual(max(b['width'] for b in scoop_boxes) - min(b['width'] for b in scoop_boxes), 2.0)
        p.locator('#answer').fill('15')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 2: Sticky Rescue Cart (300 lbs, 5 items, fewest loaded outbound trips = 3)
        expect(p.locator('#sceneTitle')).to_have_text('The Sticky Rescue Cart')
        expect(p.locator('.crossing-dock')).to_have_count(0)
        expect(p.locator('.crossing-trips')).to_have_text('Trips taken: 0')
        # Overweight rejection: flour (280) + dog (40) = 320 > 300
        p.locator('[data-passenger="flour"]').tap()
        p.locator('[data-passenger="dog"]').tap()
        p.get_by_role('button', name='Cross to dry platform', exact=True).tap()
        expect(p.locator('.crossing-trips')).to_have_text('Trips taken: 0')
        expect(p.locator('#feedback')).to_contain_text('300 lbs')
        # Deselect flour, complete optimal 3-trip plan: (dog+mayor), empty, (mailman+baker), empty, (flour)
        p.locator('[data-passenger="flour"]').tap()
        p.locator('[data-passenger="mayor"]').tap()
        p.get_by_role('button', name='Cross to dry platform', exact=True).tap()
        expect(p.locator('.crossing-trips')).to_have_text('Trips taken: 1')
        p.get_by_role('button', name='Return to sticky street', exact=True).tap()
        expect(p.locator('.crossing-trips')).to_have_text('Trips taken: 1')
        p.locator('[data-passenger="mailman"]').tap()
        p.locator('[data-passenger="baker"]').tap()
        p.get_by_role('button', name='Cross to dry platform', exact=True).tap()
        expect(p.locator('.crossing-trips')).to_have_text('Trips taken: 2')
        p.get_by_role('button', name='Return to sticky street', exact=True).tap()
        p.locator('[data-passenger="flour"]').tap()
        p.get_by_role('button', name='Cross to dry platform', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 3: Six battery packs (A, D, F = 40; 3x2 grid, no dimensions text, uniform cell dimensions)
        expect(p.locator('#sceneTitle')).to_have_text('The Super Syrup Sucker 3000')
        expect(p.locator('.battery-pack')).to_have_count(6)
        expect(p.locator('.battery-dims')).to_have_count(0)
        pack_boxes = p.evaluate("()=>[...document.querySelectorAll('.battery-pack')].map(e=>e.getBoundingClientRect().toJSON())")
        self.assertEqual(len({round(b['x']) for b in pack_boxes}), 3)
        self.assertEqual(len({round(b['y']) for b in pack_boxes}), 2)
        cell_sizes = p.evaluate("()=>[...document.querySelectorAll('.battery-cell')].map(e=>{const r=e.getBoundingClientRect();return [Math.round(r.width*10)/10,Math.round(r.height*10)/10];})")
        self.assertEqual(len({tuple(s) for s in cell_sizes}), 1)
        p.locator('[data-subset-item="A"]').tap()
        p.locator('[data-subset-item="D"]').tap()
        p.locator('[data-subset-item="F"]').tap()
        # Deselect F then Undo restores F
        p.locator('[data-subset-item="F"]').tap()
        p.get_by_role('button', name='Undo', exact=True).tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 4: Three-barrel pouring ([5,0,1] -> [1,4,1] -> [2,4,0] -> [2,2,2])
        expect(p.locator('#sceneTitle')).to_have_text('The Great Syrup Traffic Jam')
        expect(p.locator('.jug-syrup')).to_have_count(1)
        p.locator('[data-jug-action="pour A to B"]').tap()
        p.locator('[data-jug-action="pour C to A"]').tap()
        p.locator('[data-jug-action="pour B to C"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 5: Weather workshop inspection
        expect(p.locator('#sceneTitle')).to_have_text('Mystery Above the Clouds')
        p.locator('[data-inspect="pipe-diagram"]').tap()
        p.locator('[data-evidence-choice="mixed-pipes"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 6: Pancake Weather Machine (4x5 dual-network pipe routing, 20 tiles, emoji-only endpoints, legend)
        expect(p.locator('#sceneTitle')).to_have_text('The Pancake Weather Machine')
        p.set_viewport_size({'width': 1280, 'height': 900})
        expect(p.locator('[data-pipe-tile]')).to_have_count(20)
        expect(p.locator('.pipe-grid small')).to_have_count(0)
        expect(p.locator('.pipe-legend')).to_be_visible()
        # Symmetric + tile (cell 15) tap is a no-op and does not enable Undo
        p.locator('[data-pipe-tile="15"]').tap()
        expect(p.get_by_role('button', name='Undo', exact=True)).to_be_disabled()
        # Check scrambled state fails first
        p.get_by_role('button', name='Check the pipes', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        initial = p.evaluate('AdventureProgress.resolved().initial')
        for idx, rot in enumerate(initial):
            turns = (4 - rot) % 4
            for _ in range(turns):
                p.locator(f'[data-pipe-tile="{idx}"]').tap()
        p.get_by_role('button', name='Check the pipes', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        expect(p.locator('#completionAdventure')).to_have_text('🍁 The Day It Rained Maple Syrup')
        expect(p.locator('#completionStars')).to_have_text('★ 6 / 6')
        expect(p.locator('#completionAttribution')).to_have_text('Inspired by an original story by Shirley Qi.')

    def test_homework_full_playthrough_attribution_gears_and_bells(self):
        p = self.page
        p.set_viewport_size({'width': 375, 'height': 812})
        self.seed_adventure(46, 'homework-run-1')

        # Ch 1: Colored trails + secret code 52 (no chapter-1 attribution)
        expect(p.locator('#sceneTitle')).to_have_text('The Empty Desk')
        expect(p.locator('#storyAttribution')).to_have_count(0)
        expect(p.locator('[data-grid-cell]')).to_have_count(0)
        expect(p.locator('[data-trail]')).to_have_count(3)
        p.locator('#gridCode').fill('54')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#gridCode').fill('52')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 2: Torn note direct tap-to-rotate (6 scraps, 2x3, no frame, rotation persists on reload)
        expect(p.locator('#sceneTitle')).to_have_text('The Land of Lost Papers')
        expect(p.locator('.rotate-fragment-card')).to_have_count(6)
        expect(p.locator('.assembly-art')).to_have_count(0)
        first_scrap = p.locator('[data-rotate-piece="p1"]')
        before_turn = first_scrap.get_attribute('data-turn')
        first_scrap.tap()
        after_turn = str((int(before_turn) + 1) % 4)
        expect(first_scrap).to_have_attribute('data-turn', after_turn)
        p.reload()
        expect(p.locator('[data-rotate-piece="p1"]')).to_have_attribute('data-turn', after_turn)
        p.locator('[data-image-answer="pencil"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 3: Reverse route (compact move cards + numbered grid + numeric starting code)
        expect(p.locator('#sceneTitle')).to_have_text('The Pencil That Walks Backward')
        expect(p.locator('.move-card')).to_have_count(3)
        expect(p.locator('.compass-bar')).to_have_count(0)
        ans = p.evaluate('AdventureProgress.resolved().answer')
        p.locator('#gridCode').fill(f'{ans[0]+1}{ans[1]+1}')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 4: Homework Factory — Gear train (8/6/4 teeth, 6 turns clockwise, no preview or yellow dot)
        expect(p.locator('#sceneTitle')).to_have_text('The Homework Factory')
        p.set_viewport_size({'width': 820, 'height': 1180})
        expect(p.locator('[data-gear-action="preview"]')).to_have_count(0)
        expect(p.locator('.gear-svg circle[fill="#ffe066"]')).to_have_count(0)
        p.locator('[data-gear-input="turns"]').fill('6')
        p.locator('[data-gear-direction="clockwise"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible(timeout=5000)
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 5: Great Homework Detective — illustrated worksheet choices (2x2 visual grid)
        expect(p.locator('#sceneTitle')).to_have_text('The Great Homework Detective')
        expect(p.locator('.inspection-choices.is-visual .inspection-visual-card')).to_have_count(4)
        expect(p.locator('.inspection-card-details')).to_have_count(0)
        p.locator('[data-inspect="homework-diary"]').tap()
        p.locator('[data-evidence-choice="D"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 6: Synchronized bells (beat 14)
        expect(p.locator('#sceneTitle')).to_have_text('The Door That Never Opens')
        p.emulate_media(reduced_motion='reduce')
        p.locator('#signalPrediction').fill('14')
        p.get_by_role('button', name='Ring the bells', exact=True).tap()
        expect(p.locator('#next')).to_be_visible(timeout=5000)
        self.assert_no_overflow()
        p.locator('#next').tap()

        expect(p.locator('#completionAdventure')).to_have_text('✏️ My Homework Grew Wings!')
        expect(p.locator('#completionStars')).to_have_text('★ 6 / 6')
        expect(p.locator('#completionStory')).to_contain_text('It was a dream!')
        expect(p.locator('#completionAttribution')).to_have_text('Inspired by an original story by Bella Qi.')
        attr_gap = p.evaluate("()=>document.querySelector('#completionAttribution').getBoundingClientRect().top - document.querySelector('#completionStory').getBoundingClientRect().bottom")
        self.assertGreaterEqual(attr_gap, 23.5)


if __name__ == '__main__':
    unittest.main()
