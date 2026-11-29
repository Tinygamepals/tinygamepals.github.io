"""Mobile Chromium/WebKit checks run in GitHub Actions; no production test hooks."""
import functools
import http.server
import json
import os
from pathlib import Path
import threading
import unittest
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[2]
PLANS=json.loads((ROOT/'tests/legendary-adventurers/solution-actions.json').read_text())
ACTIONS = {'rune-floor':['cell-0'], 'ghost-mirror':['tool-A','cell-0'], 'lava-crossing':['down'], 'robot-rescue':['left'], 'carpet-clues':['pick-leaf'], 'sky-castle':['cell-0'], 'goblin-market':['trade-0'], 'dragon-scale':['plus'], 'carnival-parade':['pick-Cat'], 'color-cauldron':['tool-blue','cell-0'], 'star-chart':['cell-0'], 'clock-portal':['time-60'], 'frost-fold':['cell-0'], 'ghost-swap':['pick-Bat'], 'tower-network':['node-0'], 'stone-bridge':['stone-0'], 'patrol-clock':['station-B'], 'temple-blocks':['cube-plus'], 'creature-gates':['creature-0'], 'dragon-trade':['trade-0'], 'crystal-reactor':['crystal-0'], 'rune-security':['cell-1'], 'map-forgery':['map-A'], 'kingdom-split':['cell-0']}

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

class BonusMobileTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(QuietHandler,directory=ROOT))
        threading.Thread(target=cls.server.serve_forever,daemon=True).start()
        cls.base=f'http://127.0.0.1:{cls.server.server_port}/games/legendary-adventurers/'
        cls.pw=sync_playwright().start()
        cls.browser=getattr(cls.pw,os.environ.get('GAME_BROWSER','chromium')).launch(headless=True)
    @classmethod
    def tearDownClass(cls):
        cls.browser.close();cls.pw.stop();cls.server.shutdown();cls.server.server_close()
    def setUp(self):
        self.context=self.browser.new_context(viewport={'width':390,'height':844},has_touch=True)
        self.page=self.context.new_page();self.errors=[]
        self.page.on('pageerror',lambda error:self.errors.append(str(error)))
    def tearDown(self):
        try:self.assertEqual(self.errors,[])
        finally:self.context.close()
    def solve(self,room):
        for action in PLANS[room]:self.page.locator(f'[data-action="{action}"]').tap()
    def test_all_24_rooms_touch_undo_reset_hint_guide_and_refresh(self):
        p=self.page
        p.goto(self.base+'#map')
        expect(p.locator('#campaignGrid button')).to_have_count(42)
        for index,(room,actions) in enumerate(ACTIONS.items()):
            with self.subTest(room=room):
                p.goto(self.base+'#adventure-'+str(19+index))
                expect(p.locator('#bonusRoom')).to_be_visible()
                expect(p.locator('#bonusGuide')).to_have_count(0)
                for action in actions:p.locator(f'[data-action="{action}"]').tap()
                expect(p.locator('#bonusUndo')).to_be_enabled()
                p.locator('#bonusUndo').tap()
                expect(p.locator('#bonusUndo')).to_be_disabled()
                for action in actions:p.locator(f'[data-action="{action}"]').tap()
                p.locator('#bonusReset').tap()
                expect(p.locator('#bonusUndo')).to_be_disabled()
                p.locator('#bonusHint').tap()
                expect(p.locator('#bonusGuide')).to_have_count(0)
                p.locator('#bonusHint').tap()
                self.solve(room)
                p.locator('#bonusCheck').tap()
                expect(p.locator('#completionScreen')).to_be_visible()
                expect(p.locator('#completionTitle')).to_have_text('Challenge complete!')
                expect(p.locator('#completionReview')).to_have_count(0)
                p.reload()
                expect(p.locator('#completionScreen')).to_be_visible()
                expect(p.locator('#completionTitle')).to_have_text('Challenge complete!')
                expect(p.locator('#completionReview')).to_have_count(0)
                self.assertFalse(p.evaluate('document.documentElement.scrollWidth > innerWidth + 1'))
    def test_unified_catalog_awards_stars_and_preserves_phoenix(self):
        p=self.page
        source=json.loads((ROOT/'games/legendary-adventurers/reference/GAME_STATE.json').read_text())
        saved={'version':1,'active':8,'difficulty':'explorer','ledger':{str(c['id'])+':history':c['stars'] for c in source['completedCampaigns']},'completed':[c['id'] for c in source['completedCampaigns']],'positions':{'8':6},'runs':{},'locals':{},'hints':{'8:6':2},'attempts':{},'defects':[],'imported':True}
        saved['ledger'].update({'8:'+str(i):n for i,n in enumerate(source['rewardLedger'])})
        p.add_init_script('if(!localStorage.getItem("legendary-adventurers-v1"))localStorage.setItem("legendary-adventurers-v1",JSON.stringify('+json.dumps(saved)+'));')
        p.goto(self.base+'#adventure-8')
        expect(p.locator('#importHistory,#solution,#bypass,#bonusGuide')).to_have_count(0)
        expect(p.locator('#newPlaythrough')).to_have_text('Reset adventure')
        expect(p.locator('#sceneTitle')).to_have_text('The Phoenix gate')
        expect(p.locator('#totalStars')).to_have_text('88')
        original=p.evaluate('localStorage.getItem("legendary-adventurers-v1")')
        p.locator('#backMap').tap()
        expect(p.locator('#campaignGrid button')).to_have_count(42)
        expect(p.locator('[data-adventure-id="1"] .world-status')).to_have_text('✓ COMPLETED')
        expect(p.locator('#adventureSummary')).to_contain_text('7 of 42 completed')
        p.locator('[data-adventure-id="39"]').tap()
        expect(p.locator('#reasoningStory')).to_be_visible()
        p.locator('#bonusHint').tap();p.locator('#bonusHint').tap();self.solve('crystal-reactor');p.locator('#bonusCheck').tap()
        expect(p.locator('#completionScreen')).to_be_visible()
        before=json.loads(original);after=json.loads(p.evaluate('localStorage.getItem("legendary-adventurers-v1")'))
        for key,value in before['ledger'].items():self.assertEqual(after['ledger'][key],value)
        self.assertEqual(after['positions']['8'],6)
        expect(p.locator('#totalStars')).to_have_text('91')
        p.goto(self.base+'#adventure-8')
        expect(p.locator('#sceneTitle')).to_have_text('The Phoenix gate')
        expect(p.locator('#hintArea p')).to_have_count(2)
        expect(p.locator('#totalStars')).to_have_text('91')
    def test_completion_next_and_choose_follow_the_mixed_catalog(self):
        p=self.page;p.goto(self.base+'#adventure-19')
        p.locator('#bonusHint').tap();p.locator('#bonusHint').tap();self.solve('rune-floor');p.locator('#bonusCheck').tap()
        expect(p.locator('#completionTitle')).to_have_text('Challenge complete!')
        expect(p.locator('#completionScreen')).to_be_visible()
        expect(p.locator('#completionNextTitle')).to_contain_text('The Ghost Post Office')
        p.reload()
        expect(p.locator('#completionScreen')).to_be_visible()
        p.locator('#completionNext').tap()
        expect(p.locator('#bonusTitle')).to_contain_text('The Ghost Post Office')
        expect(p.locator('#bonusRoom')).to_be_visible()
        p.goto(self.base+'#adventure-19');p.locator('#completionChoose').tap()
        expect(p.locator('#campaignGrid button')).to_have_count(42)
        p.goto(self.base+'#adventure-42')
        p.locator('#bonusHint').tap();p.locator('#bonusHint').tap();self.solve('kingdom-split');p.locator('#bonusCheck').tap()
        expect(p.locator('#completionNext')).to_be_hidden()
        p.locator('#completionChoose').tap()
        expect(p.locator('#chooseScreen')).to_be_visible()
    def test_small_screen_folding_latin_and_trade_targets(self):
        p=self.page
        for width in [320,390,768]:
            p.set_viewport_size({'width':width,'height':844})
            for room in ['frost-fold','rune-security','goblin-market','tower-network','kingdom-split']:
                p.goto(self.base+'#adventure-'+str(19+list(ACTIONS).index(room)))
                expect(p.locator('#bonusWidget button').first).to_be_visible()
                self.assertFalse(p.evaluate('document.documentElement.scrollWidth > innerWidth + 1'))
                for dimensions in p.locator('#bonusWidget button').evaluate_all('(nodes)=>nodes.filter(n=>!n.disabled).map(n=>({w:n.getBoundingClientRect().width,h:n.getBoundingClientRect().height}))'):
                    self.assertGreaterEqual(dimensions['w'],43)
                    self.assertGreaterEqual(dimensions['h'],43)

if __name__=='__main__':unittest.main()
