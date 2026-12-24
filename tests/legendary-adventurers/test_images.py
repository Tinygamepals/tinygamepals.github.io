import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile
class ImageUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls):mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self):mobile.BonusMobileTests.setUp(self)
    def tearDown(self):mobile.BonusMobileTests.tearDown(self)
    open_scene=mobile.BonusMobileTests.open_scene
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    def orient(self,piece,turn,allowed=(0,1,2,3)):
        p=self.page;p.locator('[data-image-piece="'+piece+'"]').tap()
        for _ in range((len(allowed)-allowed.index(turn))%len(allowed)):p.locator('[data-image-action="rotate"]').tap()
    def test_transparent_lenses_and_raw_code_reload(self):
        p=self.page;data=self.open_scene(39,'crystal-reactor-followup-2');p.locator('#imageAnswer').fill('KR');mobile.refresh_puzzle(p);expect(p.locator('#imageAnswer')).to_have_value('KR');p.get_by_role('button',name='Reset puzzle',exact=True).tap()
        for piece in data['pieces']:
            pid=piece['id']
            for _ in range((4-data['initialTurns'][pid])%4):p.locator(f'[data-overlay-rotate="{pid}"]').tap()
            p.locator(f'[data-overlay-toggle="{pid}"]').tap()
        p.get_by_role('button',name='Undo',exact=True).tap();p.locator('[data-overlay-toggle="B"]').tap();p.locator('#imageAnswer').fill('KR');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();p.locator('#imageAnswer').fill('RK');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible()
    def test_stamp_direct_controls_and_equal_artwork(self):
        p=self.page;data=self.open_scene(31,'snow-cancel-stamp')
        a=p.locator('[data-overlay-toggle="A"]')
        a.tap();expect(a).to_have_text('Remove')
        before=p.locator('.assembly-art').inner_html()
        p.locator('[data-overlay-rotate="A"]').tap()
        self.assertNotEqual(p.locator('.assembly-art').inner_html(),before)
        a.tap();expect(a).to_have_text('Place')
        p.get_by_role('button',name='Undo',exact=True).tap();expect(a).to_have_text('Remove')
        p.get_by_role('button',name='Reset puzzle',exact=True).tap();expect(a).to_have_text('Place')
        for piece in data['pieces']:
            pid=piece['id']
            for _ in range((4-data['initialTurns'][pid])%4):p.locator(f'[data-overlay-rotate="{pid}"]').tap()
            p.locator(f'[data-overlay-toggle="{pid}"]').tap()
        p.locator('#imageAnswer').fill(data['answer'])
        p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible()
    def test_two_lenses_share_compact_scale(self):
        p=self.page
        self.open_scene(39,'crystal-reactor-followup-2')
        for width,height in [(320,568),(390,844),(820,1180)]:
            p.set_viewport_size({'width':width,'height':height})
            mobile.settle_layout(p)
            geom=p.evaluate("""()=>{const a=[...document.querySelectorAll('.overlay-piece .image-art')].map(e=>e.getBoundingClientRect()),f=document.querySelector('.assembly-art').getBoundingClientRect();return {sizes:[...a,f].map(r=>[r.width,r.height]),firstRow:Math.abs(a[0].y-a[1].y)<1,center:a.length===2&&Math.abs((a[0].x+a[1].right)/2-f.x-f.width/2)<1,overflow:document.documentElement.scrollWidth>innerWidth+1};}""")
            self.assertTrue(geom['firstRow']);self.assertTrue(geom['center']);self.assertFalse(geom['overflow'])
            self.assertTrue(all(abs(w-geom['sizes'][0][0])<1 and abs(h-w)<1 and w<=117 for w,h in geom['sizes']))
    def test_both_fragment_discoveries(self):
        p=self.page
        for ident,scene,order,answer in [(7,'pedestal',['D','B','F','E','A','C'],'A')]:
            data=self.open_scene(ident,scene)
            for i,piece in enumerate(order):self.orient(piece,data['initialTurns'][piece],data.get('allowedTurns',(0,1,2,3)));p.locator('[data-image-slot="'+str(i)+'"]').tap()
            before=p.evaluate("AdventureProgress.challenge().image")
            mobile.refresh_puzzle(p)
            self.assertEqual(p.evaluate("AdventureProgress.challenge().image"),before)
            p.locator('[data-image-answer="B"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible();p.locator('[data-image-answer="A"]').tap()
            p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible();self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
    def test_all_fragment_assemblies_share_disabled_source_lifecycle(self):
        p=self.page
        for ident,scene in [(7,'pedestal'),(40,'rune-security-followup-2'),(17,'spell'),(46,'homework-note')]:
            with self.subTest(adventure=ident,scene=scene):
                self.open_scene(ident,scene)
                palette=p.locator('.image-palette [data-image-piece]')
                source=palette.nth(0)
                other=palette.nth(1)
                first=source.get_attribute('data-image-piece')
                second=other.get_attribute('data-image-piece')
                count=palette.count()
                size=source.evaluate('n=>({width:n.offsetWidth,height:n.offsetHeight})')
                art=source.locator('.image-art')
                label=source.locator('span')
                label_text=label.inner_text()
                expect(art).to_be_visible()
                slot=p.locator('[data-image-slot="0"]')
                source.tap()
                expect(source).to_have_attribute('aria-pressed','true')
                slot.tap()
                expect(source).to_be_disabled()
                expect(art).to_have_css('visibility','hidden')
                expect(label).to_be_visible()
                expect(label).to_have_text(label_text)
                expect(source).to_have_attribute('aria-pressed','false')
                expect(slot).to_have_attribute('aria-pressed','false')
                expect(palette).to_have_count(count)
                self.assertEqual(source.evaluate('n=>({width:n.offsetWidth,height:n.offsetHeight})'),size)
                mobile.refresh_puzzle(p)
                expect(source).to_be_disabled()
                slot.tap()
                expect(slot).to_have_attribute('aria-pressed','true')
                expect(source).to_have_attribute('aria-pressed','false')
                rotate=p.get_by_role('button',name='Rotate',exact=True)
                if ident==7: expect(rotate.locator('span')).to_have_text('↻')
                rotate.tap()
                expect(source).to_be_disabled()
                p.get_by_role('button',name='Put back',exact=True).tap()
                expect(source).to_be_enabled()
                expect(art).to_be_visible()
                expect(slot).to_have_attribute('data-piece','')
                p.get_by_role('button',name='Undo',exact=True).tap()
                expect(source).to_be_disabled()
                expect(slot).to_have_attribute('data-piece',first)
                other.tap()
                slot.tap()
                expect(source).to_be_enabled()
                expect(other).to_be_disabled()
                expect(slot).to_have_attribute('data-piece',second)
                p.get_by_role('button',name='Reset puzzle',exact=True).tap()
                expect(p.locator('.image-palette [data-image-piece]:disabled')).to_have_count(0)
                expect(slot).to_have_attribute('data-piece','')
    def test_previously_completed_painting_keeps_credit(self):
        p=self.page;self.open_scene(7,'pedestal')
        p.evaluate("""()=>{const s=AdventureProgress.snapshot(),c=AdventureCatalog.campaigns.find(c=>c.id===7),a=s.adventures[7];a.completedScenes=c.scenes.map(x=>x.id);a.currentScene='pedestal';a.puzzles.pedestal={image:{text:'B'}};AdventureProgress.replace(s);}""")
        p.goto(self.base+'#adventure-7');p.reload()
        expect(p.get_by_text('This chapter was already completed.',exact=True)).to_be_visible()
        self.assertIn('pedestal',p.evaluate('AdventureProgress.snapshot().adventures[7].completedScenes'))
        expect(p.locator('#next')).to_be_visible()
