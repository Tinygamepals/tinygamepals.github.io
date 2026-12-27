"""Clock geometry regression: inspect actual SVG path coordinates in both browsers."""
import math
import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile


class ClockGeometry(unittest.TestCase):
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

    def assert_clock(self, minutes):
        p = self.page
        clock = p.locator('[data-clock]')
        expect(clock).to_have_attribute('aria-label', 'Analog clock')
        geometry = clock.evaluate("""svg => {
            const point = (el, x, y) => {
                const pt = svg.createSVGPoint(); pt.x = x; pt.y = y;
                const q = pt.matrixTransform(el.getScreenCTM());
                return [q.x, q.y];
            };
            const center = el => point(el, el.cx.baseVal.value, el.cy.baseVal.value);
            const face = svg.querySelector('[data-clock-face]');
            const hub = svg.querySelector('[data-clock-hub]');
            const origin = center(face);
            const unit = point(face,face.cx.baseVal.value+1,face.cy.baseVal.value);
            const scale = Math.hypot(unit[0]-origin[0],unit[1]-origin[1]);
            const hands = [...svg.querySelectorAll('[data-clock-hand]')].map(hand => {
                const a = hand.getPointAtLength(0), b = hand.getPointAtLength(hand.getTotalLength());
                return {name:hand.dataset.clockHand, a:point(hand,a.x,a.y),b:point(hand,b.x,b.y),width:parseFloat(getComputedStyle(hand).strokeWidth)};
            });
            return {origin,hub:center(hub),scale,hands};
        }""")
        self.assertGreater(geometry['scale'], 0)
        for i in range(2):
            self.assertAlmostEqual(geometry['origin'][i], geometry['hub'][i], delta=.5)
        hands = {hand['name']:hand for hand in geometry['hands']}
        self.assertEqual(set(hands), {'hour','minute'})
        self.assertGreater(hands['hour']['width'], hands['minute']['width'])
        for name, angle, length in [('hour', minutes * math.pi / 360, 53), ('minute', minutes * math.pi / 30, 76)]:
            hand = hands[name]
            origin = geometry['origin']
            for i in range(2):
                self.assertAlmostEqual(hand['a'][i], origin[i], delta=.5)
            expected = [origin[0] + length * geometry['scale'] * math.sin(angle), origin[1] - length * geometry['scale'] * math.cos(angle)]
            for i in range(2):
                self.assertAlmostEqual(hand['b'][i], expected[i], delta=1)

    def test_shared_clock_center_at_each_time_and_viewport(self):
        p = self.page
        self.open_scene(27, 'clock-portal')
        p.emulate_media(reduced_motion='reduce')
        for width,height in [(375,812),(820,1180)]:
            p.set_viewport_size({'width':width,'height':height})
            p.locator('[data-action="clock-reset"]').tap()
            p.locator('[data-ui-action="clear"]').tap()
            self.assert_clock(420)
            expect(p.locator('.clock-experiment h3')).to_have_text('Test the clock (±1 hr)')
            expect(p.locator('.clock-test-controls button')).to_have_text(['−30 min','+30 min','Reset'])
            expect(p.locator('[data-action="clock-reset"]')).to_be_enabled()
            expect(p.locator('[data-action="clock-forward"]')).to_be_visible()
            expect(p.locator('[data-action="clock-backward"]')).to_be_visible()
            p.locator('[data-action="clock-forward"]').tap()
            self.assert_clock(450)
            p.locator('[data-action="clock-forward"]').tap()
            self.assert_clock(480)
            expect(p.locator('[data-action="clock-forward"]')).to_be_disabled()
            p.locator('#clockAnswer').fill('8:30')
            p.locator('[data-action="clock-reset"]').tap()
            self.assert_clock(420)
            expect(p.locator('#clockAnswer')).to_have_value('8:30')
            expect(p.locator('[data-action="clock-reset"]')).to_be_enabled()
            p.locator('[data-ui-action="clear"]').tap()
            expect(p.locator('#clockAnswer')).to_have_value('')
            p.locator('[data-action="clock-backward"]').tap()
            self.assert_clock(390)
            p.locator('[data-action="clock-backward"]').tap()
            self.assert_clock(360)
            expect(p.locator('[data-action="clock-backward"]')).to_be_disabled()
            p.locator('#clockAnswer').fill('8:30')
            p.locator('[data-ui-action="clear"]').tap()
            self.assert_clock(360)
            expect(p.locator('#clockAnswer')).to_have_value('')
            mobile.refresh_puzzle(p)
            self.assert_clock(360)
            p.locator('[data-action="clock-reset"]').tap()
            self.assert_clock(420)
            p.locator('[data-ui-action="undo"]').tap()
            self.assert_clock(360)
            p.locator('[data-action="clock-reset"]').tap()
            self.assert_clock(420)
            p.locator('#clockAnswer').fill('8:30')
            self.assert_clock(420)
            p.locator('[data-ui-action="undo"]').tap()
            expect(p.locator('#clockAnswer')).to_have_value('')
            self.assert_clock(420)
        p.locator('#clockAnswer').fill('8:25')
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('[data-action="clock-backward"]').tap()
        self.assert_clock(390)
        p.locator('#clockAnswer').fill('8:30')
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).to_be_visible()

    def test_clock_hands_animate_and_reset_to_original(self):
        p = self.page
        self.open_scene(27, 'clock-portal')
        p.emulate_media(reduced_motion='no-preference')
        hand = p.locator('[data-clock-hand="minute"]')
        original = hand.get_attribute('d')
        # Click and sample from an animation frame, not from a hard-coded delay.
        intermediate = p.evaluate("""async () => {
            const get = () => document.querySelector('[data-clock-hand="minute"]').getAttribute('d');
            const before = get();
            document.querySelector('[data-action="clock-forward"]').click();
            return await new Promise(resolve => {
                const start = performance.now();
                function sample(now) {
                    const d = get();
                    if (now-start >= 100 && d !== before) resolve(d);
                    else requestAnimationFrame(sample);
                }
                requestAnimationFrame(sample);
            });
        }""")
        self.assertNotEqual(intermediate, original)
        p.wait_for_function("""() => {
            const hand = document.querySelector('[data-clock-hand="minute"]');
            const point = hand.getPointAtLength(hand.getTotalLength());
            return Math.abs(point.x - 150) < .001 && Math.abs(point.y - 204) < .001;
        }""")
        self.assert_clock(450)
        self.assertNotEqual(intermediate, hand.get_attribute('d'))
        p.locator('[data-action="clock-reset"]').tap()
        expect(hand).to_have_attribute('d', original)
        self.assert_clock(420)
