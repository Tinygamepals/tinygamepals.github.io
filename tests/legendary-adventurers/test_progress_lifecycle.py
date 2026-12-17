"""Temporary challenge state lasts only within its active chapter."""
import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile
class ProgressLifecycleUI(unittest.TestCase):
    setUpClass=classmethod(mobile.BonusMobileTests.setUpClass.__func__)
    tearDownClass=classmethod(mobile.BonusMobileTests.tearDownClass.__func__)
    setUp=mobile.BonusMobileTests.setUp
    tearDown=mobile.BonusMobileTests.tearDown
    open_scene=mobile.BonusMobileTests.open_scene
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    def test_refresh_and_rotation_keep_work_but_reload_and_reentry_restart(self):
        p=self.page;self.open_scene(38,'dragon-hiding-clues')
        initial=p.evaluate('AdventureProgress.snapshot()')
        key=p.evaluate('AdventureStore.KEY+AdventureProfiles.effectiveKey()')
        before=p.evaluate('(k)=>localStorage.getItem(k)',key)
        p.locator('[data-action="cube-plus"]').click();p.locator('#cubeTotal').fill('123')
        p.locator('#hint').click();work=p.evaluate('structuredClone(AdventureProgress.challenge())')
        mobile.refresh_puzzle(p);p.set_viewport_size({'width':820,'height':1180})
        self.assertEqual(p.evaluate('AdventureProgress.challenge()'),work)
        p.set_viewport_size({'width':1180,'height':820})
        self.assertEqual(p.evaluate('AdventureProgress.challenge()'),work)
        self.assertEqual(p.evaluate('(k)=>localStorage.getItem(k)',key),before)
        exported=p.evaluate("ProgressTools.pack(AdventureProgress.snapshot(),'Guest').progress")
        self.assertEqual(exported,initial)
        p.reload();expect(p.locator('#cubeTotal')).to_have_value('')
        expect(p.locator('#hintArea p')).to_have_count(0)
        self.assertEqual(p.evaluate('AdventureProgress.snapshot()'),initial)
        p.locator('#cubeTotal').fill('999');p.locator('#backMap').click()
        p.get_by_role('button',name='Continue your journey',exact=True).click()
        expect(p.locator('#cubeTotal')).to_have_value('')
        self.assertEqual(p.evaluate('AdventureProgress.snapshot()'),initial)
    def test_inspection_restarts_but_earned_completion_survives(self):
        p=self.page;self.open_scene(22,'delivery-clues')
        p.locator('[data-inspect]').first.click();p.locator('#hint').click()
        p.reload();expect(p.locator('.is-inspected')).to_have_count(0)
        expect(p.locator('#hintArea p')).to_have_count(0)
        p.locator('[data-inspect]').first.click()
        p.locator('[data-evidence-choice="blue"]').click()
        p.get_by_role('button',name='Check answer',exact=True).click()
        expect(p.locator('#next')).to_be_visible();stars=p.locator('#campaignStars').inner_text()
        p.reload();expect(p.locator('#next')).to_be_visible()
        expect(p.locator('#campaignStars')).to_have_text(stars)
        self.assertTrue(p.evaluate('Object.values(AdventureProgress.snapshot().adventures).every(a=>Object.keys(a.puzzles).length===0)'))
