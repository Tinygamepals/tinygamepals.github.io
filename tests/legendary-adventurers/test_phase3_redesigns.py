import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile


class Phase3RedesignsUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        mobile.BonusMobileTests.setUpClass.__func__(cls)

    @classmethod
    def tearDownClass(cls):
        mobile.BonusMobileTests.tearDownClass.__func__(cls)

    def setUp(self):
        mobile.BonusMobileTests.setUp(self)

    def tearDown(self):
        mobile.BonusMobileTests.tearDown(self)

    open_scene = mobile.BonusMobileTests.open_scene
    open_checkpoint = mobile.BonusMobileTests.open_checkpoint
    solve = mobile.BonusMobileTests.solve

    def assert_no_overflow(self):
        self.assertFalse(self.page.evaluate('document.documentElement.scrollWidth > innerWidth + 1'))

    def test_clockwork_city_new_controls(self):
        p = self.page
        p.set_viewport_size({'width': 390, 'height': 844})

        # 15:parts waypoint navigation omits turn count field
        self.open_scene(15, 'parts')
        expect(p.locator('#robotLeftTurns')).to_have_count(0)
        self.assert_no_overflow()
        self.solve('backward-robot')
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).to_be_visible()

        # 15:reverse-gears inverse gear mode hides preview/tooth inputs
        self.open_scene(15, 'reverse-gears')
        expect(p.locator('[data-gear-preview]')).to_have_count(0)
        expect(p.locator('[data-gear-teeth]')).to_have_count(0)
        self.assert_no_overflow()
        p.locator('#gearTurns').fill('4')
        p.locator('[data-gear-direction="clockwise"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

        # 15:festival linked-switches require explicit Check answer
        self.open_scene(15, 'festival')
        expect(p.locator('.linked-light')).to_have_count(6)
        self.assert_no_overflow()
        for sw in ['A', 'C', 'D']:
            p.locator(f'[data-switch="{sw}"]').tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

    def test_moon_snowflake_bridge_and_window_mobile_ui(self):
        p = self.page
        p.set_viewport_size({'width': 390, 'height': 844})

        # 10:seeds fewest-slides objective rejects 5-move route, accepts 4-move route
        self.open_scene(10, 'seeds')
        self.assert_no_overflow()
        for d in ['Down', 'Right', 'Down', 'Right', 'Down']:
            p.locator('#puzzleControls').get_by_role('button', name=d, exact=True).tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('fewer moves')
        expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button', name='Reset puzzle', exact=True).tap()
        for d in ['Right', 'Down', 'Right', 'Down']:
            p.locator('#puzzleControls').get_by_role('button', name=d, exact=True).tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

        # 31:frost-fold-followup-2 two-leg transfer timetable
        self.open_scene(31, 'frost-fold-followup-2')
        self.assert_no_overflow()
        p.locator('[data-timetable-leg="0"][data-timetable-choice="A"]').tap()
        p.locator('[data-timetable-leg="1"][data-timetable-choice="D"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('[data-timetable-leg="1"][data-timetable-choice="E"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

        # 34:bridge-support dual damaged stacks and added-block entry
        self.open_scene(34, 'bridge-support')
        expect(p.locator('[data-action="support-0"]')).to_be_visible()
        expect(p.locator('[data-action="support-1"]')).to_be_visible()
        expect(p.locator('[data-action="cube-minus"]')).to_be_disabled()
        self.assert_no_overflow()
        self.solve('bridge-support')
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).to_be_visible()

        # 40:rune-security-followup-2 equal visual scale and upright assembly
        self.open_scene(40, 'rune-security-followup-2')
        self.assert_no_overflow()
        geom = p.evaluate('()=>({piece:document.querySelector(\'[data-image-piece="A"] .image-art\').getScreenCTM().a*6,frame:document.querySelector(\'.assembly-art\').getScreenCTM().a*12})')
        self.assertAlmostEqual(geom['piece'], geom['frame']/2, delta=0.5)
        self.assertLessEqual(geom['frame']+4,p.locator('#puzzleBody').evaluate('n=>n.clientWidth')+1)
        turns = p.evaluate('AdventureProgress.challenge().image.turns')
        for idx, pid in enumerate(['A', 'B', 'C', 'D']):
            p.locator(f'[data-image-piece="{pid}"]').tap()
            for _ in range((4 - turns[pid]) % 4):
                p.locator('[data-image-action="rotate"]').tap()
            p.locator(f'[data-image-slot="{idx}"]').tap()
        p.locator('[data-image-answer="banana"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()


if __name__ == '__main__':
    unittest.main()
