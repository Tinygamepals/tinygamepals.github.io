import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile


class Batch3MergersUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        mobile.BonusMobileTests.setUpClass.__func__(cls)

    @classmethod
    def tearDownClass(cls):
        mobile.BonusMobileTests.tearDownClass.__func__(cls)

    def setUp(self):
        mobile.BonusMobileTests.setUp(self)
        self.page.add_init_script(
            "window.SpeechSynthesisUtterance=function(t){this.text=t;};"
            "Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.lastSpoken=u.text}}});"
        )

    def tearDown(self):
        mobile.BonusMobileTests.tearDown(self)

    def assert_no_overflow(self):
        self.assertFalse(self.page.evaluate('document.documentElement.scrollWidth > window.innerWidth + 1'))

    def seed_adventure(self, adventure_id, seed='batch3-ui-seed', mode='explorer'):
        p = self.page
        p.goto(self.base + '#home')
        p.evaluate(
            """([id, seed, mode]) => {
                const s = AdventureStore.fresh();
                s.activeAdventure = id;
                s.difficulty = mode;
                const c = AdventureCatalog.campaigns.find(x => x.id === id);
                const a = AdventureStore.getAdventure(s, c);
                a.seed = seed;
                a.currentScene = c.scenes[0].id;
                a.completedScenes = [];
                a.puzzles = {};
                AdventureProgress.replace(s);
            }""",
            [adventure_id, seed, mode],
        )
        p.goto(self.base + f'#adventure-{adventure_id}')

    def test_time_town_full_six_chapter_playthrough_mobile_and_ipad(self):
        p = self.page
        p.set_viewport_size({'width': 375, 'height': 812})
        self.seed_adventure(27, 'time-town-ui-1')

        # Ch 1: Breakfast at Bedtime (inspection, 7 objects, single evidence panel)
        expect(p.locator('#sceneTitle')).to_have_text('Breakfast at Bedtime')
        expect(p.locator('[data-inspect]')).to_have_count(7)
        p.locator('[data-inspect="bakery-note"]').tap()
        p.locator('[data-inspect="school-note"]').tap()
        p.locator('[data-evidence-choice="bedroom-alarm"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#hint').tap()
        expect(p.locator('#hintArea p')).to_have_count(1)
        p.reload()
        expect(p.locator('.is-inspected')).to_have_count(2)
        p.get_by_role('button', name='Undo', exact=True).tap()
        p.locator('[data-evidence-choice="town-clock"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 2: Set the Clock (clock-portal: 07:00 + 90m = 08:30)
        expect(p.locator('#sceneTitle')).to_have_text('Set the Clock')
        self.assertIn('90 minutes', p.locator('#puzzlePrompt').inner_text())
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#hint').tap()
        expect(p.locator('#hintArea p')).to_have_count(1)
        p.locator('[data-action="time-60"]').tap()
        p.locator('[data-action="time-30"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 3: The Pajama Parade (6-animal circular assignment, Cat fixed at 0)
        expect(p.locator('#sceneTitle')).to_have_text('The Pajama Parade')
        p.set_viewport_size({'width': 820, 'height': 1180})
        for idx, animal in enumerate(['owl', 'frog', 'fox', 'rabbit', 'bat'], start=1):
            p.locator(f'[data-assignment-piece="{animal}"]').tap()
            p.locator(f'[data-space="{idx}"]').tap()
        p.get_by_role('button', name='Undo', exact=True).tap()
        p.locator('[data-assignment-piece="bat"]').tap()
        p.locator('[data-space="5"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 4: The Lantern Crew (lineup presentation: Frog, Bat, Fox, Owl)
        expect(p.locator('#sceneTitle')).to_have_text('The Lantern Crew')
        expect(p.locator('.lineup-palette button')).to_have_count(4)
        for animal in ['Bat', 'Owl', 'Frog', 'Fox']:
            p.locator(f'.lineup-palette button[data-card-value="{animal}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button', name='Reset puzzle', exact=True).tap()
        for animal in ['Frog', 'Bat', 'Fox', 'Owl']:
            p.locator(f'.lineup-palette button[data-card-value="{animal}"]').tap()
        p.get_by_role('button', name='Undo', exact=True).tap()
        p.locator('.lineup-palette button[data-card-value="Owl"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 5: The Costume Basket (backward 5 parade props memory + privacy on Read Aloud)
        expect(p.locator('#sceneTitle')).to_have_text('The Costume Basket')
        p.set_viewport_size({'width': 375, 'height': 812})
        items = p.evaluate('AdventureProgress.resolved().items')
        self.assertEqual(len(items), 5)
        p.get_by_role('button', name='Hide and recall', exact=True).tap()
        expect(p.locator('.card-answer')).to_contain_text('reverse order')
        p.locator('#readAloud').tap()
        spoken = p.evaluate('window.lastSpoken || ""')
        for word in items:
            self.assertNotIn(word, spoken)
        p.locator('#readAloud').tap()
        for word in items:
            p.locator(f'button[data-card-value="{word}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button', name='Reset puzzle', exact=True).tap()
        for word in reversed(items):
            p.locator(f'button[data-card-value="{word}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 6: The Clock Keeper's Secret (3-field inspection: pancakes, turtle, 12)
        expect(p.locator('#sceneTitle')).to_have_text("The Clock Keeper’s Secret")
        expect(p.locator('[data-inspect]')).to_have_count(7)
        p.locator('[data-inspect="breakfast-tray"]').tap()
        p.locator('[data-evidence-field="breakfast"][data-evidence-choice="pancakes"]').tap()
        p.locator('[data-evidence-field="pet"][data-evidence-choice="turtle"]').tap()
        p.locator('input[data-evidence-input="day"]').fill('10')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('input[data-evidence-input="day"]').fill('12')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        expect(p.locator('#completionAdventure')).to_have_text('🕰️ The Town Where Time Went Crazy')
        expect(p.locator('#completionStars')).to_have_text('★ 6 / 6')
        expect(p.locator('#maxStars')).to_have_text('169')
        self.assert_no_overflow()

    def test_ghost_party_full_eight_chapter_playthrough_and_catalog_isolation(self):
        p = self.page
        p.set_viewport_size({'width': 375, 'height': 812})
        self.seed_adventure(20, 'ghost-party-ui-1')

        # Ch 1: Nobody at the midnight party (ghost-mirror)
        expect(p.locator('#sceneTitle')).to_have_text('Nobody at the midnight party')
        sol = p.evaluate('BoardEngine.solve(BoardPuzzles.find(x=>x.id==="ghost-mirror")).examples[0].cells')
        for idx, sym in enumerate(sol):
            if sym and sym != '.':
                p.locator(f'[data-action="tool-{sym}"]').tap()
                p.locator(f'[data-action="cell-{idx}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 2: The runaway mailbag (5x5 maze)
        expect(p.locator('#sceneTitle')).to_have_text('The runaway mailbag')
        moves = p.evaluate('AdventureEngine.shortestMaze(AdventureProgress.resolved())')
        for move in moves:
            p.get_by_role('button', name=move.capitalize(), exact=True).tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 3: Invitations for everyone (lineup: Bat, Cat, Owl, Frog)
        expect(p.locator('#sceneTitle')).to_have_text('Invitations for everyone')
        expect(p.locator('.lineup-palette button')).to_have_count(4)
        for guest in ['Bat', 'Cat', 'Owl', 'Frog']:
            p.locator(f'.lineup-palette button[data-card-value="{guest}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 4: Nib's first birthday party (must NOT prematurely complete!)
        expect(p.locator('#sceneTitle')).to_have_text('Nib’s first birthday party')
        p.get_by_role('button', name='Wiggle like haunted jelly.', exact=True).tap()
        expect(p.locator('#completionScreen')).to_be_hidden()
        expect(p.locator('#feedback')).to_contain_text('doorbell rings')
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Ch 5: The Uninvited Guest (party-crasher-clues, 8 objects, Wisp)
        expect(p.locator('#sceneTitle')).to_have_text('The Uninvited Guest')
        expect(p.locator('[data-inspect]')).to_have_count(8)
        p.locator('[data-inspect="chair-seat"]').tap()
        p.locator('[data-inspect="guest-list"]').tap()
        p.locator('[data-evidence-choice="puff"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.reload()
        expect(p.locator('.is-inspected')).to_have_count(2)
        p.locator('[data-evidence-choice="wisp"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 6: The Disappearing Seats (ghost-swap: Bat, Cat, Owl, Fox)
        expect(p.locator('#sceneTitle')).to_have_text('The Disappearing Seats')
        p.set_viewport_size({'width': 820, 'height': 1180})
        for guest in ['Bat', 'Cat', 'Owl', 'Fox']:
            p.locator(f'[data-action="pick-{guest}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 7: The Missing Party Props (6 distinct 2-digit numbers + read-aloud privacy)
        expect(p.locator('#sceneTitle')).to_have_text('The Missing Party Props')
        p.set_viewport_size({'width': 375, 'height': 812})
        nums = p.evaluate('AdventureProgress.resolved().items')
        self.assertEqual(len(nums), 6)
        p.get_by_role('button', name='Hide and recall', exact=True).tap()
        p.locator('#readAloud').tap()
        spoken = p.evaluate('window.lastSpoken || ""')
        for n in nums:
            self.assertNotIn(str(n), spoken)
        p.locator('#readAloud').tap()
        for n in nums:
            p.locator(f'button[data-card-value="{n}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Ch 8: One Last Chair Trick (single clickable compact-card row in initial seating order)
        expect(p.locator('#sceneTitle')).to_have_text('One Last Chair Trick')
        expect(p.locator('.seat-strip')).to_have_count(0)
        expect(p.locator('.compact-card-row .compact-card')).to_have_count(4)
        data = p.evaluate('AdventureProgress.resolved()')
        ans = data['answers'][0]
        wrong = [o for o in data['options'] if o != ans][0]
        p.locator(f'button[data-choice-value="{wrong}"]').tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator(f'button[data-choice-value="{ans}"]').tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        expect(p.locator('#completionAdventure')).to_have_text('👻 The Ghost Who Crashed the Party')
        expect(p.locator('#completionStars')).to_have_text('★ 8 / 8')
        expect(p.locator('#maxStars')).to_have_text('169')
        self.assert_no_overflow()

        # Verify catalog has 30 cards and retired donor IDs 30 & 32 are absent
        p.goto(self.base + '#map')
        expect(p.locator('.world-card')).to_have_count(30)
        expect(p.locator('[data-adventure-id="30"]')).to_have_count(0)
        expect(p.locator('[data-adventure-id="32"]')).to_have_count(0)
        expect(p.locator('[data-adventure-id="27"]')).to_have_count(1)
        expect(p.locator('[data-adventure-id="20"]')).to_have_count(1)


if __name__ == '__main__':
    unittest.main()
