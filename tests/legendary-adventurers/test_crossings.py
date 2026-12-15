import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile
class CrossingUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls):mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self):mobile.BonusMobileTests.setUp(self)
    def tearDown(self):mobile.BonusMobileTests.tearDown(self)
    open_scene=mobile.BonusMobileTests.open_scene
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    def test_both_crossing_rules_actual_positions_reload_and_undo(self):
        p=self.page
        for ident,scene in [(3,'escape-bridge'),(10,'path')]:
            data=self.open_scene(ident,scene);route=p.evaluate('PlanningActivities.shortestCrossing(AdventureProgress.resolved())');action=data['actionLabel']
            expect(p.locator('.crossing-banks--compact')).to_have_count(1)
            expect(p.locator('.crossing-dock')).to_have_count(0)
            expect(p.locator('.crossing-bank-list').last).to_have_text('')
            expect(p.locator('.crossing-bank-list').last).to_have_attribute('aria-label','Right bank: empty')
            expect(p.locator('.crossing-trips')).to_have_count(0)
            expect(p.locator('.crossing-bank.is-active-side h3')).to_have_text('Left bank')
            expect(p.locator('.crossing-bank.is-active-side .crossing-side-vehicle')).to_have_text(data['vehicleIcon'])
            expect(p.locator('.passenger-weight')).to_have_count(len(data['items']) if ident==3 else 0)
            if ident==3:
                p.locator('[data-passenger="grandma"]').tap();p.locator('[data-passenger="grandpa"]').tap();p.get_by_role('button',name=action,exact=True).tap();expect(p.locator('#feedback')).to_contain_text('too heavy');expect(p.locator('#next')).not_to_be_visible();p.get_by_role('button',name='Reset puzzle',exact=True).tap()
            else:
                expect(p.locator('[data-passenger="flick"]')).to_have_attribute('aria-pressed','false');p.locator('[data-passenger="fox"]').tap();p.get_by_role('button',name=action,exact=True).tap();expect(p.locator('#feedback')).to_contain_text('Select Flick');p.locator('[data-passenger="flick"]').tap();p.get_by_role('button',name=action,exact=True).tap();expect(p.locator('#feedback')).to_contain_text('picnic');p.get_by_role('button',name='Reset puzzle',exact=True).tap()
            before_h=p.evaluate("()=>[...document.querySelectorAll('.crossing-bank')].map(e=>Math.round(e.getBoundingClientRect().height))")
            for passenger in route[0]:p.locator('[data-passenger="'+passenger+'"]').tap()
            p.get_by_role('button',name=action,exact=True).tap()
            after_h=p.evaluate("()=>[...document.querySelectorAll('.crossing-bank')].map(e=>Math.round(e.getBoundingClientRect().height))")
            self.assertAlmostEqual(before_h[0],after_h[0],delta=2)
            self.assertAlmostEqual(before_h[1],after_h[1],delta=2)
            mobile.refresh_puzzle(p);expect(p.locator('.crossing-bank.is-active-side h3')).to_have_text('Right bank');p.get_by_role('button',name='Undo',exact=True).tap();expect(p.locator('.crossing-bank.is-active-side h3')).to_have_text('Left bank');p.get_by_role('button',name='Reset puzzle',exact=True).tap()
            for load in route:
                for passenger in load:p.locator('[data-passenger="'+passenger+'"]').tap()
                p.get_by_role('button',name=action,exact=True).tap()
            expect(p.locator('#next')).to_be_visible();self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
    def test_sled_rejects_unequal_loads_without_clearing_work(self):
        p=self.page;self.open_scene(11,'sign')
        for i,n in enumerate([1,2,3,4]):p.locator('[data-parcel="parcel-'+str(n)+'"]').tap();p.locator('[data-parcel-slot="'+str(i)+'"]').tap()
        p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();expect(p.locator('#feedback')).to_contain_text('heavier');mobile.refresh_puzzle(p);expect(p.locator('[data-parcel-slot="3"]')).to_contain_text('4');p.get_by_role('button',name='Reset puzzle',exact=True).tap()
        for i,n in enumerate([1,4,2,3]):p.locator('[data-parcel="parcel-'+str(n)+'"]').tap();p.locator('[data-parcel-slot="'+str(i)+'"]').tap()
        p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible();expect(p.locator('#feedback')).to_contain_text('penguin')

    def test_enormous_lever_uses_conceptual_choices_and_explicit_check(self):
        p=self.page;self.open_scene(15,'lock')
        expect(p.locator('[data-lever-choice]')).to_have_count(4)
        art=p.locator('.lever-reasoning-art')
        expect(art).to_have_attribute('data-lever-outcome','left')
        check=p.get_by_role('button',name='Check answer',exact=True)
        expect(check).to_be_disabled()
        p.get_by_role('button',name='Tell the duck to sit down and pretend to be heavier.',exact=True).tap()
        expect(art).to_have_attribute('data-lever-outcome','left')
        check.tap()
        expect(p.locator('#next')).not_to_be_visible()
        expect(p.locator('#feedback')).to_contain_text("Looking heavier")
        p.get_by_role('button',name='Let the duck climb farther from the pivot.',exact=True).tap()
        check.tap()
        expect(p.locator('#next')).to_be_visible()
        expect(art).to_have_attribute('data-lever-outcome','level')
