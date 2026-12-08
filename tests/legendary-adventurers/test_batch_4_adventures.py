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
            window.spokenLog = [];
            window.speechCancelCount = 0;
            window.SpeechSynthesisUtterance = function(t) { this.text = t; this.rate = 1; };
            Object.defineProperty(window, 'speechSynthesis', {
                configurable: true,
                value: {
                    cancel() { window.speechCancelCount++; },
                    speak(u) {
                        window.spokenLog.push({ text: u.text, rate: u.rate });
                        window.lastSpoken = u.text;
                        if (u.onend) setTimeout(() => u.onend(), 10);
                    }
                }
            });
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

        # Ch 1: The Secret Entrance — listening panel, speed toggle, Read aloud privacy, transcript toggle
        expect(p.locator('#sceneTitle')).to_have_text('The Secret Entrance')
        expect(p.locator('.listening-transcript')).to_be_hidden()
        data = p.evaluate('AdventureProgress.resolved()')
        secret_text = data['listening']['text']
        # General Read aloud must NOT leak hidden spoken clue
        p.locator('#readAloud').tap()
        self.assertNotIn(secret_text, p.evaluate('window.lastSpoken || ""'))
        p.locator('#readAloud').tap()
        # Simplified audio controls: Listen -> Stop, replay at comfortable default speed, no speed toggles, discreet transcript
        expect(p.locator('[data-listening-speed]')).to_have_count(0)
        expect(p.locator('.listening-status')).to_have_count(0)
        play_btn = p.locator('[data-listening-play="main"]')
        expect(play_btn).to_have_text('Listen')
        play_btn.tap()
        expect(play_btn).to_have_text('Stop')
        play_btn.tap()
        expect(play_btn).to_have_text('Listen')
        play_btn.tap()
        rates = p.evaluate('window.spokenLog.map(x => x.rate)')
        self.assertIn(0.9, rates)
        p.locator('[data-listening-transcript="main"]').tap()
        expect(p.locator('.listening-transcript')).to_be_visible()
        for item in data['answer']:
            p.locator(f'.lineup-palette button[data-card-value="{item}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 2: The Sound Laboratory — 4 tones with repeats + sound pattern fallback
        expect(p.locator('#sceneTitle')).to_have_text('The Sound Laboratory')
        data = p.evaluate('AdventureProgress.resolved()')
        p.locator('[data-listening-transcript="main"]').tap()
        expect(p.locator('.tone-pattern-fallback')).to_be_visible()
        p.locator('[data-tone-preview="Low"]').tap()
        for tone in data['answer']:
            p.locator(f'.tone-pad button[data-card-value="{tone}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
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

        # Ch 5: The Missing Whistle — two witness clips + 3 suspects
        expect(p.locator('#sceneTitle')).to_have_text('The Missing Whistle')
        expect(p.locator('[data-listening-play]')).to_have_count(2)
        p.locator('[data-listening-play="w1"]').tap()
        p.locator('[data-listening-play="w2"]').tap()
        p.locator('[data-inspect="agent-fox"]').tap()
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

        expect(p.locator('#completionAdventure')).to_have_text('🕵️ The Secret School for Super Spies')
        expect(p.locator('#completionStars')).to_have_text('★ 6 / 6')
        expect(p.locator('#maxStars')).to_have_text('187')

    def test_maple_syrup_full_playthrough_attribution_and_dual_pipes(self):
        p = self.page
        p.set_viewport_size({'width': 375, 'height': 812})
        self.seed_adventure(45, 'syrup-run-1')

        # Ch 1: Flour recipe + Shirley Qi attribution
        expect(p.locator('#sceneTitle')).to_have_text('The Stickiest Place on Earth')
        expect(p.locator('#storyAttribution')).to_have_text('Inspired by an original story by Shirley Qi.')
        expect(p.locator('.scoop-card')).to_have_count(4)
        p.locator('#answer').fill('15')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 2: Sticky Rescue Cart (allowEmpty return!)
        expect(p.locator('#sceneTitle')).to_have_text('The Sticky Rescue Cart')
        p.locator('[data-passenger="dog"]').tap()
        p.locator('[data-passenger="mayor"]').tap()
        p.get_by_role('button', name='Drive the rescue cart', exact=True).tap()
        # Empty return trip
        p.get_by_role('button', name='Drive the rescue cart', exact=True).tap()
        p.locator('[data-passenger="mailman"]').tap()
        p.locator('[data-passenger="baker"]').tap()
        p.get_by_role('button', name='Drive the rescue cart', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 3: Battery packs (A, B, D = 40)
        expect(p.locator('#sceneTitle')).to_have_text('The Super Syrup Sucker 3000')
        p.locator('[data-subset-item="A"]').tap()
        p.locator('[data-subset-item="B"]').tap()
        p.locator('[data-subset-item="D"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 4: Three-barrel pouring ([6,0,0] -> [2,4,0] -> [2,2,2])
        expect(p.locator('#sceneTitle')).to_have_text('The Great Syrup Traffic Jam')
        expect(p.locator('.jug-syrup')).to_have_count(1)
        p.locator('[data-jug-action="pour A to B"]').tap()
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

        # Ch 6: Pancake Weather Machine (4x4 dual-network pipe routing)
        expect(p.locator('#sceneTitle')).to_have_text('The Pancake Weather Machine')
        p.set_viewport_size({'width': 1280, 'height': 900})
        # Check scrambled state fails first
        p.get_by_role('button', name='Check the pipes', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        initial = p.evaluate('AdventureProgress.resolved().initial')
        blocked = set(p.evaluate('AdventureProgress.resolved().blocked'))
        for idx, rot in enumerate(initial):
            if idx in blocked:
                continue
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

        # Ch 1: Crossing footprints + Bella Qi attribution
        expect(p.locator('#sceneTitle')).to_have_text('The Empty Desk')
        expect(p.locator('#storyAttribution')).to_have_text('Inspired by an original story by Bella Qi.')
        p.locator('[data-grid-cell="4,1"]').click()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 2: Torn note fragment assembly
        expect(p.locator('#sceneTitle')).to_have_text('The Land of Lost Papers')
        turns_map = p.evaluate('AdventureProgress.resolved().initialTurns')
        for slot_idx, pid in enumerate(['p1', 'p2', 'p3', 'p4']):
            p.locator(f'[data-image-piece="{pid}"]').tap()
            for _ in range((4 - turns_map[pid]) % 4):
                p.locator('[data-image-action="rotate"]').tap()
            p.locator(f'[data-image-slot="{slot_idx}"]').click()
        p.locator('[data-image-answer="pencil"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 3: Reverse route
        expect(p.locator('#sceneTitle')).to_have_text('The Pencil That Walks Backward')
        ans = p.evaluate('AdventureProgress.resolved().answer')
        p.locator(f'[data-grid-cell="{ans[0]},{ans[1]}"]').click()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 4: Homework Factory — Gear train (6 turns clockwise)
        expect(p.locator('#sceneTitle')).to_have_text('The Homework Factory')
        p.set_viewport_size({'width': 820, 'height': 1180})
        p.locator('[data-gear-action="preview"]').tap()
        p.locator('[data-gear-input="turns"]').fill('6')
        p.locator('[data-gear-direction="clockwise"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible(timeout=5000)
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 5: Great Homework Detective — inspection
        expect(p.locator('#sceneTitle')).to_have_text('The Great Homework Detective')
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

        expect(p.locator('#completionAdventure')).to_have_text('📚 The Homework That Ran Away')
        expect(p.locator('#completionStars')).to_have_text('★ 6 / 6')
        expect(p.locator('#completionStory')).to_contain_text('It was a dream!')
        expect(p.locator('#completionAttribution')).to_have_text('Inspired by an original story by Bella Qi.')


if __name__ == '__main__':
    unittest.main()
