import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile
class CatalogPolishUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls):mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self):mobile.BonusMobileTests.setUp(self)
    def tearDown(self):mobile.BonusMobileTests.tearDown(self)
    open_scene=mobile.BonusMobileTests.open_scene
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    def seed_catalog(self):
        p=self.page;p.goto(self.base+'#home');p.evaluate("()=>{const s=AdventureStore.fresh();s.activeAdventure=38;for(const id of [1,19,38]){const c=AdventureCatalog.campaigns.find(c=>c.id===id),a=AdventureStore.getAdventure(s,c);if(id===1)a.completedScenes=c.scenes.map(s=>s.id);}AdventureProgress.replace(s)}")
    def test_our_story_returns_to_catalog_without_navigation(self):
        p=self.page;p.goto(self.base+'#map')
        link=p.locator('#ourStoryLink');link.scroll_into_view_if_needed()
        before=p.evaluate('scrollY')
        link.click()
        dialog=p.locator('#ourStoryDialog');expect(dialog).to_be_visible()
        expect(dialog.locator('#ourStorySubtitle')).to_have_text('Legendary Adventurers — Our Story & Adventure Series')
        expect(dialog.locator('.our-story-section')).to_have_count(5)
        expect(dialog.locator('.our-story-list li')).to_have_count(15)
        expect(dialog.locator('.our-story-signature')).to_have_text('Born from little minds ✦ Powered by wonder')
        dialog.evaluate('n=>n.scrollTop=n.scrollHeight')
        dialog.locator('#ourStoryBack').click()
        expect(dialog).to_be_hidden();expect(p.locator('#chooseScreen')).to_be_visible()
        expect(link).to_be_focused()
        self.assertEqual(p.evaluate('location.hash'),'#map')
        self.assertAlmostEqual(p.evaluate('scrollY'),before,delta=1)

    def test_chooser_intro_and_per_world_completed_counts(self):
        p=self.page;self.seed_catalog();p.goto(self.base+'#map')
        expect(p.locator('#adventureSummary')).to_have_count(0)
        expect(p.locator('#worldsIntro')).to_have_text('Magical worlds are waiting for you! Discover secret places, solve tricky puzzles, and see what surprises await in each world.')
        expect(p.locator('#chooseScreen').get_by_text('Play on one device.', exact=False)).to_have_count(0)
        counts=p.locator('.catalog-world-count')
        expect(counts).to_have_text(['1 of 5 adventures','0 of 9 adventures','0 of 7 adventures','0 of 9 adventures'])
        # Completion and started status must not be confused; each world counts only earned completions.
        p.evaluate("()=>{const s=AdventureStore.fresh();for(const id of [22,27,19,9,44]){const c=AdventureCatalog.campaigns.find(c=>c.id===id),a=AdventureStore.getAdventure(s,c);a.completedScenes=c.scenes.map(s=>s.id);}AdventureProgress.replace(s)}")
        p.goto(self.base+'#map')
        expect(counts).to_have_text(['1 of 5 adventures','1 of 9 adventures','1 of 7 adventures','2 of 9 adventures'])
        expect(p.locator('#chooseScreen').get_by_text('Difficulty tiers describe the whole adventure.', exact=False)).to_have_count(0)
        # With eight completions but no finale, the fulfilled checkpoint matches the star color.
        p.evaluate("()=>{const s=AdventureStore.fresh();for(const c of AdventureCatalog.visibleCampaigns.filter(c=>!c.finalAdventure).slice(0,8)){const a=AdventureStore.getAdventure(s,c);a.completedScenes=c.scenes.map(s=>s.id);}AdventureProgress.replace(s)}")
        p.goto(self.base+'#map')
        expect(p.locator('.imaginary-requirement-mark.is-met')).to_have_css('color',p.locator('.star-total').evaluate('n=>getComputedStyle(n).color'))

    def test_completion_next_follows_displayed_world_order(self):
        p=self.page;p.goto(self.base+'#map')
        order=p.locator('.world-card').evaluate_all('ns=>ns.map(n=>Number(n.dataset.adventureId))')
        self.assertEqual(order,[1,19,24,5,43,45,31,11,22,15,46,34,42,40,9,10,33,12,16,39,18,44,20,27,3,6,7,38,17,8])
        cases=[(0,[0,1],2),(4,[4],5),(13,[13],14),(20,[20],21),(22,[22],23),(len(order)-1,[len(order)-1],0),(0,list(range(len(order))),None)]
        for current,done,target in cases:
            p.evaluate("""([order,current,done])=>{const s=AdventureStore.fresh();s.activeAdventure=order[current];for(const i of done){const c=AdventureCatalog.visibleCampaigns.find(c=>c.id===order[i]),a=AdventureStore.getAdventure(s,c);a.completedScenes=c.scenes.map(s=>s.id);a.currentScene=null;}AdventureProgress.replace(s)}""",[order,current,done])
            p.goto(self.base+'#adventure-'+str(order[current]))
            expect(p.locator('#completionScreen')).to_be_visible()
            expect(p.locator('#completionHome')).to_be_visible()
            if target is None:
                expect(p.locator('#completionNext')).to_be_hidden()
            else:
                title=p.evaluate('id=>AdventureCatalog.visibleCampaigns.find(c=>c.id===id).title',order[target])
                expect(p.locator('#completionNextTitle')).to_have_text('Next: '+title)
                p.locator('#completionNext').click()
                expect(p.locator('#playScreen')).to_be_visible()
                self.assertEqual(p.evaluate('location.hash'),'#adventure-'+str(order[target]))

    def test_wand_selection_and_personalized_success(self):
        self.open_scene(8,'wand')
        p=self.page
        thunder=p.locator('[data-wand="Thunder"]')
        phoenix=p.locator('[data-wand="Phoenix"]')
        background=thunder.evaluate('n=>getComputedStyle(n).backgroundColor')
        phoenix.tap();expect(phoenix.locator('.wand-selected-mark')).to_be_visible()
        thunder.tap();expect(phoenix.locator('.wand-selected-mark')).to_have_count(0)
        expect(thunder).to_have_attribute('aria-pressed','true')
        expect(thunder).to_have_css('background-color',background)
        expect(thunder.locator('.wand-selected-mark')).to_be_visible()
        p.get_by_role('button',name='Choose Thunder Wand',exact=True).tap()
        feedback=p.locator('#feedback')
        expect(feedback.locator('strong')).to_have_text('⚡ Your fearless spirit has awakened!')
        expect(feedback).to_contain_text('Your wand crackles with mighty lightning.')
        expect(feedback).to_contain_text('Your friends pick up the remaining wands. Professor Pickles grins.')
        expect(thunder.locator('.wand-selected-mark')).to_be_visible()

    def test_final_adventure_keepsake_uses_saved_wand_only_after_completion(self):
        p=self.page;p.set_viewport_size({'width':390,'height':844});p.goto(self.base+'#map')
        card=p.locator('.world-card-final');expect(card).to_have_count(1)
        expect(card).to_have_attribute('data-adventure-id','8')
        self.assertEqual(p.locator('.world-card').last.get_attribute('data-adventure-id'),'8')
        teaser=card.locator('.wand-keepsake.is-awaited');expect(teaser).to_be_visible()
        expect(card.locator('.wand-keepsake.is-earned')).to_have_count(0)
        self.assertGreater(teaser.locator('svg g[stroke-dasharray]').count(),0)
        before=teaser.bounding_box()
        # A chosen wand alone is not an earned badge.
        p.evaluate("""()=>{const s=AdventureStore.fresh(),c=AdventureCatalog.campaigns.find(c=>c.id===8),a=AdventureStore.getAdventure(s,c);a.completedScenes=['wand'];a.wand='Crystal';AdventureProgress.replace(s)}""")
        p.goto(self.base+'#map');expect(teaser).to_be_visible();expect(card.locator('.wand-keepsake.is-earned')).to_have_count(0)
        p.evaluate("""()=>{const s=AdventureProgress.snapshot(),c=AdventureCatalog.campaigns.find(c=>c.id===8),a=s.adventures[8];a.completedScenes=c.scenes.map(s=>s.id);a.currentScene=null;AdventureProgress.replace(s)}""")
        p.goto(self.base+'#map');expect(card.locator('.wand-keepsake-name')).to_have_text('Crystal Wand')
        expect(card.locator('.wand-keepsake')).to_have_css('background-color','rgb(245, 250, 248)')
        expect(card.locator('.wand-keepsake-art')).to_be_visible()
        earned=card.locator('.wand-keepsake.is-earned');expect(earned).to_be_visible()
        self.assertAlmostEqual(before['height'],earned.bounding_box()['height'],delta=1)
        self.assertAlmostEqual(before['width'],earned.bounding_box()['width'],delta=2)
        expect(earned.locator('.wand-keepsake-message')).to_have_count(0)
        expect(earned).to_have_css('padding-top','16px');expect(earned).to_have_css('padding-bottom','16px')
        expect(p.locator('.world-card .wand-keepsake')).to_have_count(1)
        self.assertAlmostEqual(card.bounding_box()['width'],card.locator('..').bounding_box()['width'],delta=1)
        self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        card.click();expect(p.locator('#completionScreen')).to_be_visible()
        expect(p.locator('#wandEndingReward .wand-keepsake-name')).to_have_text('Crystal Wand')
        expect(p.locator('#completionStars')).to_have_text('★ 10 / 10')
        p.goto(self.base+'#map');expect(card.locator('.wand-keepsake-name')).to_have_text('Crystal Wand')
        names=p.evaluate("()=>['Phoenix','Frost','Thunder','Forest','Moonlight','Crystal'].map(n=>WandUI.keepsake(n).querySelector('.wand-keepsake-name').textContent)")
        self.assertEqual(names,[n+' Wand' for n in ['Phoenix','Frost','Thunder','Forest','Moonlight','Crystal']])
        self.assertTrue(p.evaluate('()=>WandUI.keepsake(undefined)===null'))

    def test_completion_home_matches_navigation_and_preserves_earned_credit(self):
        p=self.page;self.seed_catalog()
        for width,height in [(390,844),(820,1180)]:
            p.set_viewport_size({'width':width,'height':height})
            # Seed an ended adventure explicitly, as in the completion-order test.
            p.evaluate("()=>{const s=AdventureProgress.snapshot();s.activeAdventure=1;s.adventures[1].currentScene=null;AdventureProgress.replace(s)}")
            p.goto(self.base+'#adventure-1')
            expect(p.locator('#completionScreen')).to_be_visible()
            home=p.locator('#completionHome');card=p.locator('.completion-card')
            expect(home).to_have_text('Home')
            expect(home).to_have_css('background-color','rgb(255, 255, 255)')
            expect(home).to_have_css('border-top-color','rgb(207, 223, 218)')
            box=home.bounding_box();panel=card.bounding_box()
            self.assertAlmostEqual(box['x'],panel['x'],delta=1)
            self.assertLessEqual(box['y']+box['height'],panel['y'])
            self.assertGreaterEqual(box['height'],44)
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
            expect(p.locator('#completionStars')).to_have_text('★ 5 / 5')
            home.click()
            expect(p.locator('#mapScreen')).to_be_visible()
            expect(p.locator('#completionScreen')).to_be_hidden()
            expect(p.locator('#chooseScreen')).to_be_hidden()
            self.assertEqual(p.evaluate('location.hash'),'#home')
            self.assertEqual(p.evaluate('AdventureProgress.snapshot().adventures[1].completedScenes.length'),5)

    def test_catalog_statuses_shared_difficulty_and_responsive_cards(self):
        p=self.page;self.seed_catalog();expect(p.locator('#featuredTitle')).to_contain_text('🍼');expect(p.locator('#featuredMeta .difficulty-badge')).to_have_css('color','rgb(147, 97, 44)')
        for width,height in [(375,812),(820,1180),(1180,820),(1440,1000)]:
            p.set_viewport_size({'width':width,'height':height});p.goto(self.base+'#map');cards=p.locator('.world-card');expect(cards).to_have_count(30);done=p.locator('[data-adventure-id="1"]');started=p.locator('[data-adventure-id="19"]');new=p.locator('[data-adventure-id="20"]');expect(done.locator('.world-footer')).to_contain_text('Completed');expect(done.locator('.world-status svg')).to_have_count(1);expect(started.locator('.world-footer')).to_have_text('0 / 3 starsIn progress');expect(new.locator('.world-footer')).to_contain_text('Not started');expect(new.locator('.world-status')).to_have_count(0);self.assertNotIn('✅',cards.inner_text() if cards.count()==1 else ''.join(cards.all_inner_texts()))
            expect(done).to_have_css('background-color','rgb(217, 237, 223)');expect(done).to_have_css('border-top-width','2px');expect(done).to_have_css('border-top-color','rgb(57, 132, 92)');expect(done.locator('.world-footer')).to_have_css('border-top-color','rgb(169, 205, 183)')
            expect(done.locator('.world-status circle')).to_have_css('fill','rgb(255, 255, 255)');expect(done.locator('.world-status path')).to_have_css('stroke','rgb(40, 116, 81)');self.assertEqual(done.locator('.world-status svg').bounding_box()['width'],26)
            for card in [started,new]:expect(card).to_have_css('background-color','rgb(255, 255, 255)');expect(card).to_have_css('border-top-width','1px');expect(card).to_have_css('border-top-color','rgb(207, 223, 218)');expect(card.locator('.world-status')).to_have_count(0)
            done.hover();expect(done).to_have_css('border-top-width','2px');expect(done).to_have_css('border-top-color','rgb(57, 132, 92)')
            started.hover();expect(started).to_have_css('border-top-width','1px');expect(started).to_have_css('border-top-color','rgb(207, 223, 218)')
            new.hover();expect(new).to_have_css('border-top-width','1px');expect(new).to_have_css('border-top-color','rgb(207, 223, 218)')
            if width==1440:
                for _ in range(40):
                    p.keyboard.press('Tab')
                    if p.evaluate('document.activeElement?.dataset?.adventureId==="1"'):break
                expect(done).to_be_focused();expect(done).to_have_css('outline-width','2px');expect(done).to_have_css('outline-style','solid');expect(done).to_have_css('outline-color','rgb(21, 107, 93)')
            expect(done.locator('.difficulty-badge')).to_have_css('color','rgb(57, 121, 92)');expect(p.locator('[data-adventure-id="3"] .difficulty-badge')).to_have_css('color','rgb(57, 115, 141)');self.assertEqual(p.locator('.world-cover').first.bounding_box()['height'],52);self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'));self.assertEqual(len(p.locator('#campaignGrid .campaign-grid').first.evaluate('n=>getComputedStyle(n).gridTemplateColumns').split()),2 if width<1001 else 4)
            worlds=p.locator('.catalog-world')
            expect(worlds).to_have_count(5)
            self.assertEqual(worlds.evaluate_all('ns=>ns.map(n=>n.dataset.world)'),['wonder','whimsy','starwave','moonshadow','imaginary'])
            self.assertEqual(worlds.evaluate_all('ns=>ns.map(n=>n.querySelectorAll(".world-card").length)'),[5,9,7,9,0])
            expect(p.locator('.catalog-world-art')).to_have_count(4)
            self.assertEqual(len(set(cards.evaluate_all('ns=>ns.map(n=>n.dataset.adventureId)'))),30)
            metrics=cards.evaluate_all('nodes=>nodes.map(n=>{const r=n.getBoundingClientRect(),f=n.querySelector(".world-footer").getBoundingClientRect();return {world:n.closest(".catalog-world").dataset.world,y:r.y,h:r.height,b:f.bottom,clip:n.scrollWidth>n.clientWidth+1}})')
            rows={}
            for r in metrics: rows.setdefault((r['world'],round(r['y'])),[]).append(r)
            for row in rows.values():
                self.assertLess(max(r['h'] for r in row)-min(r['h'] for r in row),1)
                self.assertLess(max(r['b'] for r in row)-min(r['b'] for r in row),1)
            self.assertFalse(any(r['clip'] for r in metrics));self.assertTrue(p.locator('.difficulty-badge').evaluate_all("ns=>ns.every(n=>getComputedStyle(n).backgroundColor==='rgba(0, 0, 0, 0)'&&getComputedStyle(n).paddingTop==='0px')"))
        p.locator('[data-adventure-id="38"]').click();expect(p.locator('#chapterLabel .difficulty-badge')).to_have_css('color','rgb(147, 97, 44)');self.assertEqual(p.evaluate('AdventureCatalog.campaigns.find(c=>c.id===8).icon'),'🐉')
    def test_evidence_panel_and_three_compact_object_states(self):
        p=self.page
        for ident,scene in [(22,'delivery-clues'),(22,'sticky-mystery'),(12,'island-escape-clues')]:
            self.open_scene(ident,scene);buttons=p.locator('[data-inspect]');first,second=buttons.nth(0),buttons.nth(1);sizes=buttons.evaluate_all('ns=>ns.map(n=>[n.offsetWidth,n.offsetHeight])');expect(first).to_have_css('background-color','rgb(255, 255, 255)');expect(first).to_have_css('border-top-color','rgb(207, 223, 218)');first.tap();expect(first).to_have_attribute('aria-pressed','true');expect(first).to_have_css('background-color','rgb(213, 235, 223)');second.tap();expect(first).to_have_css('background-color','rgb(255, 255, 255)');expect(first).to_have_css('border-top-color','rgb(207, 223, 218)');expect(second).to_have_css('border-top-color','rgb(21, 107, 93)');self.assertEqual(sizes,buttons.evaluate_all('ns=>ns.map(n=>[n.offsetWidth,n.offsetHeight])'));self.assertTrue(buttons.evaluate_all("ns=>ns.every(n=>getComputedStyle(n,'::after').display==='none'&&getComputedStyle(n.querySelector('.inspection-check')).position==='absolute')"));mobile.refresh_puzzle(p);expect(second).to_have_attribute('aria-pressed','true');expect(p.locator('.is-inspected')).to_have_count(2)
            heading=p.locator('.inspection-evidence h3').first;expect(heading).to_have_css('margin-top','0px');expect(heading).to_have_css('margin-bottom','8px');expect(heading.locator('.evidence-heading-icon')).to_have_count(1)
            panel=p.locator('.inspection-central') if ident!=22 or scene!='sticky-mystery' else p.locator('.inspection-evidence').first
            for prop,value in [('padding-top','12px'),('padding-left','12px'),('padding-right','12px'),('padding-bottom','20px'),('background-color','rgb(245, 248, 246)')]:expect(panel).to_have_css(prop,value)
            if ident!=22 or scene!='sticky-mystery':self.assertEqual(panel.evaluate('n=>getComputedStyle(n).minHeight'),'120px')
            else:self.assertIn(panel.evaluate('n=>getComputedStyle(n).minHeight'),['auto','0px'])
            self.assertTrue(panel.evaluate('n=>n.scrollHeight<=n.clientHeight+1'));self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
    def test_maze_board_fills_mobile_width(self):
        p=self.page;self.open_scene(10,'seeds')
        p.set_viewport_size({'width':390,'height':844});maze=p.locator('.maze').bounding_box();parent=p.locator('#puzzleControls').bounding_box()
        self.assertGreaterEqual(maze['width'],parent['width']-2);self.assertGreaterEqual(maze['width'],280);self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        p.set_viewport_size({'width':768,'height':1024});maze=p.locator('.maze').bounding_box();parent=p.locator('#puzzleControls').bounding_box()
        self.assertGreater(maze['width'],380);self.assertLessEqual(maze['width'],parent['width']+1);self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
    def test_mirror_palette_stays_single_row_on_mobile(self):
        p=self.page;self.open_scene(39,'crystal-reactor-followup-1')
        for width,height in [(375,812),(390,844)]:
            p.set_viewport_size({'width':width,'height':height})
            boxes=p.evaluate("()=>[...document.querySelectorAll('.bonus-palette .bonus-tool')].map(b=>b.getBoundingClientRect().toJSON())")
            self.assertEqual(len(boxes),5)
            self.assertEqual(len({round(b['y']) for b in boxes}),1)
            self.assertTrue(all(b['width']>=44 and b['height']>=48 for b in boxes))
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        self.open_scene(20,'ghost-mirror-followup-2')
        for width,height in [(375,812),(390,844)]:
            p.set_viewport_size({'width':width,'height':height})
            boxes=p.evaluate("()=>[...document.querySelectorAll('.compact-card-row button.compact-card')].map(b=>b.getBoundingClientRect().toJSON())")
            self.assertEqual(len(boxes),4)
            self.assertEqual(len({round(b['y']) for b in boxes}),1)
            self.assertAlmostEqual(boxes[0]['width'],boxes[1]['width'],delta=2)
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
