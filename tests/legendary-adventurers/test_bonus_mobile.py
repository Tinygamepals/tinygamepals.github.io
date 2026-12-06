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
    def perform_action(self,action):
        if action=='plus' and self.page.locator('#featherAnswer').count():
            field=self.page.locator('#featherAnswer');field.fill(str(int(field.input_value() or 0)+1))
        else:self.page.locator(f'[data-action="{action}"]').tap()
    def solve(self,room):
        if room=='temple-blocks':
            for _ in range(3):self.page.locator('[data-action="cube-plus"]').tap()
            self.page.locator('#cubeTotal').fill('14');return
        if room=='dragon-scale':
            self.page.locator('#featherAnswer').fill('8');return
        for action in PLANS[room]:self.page.locator(f'[data-action="{action}"]').tap()
        if room=='robot-rescue':self.page.locator('#robotLeftTurns').fill(str(PLANS[room].count('left')))
    def solve_followup(self,advance=True):
        p=self.page
        data=p.evaluate("""()=>{const s=JSON.parse(localStorage.getItem(AdventureProfiles.keyFor('legendary-adventurers-v1',AdventureProfiles.current().id))),c=AdventureCatalog.campaigns.find(c=>c.id===s.active);return AdventureGenerator.puzzle(s,c,s.positions[c.id]||0,s.difficulty);}""")
        if data['type']=='reasoning':
            self.solve(data['roomID']);p.locator('#bonusCheck').tap()
            expect(p.locator('#bonusContinue')).to_be_visible()
            if advance:p.locator('#bonusContinue').tap()
            return
        if data.get('illustration')=='portals':
            p.locator('[data-portal="Portal B"]').tap()
        elif data['type']=='small-assignment':
            for i,piece in enumerate(data['answer']):p.locator('[data-sweet="'+piece+'"]').tap();p.locator('[data-space="'+str(i)+'"]').tap()
            p.get_by_role('button',name='Check answer',exact=True).tap()
        elif data['type']=='grouped-choice':
            for g in data['groups']:p.locator('[data-ticket-choice="'+g['choices'][0]['id']+'"]').tap()
            if data.get('countTask'):p.locator('#ticketCount').fill(str(data['countTask']['answer']))
            p.get_by_role('button',name='Print my ticket',exact=True).tap()
        elif data['type'] in ['choice','logic']:
            p.locator('#puzzleControls').get_by_role('button',name=data['answers'][0],exact=True).tap()
        elif data['type'] in ['escape-digital','escape-cipher','escape-punch','escape-wheel']:
            answer=data['answer'] if data['type'] in ['escape-digital','escape-wheel'] else p.evaluate('(p)=>p.type==="escape-punch"?EscapePuzzles.punchAnswer(p):EscapePuzzles.cipherAnswer(p)',data)
            p.locator('#escapeAnswer').fill(answer);p.get_by_role('button',name='Check answer',exact=True).tap()
        elif data['type']=='escape-shoes':
            for shoe in sorted(data['shoes'],key=lambda s:s['size']):
                p.get_by_role('button',name='↑ Up' if shoe['direction']=='up' else '↓ Down',exact=True).tap()
            p.get_by_role('button',name='Check answer',exact=True).tap()
        elif data['type']=='tile-fit':
            cells=p.evaluate('(p)=>TilingPuzzles.solve(p,{limit:1}).solutions[0]',data)
            for piece in data['pieces']:
                p.locator('[data-fit-piece="'+piece['id']+'"]').tap()
                for i,ident in enumerate(cells):
                    if ident==piece['id']:p.locator(f'[data-fit-cell="{i}"]').tap()
            p.get_by_role('button',name='Check answer',exact=True).tap()
        elif data['type']=='layer-lift':
            for ident in p.evaluate('(p)=>LayerPuzzles.solve(p)',data):p.locator('[data-layer-id="'+ident+'"]').tap()
            p.get_by_role('button',name='Check answer',exact=True).tap()
        elif data['type']=='tower-view':
            cells=p.evaluate('(p)=>TowerPuzzles.photo(p)',data)
            for i,on in enumerate(cells):
                if on:p.locator(f'[data-view-cell="{i}"]').tap()
            p.get_by_role('button',name='Check answer',exact=True).tap()
        elif data['type']=='word-detective':
            p.locator('#wordAnswer').fill(data['answer']);p.get_by_role('button',name='Check answer',exact=True).tap()
        elif data['type']=='date-sort':
            for card in sorted(data['cards'],key=lambda c:(c['year'],c['month'],c['day'])):p.locator('[data-date-id="'+card['id']+'"]').tap()
            p.get_by_role('button',name='Check answer',exact=True).tap()
        elif data['type']=='score-path':
            route=p.evaluate('(p)=>VarietyPuzzles.pathOptimum(p).route',data)
            for cell in route[1:]:p.locator(f'[data-path-cell="{cell}"]').tap()
            p.get_by_role('button',name='Check answer',exact=True).tap()
        elif data['type']=='one-liar':
            liar=p.evaluate('(p)=>VarietyPuzzles.liarSolutions(p)[0].liar',data)
            p.locator('[data-liar="'+liar+'"]').tap()
        elif data['type'] in ['sequence','memory','expression','code','number']:
            if data['type']=='memory':p.get_by_role('button',name='Hide and recall',exact=True).tap()
            answer=data['solution'] if data['type']=='expression' else ' '.join(data['answer']) if data['type'] in ['sequence','memory'] else str(data['answer'])
            if data['type']=='memory' or (data['type']=='sequence' and not all(str(x).isdigit() for x in data['answer'])):
                for x in data['answer']:p.locator('.sequence-pad').get_by_role('button',name=str(data.get('optionLabels',{}).get(x,x)),exact=True).tap()
            else:p.locator('#answer').fill(answer)
            p.get_by_role('button',name='Check answer',exact=True).tap()
        elif data['type']=='rotation':
            for j,rotation in enumerate(data['initial']):
                for _ in range((data['answer'][j]-rotation)%4):p.locator('.tile').nth(j).tap()
            p.get_by_role('button',name='Check answer',exact=True).tap()
        elif data['type']=='balance-pose':
            p.get_by_role('button',name='Start 10 seconds',exact=True).tap();p.clock.fast_forward(10000)
            p.get_by_role('button',name='I held the pose',exact=True).tap()
        elif data['type']=='maze':
            moves=p.evaluate('(data)=>AdventureEngine.shortestMaze(data)',data)
            for move in moves:p.locator('#puzzleControls').get_by_role('button',name=move.capitalize(),exact=True).tap()
            p.get_by_role('button',name='Check answer',exact=True).tap()
        else:raise AssertionError('Unsupported follow-up '+data['type'])
        expect(p.locator('#next')).to_be_visible()
        if advance:p.locator('#next').tap()
    def test_all_24_rooms_touch_undo_reset_hint_guide_and_refresh(self):
        p=self.page
        p.goto(self.base+'#map')
        expect(p.locator('#campaignGrid button')).to_have_count(40)
        for index,(room,actions) in enumerate(ACTIONS.items()):
            with self.subTest(room=room):
                p.goto(self.base+'?testroom='+room+'#adventure-'+str(19+index))
                if room in ['star-chart','temple-blocks']:
                    target=2 if room=='star-chart' else 3
                    p.evaluate('''(target)=>{const s=JSON.parse(localStorage.getItem('legendary-adventurers-v1')),c=AdventureCatalog.campaigns.find(c=>c.id===24);s.active=24;for(let i=0;i<target;i++)s.ledger['24:'+i]=c.scenes[i].reward;s.positions[24]=target;s.completed=s.completed.filter(id=>id!==24);localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}''',target)
                    p.reload()
                expect(p.locator('#bonusRoom')).to_be_visible()
                expect(p.locator('.bonus-help,#bonusRoles')).to_have_count(0)
                expect(p.locator('#bonusHint')).to_have_text('Give me a hint')
                expect(p.locator('#bonusGuide')).to_have_count(0)
                for action in actions:self.perform_action(action)
                expect(p.locator('#bonusUndo')).to_be_enabled()
                p.locator('#bonusUndo').tap()
                expect(p.locator('#bonusUndo')).to_be_disabled()
                for action in actions:self.perform_action(action)
                p.locator('#bonusReset').tap()
                expect(p.locator('#bonusUndo')).to_be_disabled()
                p.locator('#bonusHint').tap()
                expect(p.locator('#bonusGuide')).to_have_count(0)
                p.locator('#bonusHint').tap()
                self.solve(room)
                p.locator('#bonusCheck').tap()
                expect(p.locator('#completionScreen')).not_to_be_visible();expect(p.locator('#bonusContinue')).to_be_visible()
                expect(p.locator('#bonusWidget')).to_be_visible()
                if room in ['temple-blocks','robot-rescue']:expect(p.locator('#bonusInstruction')).not_to_be_visible()
                else:expect(p.locator('#bonusInstruction')).to_be_visible()
                expect(p.locator('#bonusCheck')).to_be_disabled()
                p.reload();expect(p.locator('#completionScreen')).not_to_be_visible();expect(p.locator('#bonusContinue')).to_be_visible()
                expect(p.locator('#completionReview')).to_have_count(0)
                self.assertFalse(p.evaluate('document.documentElement.scrollWidth > innerWidth + 1'))
    def test_qa_safety_labels_wrap_and_read_aloud_preserves_saved_tokens(self):
        p=self.page
        p.add_init_script("window.SpeechSynthesisUtterance=function(text){this.text=text};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.qaSpeech=u.text}}});")
        p.goto(self.base+'#home')
        p.evaluate("""()=>{let s=AdventureEngine.fresh();const c=AdventureCatalog.campaigns.find(c=>c.id===24);s.active=24;s.positions[24]=4;for(let i=0;i<4;i++)s=AdventureEngine.complete(s,24,i,c.scenes[i].reward);s.locals['24:4']={cardTokens:['Anchor','Switch']};localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}""")
        p.reload();p.goto(self.base+'#adventure-24')
        expect(p.locator('.card-answer')).to_have_text('Lower the table → Lower the plates')
        for width in [320,390,768,1024]:
            p.set_viewport_size({'width':width,'height':1366})
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth > innerWidth + 1'))
            self.assertTrue(p.locator('.labeled-sequence button').evaluate_all('(buttons)=>buttons.every(b=>b.scrollWidth<=b.clientWidth+1 && b.scrollHeight<=b.clientHeight+1)'))
            fonts=p.locator('.reasoning-facts li').first.evaluate("""el=>{const list=document.createElement('ul');list.className='clues';const item=document.createElement('li');item.textContent='Standard clue';list.append(item);el.parentElement.parentElement.append(list);const keys=['fontFamily','fontSize','fontWeight','lineHeight'],a=getComputedStyle(el),b=getComputedStyle(item),result={actual:keys.map(k=>a[k]),standard:keys.map(k=>b[k]),background:a.backgroundColor};list.remove();return result;}""")
            self.assertEqual(fonts['actual'],fonts['standard']);self.assertEqual(fonts['background'],'rgb(247, 244, 255)')
        p.locator('#readAloud').tap();speech=p.evaluate('window.qaSpeech')
        for text in ['Tap the cards in a safe order to bring dinner back down.','Sit down only after the food has landed.','The food must land on the plates.','The plates must land on the table.']:self.assertIn(text,speech)
        p.locator('[data-card-value="Lower"]').tap();p.locator('[data-card-value="Lock"]').tap();p.get_by_role('button',name='Check answer',exact=True).tap()
        expect(p.locator('#next')).to_be_visible();p.reload();expect(p.locator('#campaignStars')).to_have_text('★ 5 / 5')

    def test_support_repair_has_matching_plans_clear_steps_and_typed_total(self):
        p=self.page
        p.add_init_script("window.SpeechSynthesisUtterance=function(text){this.text=text};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.supportSpeech=u.text}}});")
        p.goto(self.base+'#home')
        p.evaluate("""()=>{let s=AdventureEngine.fresh();const c=AdventureCatalog.campaigns.find(c=>c.id===24);s.active=24;s.positions[24]=3;for(let i=0;i<3;i++)s=AdventureEngine.complete(s,24,i,c.scenes[i].reward);localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}""")
        p.reload();p.goto(self.base+'#adventure-24')
        expect(p.locator('#bonusSceneTitle')).to_have_text('The Wand on the Shelf')
        expect(p.locator('#bonusWidget')).to_contain_text('1. Build the ★ stack')
        expect(p.locator('#bonusWidget')).to_contain_text('2. Count all the cubes')
        expect(p.locator('.support-model')).to_have_count(2)
        expect(p.locator('.support-marker')).to_have_count(2)
        p.locator('#readReasoning').tap()
        self.assertIn('Turn the models to look from different sides.',p.evaluate('window.supportSpeech'))
        self.assertIn('How many cubes are in your finished staircase? Remember to count the hidden cubes too.',p.evaluate('window.supportSpeech'))
        for width in [390,768]:
            p.set_viewport_size({'width':width,'height':1024})
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth > innerWidth + 1'))
            sizes=p.locator('.support-model').evaluate_all('(grids)=>grids.map(g=>g.getBoundingClientRect().width)')
            self.assertAlmostEqual(sizes[0],sizes[1],delta=1)
        p.locator('#cubeTotal').fill('14');p.locator('#bonusCheck').tap()
        expect(p.locator('#bonusContinue')).not_to_be_visible()
        expect(p.locator('#totalStars')).to_have_text('3')
        for _ in range(3):p.locator('[data-action="cube-plus"]').tap()
        expect(p.locator('#bonusContinue')).not_to_be_visible()
        p.reload();expect(p.locator('#cubeTotal')).to_have_value('14')
        p.locator('#bonusCheck').tap();expect(p.locator('#bonusContinue')).to_be_visible()
        expect(p.locator('#totalStars')).to_have_text('4')
        expect(p.locator('#cubeTotal')).to_be_disabled()

    def test_shared_adventure_body_typography_and_short_camera_copy(self):
        p=self.page
        p.add_init_script("window.SpeechSynthesisUtterance=function(text){this.text=text};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.bodySpeech=u.text}}});")
        p.goto(self.base+'#adventure-24')
        copy=json.loads((ROOT/'tests/legendary-adventurers/underwater-qa-copy.json').read_text())
        expect(p.locator('#bonusSceneStory')).to_have_text(copy['opening']);expect(p.locator('#bonusInstruction')).to_have_text(copy['camera'])
        def typography(selectors):
            return p.evaluate("""selectors=>selectors.map(selector=>{const s=getComputedStyle(document.querySelector(selector));return ['fontFamily','fontSize','fontWeight','lineHeight'].map(k=>s[k]);})""",selectors)
        for width in [320,390,768,1024]:
            p.set_viewport_size({'width':width,'height':1024});styles=typography(['#bonusSceneStory','#bonusInstruction']);self.assertEqual(styles[0],styles[1]);self.assertEqual(styles[0][2],'400')
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        p.locator('#readReasoning').tap();speech=p.evaluate('window.bodySpeech');self.assertIn(copy['opening'],speech);self.assertIn(copy['camera'],speech)
        self.solve('sky-castle');p.locator('#bonusCheck').tap();expect(p.locator('#bonusFeedback')).to_have_text(copy['after1']);styles=typography(['#bonusSceneStory','#bonusInstruction','#bonusFeedback']);self.assertTrue(all(style==styles[0] for style in styles))
        self.assertEqual(p.locator('#bonusFeedback').evaluate('(el)=>getComputedStyle(el).whiteSpace'),'pre-line')
        p.locator('#bonusContinue').tap();p.get_by_role('button',name='The shell archway',exact=True).tap()
        styles=typography(['#storyText','#puzzlePrompt','#feedback','.reasoning-table td']);self.assertTrue(all(style==styles[0] for style in styles))

    def test_rotating_support_keeps_view_state_separate_and_raw_answers_editable(self):
        p=self.page;p.goto(self.base+'#home')
        p.evaluate("""()=>{let s=AdventureEngine.fresh();const c=AdventureCatalog.campaigns.find(c=>c.id===24);s.active=24;s.positions[24]=3;for(let i=0;i<3;i++)s=AdventureEngine.complete(s,24,i,c.scenes[i].reward);localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}""")
        p.reload();p.goto(self.base+'#adventure-24')
        expect(p.locator('[data-action="total-plus"],[data-action="total-minus"]')).to_have_count(0)
        expect(p.locator('.support-model text')).to_have_text(['★','★'])
        self.assertEqual(p.locator('#cubeTotal').get_attribute('inputmode'),'numeric')
        previous=[]
        for turn in range(4):
            self.assertEqual(p.locator('.support-model').evaluate_all('(els)=>els.map(e=>e.dataset.turn)'),[str(turn),str(turn)])
            diagram=p.locator('.support-model').first.inner_html();self.assertNotIn(diagram,previous);previous.append(diagram)
            p.locator('[data-action="cube-plus"]').tap()
            self.assertEqual(p.locator('.support-model').evaluate_all('(els)=>els.map(e=>e.dataset.turn)'),[str(turn),str(turn)])
            self.assertEqual(p.evaluate("ReasoningAdventures.snapshot().entries['temple-blocks'].state.heights[1][1]"),2)
            p.locator('[data-action="cube-minus"]').tap()
            before=p.evaluate("[localStorage.getItem('legendary-adventurers-v1'),localStorage.getItem('legendary-adventurers-bonus-v1')]")
            p.locator('[data-action="view-right"]').tap()
            self.assertEqual(p.evaluate("[localStorage.getItem('legendary-adventurers-v1'),localStorage.getItem('legendary-adventurers-bonus-v1')]"),before)
        self.assertEqual(p.locator('.support-model').evaluate_all('(els)=>els.map(e=>e.dataset.turn)'),['0','0'])
        p.locator('[data-action="view-left"]').tap();self.assertEqual(p.locator('.support-model').first.get_attribute('data-turn'),'3')
        for width in [320,390,768,1024]:
            p.set_viewport_size({'width':width,'height':1024});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
            rects=p.locator('.support-model').evaluate_all('(els)=>els.map(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height};})')
            self.assertAlmostEqual(rects[0]['w'],rects[1]['w'],delta=1);self.assertGreater(rects[0]['w'],220)
            if width<650:self.assertGreater(rects[1]['y'],rects[0]['y']+rects[0]['h'])
            else:self.assertAlmostEqual(rects[0]['y'],rects[1]['y'],delta=1)
        for _ in range(3):p.locator('[data-action="cube-plus"]').tap()
        p.locator('#cubeTotal').fill('14');p.locator('#cubeTotal').fill('99');p.locator('#bonusCheck').tap();expect(p.locator('#bonusContinue')).not_to_be_visible();expect(p.locator('#cubeTotal')).to_have_value('99')
        p.reload();expect(p.locator('#cubeTotal')).to_have_value('99')
        p.locator('#cubeTotal').fill('');p.locator('#bonusCheck').tap();expect(p.locator('#cubeTotal')).to_have_value('');expect(p.locator('#bonusContinue')).not_to_be_visible()
        p.locator('#cubeTotal').fill('abc');p.locator('#bonusHint').tap();expect(p.locator('#cubeTotal')).to_have_value('abc');p.locator('#bonusCheck').tap();expect(p.locator('#bonusContinue')).not_to_be_visible()
        p.locator('#cubeTotal').fill('14');p.locator('#bonusCheck').tap();expect(p.locator('#bonusContinue')).to_be_visible();expect(p.locator('#totalStars')).to_have_text('4')

    def test_header_matches_actual_post_pr58_reference_at_same_viewports(self):
        p=self.page;reference=self.context.new_page()
        reference.goto(self.base.replace('/games/legendary-adventurers/','/tests/legendary-adventurers/fixtures/')+'header-post-pr58.html')
        p.goto(self.base+'#adventure-20')
        measure="""()=>{const n=document.querySelector('.bonus-nav'),h=document.querySelector('.adventure-screen:not([hidden]) .journey')||document.querySelector('.journey'),top=n.getBoundingClientRect().top,rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y-top,width:r.width,height:r.height};},style=e=>{const s=getComputedStyle(e);return Object.fromEntries(['fontFamily','fontSize','fontWeight','lineHeight','paddingTop','paddingRight','paddingBottom','paddingLeft','borderRadius','backgroundColor'].map(k=>[k,s[k]]));};return {nav:{rect:rect(n),style:style(n)},buttons:[...n.children].map(e=>({rect:rect(e),style:style(e)})),panel:{rect:rect(h),style:style(h)},title:{rect:rect(h.querySelector('h1')),style:style(h.querySelector('h1'))},badge:{rect:rect(h.querySelector('.difficulty-badge')),style:style(h.querySelector('.difficulty-badge'))},bar:{rect:rect(h.querySelector('.progress-track')),style:style(h.querySelector('.progress-track'))},meta:{rect:rect(h.querySelector('.milestones')),style:style(h.querySelector('.milestones'))},chapterGap:(document.querySelector('.adventure-screen:not([hidden]) .adventure-chapter-title')||document.querySelector('#bonusStoryScene h2')).getBoundingClientRect().top-h.getBoundingClientRect().bottom};}"""
        for width in [375,390,402,430,768]:
            with self.subTest(width=width):
                p.set_viewport_size({'width':width,'height':1024});reference.set_viewport_size({'width':width,'height':1024});actual=p.evaluate(measure);expected=reference.evaluate(measure)
                self.assertAlmostEqual(actual['chapterGap'],expected['chapterGap'],delta=1)
                for key in ['buttons','panel','title','badge','bar','meta']:
                    left=actual[key] if key=='buttons' else [actual[key]];right=expected[key] if key=='buttons' else [expected[key]]
                    for a,b in zip(left,right):
                        for prop in ['fontFamily','fontSize','fontWeight','lineHeight','paddingTop','paddingRight','paddingBottom','paddingLeft','borderRadius','backgroundColor']:self.assertEqual(a['style'][prop],b['style'][prop],key+': '+prop)
                        for prop in ['x','y','width','height']:self.assertAlmostEqual(a['rect'][prop],b['rect'][prop],delta=1,msg=key+': '+prop)
        reference.close()

    def test_mobile_adventure_nav_all_forty_active_solved_and_speaking(self):
        p=self.page
        p.add_init_script("window.SpeechSynthesisUtterance=function(text){this.text=text};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(){}}});")
        p.goto(self.base+'#home');ids=p.evaluate('AdventureCatalog.visibleCampaigns.map(c=>c.id)');self.assertEqual(len(ids),40)
        def check_nav(width):
            nav=p.locator('.adventure-screen:visible .adventure-nav')
            values=nav.evaluate("""n=>{const r=n.getBoundingClientRect();return {width:r.width,left:r.left,right:r.right,buttons:[...n.children].filter(e=>!e.hidden).map(e=>{const b=e.getBoundingClientRect(),s=getComputedStyle(e);return {text:e.textContent,x:b.x,y:b.y,width:b.width,height:b.height,right:b.right,clip:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1,font:s.fontSize,weight:s.fontWeight,padding:parseFloat(s.paddingLeft)};})};}""")
            buttons=values['buttons'];self.assertEqual(len(buttons),3)
            self.assertEqual([b['text'] for b in buttons[:2]],['Home','Reset adventure'])
            self.assertIn(buttons[2]['text'],['Read aloud','Stop reading'])
            for b in buttons:
                self.assertAlmostEqual(b['y'],buttons[0]['y'],delta=1);self.assertAlmostEqual(b['height'],buttons[0]['height'],delta=1);self.assertGreaterEqual(b['height'],48);self.assertFalse(b['clip']);self.assertAlmostEqual(float(b['font'][:-2]),13.6 if b['text']=='Home' else 13.28,delta=.02);self.assertEqual(b['weight'],'400' if b['text']=='Home' else '750');self.assertAlmostEqual(b['padding'],6 if width<375 else 12.8,delta=.1)
            gaps=[right['x']-left['right'] for left,right in zip(buttons,buttons[1:])];self.assertAlmostEqual(gaps[0],gaps[1],delta=1);self.assertGreaterEqual(min(gaps),6.4-1);self.assertAlmostEqual(buttons[0]['x'],values['left'],delta=1);self.assertAlmostEqual(buttons[-1]['right'],values['right'],delta=1)
            header=nav.evaluate("""n=>{const h=n.closest('.adventure-screen').querySelector('.adventure-header'),r=e=>{const b=e.getBoundingClientRect();return {x:b.x,y:b.y,right:b.right,bottom:b.bottom,width:b.width};};return {panel:r(h),badge:r(h.querySelector('.difficulty-badge')),title:r(h.querySelector('h1')),stars:r(h.querySelector('.journey-top>span')),bar:r(h.querySelector('.progress-track')),meta:r(h.querySelector('.milestones')),padding:parseFloat(getComputedStyle(h).paddingLeft),radius:getComputedStyle(h).borderRadius,bg:getComputedStyle(h).backgroundColor,clip:h.scrollWidth>h.clientWidth+1};}""")
            self.assertFalse(header['clip']);self.assertEqual(header['radius'],'16px');self.assertEqual(header['bg'],'rgb(230, 239, 235)');self.assertAlmostEqual(header['padding'],14.4,delta=.1);self.assertGreaterEqual(header['title']['x'],header['badge']['right']-1);self.assertLessEqual(header['title']['right'],header['stars']['x']-1);self.assertLessEqual(header['stars']['right'],header['panel']['right']-header['padding']+1);self.assertAlmostEqual(header['bar']['width'],header['panel']['width']-2*header['padding'],delta=1);self.assertGreater(header['meta']['y'],header['bar']['bottom'])
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        for ident in ids:
            for solved in [False,True]:
                with self.subTest(adventure=ident,solved=solved):
                    p.goto(self.base+'#home');p.evaluate("""({id,solved})=>{let s=AdventureEngine.fresh();s.active=id;s.runs[id]='classic';if(solved){const c=AdventureCatalog.campaigns.find(c=>c.id===id);s=AdventureEngine.complete(s,id,0,c.scenes[0].reward);}localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}""",{'id':ident,'solved':solved});p.goto('about:blank');p.goto(self.base+'#adventure-'+str(ident))
                    saved=p.evaluate("localStorage.getItem('legendary-adventurers-v1')")
                    for width in [320,375,390,402,430]:
                        p.set_viewport_size({'width':width,'height':1024});check_nav(width)
                        read=p.locator('.adventure-screen:visible .adventure-nav').get_by_role('button',name='Read aloud',exact=True);read.click();check_nav(width)
                        p.locator('.adventure-screen:visible .adventure-nav').get_by_role('button',name='Stop reading',exact=True).click()
                    self.assertEqual(p.evaluate("localStorage.getItem('legendary-adventurers-v1')"),saved)
        # Normal font size is preserved; unusually narrow or enlarged text may wrap.
        for ident in [1,19]:
            p.goto(self.base+'#adventure-'+str(ident))
            for width,size in [(240,16),(320,32)]:
                p.set_viewport_size({'width':width,'height':1024});p.evaluate('(size)=>document.documentElement.style.fontSize=size+"px"',size)
                nav=p.locator('.adventure-screen:visible .adventure-nav');rects=nav.locator('button').evaluate_all("""els=>els.map(e=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,right:r.right,bottom:r.bottom,height:r.height,clip:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1};})""")
                self.assertGreater(len({round(r['y']) for r in rects}),1)
                for r in rects:self.assertGreaterEqual(r['height'],48);self.assertFalse(r['clip']);self.assertGreaterEqual(r['x'],0);self.assertLessEqual(r['right'],width+1)
                for a,b in zip(rects,rects[1:]):self.assertTrue(a['right']<=b['x']+1 or a['bottom']<=b['y']+1)
            p.evaluate('document.documentElement.style.fontSize=""')

    def test_ticket_count_preserves_design_wrong_answers_hints_and_legacy_tickets(self):
        p=self.page;self.open_checkpoint(6,4)
        expect(p.locator('#ticketCount')).to_have_attribute('inputmode','numeric')
        for width in [320,768]:
            p.set_viewport_size({'width':width,'height':1024});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        for ident in ['coaster','icecream','frog']:p.locator('[data-ticket-choice="'+ident+'"]').tap()
        p.locator('#ticketCount').fill('26');p.get_by_role('button',name='Print my ticket',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
        p.reload();expect(p.locator('#ticketCount')).to_have_value('26');expect(p.locator('.activity-choice[aria-pressed="true"]')).to_have_count(3)
        p.locator('#ticketCount').fill('');p.reload();expect(p.locator('#ticketCount')).to_have_value('')
        p.locator('#hint').tap();expect(p.locator('#hintArea')).to_contain_text('same ride every time');p.locator('#hint').tap();expect(p.locator('#hintArea')).to_contain_text('Each ride has the same number');self.assertNotIn('27',p.locator('#hintArea').inner_text())
        p.locator('#ticketCount').fill('27');p.locator('#ticketCount').press('Enter');expect(p.locator('#next')).to_be_visible();expect(p.locator('.carnival-ticket')).to_contain_text('Roller coaster');expect(p.locator('#feedback')).to_contain_text('Mr Hops’ ears spin around')
        # An existing completed ticket need not have the newly introduced count.
        p.goto(self.base+'#home');p.evaluate("""()=>{const s=JSON.parse(localStorage.getItem('legendary-adventurers-v1'));delete s.locals['6:4'].activityState.countEntry;localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}""");p.goto('about:blank');p.goto(self.base+'#adventure-6');expect(p.locator('#next')).to_be_visible();expect(p.locator('#ticketCount')).to_have_count(0);expect(p.locator('.carnival-ticket')).to_contain_text('Singing frog');expect(p.locator('#campaignStars')).to_have_text('★ 5 / 5')

    def test_reflection_a_crown_ticket_and_hat_touch_progress_and_narration(self):
        p=self.page
        p.add_init_script("window.SpeechSynthesisUtterance=function(text){this.text=text};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.activitySpeech=u.text}}});")
        for ident,index in [(3,5),(5,3),(6,4),(8,9)]:
            with self.subTest(adventure=ident):
                data=self.open_checkpoint(ident,index)
                expect(p.locator('#sceneTitle')).to_have_text(data['chapterTitle'])
                for width in [320,768,1280]:
                    p.set_viewport_size({'width':width,'height':1024});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
                p.locator('#readAloud').tap();speech=p.evaluate('window.activitySpeech');self.assertIn(data['prompt'],speech)
                if ident==3:
                    expect(p.locator('[data-portal]')).to_have_count(3);self.assertIn('Portal A: Moon, Sun',speech)
                    for clue in data['factClues']:self.assertEqual(speech.count(clue),1)
                    expect(p.get_by_role('button',name='Check answer',exact=True)).to_have_count(0)
                    p.locator('[data-portal="Portal C"]').tap();expect(p.locator('#next')).not_to_be_visible()
                elif ident==5:
                    p.locator('[data-sweet="chocolate"]').tap();p.locator('[data-space="0"]').tap();p.locator('[data-space="2"]').tap();expect(p.locator('[data-space="0"]')).to_have_attribute('aria-label','Top: empty')
                    p.locator('[data-sweet="gummy"]').tap();p.locator('[data-space="2"]').tap();expect(p.locator('[data-space="2"]')).to_have_attribute('aria-label','Right: Gummy bear')
                    p.reload();p.get_by_role('button',name='Undo',exact=True).tap();expect(p.locator('[data-space="2"]')).to_have_attribute('aria-label','Right: Chocolate')
                    p.get_by_role('button',name='Reset puzzle',exact=True).tap();p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
                elif ident==6:
                    expect(p.locator('#helpControls')).to_be_visible();expect(p.get_by_role('button',name='Print my ticket',exact=True)).to_be_disabled()
                    p.locator('[data-ticket-choice="coaster"]').press('Space');p.locator('[data-ticket-choice="icecream"]').tap();p.reload();expect(p.locator('[data-ticket-choice="coaster"]')).to_have_attribute('aria-pressed','true')
                    p.locator('[data-ticket-choice="frog"]').tap();p.locator('#ticketCount').fill('27');p.get_by_role('button',name='Print my ticket',exact=True).tap();expect(p.locator('.carnival-ticket')).to_contain_text('Roller coaster');expect(p.locator('#feedback')).to_contain_text('Mr Hops’ ears spin around')
                elif ident==8:
                    expect(p.locator('.tower-plan')).to_have_count(0);expect(p.locator('[data-view-cell]')).to_have_count(9);expect(p.locator('svg[aria-label^="Cube wall"]')).to_have_count(1)
                    p.locator('[data-view-cell="0"]').tap();p.get_by_role('button',name='Undo',exact=True).tap();expect(p.locator('[data-view-cell="0"]')).to_have_attribute('aria-pressed','false')
                if ident!=6:self.solve_followup(advance=False)
                expect(p.locator('#next')).to_be_visible();p.reload();expect(p.locator('#next')).to_be_visible()
                p.locator('#next').tap();expect(p.locator('#completionStory')).to_have_text(p.evaluate('(id)=>AdventureCatalog.campaigns.find(c=>c.id===id).ending',ident))
        # An old completed reflection keeps its star and gains no invented ticket.
        p.goto(self.base+'#home');p.evaluate("""()=>{let s=AdventureEngine.fresh();s.active=6;s.positions[6]=4;s.runs[6]='classic';const c=AdventureCatalog.campaigns.find(c=>c.id===6);for(let i=0;i<5;i++)s=AdventureEngine.complete(s,6,i,c.scenes[i].reward);s.locals['6:4']={text:'Help put the books away.'};localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}""");p.goto('about:blank');p.goto(self.base+'#adventure-6');expect(p.locator('#feedback')).to_have_text('Oliver has a wonderful new carnival day to look forward to.');expect(p.locator('.carnival-ticket')).to_have_count(0);expect(p.locator('#campaignStars')).to_have_text('★ 5 / 5')

    def test_beta_program_and_typed_left_turn_count_preserve_legacy_progress(self):
        p=self.page;self.open_checkpoint(22,0)
        for width in [320,768]:
            p.set_viewport_size({'width':width,'height':1024});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        expect(p.locator('#robotLeftTurns')).to_have_attribute('inputmode','numeric');expect(p.locator('#robotLeftTurns')).to_have_value('')
        p.locator('[data-action="left"]').tap();p.locator('#robotLeftTurns').fill('bad');p.reload()
        expect(p.locator('#robotLeftTurns')).to_have_value('bad');expect(p.locator('.robot-command')).to_have_count(1)
        p.locator('#bonusUndo').tap();expect(p.locator('.robot-command')).to_have_count(0);expect(p.locator('#robotLeftTurns')).to_have_value('bad')
        p.locator('#bonusReset').tap();expect(p.locator('#robotLeftTurns')).to_have_value('')
        for action in PLANS['robot-rescue']:p.locator('[data-action="'+action+'"]').tap()
        count=PLANS['robot-rescue'].count('left');p.locator('#robotLeftTurns').fill(str(count+1));p.locator('#bonusCheck').tap()
        expect(p.locator('#bonusContinue')).not_to_be_visible();expect(p.locator('#bonusFeedback')).to_have_text('Count the left turns in your program again, then check your answer.')
        expect(p.locator('.robot-command')).to_have_count(len(PLANS['robot-rescue']));self.assertNotIn('commands, including turns',p.locator('#bonusWidget').text_content());expect(p.locator('.bonus-live')).to_have_count(0)
        p.locator('#robotLeftTurns').fill('');p.reload();expect(p.locator('#robotLeftTurns')).to_have_value('')
        p.locator('#bonusHint').tap();expect(p.locator('#bonusHints p')).to_have_count(1)
        p.evaluate("()=>{window.SpeechSynthesisUtterance=function(text){this.text=text};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.betaSpeech=u.text}}});}");p.locator('#readReasoning').tap();spoken=p.evaluate('window.betaSpeech');self.assertIn('How many left turns',spoken);self.assertIn('Beta starts facing right',spoken);self.assertNotIn('13 commands',spoken)
        p.locator('#robotLeftTurns').fill(str(count));p.locator('#robotLeftTurns').press('Enter');expect(p.locator('#bonusContinue')).to_be_visible();p.reload();expect(p.locator('#bonusContinue')).to_be_visible()
        # An older earned board has no new answer field; it must stay completed.
        p.goto(self.base+'#home');p.evaluate("""()=>{let s=AdventureEngine.complete(AdventureEngine.fresh(),22,0,3);s.active=22;localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));const room=AdventureCatalog.rooms.find(p=>p.id==='robot-rescue'),board=BonusEngine.session(room);board.state=BonusEngine.solve(room).examples[0];board.solved=true;board.hints=1;localStorage.setItem('legendary-adventurers-bonus-v1',JSON.stringify({version:1,catalogVersion:2,entries:{'robot-rescue':board}}));}""");p.goto('about:blank');p.goto(self.base+'#adventure-22');expect(p.locator('#bonusContinue')).to_be_visible();expect(p.locator('#robotLeftTurns')).to_be_disabled();expect(p.locator('#reasoningStars')).to_have_text('★ 1 / 3')

    def test_palettes_are_adjacent_to_their_own_editable_boards(self):
        p=self.page
        for ident,index,grouped,action in [(19,0,True,'cell-0'),(20,0,True,'cell-0'),(28,0,True,'cell-0'),(33,0,True,'node-0'),(42,0,True,'cell-0'),(37,0,False,'creature-0'),(40,0,False,'cell-1')]:
            with self.subTest(adventure=ident):
                data=self.open_checkpoint(ident,index)
                expect(p.locator('#bonusWidget .bonus-palette')).to_have_count(1)
                expect(p.locator('#bonusWidget .bonus-placement')).to_have_count(1 if grouped else 0)
                palette=p.locator('.bonus-palette');before=p.evaluate('JSON.stringify(ReasoningAdventures.snapshot())');palette.locator('button').nth(1).tap()
                self.assertEqual(p.evaluate('JSON.stringify(ReasoningAdventures.snapshot())'),before)
                expect(palette.locator('[aria-pressed="true"]')).to_have_count(1)
                for width in [320,768]:
                    p.set_viewport_size({'width':width,'height':1024});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
                    if grouped:
                        self.assertTrue(palette.evaluate("el=>el.parentElement.classList.contains('bonus-placement')"))
                        self.assertTrue(palette.evaluate("el=>el.nextElementSibling!==null"))
                p.locator('[data-action="'+action+'"]').tap();p.reload();expect(p.locator('.bonus-palette')).to_have_count(1)
                p.locator('#bonusUndo').tap();p.locator('#bonusReset').tap();p.locator('#bonusHint').tap();expect(p.locator('#bonusHints p')).to_have_count(1)
                if ident==28:
                    expect(p.locator('#bonusInstruction')).to_have_text('Predict what the runes will look like after all three spells.')
                    expect(p.locator('.placement-instruction')).to_have_text('Choose a rune below, then tap a square to place it.')
                    p.evaluate("()=>{window.__speech=[];window.SpeechSynthesisUtterance=function(text){this.text=text};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.__speech.push(u.text)}}});}");p.locator('#readReasoning').tap()
                    spoken=p.evaluate("window.__speech.join(' ')");self.assertIn('Choose a rune below',spoken);self.assertIn('All red runes become blue',spoken)
                self.solve(data['roomID']);p.locator('#bonusCheck').tap();expect(p.locator('#bonusContinue')).to_be_visible()

    def test_piece_previews_share_unit_scale_through_rotation_and_reload(self):
        p=self.page
        for ident,index in [(7,3),(38,2),(40,2),(33,2),(18,2)]:
            with self.subTest(adventure=ident):
                data=self.open_checkpoint(ident,index)
                if data['type']!='tile-fit':
                    # Locate the campaign's tile-fit checkpoint rather than depending on its order.
                    index=p.evaluate("""(id)=>{const c=AdventureCatalog.campaigns.find(c=>c.id===id),s=JSON.parse(localStorage.getItem('legendary-adventurers-v1'));return c.scenes.findIndex((_,i)=>AdventureGenerator.puzzle(s,c,i,s.difficulty).type==='tile-fit');}""",ident)
                    self.assertGreaterEqual(index,0);data=self.open_checkpoint(ident,index)
                for width in [320,768]:
                    p.set_viewport_size({'width':width,'height':1024})
                    self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
                    for turn in range(4):
                        measurements=p.locator('.fit-tool svg').evaluate_all("""svgs=>svgs.map(s=>{const r=s.querySelector('rect'),m=r.getScreenCTM(),b=s.getBoundingClientRect();return{canvas:s.getAttribute('viewBox'),unit:parseFloat(r.getAttribute('width'))*m.a,stroke:r.getAttribute('stroke-width')||'1',width:b.width,height:b.height};})""")
                        self.assertEqual(len({x['canvas'] for x in measurements}),1)
                        for m in measurements:
                            self.assertAlmostEqual(m['unit'],measurements[0]['unit'],delta=.1)
                            self.assertAlmostEqual(m['width'],m['height'],delta=.1)
                        p.get_by_role('button',name='Rotate selected',exact=True).tap()
                p.locator('[data-fit-cell="0"]').tap();p.reload();expect(p.locator('[data-fit-cell="0"]')).not_to_have_text('·')
                p.get_by_role('button',name='Undo',exact=True).tap();expect(p.locator('[data-fit-cell="0"]')).to_have_text('·')
                p.get_by_role('button',name='Reset puzzle',exact=True).tap();self.solve_followup(advance=False);expect(p.locator('#next')).to_be_visible()
                p.reload();expect(p.locator('#next')).to_be_visible()

    def test_shared_ui_layout_action_forms_and_responsive_components(self):
        p=self.page
        cases=[(1,0,False),(3,3,False),(24,4,False),(7,3,True),(19,0,True),(24,3,True),(12,1,True)]
        for ident,index,wide in cases:
            with self.subTest(adventure=ident,chapter=index):
                p.goto(self.base+'#home');expect(p.locator('#mapScreen')).to_be_visible()
                p.evaluate("""({id,index})=>{let s=AdventureEngine.fresh();const c=AdventureCatalog.campaigns.find(c=>c.id===id);s.active=id;s.positions[id]=index;s.runs[id]='classic';for(let i=0;i<index;i++)s=AdventureEngine.complete(s,id,i,c.scenes[i].reward);localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));localStorage.removeItem('legendary-adventurers-bonus-v1');}""",{'id':ident,'index':index})
                p.goto('about:blank');p.goto(self.base+'#adventure-'+str(ident))
                reasoning=p.locator('#bonusScreen').is_visible();screen=p.locator('#bonusScreen' if reasoning else '#playScreen');layout=screen.locator('.adventure-layout');panel=screen.locator('.adventure-challenge')
                expect(screen.locator('.adventure-nav button,.adventure-nav a')).to_have_text(['Home','Reset adventure','Read aloud'])
                self.assertEqual('adventure-layout--wide' in layout.get_attribute('class'),wide)
                self.assertTrue(screen.evaluate("el=>!!(el.querySelector('.adventure-story').compareDocumentPosition(el.querySelector('.adventure-challenge'))&Node.DOCUMENT_POSITION_FOLLOWING)"))
                for width in [320,390,768,1280]:
                    p.set_viewport_size({'width':width,'height':1024});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
                    values=panel.evaluate("""el=>{const s=getComputedStyle(el);return {padding:s.paddingTop,radius:s.borderRadius,bg:s.backgroundColor};}""")
                    self.assertEqual(values['padding'],'16px' if width<=650 else '24px');self.assertEqual(values['radius'],'20px');self.assertEqual(values['bg'],'rgb(255, 255, 255)')
                    heading=screen.locator('.adventure-chapter-title').evaluate("""el=>{const s=getComputedStyle(el),root=parseFloat(getComputedStyle(document.documentElement).fontSize);return {size:parseFloat(s.fontSize)/root,weight:s.fontWeight,line:parseFloat(s.lineHeight)/parseFloat(s.fontSize)};}""")
                    self.assertAlmostEqual(heading['size'],1.6,places=2);self.assertEqual(heading['weight'],'800');self.assertAlmostEqual(heading['line'],1.25,places=2)
                    clipping=screen.locator('.adventure-nav button,.adventure-nav a,.ui-check,.ui-continue').evaluate_all('(els)=>els.filter(e=>e.offsetParent!==null&&(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1)).map(e=>e.textContent)');self.assertEqual(clipping,[])
                    if panel.locator('.ui-check').count():
                        b=panel.locator('.ui-check').first;self.assertAlmostEqual(b.bounding_box()['width'],b.evaluate('(el)=>el.parentElement.getBoundingClientRect().width'),delta=1);self.assertGreaterEqual(b.bounding_box()['height'],48)
                p.set_viewport_size({'width':1024,'height':1366})
                hint=screen.locator('#bonusHint' if reasoning else '#hint');expect(hint).to_have_text('Give me a hint');hint.tap();expect(screen.locator('#bonusHints p' if reasoning else '#hintArea p').first).to_be_visible()
                checks=panel.locator('.ui-check')
                if ident==3:
                    expect(checks).to_have_count(0)
                elif not reasoning:
                    expect(checks).to_have_count(1)
                    self.assertTrue(checks.evaluate("b=>b.type!=='submit'||!!b.form"))
                    group=panel.locator('.puzzle-button-group')
                    if group.count():self.assertTrue(group.evaluate("g=>!!(g.compareDocumentPosition(g.parentElement.querySelector('.ui-check'))&Node.DOCUMENT_POSITION_FOLLOWING)"))
                if ident==1:
                    answer=p.evaluate("()=>{const s=JSON.parse(localStorage.getItem('legendary-adventurers-v1')),c=AdventureCatalog.campaigns.find(c=>c.id===1);return AdventureGenerator.puzzle(s,c,0,s.difficulty).answer;}")
                    p.locator('#answer').fill('9999');p.locator('#answer').press('Enter');expect(p.locator('#next')).not_to_be_visible();p.locator('#answer').fill(str(answer));p.locator('#answer').press('Enter')
                else:self.solve_followup(advance=False)
                continuation=screen.locator('.ui-continue');expect(continuation).to_be_visible();self.assertGreaterEqual(continuation.bounding_box()['height'],48)
                self.assertAlmostEqual(continuation.bounding_box()['width'],panel.evaluate('(el)=>el.clientWidth-parseFloat(getComputedStyle(el).paddingLeft)-parseFloat(getComputedStyle(el).paddingRight)'),delta=1)
                feedback=screen.locator('#bonusFeedback' if reasoning else '#feedback');expect(feedback).to_have_class('success');self.assertEqual(feedback.evaluate('(el)=>getComputedStyle(el).backgroundColor'),'rgb(224, 243, 230)')
                if ident==24 and index==3:
                    expect(p.locator('[data-action="view-right"]')).to_be_enabled();before=p.evaluate("JSON.stringify(ReasoningAdventures.snapshot())");p.locator('[data-action="view-right"]').tap();self.assertEqual(p.evaluate("JSON.stringify(ReasoningAdventures.snapshot())"),before)
                if ident==19:
                    self.assertTrue(p.locator('.bonus-cell').evaluate_all('(cells)=>cells.every(e=>getComputedStyle(e).opacity==="1")'))

    def test_catalog_metadata_exact_names_navigation_and_wrapping(self):
        p=self.page;p.goto(self.base+'#map')
        expected=json.loads((ROOT/'tests/legendary-adventurers/catalog-display-v66.json').read_text())
        rows=p.locator('#campaignGrid>button').evaluate_all("""cards=>cards.map(c=>({id:c.dataset.adventureId,title:c.querySelector('.world-title').textContent,subtitle:c.querySelector('.world-description').textContent}))""")
        self.assertEqual({row['id']:{'title':row['title'],'subtitle':row['subtitle']} for row in rows},expected)
        expect(p.locator('[data-adventure-id="29"],[data-adventure-id="36"]')).to_have_count(0)
        for width in [320,390,768,1024]:
            p.set_viewport_size({'width':width,'height':1024});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
            clipped=p.locator('.world-title,.world-description').evaluate_all('(els)=>els.filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).map(e=>e.textContent)');self.assertEqual(clipped,[])
        p.locator('[data-adventure-id="24"]').tap();expect(p.locator('#bonusTitle')).to_have_text('The Upside-Down Palace');self.assertTrue(p.url.endswith('#adventure-24'))
        p.locator('#bonusReturn').tap();expect(p.locator('#featuredTitle')).to_contain_text('The Upside-Down Palace');expect(p.locator('#featuredDescription')).to_have_text(expected['24']['subtitle'])
        p.goto(self.base+'#adventure-2');expect(p.locator('#campaignName')).to_have_text('The Sleepy City Rescue');p.locator('#backMap').tap();expect(p.locator('#featuredTitle')).to_contain_text('The Sleepy City Rescue')
        p.evaluate("""()=>{let s=AdventureEngine.fresh();const c=AdventureCatalog.campaigns.find(c=>c.id===24);s.active=24;for(let i=0;i<c.scenes.length;i++)s=AdventureEngine.complete(s,24,i,c.scenes[i].reward);s.completed=[24];s.positions[24]=c.scenes.length;localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}""")
        p.goto('about:blank');p.goto(self.base+'#adventure-24');expect(p.locator('#completionAdventure')).to_have_text('🪸 The Upside-Down Palace');expect(p.locator('#completionStars')).to_have_text('★ 5 / 5');p.reload();expect(p.locator('#completionAdventure')).to_have_text('🪸 The Upside-Down Palace')

    def test_underwater_remaining_copy_hints_and_narration(self):
        p=self.page
        p.add_init_script("window.narrativeSpeech=[];window.SpeechSynthesisUtterance=function(text){this.text=text};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.narrativeSpeech.push(u.text);if(u.onend)u.onend()}}});")
        copy=json.loads((ROOT/'tests/legendary-adventurers/underwater-copy-v66.json').read_text())
        def read(selector):
            p.locator(selector).tap();return p.evaluate('window.narrativeSpeech.at(-1)')
        p.goto(self.base+'#adventure-24');self.solve('sky-castle');p.locator('#bonusCheck').tap();p.locator('#bonusContinue').tap()
        expect(p.locator('#storyText')).to_have_text(copy['chapter2Opening']);expect(p.locator('#puzzlePrompt')).to_have_text(copy['chapter2Instruction']);expect(p.locator('.reasoning-table th')).to_have_text(['Trail','Silver stars?','Tracks'])
        for _ in range(2):p.locator('#hint').tap()
        expect(p.locator('#hintArea p')).to_have_text(['Hint '+str(i+1)+': '+text for i,text in enumerate(copy['chapter2Hints'])])
        speech=read('#readAloud');self.assertEqual(speech.count(copy['chapter2Instruction']),1)
        for text in [copy['chapter2Opening'],*copy['chapter2Hints']]:self.assertIn(text,speech)
        p.get_by_role('button',name='The shell archway',exact=True).tap();expect(p.locator('#feedback')).to_have_text(copy['chapter2Success']);self.assertEqual(p.locator('#feedback').evaluate('(el)=>getComputedStyle(el).whiteSpace'),'pre-line');p.locator('#next').tap()
        expect(p.locator('#bonusSceneStory')).to_have_text(copy['chapter3Opening']);expect(p.locator('#bonusInstruction')).to_have_text(copy['chapter3Instruction'])
        for _ in range(2):p.locator('#bonusHint').tap()
        expect(p.locator('#bonusHints')).to_contain_text('Find the column letter first, then the row number.')
        speech=read('#readReasoning');self.assertEqual(speech.count(copy['chapter3Instruction']),1);self.assertNotIn('Decode the sea-star message by tapping',speech)
        self.solve('star-chart');p.locator('#bonusCheck').tap();expect(p.locator('#bonusFeedback')).to_have_text(copy['chapter3Success']);self.assertIn(copy['chapter3Success'],read('#readReasoning'));self.assertNotIn('Hint 1:',p.evaluate('window.narrativeSpeech.at(-1)'));p.locator('#bonusContinue').tap()
        expect(p.locator('#bonusSceneStory')).to_have_text(copy['chapter4Opening']);expect(p.locator('#bonusInstruction')).not_to_be_visible();self.assertEqual(p.locator('#bonusInstruction').text_content(),'');expect(p.locator('.support-model')).to_have_count(2)
        for _ in range(2):p.locator('#bonusHint').tap()
        speech=read('#readReasoning');self.assertIn(copy['chapter4Opening'],speech);self.assertNotIn('Use the builder’s plan to repair the support so Coral can lower the furniture safely.',speech)
        for text in copy['chapter4Hints']:self.assertIn(text,speech)
        self.assertEqual(speech.count('How many cubes are in your finished staircase? Remember to count the hidden cubes too.'),1)
        self.solve('temple-blocks');p.locator('#bonusCheck').tap();expect(p.locator('#bonusFeedback')).to_have_text(copy['chapter4Success']);p.locator('#bonusContinue').tap()
        expect(p.locator('#storyText')).to_have_text(copy['chapter5Opening']);expect(p.locator('#puzzlePrompt')).to_have_text(copy['chapter5Instruction'])
        for _ in range(2):p.locator('#hint').tap()
        speech=read('#readAloud');self.assertEqual(speech.count(copy['chapter5Instruction']),1)
        for text in copy['chapter5Hints']:self.assertIn(text,speech)
        for value in ['Anchor','Switch','Lower','Lock']:p.locator('[data-card-value="'+value+'"]').tap()
        p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#feedback')).to_have_text(copy['ending']);p.locator('#next').tap();expect(p.locator('#completionStory')).to_have_text(copy['ending']);expect(p.locator('#completionStars')).to_have_text('★ 5 / 5');self.assertIn(copy['ending'],read('#completionRead'))
        p.reload();expect(p.locator('#completionStory')).to_have_text(copy['ending']);expect(p.locator('#completionStars')).to_have_text('★ 5 / 5')

    def test_underwater_story_touch_flow_and_old_profile_migration(self):
        p=self.page
        p.goto(self.base+'#adventure-24')
        expect(p.locator('#bonusSceneTitle')).to_have_text('A Bed on the Ceiling')
        self.solve('sky-castle');p.locator('#bonusCheck').tap()
        expect(p.locator('#completionScreen')).not_to_be_visible()
        p.reload();expect(p.locator('#bonusContinue')).to_be_visible();p.locator('#bonusContinue').tap()
        p.locator('#puzzleControls').get_by_role('button',name='The dressing room',exact=True).tap()
        expect(p.locator('#totalStars')).to_have_text('1')
        expect(p.locator('#next')).not_to_be_visible()
        self.solve_followup()
        expect(p.locator('#bonusSceneTitle')).to_have_text('The Secret Message')
        self.solve_followup()
        expect(p.locator('#bonusSceneTitle')).to_have_text('The Wand on the Shelf')
        self.solve_followup()
        expect(p.locator('#completionScreen')).not_to_be_visible()
        self.solve_followup()
        expect(p.locator('#completionTitle')).to_have_text('Adventure complete!')
        expect(p.locator('#completionStars')).to_have_text('★ 5 / 5')
        expect(p.locator('#completionStory')).to_contain_text('DRIP. DRIP. DRIP.')
        self.assertFalse(p.evaluate('document.documentElement.scrollWidth > innerWidth + 1'))
        p.evaluate("""()=>{const s=AdventureEngine.fresh();delete s.underwaterProgressVersion;s.active=36;for(const id of [24,29,36]){s.ledger[id+':0']=3;s.positions[id]=1;s.completed.push(id);}localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));localStorage.removeItem('legendary-adventurers-bonus-v1');}""")
        p.goto('about:blank');p.goto(self.base+'#adventure-36')
        expect(p.locator('#sceneTitle')).to_have_text('The Trail of Silver Stars')
        expect(p.locator('#totalStars')).to_have_text('3')
        p.get_by_role('button',name='The shell archway',exact=True).tap();p.locator('#next').tap()
        expect(p.locator('#sceneTitle')).to_have_text('Back to the Floor!')
        expect(p.locator('#completionScreen')).not_to_be_visible()
        self.assertTrue(p.evaluate("localStorage.getItem('legendary-adventurers-underwater-backup-v1:profile:p1')!==null"))

    def test_consolidation_registry_profile_backups_and_roundtrip(self):
        p=self.page
        p.goto(self.base+'#home')
        for slot in ['p1','p2','p3']:
            expected=p.evaluate("""slot=>{
                localStorage.clear();
                const profiles=['p1','p2','p3'].map((id,i)=>({id,name:'Explorer '+(i+1)}));
                localStorage.setItem('legendary-adventurers-profiles-v1',JSON.stringify({version:1,active:slot,profiles}));
                const old=AdventureEngine.fresh();delete old.underwaterProgressVersion;old.active=36;
                for(const id of [24,29,36]){old.ledger[id+':0']=3;old.positions[id]=1;old.completed.push(id);old.locals[id+':0']={text:'keep '+id};old.hints[id+':0']=1;old.attempts[id+':0']=2;}
                const room=AdventureCatalog.rooms.find(r=>r.id==='temple-blocks');
                const session=BonusEngine.reduce(room,BonusEngine.session(room),{kind:'cube',value:1});session.hints=1;session.totalEntry='';
                const main=JSON.stringify(old,null,2),boards=JSON.stringify({version:1,catalogVersion:2,entries:{'temple-blocks':session}},null,2);
                localStorage.setItem(AdventureProfiles.keyFor('legendary-adventurers-v1',slot),main);
                localStorage.setItem(AdventureProfiles.keyFor('legendary-adventurers-bonus-v1',slot),boards);
                for(const p of profiles.filter(p=>p.id!==slot))localStorage.setItem(AdventureProfiles.keyFor('legendary-adventurers-v1',p.id),'unselected-'+p.id);
                return {main,boards};
            }""",slot)
            p.reload();expect(p.locator('#totalStars')).to_have_text('3')
            actual=p.evaluate("""slot=>{
                const saved=JSON.parse(AdventureProfiles.storage.getItem('legendary-adventurers-v1'));
                const snapshot=AdventureProgress.snapshot(),roundtrip=ProgressTools.readProfiles(JSON.stringify(snapshot),AdventureEngine,AdventureCatalog,BonusEngine,slot)[0];
                return {backup:JSON.parse(localStorage.getItem('legendary-adventurers-underwater-backup-v1:profile:'+slot)),boards:AdventureProfiles.storage.getItem('legendary-adventurers-bonus-v1'),marker:saved.underwaterProgressVersion,position:saved.positions[24],completed:saved.completed,roundtrip:roundtrip.main.ledger,unselected:['p1','p2','p3'].filter(id=>id!==slot).map(id=>localStorage.getItem(AdventureProfiles.keyFor('legendary-adventurers-v1',id)))};
            }""",slot)
            self.assertEqual(actual['backup'],{'version':1,**expected})
            self.assertEqual(actual['boards'],expected['boards']);self.assertEqual(actual['marker'],1);self.assertEqual(actual['position'],1);self.assertNotIn(24,actual['completed'])
            self.assertEqual(actual['roundtrip'],{'24:0':3,'24:2':3,'24:3':3})
            self.assertEqual(actual['unselected'],['unselected-'+id for id in ['p1','p2','p3'] if id!=slot])
            backup=actual['backup'];p.reload()
            self.assertEqual(p.evaluate("slot=>JSON.parse(localStorage.getItem('legendary-adventurers-underwater-backup-v1:profile:'+slot))",slot),backup)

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
        expect(p.locator('#totalStars')).to_have_text('39')
        original=p.evaluate('localStorage.getItem("legendary-adventurers-v1")')
        expect(p.locator('#backMap')).to_have_text('Home');p.locator('#backMap').tap()
        expect(p.locator('#mapScreen')).to_be_visible();expect(p.locator('#chooseScreen')).not_to_be_visible()
        p.get_by_role('button',name='Choose a different adventure',exact=True).tap()
        expect(p.locator('#campaignGrid button')).to_have_count(40)
        expect(p.locator('[data-adventure-id="1"] .world-status')).to_have_text('✅')
        expect(p.locator('#adventureSummary')).to_contain_text('7 of 40 completed')
        p.locator('[data-adventure-id="39"]').tap()
        expect(p.locator('#reasoningStory,#reasoningProgress')).to_have_count(0);expect(p.locator('#reasoningMilestones')).to_contain_text('challenges complete')
        p.locator('#bonusHint').tap();p.locator('#bonusHint').tap();self.solve('crystal-reactor');p.locator('#bonusCheck').tap()
        expect(p.locator('#completionScreen')).not_to_be_visible();expect(p.locator('#bonusContinue')).to_be_visible()
        before=json.loads(original);after=json.loads(p.evaluate('localStorage.getItem("legendary-adventurers-v1")'))
        for key,value in before['ledger'].items():self.assertEqual(after['ledger'][key],value)
        self.assertEqual(after['positions']['8'],6)
        expect(p.locator('#totalStars')).to_have_text('40')
        p.goto(self.base+'#adventure-8')
        expect(p.locator('#sceneTitle')).to_have_text('The Phoenix gate')
        expect(p.locator('#hintArea p')).to_have_count(2)
        expect(p.locator('#totalStars')).to_have_text('40')
    def test_completion_next_and_choose_follow_the_mixed_catalog(self):
        p=self.page;p.goto(self.base+'#adventure-19')
        p.locator('#bonusHint').tap();p.locator('#bonusHint').tap();self.solve('rune-floor');p.locator('#bonusCheck').tap()
        expect(p.locator('#completionScreen')).not_to_be_visible()
        expect(p.locator('#bonusFeedback')).to_contain_text('fountain’s labels')
        p.reload();expect(p.locator('#bonusWidget')).to_be_visible()
        p.locator('#bonusContinue').tap();self.solve_followup();self.solve_followup()
        expect(p.locator('#completionTitle')).to_have_text('Adventure complete!')
        expect(p.locator('#completionNextTitle')).to_contain_text('The Ghost Post Office')
        p.locator('#completionNext').tap()
        expect(p.locator('#bonusTitle')).to_contain_text('The Ghost Post Office')
        expect(p.locator('#bonusRoom')).to_be_visible()
        p.goto(self.base+'#adventure-19');p.locator('#completionChoose').tap()
        expect(p.locator('#campaignGrid button')).to_have_count(40)
        p.goto(self.base+'#adventure-42')
        p.locator('#bonusHint').tap();p.locator('#bonusHint').tap();self.solve('kingdom-split');p.locator('#bonusCheck').tap()
        p.locator('#bonusContinue').tap();self.solve_followup();self.solve_followup()
        expect(p.locator('#completionNext')).to_be_visible()
        p.locator('#completionChoose').tap()
        expect(p.locator('#chooseScreen')).to_be_visible()
    def add_profile(self,name):
        p=self.page;p.locator('#profileButton').tap();p.locator('#profileAdd').tap()
        p.locator('#profileName').fill(name);p.locator('#profileForm button[type="submit"]').tap()
        expect(p.locator('#profileButton')).to_contain_text(name)
    def switch_profile(self,ident):
        p=self.page;p.locator('#profileButton').tap();p.locator(f'[data-profile-id="{ident}"]').tap()
        expect(p.locator('#profilesDialog')).not_to_be_visible()
        p.wait_for_load_state('load')
    def test_three_profiles_keep_separate_boards_stars_and_reset_only_the_selected_profile(self):
        p=self.page;p.goto(self.base+'#home')
        p.evaluate('localStorage.setItem("legendary-adventurers-v1",JSON.stringify(AdventureEngine.importHistory()))')
        p.reload();expect(p.locator('#totalStars')).to_have_text('39')
        p.locator('#profileButton').tap();p.locator('#profileRename').tap();p.locator('#profileName').fill('Avery');p.locator('#profileForm button[type="submit"]').tap()
        expect(p.locator('#profileButton')).to_contain_text('Avery');p.locator('#profileClose').tap()
        self.add_profile('Mia');expect(p.locator('#totalStars')).to_have_text('0')
        p.evaluate("location.hash='#adventure-19'");p.locator('[data-action="cell-0"]').tap();p.locator('#bonusHint').tap()
        self.switch_profile('p1');expect(p.locator('#profileButton')).to_contain_text('Avery');expect(p.locator('#totalStars')).to_have_text('39')
        self.switch_profile('p2');expect(p.locator('#profileButton')).to_contain_text('Mia');p.evaluate("location.hash='#adventure-19'")
        expect(p.locator('[data-action="cell-0"]')).to_have_attribute('aria-pressed','true');expect(p.locator('#bonusHints p')).to_have_count(1)
        p.locator('#bonusReset').tap();self.solve('rune-floor');p.locator('#bonusCheck').tap();expect(p.locator('#totalStars')).to_have_text('1')
        self.add_profile('Leo');expect(p.locator('#totalStars')).to_have_text('0')
        p.locator('#profileButton').tap();expect(p.locator('#profileList button')).to_have_count(3);expect(p.locator('#profileAdd')).to_be_disabled();p.locator('#profileClose').tap()
        self.switch_profile('p2');expect(p.locator('#totalStars')).to_have_text('1')
        p.locator('#resetAll').evaluate('(el)=>el.closest("details").open=true');p.locator('#resetAll').tap()
        expect(p.locator('#confirmText')).to_contain_text('Mia');p.locator('#confirmAction').tap();expect(p.locator('#totalStars')).to_have_text('0')
        self.switch_profile('p1');expect(p.locator('#totalStars')).to_have_text('39')
    def test_another_tab_switching_profiles_does_not_mix_current_tab_progress(self):
        p=self.page;p.goto(self.base+'#home');self.add_profile('Mia')
        other=self.context.new_page();other.on('pageerror',lambda error:self.errors.append(str(error)))
        other.goto(self.base+'#home');other.locator('#profileButton').tap();other.locator('[data-profile-id="p1"]').tap()
        expect(other.locator('#profileButton')).to_contain_text('Player 1');expect(p.locator('#profileButton')).to_contain_text('Mia')
        p.evaluate("location.hash='#adventure-19'");self.solve('rune-floor');p.locator('#bonusCheck').tap();expect(p.locator('#totalStars')).to_have_text('1')
        other.reload();expect(other.locator('#totalStars')).to_have_text('0')
        other.locator('#profileButton').tap();other.locator('[data-profile-id="p2"]').tap()
        expect(other.locator('#profileButton')).to_contain_text('Mia');expect(other.locator('#totalStars')).to_have_text('1')
    def test_unreadable_saved_progress_is_not_overwritten_by_navigation_or_a_new_completion(self):
        p=self.page;p.goto(self.base+'#home')
        raw='{unreadable original save'
        p.evaluate('(raw)=>localStorage.setItem("legendary-adventurers-v1",raw)',raw)
        p.reload();expect(p.locator('#storageNotice')).to_contain_text('kept unchanged')
        p.evaluate("location.hash='#adventure-19'");self.solve('rune-floor');p.locator('#bonusCheck').tap()
        expect(p.locator('#completionScreen')).not_to_be_visible();expect(p.locator('#bonusContinue')).to_be_visible()
        self.assertEqual(p.evaluate('localStorage.getItem("legendary-adventurers-v1")'),raw)
        p.reload();self.assertEqual(p.evaluate('localStorage.getItem("legendary-adventurers-v1")'),raw)

    def test_save_check_reads_existing_progress_without_any_storage_writes(self):
        p=self.page;p.goto(self.base+'save-check.html')
        expect(p.locator('#saveSummary')).to_contain_text('No Player 1 save')
        raw=p.evaluate('JSON.stringify(AdventureEngine.importHistory())')
        p.evaluate('(raw)=>localStorage.setItem("legendary-adventurers-v1",raw)',raw)
        self.context.add_init_script("for(const method of ['setItem','removeItem','clear'])Storage.prototype[method]=function(){throw Error('Save check attempted a storage write')}")
        p.reload();expect(p.locator('#saveSummary')).to_contain_text('39 stars and 7 completed adventures')
        report=json.loads(p.locator('#saveReport').input_value())
        self.assertEqual(report['profiles'][0]['main']['positions']['8'],6)
        p.locator('#refreshReport').tap();p.locator('#copyReport').tap()
        expect(p.locator('#copyStatus')).to_contain_text('report',ignore_case=True)
        self.assertEqual(p.evaluate('localStorage.getItem("legendary-adventurers-v1")'),raw)
        self.assertIsNone(p.evaluate('localStorage.getItem("legendary-adventurers-profiles-v1")'))

    def test_old_domain_recovery_copies_only_player_one_after_a_preview(self):
        from urllib.parse import urlparse
        game=ROOT/'games/legendary-adventurers'
        self.context.route('https://euv921.github.io/**',lambda route:route.fulfill(path=game/'old-domain-recovery.html',content_type='text/html'))
        def destination(route):
            target=ROOT/urlparse(route.request.url).path.lstrip('/')
            route.fulfill(path=target)
        self.context.route('https://tinygamepals.github.io/**',destination)
        p=self.page;p.goto('https://tinygamepals.github.io/games/legendary-adventurers/recover.html')
        raw=p.evaluate('JSON.stringify(AdventureEngine.importHistory())')
        p.evaluate("localStorage.setItem('legendary-adventurers-v1:profile:p2','OTHER PROFILE')")
        p.goto('https://euv921.github.io/EUVDBD/recovery.html')
        p.evaluate('(raw)=>localStorage.setItem("legendary-adventurers-v1",raw)',raw)
        self.context.add_init_script("if(location.origin==='https://euv921.github.io')for(const method of ['setItem','removeItem','clear'])Storage.prototype[method]=function(){throw Error('Old-domain recovery must never write')}")
        p.reload()
        expect(p.locator('#oldSummary')).to_contain_text('7 recorded completed adventures')
        p.locator('#transferProgress').tap();expect(p.locator('#recoverySummary')).to_contain_text('39 stars and 7 completed adventures')
        self.assertEqual(p.evaluate('location.hash'),'')
        self.assertIsNone(p.evaluate('localStorage.getItem("legendary-adventurers-v1")'))
        p.locator('#restoreProgress').tap();expect(p.locator('#openRecoveredGame')).to_be_visible()
        self.assertEqual(p.evaluate('localStorage.getItem("legendary-adventurers-v1")'),raw)
        self.assertEqual(p.evaluate('localStorage.getItem("legendary-adventurers-v1:profile:p2")'),'OTHER PROFILE')
        p.goto('https://euv921.github.io/EUVDBD/recovery.html')
        self.assertEqual(p.evaluate('localStorage.getItem("legendary-adventurers-v1")'),raw)
        p.locator('#transferProgress').tap();expect(p.locator('#recoveryStatus')).to_contain_text('already saved here')

    def confirm_profile_import(self):
        # The native confirmation dialog fires close asynchronously; import reloads afterward.
        with self.page.expect_navigation(wait_until='load'):
            self.page.locator('#confirmAction').tap()

    def test_help_exports_imports_and_edits_only_the_selected_profile(self):
        p=self.page;p.goto(self.base+'#home')
        p.evaluate('localStorage.setItem("legendary-adventurers-v1",JSON.stringify(AdventureEngine.importHistory()))')
        p.reload();expect(p.locator('#exportProgress')).not_to_be_visible();p.get_by_text('Help',exact=True).tap()
        original=p.evaluate('localStorage.getItem("legendary-adventurers-v1")')
        p.locator('#exportProgress').tap()
        with p.expect_download() as info:p.locator('#profileFileConfirm').tap()
        saved=json.loads(Path(info.value.path()).read_text())
        self.assertEqual(saved['version'],2);self.assertEqual(saved['profiles'][0]['main']['positions']['8'],6)
        self.add_profile('Mia');expect(p.locator('#totalStars')).to_have_text('0');p.get_by_text('Help',exact=True).tap()
        def select_file(data,valid=True):
            with p.expect_file_chooser() as chooser:p.locator('#importProgress').tap()
            chooser.value.set_files({'name':'saved-progress.json','mimeType':'application/json','buffer':json.dumps(data).encode()})
            if valid:
                expect(p.locator('#profileFileDialog')).to_be_visible();p.locator('#file-target-0').select_option('p2');p.locator('#profileFileConfirm').tap()
        select_file(saved);expect(p.locator('#confirmText')).to_contain_text('Mia → Player 1')
        p.locator('#confirmDialog button[value="cancel"]').tap();p.locator('#profileFileCancel').tap();expect(p.locator('#totalStars')).to_have_text('0')
        select_file(saved);self.confirm_profile_import();expect(p.locator('#profileButton')).to_contain_text('Player 1');expect(p.locator('#totalStars')).to_have_text('39')
        self.assertEqual(p.evaluate('localStorage.getItem("legendary-adventurers-v1")'),original)
        p.get_by_text('Help',exact=True).tap();before=p.evaluate('localStorage.getItem("legendary-adventurers-v1:profile:p2")')
        select_file({'not':'a save'},False);expect(p.locator('#progressStatus')).to_contain_text('Choose a Legendary Adventurers progress export')
        self.assertEqual(p.evaluate('localStorage.getItem("legendary-adventurers-v1:profile:p2")'),before)
        p.locator('#editProgress').tap();p.locator('#editAdventure').select_option('19');p.locator('#markAllDone').tap();p.locator('#saveCompletion').tap()
        p.locator('#confirmDialog button[value="cancel"]').tap();expect(p.locator('#totalStars')).to_have_text('39')
        p.locator('#saveCompletion').tap();p.locator('#confirmAction').tap();expect(p.locator('#totalStars')).to_have_text('42')
        select_file(saved);p.keyboard.press('Escape');expect(p.locator('#confirmDialog')).not_to_be_visible();p.locator('#profileFileCancel').tap();expect(p.locator('#totalStars')).to_have_text('42')
        p.locator('#editProgress').tap();p.locator('#editAdventure').select_option('19');p.locator('#markAllNotDone').tap();p.locator('#saveCompletion').tap();p.locator('#confirmAction').tap()
        expect(p.locator('#totalStars')).to_have_text('39');p.reload();expect(p.locator('#totalStars')).to_have_text('39')
        p.get_by_text('Help',exact=True).tap();p.locator('#editProgress').tap();p.locator('#editAdventure').select_option('3')
        p.locator('[data-challenge-index="1"]').uncheck();p.locator('#saveCompletion').tap();p.locator('#confirmAction').tap();expect(p.locator('#totalStars')).to_have_text('38')
        p.reload();p.evaluate("location.hash='#adventure-3'");expect(p.locator('#campaignStars')).to_have_text('★ 5 / 6')
        self.assertEqual(p.evaluate('JSON.parse(localStorage.getItem("legendary-adventurers-v1:profile:p2")).positions[3]'),1)
        self.assertEqual(p.evaluate('localStorage.getItem("legendary-adventurers-v1")'),original)

    def test_multi_profile_file_selection_replaces_names_and_preserves_unselected_profiles(self):
        p=self.page;p.goto(self.base+'#home')
        source=p.evaluate("""()=>{let two=AdventureEngine.complete(AdventureEngine.fresh(),1,0,2),three=AdventureEngine.complete(two,1,1,2);three.positions[1]=2;const room=AdventureCatalog.rooms[0],board=BonusEngine.reduce(room,BonusEngine.session(room),{kind:'hint'}),threeRaw=JSON.stringify(three);localStorage.setItem('legendary-adventurers-v1',JSON.stringify(AdventureEngine.importHistory()));localStorage.setItem('legendary-adventurers-v1:profile:p2',JSON.stringify(two));localStorage.setItem('legendary-adventurers-bonus-v1:profile:p2',JSON.stringify({version:1,catalogVersion:2,entries:{[room.id]:board}}));localStorage.setItem('legendary-adventurers-v1:profile:p3',threeRaw);localStorage.setItem('legendary-adventurers-profiles-v1',JSON.stringify({version:1,active:'p1',profiles:[{id:'p1',name:'Alice'},{id:'p2',name:'Bob'},{id:'p3',name:'Cara'}]}));return{threeRaw};}""")
        p.reload();expect(p.get_by_text('Each player has their own adventure progress.',exact=True)).to_have_count(0)
        p.get_by_text('Help',exact=True).tap();p.locator('#exportProgress').tap();p.locator('[data-file-profile="p2"]').check()
        for width in [320,390,768]:
            p.set_viewport_size({'width':width,'height':844})
            self.assertTrue(p.locator('#profileFileDialog').evaluate('(el)=>el.scrollWidth<=el.clientWidth+1'))
        expect(p.locator('#fileSelectionCount')).to_have_text('2 profiles selected.')
        with p.expect_download() as info:p.locator('#profileFileConfirm').tap()
        saved=json.loads(Path(info.value.path()).read_text());self.assertEqual([x['id'] for x in saved['profiles']],['p1','p2']);self.assertEqual([x['name'] for x in saved['profiles']],['Alice','Bob']);self.assertEqual(saved['profiles'][1]['boards']['entries']['rune-floor']['hints'],1)
        p.evaluate("""()=>{localStorage.setItem('legendary-adventurers-v1',JSON.stringify(AdventureEngine.fresh()));localStorage.setItem('legendary-adventurers-v1:profile:p2',JSON.stringify(AdventureEngine.fresh()));localStorage.setItem('legendary-adventurers-bonus-v1:profile:p2',JSON.stringify({version:1,entries:{}}));localStorage.setItem('legendary-adventurers-profiles-v1',JSON.stringify({version:1,active:'p1',profiles:[{id:'p1',name:'Old Alice'},{id:'p2',name:'Old Bob'},{id:'p3',name:'Keep Cara'}]}));}""")
        p.reload();p.get_by_text('Help',exact=True).tap();two_before=p.evaluate('localStorage.getItem("legendary-adventurers-v1:profile:p2")')
        def open_file():
            with p.expect_file_chooser() as chooser:p.locator('#importProgress').tap()
            chooser.value.set_files({'name':'family-progress.json','mimeType':'application/json','buffer':json.dumps(saved).encode()})
            expect(p.locator('#profileFileDialog')).to_be_visible()
        open_file();p.locator('[data-file-profile="p2"]').uncheck();p.locator('#profileFileConfirm').tap()
        expect(p.locator('#confirmText')).to_contain_text('Old Alice → Alice');p.locator('#confirmDialog button[value="cancel"]').tap();p.locator('#profileFileCancel').tap();expect(p.locator('#profileButton')).to_contain_text('Old Alice')
        open_file();p.locator('[data-file-profile="p2"]').uncheck();p.locator('#profileFileConfirm').tap();self.confirm_profile_import();expect(p.locator('#profileButton')).to_contain_text('Alice');expect(p.locator('#totalStars')).to_have_text('39')
        self.assertEqual(p.evaluate('localStorage.getItem("legendary-adventurers-v1:profile:p2")'),two_before)
        self.assertEqual(p.evaluate('localStorage.getItem("legendary-adventurers-v1:profile:p3")'),source['threeRaw'])
        other=self.context.new_page();other.on('pageerror',lambda error:self.errors.append(str(error)));other.goto(self.base+'#home');other.locator('#profileButton').tap();other.locator('[data-profile-id="p2"]').tap();expect(other.locator('#profileButton')).to_contain_text('Old Bob');other.evaluate("location.hash='#adventure-1'")
        old_answer=other.evaluate("""()=>{const s=JSON.parse(localStorage.getItem('legendary-adventurers-v1:profile:p2')),c=AdventureCatalog.campaigns.find(c=>c.id===1);return AdventureGenerator.puzzle(s,c,0,s.difficulty).answer;}""")
        p.get_by_text('Help',exact=True).tap();open_file();p.locator('#file-target-1').select_option('p1');p.locator('#profileFileConfirm').tap();expect(p.locator('#profileFileError')).to_contain_text('different destination')
        p.locator('#file-target-1').select_option('p2');p.locator('#profileFileConfirm').tap();expect(p.locator('#confirmText')).to_contain_text('Old Bob → Bob');self.confirm_profile_import();expect(p.locator('#profileButton')).to_contain_text('Alice')
        self.assertEqual(p.evaluate('AdventureProfiles.list().map(p=>p.name)'),['Alice','Bob','Keep Cara'])
        self.assertEqual(p.evaluate('localStorage.getItem("legendary-adventurers-v1:profile:p3")'),source['threeRaw'])
        self.assertEqual(p.evaluate('JSON.parse(localStorage.getItem("legendary-adventurers-bonus-v1:profile:p2")).entries["rune-floor"].hints'),1)
        incoming=p.evaluate('localStorage.getItem("legendary-adventurers-v1:profile:p2")')
        other.locator('#answer').fill(str(old_answer));other.get_by_role('button',name='Check answer',exact=True).tap();expect(other.locator('#storageNotice')).to_contain_text('Reload')
        self.assertEqual(p.evaluate('localStorage.getItem("legendary-adventurers-v1:profile:p2")'),incoming)
        other.reload();other.locator('#profileButton').tap();other.locator('[data-profile-id="p2"]').tap();expect(other.locator('#profileButton')).to_contain_text('Bob');expect(other.locator('#totalStars')).to_have_text('1')

    def test_blue_crystal_requires_a_typed_number_without_multiple_choice_answers(self):
        p=self.page;p.goto(self.base+'#adventure-1')
        expect(p.locator('#answer')).to_be_visible();expect(p.locator('.number-choices')).to_have_count(0)
        expect(p.locator('#puzzleControls button')).to_have_count(1)
        answer=p.evaluate("""()=>{const s=JSON.parse(localStorage.getItem('legendary-adventurers-v1')),c=AdventureCatalog.campaigns.find(c=>c.id===1);return AdventureGenerator.puzzle(s,c,0,s.difficulty).answer;}""")
        p.locator('#answer').fill(str(answer));p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible()

    def test_solo_birthday_typed_and_card_answers_and_seeded_pose_choices(self):
        p=self.page;p.goto(self.base+'#home')
        p.evaluate("""()=>{let s=AdventureEngine.fresh();const c=AdventureCatalog.campaigns.find(c=>c.id===1);s.active=1;s.runs[1]='classic';for(let i=0;i<2;i++)s=AdventureEngine.complete(s,1,i,c.scenes[i].reward);s.positions[1]=2;localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}""")
        p.reload();p.evaluate("location.hash='#adventure-1'")
        expect(p.locator('#puzzleHeading')).to_have_text('YOUR CHALLENGE')
        p.locator('#birthdayMonth').select_option('9');p.locator('#birthdayNumber').fill('8')
        for ident in ['mia','leo','you']:p.locator(f'[data-person="{ident}"]').tap()
        p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
        expect(p.locator('.month-number-choices')).to_have_count(0);p.locator('#birthdayNumber').fill('9')
        p.get_by_role('button',name='Clear line',exact=True).tap()
        for ident in ['you','leo','mia']:p.locator(f'[data-person="{ident}"]').tap()
        p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button',name='Clear line',exact=True).tap()
        for ident in ['mia','leo','you']:p.locator(f'[data-person="{ident}"]').tap()
        expect(p.locator('#birthdayOrder')).to_have_count(0);expect(p.locator('.birthday-line')).to_contain_text('Mia — February → Leo — March → You — September')
        p.reload();expect(p.locator('#birthdayMonth')).to_have_value('9');expect(p.locator('#birthdayNumber')).to_have_value('9');expect(p.locator('#birthdayOrder')).to_have_count(0);expect(p.locator('.birthday-line')).to_contain_text('Mia — February → Leo — March → You — September')
        for width in [320,390,768]:
            p.set_viewport_size({'width':width,'height':844})
            self.assertTrue(p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'))
        p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#campaignStars')).to_have_text('★ 3 / 3');expect(p.locator('#next')).to_be_visible()
        p.evaluate("""()=>{let s=AdventureEngine.fresh();const c=AdventureCatalog.campaigns.find(c=>c.id===3),index=c.scenes.findIndex(s=>s.id==='unity');s.active=3;s.runs[3]={version:1,seed:'mobile-pose-seed'};for(let i=0;i<index;i++)s=AdventureEngine.complete(s,3,i,c.scenes[i].reward);s.positions[3]=index;localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}""")
        p.reload();p.evaluate("location.hash='#adventure-3'")
        expect(p.locator('.pose-illustration')).to_have_count(1)
        letter=p.locator('#puzzleControls h3').text_content().split(': ')[-1]
        p.reload();expect(p.locator('#puzzleControls h3')).to_contain_text(letter)
        expect(p.get_by_role('button',name='Hide my letter',exact=True)).to_have_count(0)
        p.get_by_role('button',name='My friend guessed the letter',exact=True).tap();expect(p.locator('#next')).to_be_visible()

    def test_expansion_credit_correction_preserves_one_star_and_resumes_question_two(self):
        p=self.page;p.goto(self.base+'#home')
        saved=p.evaluate("""()=>{let s=AdventureEngine.fresh();delete s.expandedProgressVersion;s.active=19;s.ledger={'19:0':3,'19:1':0,'19:2':0};s.completed=[19];s.positions[19]=3;s.runs[19]={version:1,seed:'existing-seed'};s.hints['19:0']=2;const source=JSON.stringify(s),other=JSON.stringify(AdventureEngine.importHistory());localStorage.setItem('legendary-adventurers-v1',source);localStorage.setItem('legendary-adventurers-v1:profile:p2',other);localStorage.setItem('legendary-adventurers-profiles-v1',JSON.stringify({version:1,active:'p1',profiles:[{id:'p1',name:'Player 1'},{id:'p2',name:'Mia'}]}));return {source,other};}""")
        p.reload();expect(p.locator('#totalStars')).to_have_text('1')
        backup=p.evaluate('localStorage.getItem("legendary-adventurers-expanded-progress-backup-v1:profile:p1")')
        self.assertEqual(json.loads(backup)['main'],saved['source'])
        p.evaluate("location.hash='#map'")
        card=p.locator('[data-adventure-id="19"]')
        expect(card.locator('.world-status')).to_have_text('In progress')
        expect(card.locator('.world-footer')).to_contain_text('1 / 3 stars')
        expect(card).not_to_have_class('world-card is-complete')
        card.tap();expect(p.locator('#sceneTitle')).to_have_text('The fountain’s labels')
        expect(p.locator('#completionScreen')).not_to_be_visible()
        p.reload();expect(p.locator('#sceneTitle')).to_have_text('The fountain’s labels')
        self.assertEqual(p.evaluate('localStorage.getItem("legendary-adventurers-expanded-progress-backup-v1:profile:p1")'),backup)
        self.solve_followup();expect(p.locator('#totalStars')).to_have_text('2')
        p.reload();expect(p.locator('#totalStars')).to_have_text('2')
        self.solve_followup();expect(p.locator('#totalStars')).to_have_text('3')
        expect(p.locator('#completionScreen')).to_be_visible()
        p.reload();expect(p.locator('#totalStars')).to_have_text('3')
        expect(p.locator('#completionScreen')).to_be_visible()
        self.assertEqual(p.evaluate('localStorage.getItem("legendary-adventurers-v1:profile:p2")'),saved['other'])

    def test_small_screen_folding_latin_and_trade_targets(self):
        p=self.page
        for width in [320,390,768]:
            p.set_viewport_size({'width':width,'height':844})
            for room in ['frost-fold','rune-security','goblin-market','tower-network','kingdom-split']:
                ident=19+list(ACTIONS).index(room)
                p.goto(self.base+'#adventure-'+str(ident))
                title=p.evaluate('(id)=>AdventureCatalog.campaigns.find(c=>c.id===id).title',ident)
                expect(p.locator('#bonusTitle')).to_have_text(title)
                expect(p.locator('#bonusWidget button').first).to_be_visible()
                self.assertFalse(p.evaluate('document.documentElement.scrollWidth > innerWidth + 1'))
                for dimensions in p.locator('#bonusWidget button').evaluate_all('(nodes)=>nodes.filter(n=>!n.disabled).map(n=>({w:n.getBoundingClientRect().width,h:n.getBoundingClientRect().height}))'):
                    self.assertGreaterEqual(dimensions['w'],43)
                    self.assertGreaterEqual(dimensions['h'],43)

    def test_number_memory_turns_repeat_loss_reload_and_retry(self):
        p=self.page;p.goto(self.base+'#home')
        p.evaluate("""()=>{let s=AdventureEngine.fresh();const c=AdventureCatalog.campaigns.find(c=>c.id===2);s.active=2;s.runs[2]={version:1,seed:'mobile-memory'};for(let i=0;i<3;i++)s=AdventureEngine.complete(s,2,i,c.scenes[i].reward);s.positions[2]=3;localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}""")
        p.reload();p.evaluate("location.hash='#adventure-2'")
        expect(p.locator('#memoryLatest')).to_contain_text('You start.')
        expect(p.locator('#puzzleControls input')).to_have_count(0);expect(p.locator('#helpControls')).not_to_be_visible()
        maximum=p.locator('[data-memory-number]').count();self.assertGreaterEqual(maximum,4);self.assertLessEqual(maximum,10)
        p.locator('[data-memory-number="1"]').tap();expect(p.locator('#memoryLatest')).to_have_text('You chose1')
        expect(p.locator('[data-memory-number="1"]')).to_be_disabled()
        p.reload();expect(p.locator('.memory-speaker')).to_have_text('Bella chose')
        expect(p.locator('[data-memory-number="1"]')).to_be_enabled();expect(p.locator('.memory-number')).to_have_count(1)
        p.locator('[data-memory-number="1"]').tap();expect(p.locator('.memory-status')).to_contain_text('You lost this attempt')
        expect(p.locator('#campaignStars')).to_have_text('★ 3 / 4');expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button',name='Try again',exact=True).tap()
        for _ in range(10):
            if p.locator('#next').is_visible():break
            expect(p.locator('[data-memory-number="1"]')).to_be_enabled()
            used=p.evaluate("JSON.parse(localStorage.getItem('legendary-adventurers-v1')).locals['2:3'].memoryNumbers")
            number=next(n for n in range(1,maximum+1) if n not in used)
            p.locator(f'[data-memory-number="{number}"]').tap()
            p.wait_for_function("()=>!document.getElementById('next').hidden || !document.querySelector('[data-memory-number=\"1\"]').disabled")
        expect(p.locator('#next')).to_be_visible();expect(p.locator('#campaignStars')).to_have_text('★ 4 / 4')
        for width in [320,390,768]:
            p.set_viewport_size({'width':width,'height':844});self.assertFalse(p.evaluate('document.documentElement.scrollWidth > innerWidth + 1'))

    def test_unified_reasoning_header_and_next_skips_completed_adventures(self):
        p=self.page;p.goto(self.base+'#adventure-21')
        expect(p.locator('.journey-title #bonusTier')).to_have_text('Adventurer')
        expect(p.locator('.journey-title #bonusTitle')).to_have_text('The Volcano Picnic')
        expect(p.locator('#reasoningStars')).to_have_text('★ 0 / 3')
        expect(p.locator('#reasoningMilestones')).to_have_text('0 / 3 challenges complete')
        expect(p.locator('#reasoningProgressBar')).to_be_visible();expect(p.locator('#reasoningStory,#reasoningProgress')).to_have_count(0)
        p.evaluate("""()=>{let s=AdventureEngine.fresh();const cs=AdventureCatalog.campaigns;for(const c of cs.slice(0,4)){c.scenes.forEach((scene,i)=>{s=AdventureEngine.complete(s,c.id,i,scene.reward);});s.completed.push(c.id);s.positions[c.id]=c.scenes.length;}const c=cs[4];s=AdventureEngine.complete(s,c.id,0,c.scenes[0].reward);localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}""")
        p.reload();p.evaluate("location.hash='#adventure-1'");expect(p.locator('#completionScreen')).to_be_visible()
        p.locator('#completionNext').tap()
        self.assertTrue(p.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('legendary-adventurers-v1'));return s.active===AdventureCatalog.campaigns[4].id&&s.positions[s.active]===1;})()"))

    def test_keepsakes_showing_words_again_clears_the_partial_answer(self):
        p=self.page;p.goto(self.base+'#home')
        p.evaluate("""()=>{let s=AdventureEngine.fresh();const c=AdventureCatalog.campaigns.find(c=>c.id===3);s.active=3;s.runs[3]='classic';s=AdventureEngine.complete(s,3,0,c.scenes[0].reward);s.positions[3]=1;localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}""")
        p.reload();p.evaluate("location.hash='#adventure-3'")
        expect(p.locator('#sceneTitle')).to_have_text('Oliver’s keepsakes')
        p.get_by_role('button',name='Hide and recall',exact=True).tap()
        p.locator('.sequence-pad').get_by_role('button',name='key',exact=True).tap()
        p.get_by_role('button',name='Show words again',exact=True).tap()
        expect(p.locator('.memory-items')).to_be_visible();expect(p.locator('.memory-items')).to_have_text('keymoonbookbellleafcupstarhat')
        expect(p.get_by_role('button',name='Check answer',exact=True)).to_have_count(0)
        expect(p.locator('#campaignStars')).to_have_text('★ 1 / 6')
        p.reload();expect(p.locator('.memory-items')).to_be_visible()
        p.get_by_role('button',name='Hide and recall',exact=True).tap();expect(p.locator('.card-answer')).to_have_text('Your answer will appear here.')
        for word in ['key','moon','book','bell','leaf','cup','star','hat']:p.locator('.sequence-pad').get_by_role('button',name=word,exact=True).tap()
        p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible();expect(p.locator('#campaignStars')).to_have_text('★ 2 / 6')

    def test_adventure_home_navigation_for_story_and_reasoning(self):
        p=self.page
        for adventure,nav in [(1,'.play-nav'),(21,'.bonus-nav')]:
            p.goto(self.base+'#adventure-'+str(adventure))
            control=p.locator(nav).get_by_role('button' if adventure==1 else 'link',name='Home',exact=True)
            expect(control).to_be_visible();expect(p.locator(nav).get_by_text('Back',exact=True)).to_have_count(0)
            control.tap();expect(p.locator('#mapScreen')).to_be_visible();expect(p.locator('#chooseScreen')).not_to_be_visible()
            expect(p).to_have_url(self.base+'#home');expect(p.locator('#continueArea')).to_be_visible()

    def test_royal_pantry_has_unique_word_clues_and_saved_typed_answer(self):
        p=self.page;data=self.open_checkpoint(5,1)
        expect(p.locator('#sceneTitle')).to_have_text('The royal pantry');expect(p.locator('#chapterLabel')).to_have_text('Adventurer')
        expect(p.locator('.memory-items')).to_have_count(0);expect(p.locator('.word-clues article')).to_have_count(len(data['clues']))
        expect(p.locator('.word-clues article').first.locator('p')).to_have_count(2)
        expect(p.locator('.word-clues article').first.locator('p').nth(0)).to_contain_text('in the right spot')
        expect(p.locator('.word-clues article').first.locator('p').nth(1)).to_contain_text('in a different spot')
        p.locator('#wordAnswer').fill('xxx');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
        p.reload();expect(p.locator('#wordAnswer')).to_have_value('xxx')
        p.locator('#wordAnswer').fill(data['answer'].upper());p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible();expect(p.locator('#campaignStars')).to_have_text('★ 2 / 4')

    def test_mixed_up_diary_clues_are_alphabetical_and_child_sorts_cards(self):
        p=self.page;p.goto(self.base+'#home')
        p.evaluate("""()=>{let s=AdventureEngine.fresh();const c=AdventureCatalog.campaigns.find(c=>c.id===6);s.active=6;s.runs[6]='classic';for(let i=0;i<2;i++)s=AdventureEngine.complete(s,6,i,c.scenes[i].reward);s.positions[6]=2;localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}""")
        p.reload();p.evaluate("location.hash='#adventure-6'")
        expect(p.locator('#sceneTitle')).to_have_text('The mixed-up diary')
        expect(p.locator('#storyText')).to_have_text('A: go to sleep. B: wake up. C: visit the carnival. D: eat breakfast.')
        expect(p.locator('#puzzleControls input')).to_have_count(0)
        for letter in ['A','B','C','D']:p.locator('.sequence-pad').get_by_role('button',name=letter,exact=True).tap()
        p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
        for _ in range(4):p.get_by_role('button',name='Undo',exact=True).tap()
        for letter in ['B','D','C','A']:p.locator('.sequence-pad').get_by_role('button',name=letter,exact=True).tap()
        p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible()

    def test_number_recall_varies_by_tier_and_supports_review_reload_and_tap_answers(self):
        p=self.page;p.goto(self.base+'#home')
        for ident,index,count,minimum,maximum in [(9,1,3,1,9),(22,2,6,1,49),(13,1,6,1,49),(32,1,6,10,49),(17,1,6,10,49)]:
            p.evaluate("""({id,index})=>{let s=AdventureEngine.fresh();const c=AdventureCatalog.campaigns.find(c=>c.id===id);s.active=id;s.runs[id]={version:1,seed:'mobile-number-'+id};for(let i=0;i<index;i++)s=AdventureEngine.complete(s,id,i,c.scenes[i].reward);s.positions[id]=index;s.locals[id+':'+index]={hidden:true,cardTokens:['old','word']};localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}""",{'id':ident,'index':index})
            p.reload();p.evaluate('(id)=>{location.hash="#adventure-"+id}',ident)
            expect(p.locator('.memory-items')).to_be_visible();expect(p.locator('.memory-items span')).to_have_count(count)
            numbers=p.locator('.memory-items span').all_text_contents();self.assertEqual(len(set(numbers)),count)
            self.assertTrue(all(minimum<=int(n)<=maximum for n in numbers))
            if ident in [22,13]:
                self.assertEqual(sum(int(n)<10 for n in numbers),2);self.assertEqual(sum(int(n)>=10 for n in numbers),4)
            for width in [320,390,768]:
                p.set_viewport_size({'width':width,'height':844});self.assertFalse(p.evaluate('document.documentElement.scrollWidth > innerWidth + 1'))
            p.get_by_role('button',name='Hide and recall',exact=True).tap();expect(p.locator('.memory-items')).not_to_be_visible()
            expect(p.locator('#puzzleControls input')).to_have_count(0)
            p.locator('.sequence-pad').get_by_role('button',name=numbers[0],exact=True).tap()
            p.reload();expect(p.locator('.memory-items')).not_to_be_visible();expect(p.locator('.card-answer')).to_have_text(numbers[0])
            p.get_by_role('button',name='Show numbers again',exact=True).tap();expect(p.locator('.memory-items')).to_be_visible()
            self.assertEqual(p.locator('.memory-items span').all_text_contents(),numbers)
            p.get_by_role('button',name='Hide and recall',exact=True).tap();expect(p.locator('.card-answer')).to_have_text('Your answer will appear here.')
            for number in reversed(numbers):p.locator('.sequence-pad').get_by_role('button',name=number,exact=True).tap()
            p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
            p.get_by_role('button',name='Show numbers again',exact=True).tap();p.get_by_role('button',name='Hide and recall',exact=True).tap()
            for number in numbers:p.locator('.sequence-pad').get_by_role('button',name=number,exact=True).tap()
            p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible()
            before=p.locator('#campaignStars').text_content();p.reload();expect(p.locator('#campaignStars')).to_have_text(before)

    def open_checkpoint(self,ident,index):
        p=self.page;p.goto(self.base+'#home')
        p.evaluate("""({id,index})=>{let s=AdventureEngine.fresh();const c=AdventureCatalog.campaigns.find(c=>c.id===id);s.active=id;s.runs[id]={version:1,seed:'browser-variety-'+id};for(let i=0;i<index;i++)s=AdventureEngine.complete(s,id,i,c.scenes[i].reward);s.positions[id]=index;localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}""",{'id':ident,'index':index})
        p.reload();p.evaluate('(id)=>{location.hash="#adventure-"+id}',ident)
        title=p.evaluate('({id,index})=>AdventureCatalog.campaigns.find(c=>c.id===id).scenes[index].title',{'id':ident,'index':index})
        reasoning=p.evaluate('({id,index})=>AdventureCatalog.campaigns.find(c=>c.id===id).scenes[index].puzzle.type==="reasoning"',{'id':ident,'index':index})
        expect(p.locator('#bonusSceneTitle' if reasoning else '#sceneTitle')).to_have_text(title)
        return p.evaluate("""()=>{const s=JSON.parse(localStorage.getItem('legendary-adventurers-v1')),c=AdventureCatalog.campaigns.find(c=>c.id===s.active);return AdventureGenerator.puzzle(s,c,s.positions[c.id]||0,s.difficulty);}""")

    def test_date_sort_and_one_liar_replace_repeated_ordering_and_key_questions(self):
        p=self.page
        for ident,index in [(10,2),(23,2)]:
            data=self.open_checkpoint(ident,index)
            expect(p.locator('.date-format')).to_have_text('Month / Day / Year');expect(p.locator('[data-date-id]')).to_have_count(len(data['cards']))
            card=data['cards'][0];p.locator('[data-date-id="'+card['id']+'"]').tap();p.reload();expect(p.locator('.date-line')).to_contain_text(card['label'])
            p.get_by_role('button',name='Reset puzzle',exact=True).tap();self.solve_followup(advance=False);expect(p.locator('#next')).to_be_visible()
        for ident,index in [(13,3),(15,3),(16,2),(17,2)]:
            data=self.open_checkpoint(ident,index);expect(p.locator('.liar-claim')).to_have_count(len(data['people']))
            liar=p.evaluate('(p)=>VarietyPuzzles.liarSolutions(p)[0].liar',data);wrong=next(name for name in data['people'] if name!=liar)
            p.locator('[data-liar="'+wrong+'"]').tap();expect(p.locator('#next')).not_to_be_visible()
            p.locator('[data-liar="'+liar+'"]').tap();expect(p.locator('#next')).to_be_visible()

    def test_scored_paths_have_blockers_undo_persistent_points_and_accept_an_optimal_route(self):
        p=self.page
        p.goto(self.base+'#adventure-21')
        for width in [320,390,768]:
            p.set_viewport_size({'width':width,'height':844})
            down=p.locator('[data-action=down]').bounding_box();right=p.locator('[data-action=right]').bounding_box()
            self.assertLess(down['x'],right['x']);self.assertAlmostEqual(down['y'],right['y'],delta=1)
        p.locator('[data-action=down]').tap();p.reload()
        self.assertEqual(p.evaluate("JSON.parse(localStorage.getItem('legendary-adventurers-bonus-v1')).entries['lava-crossing'].state.path.at(-1)"),[0,1])
        for ident,index in [(21,1),(7,2),(16,1),(31,1),(34,1)]:
            data=self.open_checkpoint(ident,index);expect(p.locator('.path-water').first).to_be_disabled();expect(p.locator('.path-directions button')).to_have_text(['Down ↓','Right →'])
            best=p.evaluate('(p)=>VarietyPuzzles.pathOptimum(p).route',data)
            p.locator(f'[data-path-cell="{best[1]}"]').tap();points=p.locator('.path-points').text_content();p.reload();expect(p.locator('.path-points')).to_have_text(points)
            p.get_by_role('button',name='Undo',exact=True).tap();expect(p.locator('.path-points')).to_have_text('Points: 0')
            for width in [320,390,768]:
                p.set_viewport_size({'width':width,'height':844});self.assertFalse(p.evaluate('document.documentElement.scrollWidth > innerWidth + 1'))
            down=p.get_by_role('button',name='Down ↓',exact=True).bounding_box();right=p.get_by_role('button',name='Right →',exact=True).bounding_box();self.assertLess(down['x'],right['x']);self.assertAlmostEqual(down['y'],right['y'],delta=1)
            self.solve_followup(advance=False);expect(p.locator('#next')).to_be_visible()

    def test_letter_poses_show_picture_and_balance_poses_have_a_ten_second_timer(self):
        p=self.page;data=self.open_checkpoint(3,4)
        expect(p.locator('.pose-illustration')).to_be_visible();expect(p.locator('#puzzleControls h3')).to_have_text('Your letter: '+data['letter'])
        expect(p.get_by_role('button',name='Play solo',exact=True)).to_have_count(0);expect(p.locator('#charadeGuess')).to_have_count(0)
        p.get_by_role('button',name='My friend guessed the letter',exact=True).tap();expect(p.locator('#next')).to_be_visible()
        self.open_checkpoint(7,6);p.get_by_role('button',name='My friend guessed the letter',exact=True).tap();expect(p.locator('#next')).to_be_visible()
        p.clock.install()
        for ident,index in [(13,4),(15,4),(8,5)]:
            self.open_checkpoint(ident,index);expect(p.locator('.pose-illustration')).to_be_visible();expect(p.get_by_role('button',name='I held the pose',exact=True)).to_be_disabled()
            p.get_by_role('button',name='Seated pose',exact=True).tap();expect(p.locator('.pose-illustration')).to_have_attribute('aria-label',__import__('re').compile('Seated'))
            p.get_by_role('button',name='Start 10 seconds',exact=True).tap();p.clock.fast_forward(9000);expect(p.get_by_role('button',name='I held the pose',exact=True)).to_be_disabled()
            p.clock.fast_forward(1000);expect(p.get_by_role('button',name='I held the pose',exact=True)).to_be_enabled()
            p.get_by_role('button',name='I held the pose',exact=True).tap();expect(p.locator('#next')).to_be_visible()

    def test_profile_delete_confirms_name_preserves_others_and_reuses_the_slot(self):
        p=self.page;p.goto(self.base+'#home');self.add_profile('Keep Mia');self.add_profile('Keep Leo');self.switch_profile('p1')
        before=p.evaluate("[localStorage.getItem('legendary-adventurers-v1:profile:p2'),localStorage.getItem('legendary-adventurers-v1:profile:p3')]")
        p.locator('#profileButton').tap();p.locator('#profileDelete').tap();expect(p.locator('#profileDeleteTitle')).to_have_text('Delete Player 1?')
        p.locator('#profileDeleteCancel').tap();expect(p.locator('#profilePicker')).to_be_visible();p.locator('#profileDelete').tap()
        with p.expect_navigation(wait_until='load'):p.locator('#profileDeleteConfirmButton').tap()
        expect(p.locator('#profileButton')).to_contain_text('Keep Mia');self.assertEqual(p.evaluate("[localStorage.getItem('legendary-adventurers-v1:profile:p2'),localStorage.getItem('legendary-adventurers-v1:profile:p3')]"),before)
        p.locator('#profileButton').tap();expect(p.locator('#profileList button')).to_have_count(2);expect(p.locator('#profileAdd')).to_be_enabled();p.locator('#profileClose').tap()
        self.add_profile('Fresh dragon');expect(p.locator('#totalStars')).to_have_text('0');expect(p.locator('#profileButton')).to_contain_text('Fresh dragon')

    def test_profile_delete_blocks_an_old_tab_and_last_profile_starts_blank(self):
        p=self.page;p.goto(self.base+'#home');old=self.context.new_page();old.goto(self.base+'#adventure-1')
        answer=old.evaluate("""()=>{const s=JSON.parse(localStorage.getItem('legendary-adventurers-v1')),c=AdventureCatalog.campaigns.find(c=>c.id===1);return AdventureGenerator.puzzle(s,c,0,s.difficulty).answer;}""")
        p.locator('#profileButton').tap();p.locator('#profileDelete').tap();expect(p.locator('#profileDeleteText')).to_contain_text('A new blank Player 1 profile will be created.')
        with p.expect_navigation(wait_until='load'):p.locator('#profileDeleteConfirmButton').tap()
        expect(p.locator('#totalStars')).to_have_text('0');before=p.evaluate("localStorage.getItem('legendary-adventurers-v1')")
        old.locator('#answer').fill(str(answer));old.get_by_role('button',name='Check answer',exact=True).tap();expect(old.locator('#storageNotice')).to_contain_text('Reload')
        self.assertEqual(p.evaluate("localStorage.getItem('legendary-adventurers-v1')"),before);old.close()
        p.locator('#profileButton').tap();expect(p.locator('#profileList button')).to_have_count(1)

    def test_large_tilings_and_overlapping_layers_are_touchable_and_persistent(self):
        p=self.page
        for ident,index in [(7,3),(38,2),(40,2),(33,2),(18,1)]:
            data=self.open_checkpoint(ident,index);self.assertGreaterEqual(data['width']*data['height'],20)
            expect(p.locator('[data-fit-piece]')).to_have_count(len(data['pieces']))
            p.locator('[data-fit-cell="0"]').tap();p.reload();expect(p.locator('[data-fit-cell="0"]')).not_to_have_text('·')
            p.get_by_role('button',name='Undo',exact=True).tap();expect(p.locator('[data-fit-cell="0"]')).to_have_text('·')
            p.locator('[data-fit-cell="0"]').tap();p.get_by_role('button',name='Reset puzzle',exact=True).tap()
            for width in [320,390,768]:
                p.set_viewport_size({'width':width,'height':844});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
            self.solve_followup(advance=False);expect(p.locator('#next')).to_be_visible();stars=p.locator('#campaignStars').text_content();p.reload();expect(p.locator('#campaignStars')).to_have_text(stars)
        for ident,index in [(23,1),(15,1),(32,2),(34,2)]:
            data=self.open_checkpoint(ident,index);expect(p.locator('.memory-items')).to_have_count(0)
            order=p.evaluate('(p)=>LayerPuzzles.solve(p)',data)
            picture=p.locator('.reasoning-picture').evaluate('(el)=>el.outerHTML')
            for letter in reversed(order):p.locator('[data-layer-id="'+letter+'"]').tap()
            self.assertEqual(p.locator('.reasoning-picture').evaluate('(el)=>el.outerHTML'),picture)
            p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
            p.reload();self.assertEqual(p.locator('.reasoning-picture').evaluate('(el)=>el.outerHTML'),picture)
            p.get_by_role('button',name='Reset puzzle',exact=True).tap()
            p.locator('[data-layer-id="'+order[0]+'"]').tap();p.reload();expect(p.locator('[data-layer-id="'+order[0]+'"]').first).to_be_disabled()
            self.assertEqual(p.locator('.reasoning-picture').evaluate('(el)=>el.outerHTML'),picture)
            p.get_by_role('button',name='Undo',exact=True).tap();p.get_by_role('button',name='Reset puzzle',exact=True).tap()
            self.solve_followup(advance=False);expect(p.locator('#next')).to_be_visible()

    def test_tower_side_photos_cover_all_four_directions_and_recipe_does_not_reveal_answer(self):
        p=self.page
        for ident,index,direction in [(28,1,'front'),(39,1,'right'),(37,1,'left'),(31,2,'back')]:
            data=self.open_checkpoint(ident,index);self.assertEqual(data['direction'],direction)
            expect(p.locator('#puzzlePrompt')).to_contain_text('Look from the '+direction)
            p.locator('[data-view-cell="0"]').tap();p.reload();expect(p.locator('[data-view-cell="0"]')).to_have_attribute('aria-pressed','true')
            p.get_by_role('button',name='Undo',exact=True).tap();expect(p.locator('[data-view-cell="0"]')).to_have_attribute('aria-pressed','false')
            p.locator('[data-view-cell="0"]').tap();p.get_by_role('button',name='Reset puzzle',exact=True).tap();self.solve_followup(advance=False)
            expect(p.locator('#next')).to_be_visible()
        data=self.open_checkpoint(5,2);expect(p.locator('#puzzlePrompt')).not_to_contain_text('The bridge recipe says:')
        expect(p.locator('#puzzlePrompt')).to_contain_text('A recipe card says:');expect(p.locator('#puzzleControls input')).to_have_count(0)
        self.solve_followup(advance=False);expect(p.locator('#next')).to_be_visible()

    def test_feather_balance_uses_a_typed_answer_and_never_moves_before_checking(self):
        p=self.page;p.goto(self.base+'#adventure-26')
        expect(p.locator('#bonusTier')).to_have_text('Adventurer')
        expect(p.get_by_role('button',name='Add feather',exact=True)).to_have_count(0)
        expect(p.get_by_role('button',name='Remove feather',exact=True)).to_have_count(0)
        picture=p.locator('#bonusWidget svg').evaluate('(el)=>el.outerHTML')
        for answer in ['7','8','9','99']:
            p.locator('#featherAnswer').fill(answer)
            self.assertEqual(p.locator('#bonusWidget svg').evaluate('(el)=>el.outerHTML'),picture)
            expect(p.locator('#completionScreen')).not_to_be_visible()
        p.reload();expect(p.locator('#featherAnswer')).to_have_value('99')
        self.assertEqual(p.locator('#bonusWidget svg').evaluate('(el)=>el.outerHTML'),picture)
        p.locator('#bonusCheck').tap();expect(p.locator('#completionScreen')).not_to_be_visible()
        p.locator('#featherAnswer').fill('8');p.locator('#bonusUndo').tap();expect(p.locator('#featherAnswer')).to_have_value('99')
        p.locator('#bonusReset').tap();expect(p.locator('#featherAnswer')).to_have_value('')
        p.locator('#featherAnswer').fill('8');expect(p.locator('#totalStars')).to_have_text('0')
        p.locator('#featherAnswer').press('Enter');expect(p.locator('#completionScreen')).not_to_be_visible();p.locator('#bonusContinue').tap();expect(p.locator('#completionScreen')).to_be_visible();expect(p.locator('#totalStars')).to_have_text('1')

    def test_expert_bookshelf_uses_deduction_clues_and_preserves_typed_work(self):
        p=self.page;data=self.open_checkpoint(7,0)
        expect(p.locator('#chapterLabel')).to_have_text('Expert 🔥');expect(p.locator('.clues li')).to_have_count(5)
        expect(p.locator('#puzzlePrompt')).not_to_contain_text('Read the digits in order')
        p.locator('#answer').fill('0000');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
        p.reload();expect(p.locator('#answer')).to_have_value('0000')
        p.locator('#hint').tap();expect(p.locator('#answer')).to_have_value('0000')
        p.locator('#answer').fill(data['answer']);p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible()
        expect(p.locator('#campaignStars')).to_have_text('★ 1 / 7');p.reload();expect(p.locator('#campaignStars')).to_have_text('★ 1 / 7')

    def test_escape_room_clues_keep_pictures_fixed_and_entries_after_reload(self):
        p=self.page
        for ident,index,kind in [(12,1,'escape-digital'),(17,0,'escape-digital'),(40,1,'escape-cipher')]:
            data=self.open_checkpoint(ident,index);self.assertEqual(data['type'],kind)
            if kind=='escape-digital':
                picture=p.locator('.escape-display').evaluate('(el)=>el.outerHTML')
            else:expect(p.locator('.escape-card')).to_have_count(4)
            p.locator('#escapeAnswer').fill('1111');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
            p.reload();expect(p.locator('#escapeAnswer')).to_have_value('1111')
            if kind=='escape-digital':self.assertEqual(p.locator('.escape-display').evaluate('(el)=>el.outerHTML'),picture)
            self.solve_followup(advance=False);expect(p.locator('#next')).to_be_visible()
        data=self.open_checkpoint(27,1);shelf=p.locator('.escape-shoe-shelf').evaluate('(el)=>el.outerHTML')
        expect(p.locator('#puzzleControls input')).to_have_count(0);expect(p.locator('.escape-shoe-card')).to_have_count(len(data['shoes']))
        expect(p.locator('.shoe-lock-slot')).to_have_count(len(data['shoes']))
        expect(p.locator('#puzzlePrompt')).not_to_contain_text('smallest');p.get_by_role('button',name='↑ Up',exact=True).tap();p.reload()
        expect(p.locator('.shoe-lock-slot').first).to_have_attribute('aria-label','Lock position 1: up')
        self.assertEqual(p.locator('.escape-shoe-shelf').evaluate('(el)=>el.outerHTML'),shelf)
        p.get_by_role('button',name='Undo',exact=True).tap();expect(p.locator('.shoe-lock-slot').first).to_have_attribute('aria-label','Lock position 1: empty')
        for _ in data['shoes']:p.get_by_role('button',name='↑ Up',exact=True).tap()
        p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button',name='Clear code',exact=True).tap()
        for width in [320,390,768]:
            p.set_viewport_size({'width':width,'height':844});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        self.solve_followup(advance=False);expect(p.locator('#next')).to_be_visible()
        self.assertEqual(p.locator('.escape-shoe-shelf').evaluate('(el)=>el.outerHTML'),shelf)

    def test_cupcake_scale_requires_legal_weighings_and_a_proven_answer(self):
        p=self.page;data=self.open_checkpoint(7,1)
        expect(p.locator('[data-scale-box]')).to_have_count(12)
        p.locator('#heavyBoxAnswer').fill(str(data['heavy']));p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
        p.locator('[data-scale-box="1"]').tap();expect(p.get_by_role('button',name='Weigh boxes',exact=True)).to_be_disabled()
        p.get_by_role('button',name='Right pan',exact=True).tap();p.locator('[data-scale-box="2"]').tap();p.get_by_role('button',name='Weigh boxes',exact=True).tap()
        p.locator('#heavyBoxAnswer').fill('7');p.get_by_role('button',name='Clear pans',exact=True).tap()
        expect(p.locator('.scale-history li')).to_have_count(0);expect(p.locator('.scale-count')).to_have_text('Weighings used: 0 / 3');expect(p.locator('#heavyBoxAnswer')).to_have_value('')
        expect(p.get_by_role('button',name='Left pan',exact=True)).to_have_attribute('aria-pressed','true');expect(p.locator('.scale-box-left,.scale-box-right')).to_have_count(0)
        p.reload();expect(p.get_by_role('button',name='Left pan',exact=True)).to_have_attribute('aria-pressed','true');expect(p.locator('.scale-history li')).to_have_count(0)
        possible=list(range(1,13))
        while len(possible)>1:
            count=(len(possible)+2)//3;left=possible[:count];right=possible[count:2*count]
            placed=p.locator('.scale-box-left,.scale-box-right').evaluate_all('(els)=>els.map(el=>el.dataset.scaleBox)')
            p.get_by_role('button',name='Put aside',exact=True).tap()
            for number in placed:p.locator(f'[data-scale-box="{number}"]').tap()
            p.get_by_role('button',name='Left pan',exact=True).tap()
            for number in left:p.locator(f'[data-scale-box="{number}"]').tap()
            p.get_by_role('button',name='Right pan',exact=True).tap()
            for number in right:p.locator(f'[data-scale-box="{number}"]').tap()
            p.get_by_role('button',name='Weigh boxes',exact=True).tap()
            result='left' if data['heavy'] in left else 'right' if data['heavy'] in right else 'even'
            possible=left if result=='left' else right if result=='right' else [n for n in possible if n not in left+right]
            p.reload();expect(p.locator('.scale-history li')).to_have_count(1 if len(possible)==4 else 2 if len(possible)==2 else 3)
        expect(p.locator('.scale-count')).to_have_text('Weighings used: 3 / 3');expect(p.get_by_role('button',name='Weigh boxes',exact=True)).to_be_disabled()
        p.locator('#heavyBoxAnswer').fill(str(possible[0]));p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible()
        before=p.locator('#campaignStars').text_content();p.reload();expect(p.locator('#campaignStars')).to_have_text(before)

    def test_costume_basket_is_a_visible_punched_tag_decoder_not_recall(self):
        p=self.page;data=self.open_checkpoint(27,2)
        self.assertEqual(data['type'],'escape-punch');expect(p.locator('#sceneTitle')).to_have_text('The costume basket')
        expect(p.locator('.memory-items,.sequence-pad')).to_have_count(0);expect(p.get_by_role('button',name='Hide and recall',exact=True)).to_have_count(0)
        expect(p.locator('.punch-tag')).to_have_count(4);expect(p.locator('.punch-values strong')).to_have_count(3)
        picture=p.locator('.punch-tags').evaluate('(el)=>el.outerHTML')
        p.locator('#escapeAnswer').fill('9999');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
        p.reload();expect(p.locator('#escapeAnswer')).to_have_value('9999');self.assertEqual(p.locator('.punch-tags').evaluate('(el)=>el.outerHTML'),picture)
        p.locator('#hint').tap();expect(p.locator('#escapeAnswer')).to_have_value('9999')
        for width in [320,390,768]:
            p.set_viewport_size({'width':width,'height':844});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        answer=p.evaluate('(p)=>EscapePuzzles.punchAnswer(p)',data);p.locator('#escapeAnswer').fill(answer);p.get_by_role('button',name='Check answer',exact=True).tap()
        expect(p.locator('#next')).to_be_visible();before=p.locator('#campaignStars').text_content();p.reload();expect(p.locator('#campaignStars')).to_have_text(before)

    def test_later_exchange_questions_use_only_a_typed_numeric_answer(self):
        p=self.page
        for ident,index in [(15,0),(42,2)]:
            data=self.open_checkpoint(ident,index);self.assertEqual(data['type'],'number');self.assertIn('exchange',data)
            expect(p.locator('#answer')).to_have_attribute('inputmode','numeric');expect(p.locator('.bonus-trades')).to_have_count(0)
            p.locator('#answer').fill(str(data['answer']+1));p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
            p.reload();expect(p.locator('#answer')).to_have_value(str(data['answer']+1))
            p.locator('#hint').tap();expect(p.locator('#answer')).to_have_value(str(data['answer']+1))
            p.locator('#answer').fill(str(data['answer']));p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible()
            before=p.locator('#campaignStars').text_content();p.reload();expect(p.locator('#campaignStars')).to_have_text(before)

    def test_quality_review_reasoning_puzzles_keep_visible_clues_and_saved_progress(self):
        p=self.page
        targets=[(6,0),(7,4),(8,8),(13,0),(14,1),(14,2),(15,2),(16,0),(17,3),(42,1)]
        for ident,index in targets:
            data=self.open_checkpoint(ident,index)
            if (ident,index) in [(14,2),(16,3),(42,1)]:
                expect(p.locator('.memory-items,.sequence-pad')).to_have_count(0)
            if data.get('factClues'):expect(p.locator('.reasoning-facts li')).to_have_count(len(data['factClues']))
            if data.get('clueTable'):
                expect(p.locator('.reasoning-table tbody tr')).to_have_count(len(data['clueTable']['rows']))
                for width in [320,390,768]:
                    p.set_viewport_size({'width':width,'height':844});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
            if data['type']=='escape-wheel':
                picture=p.locator('.escape-wheel').evaluate('(el)=>el.outerHTML');p.locator('#escapeAnswer').fill('999');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
                p.reload();expect(p.locator('#escapeAnswer')).to_have_value('999');self.assertEqual(p.locator('.escape-wheel').evaluate('(el)=>el.outerHTML'),picture)
            elif data['type']=='choice':
                wrong=next(name for name in data['options'] if name not in data['answers']);p.locator('#puzzleControls').get_by_role('button',name=wrong,exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
            else:
                wrong='9'*len(data['answer']) if data['type']=='code' else '9999'
                p.locator('#answer').fill(wrong);p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
                p.reload();expect(p.locator('#answer')).to_have_value(wrong)
            if data['type']=='choice':p.locator('#puzzleControls').get_by_role('button',name=data['answers'][0],exact=True).tap()
            else:self.solve_followup(advance=False)
            expect(p.locator('#next')).to_be_visible();stars=p.locator('#campaignStars').text_content();p.reload();expect(p.locator('#campaignStars')).to_have_text(stars)

    def test_expert_window_has_six_givens_and_a_valid_unique_completion(self):
        p=self.page;p.goto(self.base+'#adventure-40')
        expect(p.locator('#bonusWidget .bonus-cell:disabled')).to_have_count(6)
        expect(p.locator('#bonusTier')).to_have_text('Expert 🔥')
        self.solve('rune-security');p.locator('#bonusCheck').tap();expect(p.locator('#completionScreen')).not_to_be_visible();expect(p.locator('#bonusContinue')).to_be_visible()

    def test_review_read_aloud_includes_visible_equations_tables_and_wheel_clues(self):
        p=self.page;p.add_init_script("window.SpeechSynthesisUtterance=function(text){this.text=text};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.capturedReviewSpeech=u.text}}});")
        for ident,index,expected in [(14,2,'Flour plus flour equals'),(42,1,'Code order:'),(6,0,'Turns:')]:
            self.open_checkpoint(ident,index);p.locator('#readAloud').tap()
            self.assertIn(expected,p.evaluate('window.capturedReviewSpeech'))

    def test_fun_first_replacements_on_tablet_touch_keep_complete_submissions_and_progress(self):
        p=self.page;p.set_viewport_size({'width':768,'height':1024});p.clock.install()
        for ident,index in [(3,0),(14,3),(16,3),(37,2),(8,7)]:
            data=self.open_checkpoint(ident,index)
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
            if data['type']=='escape-digital':
                expect(p.locator('.escape-display')).to_have_count(2)
                pictures=p.locator('.escape-display').evaluate_all('(els)=>els.map(el=>el.outerHTML)')
                p.locator('#escapeAnswer').fill(data['answer']);expect(p.locator('#next')).not_to_be_visible()
                p.reload();expect(p.locator('#escapeAnswer')).to_have_value(data['answer'])
                self.assertEqual(pictures,p.locator('.escape-display').evaluate_all('(els)=>els.map(el=>el.outerHTML)'))
            elif data['type']=='sequence':
                for width in [320,390,768]:
                    p.set_viewport_size({'width':width,'height':1024})
                    ys=p.locator('.icing-piece').evaluate_all('(els)=>els.map(el=>el.getBoundingClientRect().y)')
                    self.assertEqual(len(ys),5);self.assertLess(max(ys)-min(ys),1)
                    self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
                for color in data['answer']:p.locator('.sequence-pad').get_by_role('button',name=color,exact=True).tap()
                expect(p.locator('#next')).not_to_be_visible();p.reload()
                expect(p.locator('.sequence-pad button')).to_have_count(4);expect(p.locator('.puzzle-button-group').get_by_role('button',name='Undo',exact=True)).to_have_count(1)
                p.get_by_role('button',name='Check answer',exact=True).tap()
            elif data['type']=='choice':
                self.assertNotIn('I wear',p.locator('#puzzleControls').text_content())
                p.locator('#puzzleControls').get_by_role('button',name=data['answers'][0],exact=True).tap()
            if data['type']=='sequence':pass
            elif data['type']=='choice':pass
            else:self.solve_followup(advance=False)
            expect(p.locator('#next')).to_be_visible();stars=p.locator('#campaignStars').text_content()
            p.reload();expect(p.locator('#campaignStars')).to_have_text(stars)

    def test_small_followup_mask_combines_clues_and_portal_requires_b(self):
        p=self.page;p.set_viewport_size({'width':768,'height':1024})
        data=self.open_checkpoint(8,7);before=p.locator('#campaignStars').text_content()
        expect(p.locator('.reasoning-table tbody tr')).to_have_count(3)
        choices=p.locator('#puzzleControls .choice');expect(choices).to_have_count(3)
        notebook=p.locator('.reasoning-table').inner_text()
        for wrong in ['Teacher Moss','Dr Finch']:
            p.locator('#puzzleControls').get_by_role('button',name=wrong,exact=True).tap()
            expect(p.locator('#next')).not_to_be_visible();expect(p.locator('#campaignStars')).to_have_text(before)
            self.assertEqual(p.locator('.reasoning-table').inner_text(),notebook)
            for name in data['options']:expect(p.locator('#puzzleControls').get_by_role('button',name=name,exact=True)).to_be_enabled()
        p.locator('#hint').tap();p.locator('#hint').tap()
        for name in data['options']:self.assertNotIn(name,p.locator('#hintArea').inner_text())
        p.reload();expect(choices).to_have_count(3)
        p.locator('#puzzleControls').get_by_role('button',name='Professor Quill',exact=True).tap()
        expect(p.locator('#next')).to_be_visible();stars=p.locator('#campaignStars').text_content();p.reload();expect(p.locator('#campaignStars')).to_have_text(stars)
        data=self.open_checkpoint(3,5)
        for option in data['options']:
            self.open_checkpoint(3,5);expect(p.locator('#answer')).to_have_count(0)
            for width in [320,768]:
                p.set_viewport_size({'width':width,'height':1024});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
            p.locator('[data-portal="'+option+'"]').tap()
            if option!='Portal B':
                expect(p.locator('#next')).not_to_be_visible();continue
            expect(p.locator('#next')).to_be_visible();expect(p.locator('#campaignStars')).to_have_text('★ 6 / 6')
            p.locator('#next').tap();expect(p.locator('#completionScreen')).to_be_visible()
            p.reload();expect(p.locator('#completionScreen')).to_be_visible()

    def test_ghost_story_pilot_has_opening_discoveries_and_a_funny_four_star_ending(self):
        p=self.page;p.add_init_script("window.SpeechSynthesisUtterance=function(text){this.text=text};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.ghostSpeech=u.text}}});")
        p.goto(self.base+'#adventure-20');expect(p.locator('#bonusStoryScene')).to_be_visible()
        expect(p.locator('#bonusSceneStory')).to_contain_text('every chair is empty')
        expect(p.locator('#reasoningStars')).to_have_text('★ 0 / 4')
        p.locator('#readReasoning').tap();self.assertIn('birthday invitations',p.evaluate('window.ghostSpeech'))
        for width in [320,768]:
            p.set_viewport_size({'width':width,'height':1024});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        self.solve('ghost-mirror');p.locator('#bonusCheck').tap()
        expect(p.locator('#completionScreen')).not_to_be_visible();expect(p.locator('#bonusFeedback')).to_contain_text('NIGHT SORTING ROOM');expect(p.locator('#bonusFeedback')).not_to_contain_text('dessert from the ceiling')
        p.reload();expect(p.locator('#completionScreen')).not_to_be_visible();expect(p.locator('#bonusFeedback')).to_contain_text('NIGHT SORTING ROOM')
        expect(p.locator('#bonusToolbar')).to_be_visible();expect(p.locator('#bonusCheck')).to_be_disabled();expect(p.locator('#bonusWidget')).to_be_visible();expect(p.locator('#bonusSceneTitle')).to_have_text('Nobody at the midnight party');expect(p.locator('#reasoningStars')).to_have_text('★ 1 / 4')
        p.locator('#readReasoning').tap();self.assertIn('NIGHT SORTING ROOM',p.evaluate('window.ghostSpeech'));self.assertIn('Rebuild the image',p.evaluate('window.ghostSpeech'))
        p.locator('#bonusContinue').tap();expect(p.locator('#sceneTitle')).to_have_text('The runaway mailbag')
        self.solve_followup(advance=False);expect(p.locator('#feedback')).to_contain_text('Nib');p.locator('#next').tap()
        expect(p.locator('#sceneTitle')).to_have_text('Invitations for everyone')
        p.locator('.sequence-pad').get_by_role('button',name='Frog',exact=True).tap();p.reload();expect(p.locator('.card-answer')).to_have_text('Frog')
        p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button',name='Undo',exact=True).tap();self.solve_followup(advance=False)
        expect(p.locator('#feedback')).to_contain_text('invitations home');p.locator('#next').tap()
        expect(p.locator('#sceneTitle')).to_have_text('Nib’s first birthday party')
        p.locator('#puzzleControls').get_by_role('button',name='Float like a sleepy balloon.',exact=True).tap();p.locator('#next').tap()
        expect(p.locator('#completionTitle')).to_have_text('Adventure complete!');expect(p.locator('#completionStars')).to_have_text('★ 4 / 4');expect(p.locator('#completionStory')).to_contain_text('dessert from the ceiling')
        p.reload();expect(p.locator('#completionScreen')).to_be_visible();expect(p.locator('#totalStars')).to_have_text('4')

    def test_old_ghost_completion_keeps_its_star_and_board_and_continues_new_chapters(self):
        p=self.page;p.goto(self.base)
        source=p.evaluate("""()=>{let s=AdventureEngine.complete(AdventureEngine.fresh(),20,0,3);s.active=20;s.completed=[20];s.positions[20]=1;s.hints['20:0']=2;s.runs[20]={version:1,seed:'old-ghost'};const room=AdventureCatalog.rooms.find(p=>p.id==='ghost-mirror'),board=BonusEngine.session(room);board.state=BonusEngine.solve(room).examples[0];board.solved=true;board.hints=1;const main=JSON.stringify(s),bonus=JSON.stringify({version:1,catalogVersion:2,entries:{'ghost-mirror':board}}),other=JSON.stringify(AdventureEngine.importHistory());localStorage.setItem('legendary-adventurers-v1',main);localStorage.setItem('legendary-adventurers-bonus-v1',bonus);localStorage.setItem('legendary-adventurers-v1:profile:p2',other);return{main,bonus,other};}""")
        p.reload();p.goto(self.base+'#adventure-20');expect(p.locator('#sceneTitle')).to_have_text('The runaway mailbag');expect(p.locator('#campaignStars')).to_have_text('★ 1 / 4')
        saved=p.evaluate("JSON.parse(localStorage.getItem('legendary-adventurers-v1'))")
        self.assertEqual(saved['ledger']['20:0'],3);self.assertEqual(saved['hints']['20:0'],2);self.assertEqual(saved['runs']['20']['seed'],'old-ghost');self.assertNotIn(20,saved['completed'])
        self.assertEqual(p.evaluate("localStorage.getItem('legendary-adventurers-bonus-v1')"),source['bonus'])
        self.assertEqual(p.evaluate("localStorage.getItem('legendary-adventurers-v1:profile:p2')"),source['other'])
        self.assertEqual(p.evaluate("JSON.parse(localStorage.getItem('legendary-adventurers-expanded-progress-backup-v1:profile:p1')).main"),source['main'])

    def test_reset_adventure_stays_in_top_navigation_and_cancel_preserves_progress(self):
        p=self.page
        p.goto(self.base)
        self.assertEqual(p.evaluate('getComputedStyle(document.documentElement).touchAction'),'manipulation')
        self.assertEqual(p.evaluate('getComputedStyle(document.body).touchAction'),'manipulation')
        self.assertNotIn('user-scalable=no',p.locator('meta[name=viewport]').get_attribute('content'))
        for ident,reset,home,read in [(1,'newPlaythrough','backMap','readAloud'),(19,'reasoningReplay','bonusReturn','readReasoning'),(20,'reasoningReplay','bonusReturn','readReasoning'),(24,'reasoningReplay','bonusReturn','readReasoning')]:
            p.goto(self.base+'#adventure-'+str(ident));expect(p.locator('#'+reset)).to_be_visible()
            for width in [320,390,768]:
                p.set_viewport_size({'width':width,'height':1024})
                same=p.evaluate("([reset,home,read])=>{const r=document.getElementById(reset),h=document.getElementById(home),v=document.getElementById(read);return r.parentElement===h.parentElement&&r.parentElement===v.parentElement&&r.parentElement.matches('.play-nav,.bonus-nav');}",[reset,home,read]);self.assertTrue(same)
                self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
            before=p.evaluate("localStorage.getItem('legendary-adventurers-v1')")
            p.locator('#'+reset).tap();expect(p.locator('#confirmDialog')).to_be_visible()
            p.evaluate("document.getElementById('confirmDialog').close('cancel')")
            self.assertEqual(before,p.evaluate("localStorage.getItem('legendary-adventurers-v1')"))

    def test_floor_cells_are_square_and_jug_sizes_match_capacity(self):
        p=self.page
        for ident,index in [(7,3),(33,2),(18,1)]:
            self.open_checkpoint(ident,index)
            for width in [320,390,768,1024]:
                p.set_viewport_size({'width':width,'height':1024})
                boxes=p.locator('[data-fit-cell]').evaluate_all('(els)=>els.map(el=>{const b=el.getBoundingClientRect();return{w:b.width,h:b.height}})')
                self.assertTrue(len(boxes)>=20)
                for box in boxes:self.assertAlmostEqual(box['w'],box['h'],delta=1);self.assertGreaterEqual(box['w'],48)
                self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        for ident,index in [(8,2),(25,1),(38,1)]:
            self.open_checkpoint(ident,index)
            for width in [320,390,768]:
                p.set_viewport_size({'width':width,'height':1024})
                big=p.locator('.jug-large').bounding_box();small=p.locator('.jug-small').bounding_box()
                self.assertGreater(big['height'],small['height']);self.assertAlmostEqual(big['width'],small['width'],delta=1)
                self.assertAlmostEqual(big['y']+big['height'],small['y']+small['height'],delta=1)
                self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
            p.evaluate("""()=>{const s=JSON.parse(localStorage.getItem('legendary-adventurers-v1'));s.locals[s.active+':'+s.positions[s.active]].jugs=[1,1];localStorage.setItem('legendary-adventurers-v1',JSON.stringify(s));}""");p.reload()
            p.wait_for_timeout(250)
            heights=p.locator('.jug .water').evaluate_all('(els)=>els.map(el=>el.getBoundingClientRect().height)');self.assertAlmostEqual(heights[0],heights[1],delta=1)
            expect(p.locator('.jug-large strong')).to_have_text('1 L');expect(p.locator('.jug-small strong')).to_have_text('1 L')

if __name__=='__main__':unittest.main()
