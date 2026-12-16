"""Mobile Chromium/WebKit checks run in GitHub Actions; no production test hooks."""
import json
import os
from pathlib import Path
import unittest
from playwright.sync_api import expect
from browser_runtime import BrowserRuntime


ROOT = Path(__file__).resolve().parents[2]
PLANS=json.loads((ROOT/'tests/legendary-adventurers/solution-actions.json').read_text())
ACTIONS = {'rune-floor':['cell-0'], 'ghost-mirror':['arrow-1'], 'carnival-mirror':['tool-A','cell-0'], 'lava-crossing':['down'], 'robot-rescue':['left'], 'carpet-clues':['pick-leaf'], 'sky-castle':['cell-0'], 'goblin-market':['trade-0'], 'dragon-scale':['plus'], 'carnival-parade':['pick-Cat'], 'color-cauldron':['tool-blue','cell-0'], 'star-chart':['cell-0'], 'clock-portal':['clock-answer-8:30'], 'frost-fold':['cell-0'], 'ghost-swap':['pick-Bat'], 'tower-network':['node-0'], 'stone-bridge':['stone-0'], 'patrol-clock':['station-B'], 'temple-blocks':['cell-0'], 'creature-gates':['creature-0'], 'dragon-trade':['trade-0'], 'crystal-reactor':['crystal-0'], 'rune-security':['cell-1'], 'map-forgery':['map-A'], 'kingdom-split':['cell-0'], 'backward-robot':['left'], 'mouse-conveyor':['station-C'], 'moon-maps':['map-A'], 'moth-garden':['node-0'], 'frozen-postal-map':['cell-5'], 'bridge-support':['cell-0'], 'garden-partition':['cell-0'], 'moon-seed-shop':['trade-0'], 'airship-platform-supports':['cell-0'], 'airship-landing-sign':['station-B'], 'lighthouse-mirror':['tool-D','cell-0'], 'lighthouse-storage-chart':['cell-5'], 'dream-character-seats':['seat-tool-Fox','seat-0'], 'moon-boot-fold':['cell-0'], 'moon-cargo-records':['map-D'], 'moon-boot-robot':['left'], 'ice-bridge-chain':['stone-0']}

def settle_layout(page):
    page.evaluate('()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')

def solve_note(p):
    data=p.evaluate('AdventureProgress.resolved()')
    for i,id in enumerate(data['solutionPieces']):
        p.locator('[data-image-piece="'+id+'"]').tap()
        turns=p.evaluate('(id)=>AdventureProgress.challenge().image.turns[id]',id)
        for _ in range((4-turns)%4):p.locator('[data-image-action="rotate"]').tap()
        p.locator('[data-image-slot="'+str(i)+'"]').tap()
    p.locator('[data-image-answer="pencil"]').tap()

def refresh_puzzle(page):
    """Exercise an ordinary view refresh; intentionally does not leave the chapter."""
    page.evaluate('AdventureProgress.refresh()')

def reveal_all_hints(page):
    """Check progressive reveal and exhaustion, independent of the authored hint count."""
    button=page.locator('#hint')
    expect(button).to_be_enabled()
    shown=page.locator('#hintArea p').count()
    for _ in range(20):
        if not button.is_enabled():
            break
        button.tap()
        shown+=1
        expect(page.locator('#hintArea p')).to_have_count(shown)
    expect(button).to_be_disabled()
    return shown

class BonusMobileTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls._runtime,cls._owns_runtime=BrowserRuntime.acquire()
        cls.server=cls._runtime.server;cls.base=cls._runtime.base
        cls.pw=cls._runtime.pw;cls.browser=cls._runtime.browser

    @classmethod
    def tearDownClass(cls):
        if cls._owns_runtime:cls._runtime.close()

    def setUp(self):
        self.context=self.browser.new_context(viewport={'width':390,'height':844},has_touch=True)
        self.page=self.context.new_page();self.errors=[]
        self.page.on('pageerror',lambda error:self.errors.append(str(error)))

    def tearDown(self):
        try:self.assertEqual(self.errors,[])
        finally:self.context.close()

    def perform_action(self,action):
        if action.startswith('clock-answer-'):
            self.page.locator('#clockAnswer').fill(action[13:])
        elif action=='plus' and self.page.locator('#featherAnswer').count():
            field=self.page.locator('#featherAnswer');field.fill(str(int(field.input_value() or 0)+1))
        else:self.page.locator(f'[data-action="{action}"]').tap()

    def solve(self,room):
        if room=='dragon-scale':
            self.page.locator('#featherAnswer').fill('8');return
        for action in PLANS[room]:
            if action.startswith('clock-answer-'):self.page.locator('#clockAnswer').fill(action[13:])
            elif action.startswith('total-answer-'):self.page.locator('#cubeTotal').fill(action[13:])
            else:self.page.locator(f'[data-action="{action}"]').tap()
        if room=='robot-rescue':self.page.locator('#robotLeftTurns').fill(str(PLANS[room].count('left')))

    def solve_followup(self,advance=True):
        p=self.page
        data=p.evaluate('AdventureProgress.resolved()')
        if data.get('mechanic'):
            self.solve(data['id']);p.locator('[data-ui-action="check"]').tap()
            expect(p.locator('#next')).to_be_visible()
            if advance:p.locator('#next').tap()
            return
        if data.get('illustration')=='portals':
            p.locator('[data-portal="Portal B"]').tap()
        elif data['type']=='small-assignment':
            for i,piece in enumerate(data['answer']):
                if str(i) in data.get('fixedPlacements',{}):continue
                p.locator('[data-sweet="'+piece+'"]').tap();p.locator('[data-space="'+str(i)+'"]').tap()
            p.get_by_role('button',name='Check answer',exact=True).tap()
        elif data['type']=='grouped-choice':
            for g in data['groups']:p.locator('[data-ticket-choice="'+g['choices'][0]['id']+'"]').tap()
            if data.get('countTask'):p.locator('#ticketCount').fill(str(data['countTask']['answer']))
            p.get_by_role('button',name='Print my ticket',exact=True).tap()
        elif data['type'] in ['choice','logic']:
            if data.get('toggleOptions'):
                for tid in data['answerSet']:p.locator('[data-switch-toggle="'+tid+'"]').tap()
                p.get_by_role('button',name='Check answer',exact=True).tap()
            else:
                p.locator('#puzzleControls').get_by_role('button',name=data['answers'][0],exact=True).tap()
        elif data['type']=='railway-switches':
            sol=p.evaluate('(p)=>MechanicalActivities.railwaySolutions(p)[0]',data)
            for sw in data['switches']:
                if data['initial'][sw['id']]!=sol[sw['id']]:p.locator('[data-switch="'+sw['id']+'"]').tap()
            p.get_by_role('button',name='Check answer',exact=True).tap()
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
            route=p.evaluate('(p)=>p.budget!==undefined?VarietyPuzzles.budgetRoute(p):VarietyPuzzles.pathOptimum(p).route',data)
            for cell in route[1:]:p.locator(f'[data-path-cell="{cell}"]').tap()
            p.get_by_role('button',name='Check answer',exact=True).tap()
        elif data['type']=='one-liar':
            liar=p.evaluate('(p)=>VarietyPuzzles.liarSolutions(p)[0].liar',data)
            p.locator('[data-liar="'+liar+'"]').tap()
        elif data['type'] in ['sequence','memory','expression','code','number']:
            if data['type']=='memory':p.get_by_role('button',name='Hide and recall',exact=True).tap()
            answer=data['solution'] if data['type']=='expression' else ' '.join(data['answer']) if data['type'] in ['sequence','memory'] else str(data['answer'])
            if data['type']=='sequence' and data.get('interaction'):
                for i,x in enumerate(data['answer']):
                    p.locator('[data-card-value="'+x+'"]').tap()
                    if data['interaction']['family']=='placement':p.locator('[data-lineup-slot="'+str(i)+'"]').tap()
            elif data['type']=='memory' or (data['type']=='sequence' and not all(str(x).isdigit() for x in data['answer'])):
                for x in data['answer']:p.locator('.sequence-pad').get_by_role('button',name=str(data.get('optionLabels',{}).get(x,x)),exact=True).tap()
            elif data['type']=='expression':
                tokens=__import__('re').findall(r'\d+|[^\s]',answer)
                if p.locator('[data-fraction-slot]').count():tokens=[tokens[0],tokens[3],tokens[4]]
                for token in tokens:
                    p.locator('.expression-pad').get_by_role('button',name={'*':'×','/':'÷','-':'−'}.get(token,token),exact=True).tap()
            else:p.locator('#answer').fill(answer)
            p.get_by_role('button',name='Check answer',exact=True).tap()
        elif data['type']=='rotation':
            blocked=set(data.get('blocked',[]))
            for j,rotation in enumerate(data['initial']):
                if j in blocked:continue
                sel=f'[data-pipe-tile="{j}"]' if data.get('networks') else None
                for _ in range((data['answer'][j]-rotation)%4):
                    (p.locator(sel) if sel else p.locator('.tile').nth(j)).tap()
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

    def test_ticket_count_preserves_design_wrong_answers_and_hints(self):
        p=self.page;self.open_scene(6,'friendship')
        expect(p.locator('#ticketCount')).to_have_attribute('inputmode','numeric')
        for width in [320,768]:
            p.set_viewport_size({'width':width,'height':1024});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        for ident in ['coaster','icecream','frog']:p.locator('[data-ticket-choice="'+ident+'"]').tap()
        p.locator('#ticketCount').fill('26');p.get_by_role('button',name='Print my ticket',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
        refresh_puzzle(p);expect(p.locator('#ticketCount')).to_have_value('26');expect(p.locator('.activity-choice[aria-pressed="true"]')).to_have_count(3)
        p.locator('#ticketCount').fill('');refresh_puzzle(p);expect(p.locator('#ticketCount')).to_have_value('')
        p.locator('#hint').tap();expect(p.locator('#hintArea p')).to_have_count(1)
        p.locator('#ticketCount').fill('27');p.locator('#ticketCount').press('Enter');expect(p.locator('#next')).to_be_visible();expect(p.locator('.carnival-ticket')).to_contain_text('Roller coaster');expect(p.locator('#feedback')).to_contain_text('Mr Hops’ ears spin around')

    def test_beta_program_and_typed_left_turn_count(self):
        p=self.page;self.open_checkpoint(22,0)
        for width in [320,768]:
            p.set_viewport_size({'width':width,'height':1024});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        expect(p.locator('#robotLeftTurns')).to_have_attribute('inputmode','numeric');expect(p.locator('#robotLeftTurns')).to_have_value('')
        p.locator('[data-action="left"]').tap();p.locator('#robotLeftTurns').fill('bad');refresh_puzzle(p)
        expect(p.locator('#robotLeftTurns')).to_have_value('bad');expect(p.locator('.robot-command')).to_have_count(0);self.assertEqual(p.evaluate('AdventureProgress.challenge().board.state.commands'),'L')
        p.locator('[data-ui-action="undo"]').tap();expect(p.locator('.robot-command')).to_have_count(0);expect(p.locator('#robotLeftTurns')).to_have_value('bad')
        p.locator('[data-ui-action="reset"]').tap();expect(p.locator('#robotLeftTurns')).to_have_value('')
        for action in PLANS['robot-rescue']:p.locator('[data-action="'+action+'"]').tap()
        count=PLANS['robot-rescue'].count('left');p.locator('#robotLeftTurns').fill(str(count+1));p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).not_to_be_visible();expect(p.locator('#feedback')).to_have_text('Count the left turns in your program again, then check your answer.')
        expect(p.locator('.robot-command')).to_have_count(0);self.assertNotIn('Your program',p.locator('#puzzleControls').inner_text());self.assertNotIn('commands, including turns',p.locator('#puzzleControls').text_content());expect(p.locator('.bonus-live')).to_have_count(0)
        p.locator('#robotLeftTurns').fill('');refresh_puzzle(p);expect(p.locator('#robotLeftTurns')).to_have_value('')
        p.locator('#hint').tap();expect(p.locator('#hintArea p')).to_have_count(1)
        p.evaluate("()=>{window.SpeechSynthesisUtterance=function(text){this.text=text};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.betaSpeech=u.text}}});}");p.locator('#readAloud').tap();spoken=p.evaluate('window.betaSpeech');self.assertEqual(spoken,p.locator('#storyText').inner_text());self.assertNotIn('13 commands',spoken)
        p.locator('#robotLeftTurns').fill(str(count));p.locator('#robotLeftTurns').press('Enter');expect(p.locator('#next')).to_be_visible();p.reload();expect(p.locator('#next')).to_be_visible()

    def add_profile(self,name):
        p=self.page;p.locator('#profileButton').tap();p.locator('#profileAdd').tap()
        p.locator('#profileName').fill(name);p.locator('#profileForm button[type="submit"]').tap()
        expect(p.locator('#profileButton')).to_contain_text(name)

    def switch_profile(self,ident):
        p=self.page;p.locator('#profileButton').tap();p.locator(f'[data-profile-id="{ident}"]').tap()
        expect(p.locator('#profilesDialog')).not_to_be_visible()
        p.wait_for_load_state('load')

    def test_numeric_input_smoke(self):
        p=self.page;self.open_scene(1,'pattern')
        expect(p.locator('#answer')).to_be_visible();expect(p.locator('.number-choices')).to_have_count(0)
        expect(p.locator('#puzzleControls button')).to_have_count(1)
        answer=p.evaluate('AdventureProgress.resolved().answer')
        p.locator('#answer').fill(str(answer));p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible()

    def open_checkpoint(self,ident,index,current=False):
        p=self.page;p.goto(self.base+'#home')
        if not current and ident==22:index+=1
        p.evaluate("""({id,index})=>{const s=AdventureStore.fresh(),c=AdventureCatalog.campaigns.find(c=>c.id===id),a=AdventureStore.getAdventure(s,c);s.activeAdventure=id;a.seed='browser-variety-'+id;a.currentScene=c.scenes[index].id;a.completedScenes=c.scenes.slice(0,index).map(s=>s.id);AdventureProgress.replace(s);}""",{'id':ident,'index':index})
        p.goto(self.base+'#adventure-'+str(ident))
        title=p.evaluate('({id,index})=>AdventureCatalog.campaigns.find(c=>c.id===id).scenes[index].title',{'id':ident,'index':index})
        expect(p.locator('#sceneTitle')).to_have_text(title)
        return p.evaluate('AdventureProgress.resolved()')

    def test_expert_bookshelf_uses_deduction_clues_and_preserves_typed_work(self):
        p=self.page;data=self.open_scene(7,'books')
        expect(p.locator('#chapterLabel')).to_have_text('Expert 🔥');expect(p.locator('.illustrated-book')).to_have_count(4)
        expect(p.locator('#puzzlePrompt')).not_to_contain_text('Read the digits in order')
        p.locator('#answer').fill('0000');p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
        refresh_puzzle(p);expect(p.locator('#answer')).to_have_value('0000')
        p.locator('#hint').tap();expect(p.locator('#answer')).to_have_value('0000')
        p.locator('#answer').fill(data['answer']);p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible()
        expect(p.locator('#campaignStars')).to_have_text('★ 2 / 8');p.reload();expect(p.locator('#campaignStars')).to_have_text('★ 2 / 8')

    def test_cupcake_scale_requires_legal_weighings_and_a_proven_answer(self):
        p=self.page;data=self.open_scene(7,'cupcakes')
        expect(p.locator('[data-scale-box]')).to_have_count(8)
        p.locator('#heavyBoxAnswer').fill(str(data['heavy']));p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
        p.locator('[data-scale-box="1"]').tap();expect(p.get_by_role('button',name='Weigh boxes',exact=True)).to_be_disabled()
        p.get_by_role('button',name='Right pan',exact=True).tap();p.locator('[data-scale-box="2"]').tap();p.get_by_role('button',name='Weigh boxes',exact=True).tap()
        p.locator('#heavyBoxAnswer').fill('7');p.get_by_role('button',name='Start over',exact=True).tap()
        expect(p.locator('.scale-history li')).to_have_count(0);expect(p.locator('.scale-count')).to_have_text('Weighings used: 0 / 3');expect(p.locator('#heavyBoxAnswer')).to_have_value('')
        expect(p.get_by_role('button',name='Left pan',exact=True)).to_have_attribute('aria-pressed','true');expect(p.locator('.scale-box-left,.scale-box-right')).to_have_count(0)
        refresh_puzzle(p);expect(p.get_by_role('button',name='Left pan',exact=True)).to_have_attribute('aria-pressed','true');expect(p.locator('.scale-history li')).to_have_count(0)
        possible=list(range(1,9));weighings=0
        while len(possible)>1:
            count=(len(possible)+2)//3;left=possible[:count];right=possible[count:2*count]
            p.get_by_role('button',name='Clear plan',exact=True).tap()
            p.get_by_role('button',name='Left pan',exact=True).tap()
            for number in left:p.locator(f'[data-scale-box="{number}"]').tap()
            p.get_by_role('button',name='Right pan',exact=True).tap()
            for number in right:p.locator(f'[data-scale-box="{number}"]').tap()
            p.get_by_role('button',name='Weigh boxes',exact=True).tap();weighings+=1
            result='left' if data['heavy'] in left else 'right' if data['heavy'] in right else 'even'
            possible=left if result=='left' else right if result=='right' else [n for n in possible if n not in left+right]
            refresh_puzzle(p);expect(p.locator('.scale-history li')).to_have_count(weighings)
        expect(p.locator('.scale-count')).to_have_text(f'Weighings used: {weighings} / 3')
        p.locator('#heavyBoxAnswer').fill(str(possible[0]));p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible()
        before=p.locator('#campaignStars').text_content();p.reload();expect(p.locator('#campaignStars')).to_have_text(before)


    def open_scene(self,ident,scene):
        self.page.goto(self.base+'#home')
        index=self.page.evaluate('({id,scene})=>AdventureCatalog.campaigns.find(c=>c.id===id).scenes.findIndex(s=>s.id===scene)',{'id':ident,'scene':scene})
        self.assertGreaterEqual(index,0)
        return self.open_checkpoint(ident,index,True)

    def test_navigation_and_audio_smoke(self):
        p=self.page
        p.add_init_script("window.SpeechSynthesisUtterance=function(text){this.text=text};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){window.canceled=(window.canceled||0)+1},speak(u){window.spoken=u.text}}});")
        for ident,scene,width,height in [(1,'pattern',390,844),(24,'temple-blocks',820,1180)]:
            self.open_scene(ident,scene);p.set_viewport_size({'width':width,'height':height})
            nav=p.locator('.adventure-screen:visible .adventure-nav')
            expect(nav).to_contain_text('Home');expect(nav).to_contain_text('Reset adventure');expect(nav).to_contain_text('Read aloud')
            for box in nav.locator('button,a').evaluate_all('es=>es.map(e=>{const r=e.getBoundingClientRect();return{h:r.height,clip:e.scrollWidth>e.clientWidth+1}})'):
                self.assertGreaterEqual(box['h'],48);self.assertFalse(box['clip'])
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        nav.get_by_role('button',name='Read aloud',exact=True).tap();expect(nav.get_by_role('button',name='Stop reading')).to_be_visible();nav.get_by_role('button',name='Stop reading').tap();self.assertTrue(p.evaluate('window.canceled>0'))
        p.set_viewport_size({'width':1180,'height':820});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        nav.get_by_text('Home',exact=True).tap();expect(p.locator('#mapScreen')).to_be_visible()

    def test_cube_board_touch_history_hint_reload_and_count(self):
        p=self.page;self.open_scene(38,'dragon-hiding-clues')
        p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).not_to_be_visible()
        p.locator('[data-action="cube-plus"]').tap();p.locator('[data-ui-action="undo"]').tap();p.locator('[data-action="cube-plus"]').tap();p.locator('#hint').tap();refresh_puzzle(p)
        expect(p.locator('#hintArea p')).to_have_count(1)
        before=p.evaluate("localStorage.getItem('legendary-adventurers-progress-v2:profile:p1')")
        expect(p.locator('[data-orientation]')).to_have_count(4)
        for turn in [1,2,3,0]:
            p.locator('[data-action="view-right"]').tap();self.assertEqual(p.locator('.support-model').evaluate_all('es=>es.map(e=>e.dataset.turn)'),[str(turn)]*2)
            self.assertEqual(p.locator('.support-model').evaluate_all('es=>es.map(e=>[...e.querySelectorAll(\"[data-orientation]\")].map(n=>n.textContent))'),{1:[['Right']]*2,2:[[]]*2,3:[['Front']]*2,0:[['Front','Right']]*2}[turn])
        self.assertEqual(p.evaluate("localStorage.getItem('legendary-adventurers-progress-v2:profile:p1')"),before)
        p.locator('[data-ui-action="reset"]').tap();self.solve('pipkin-hideout');p.locator('#cubeTotal').fill('99');p.locator('[data-ui-action="check"]').tap();expect(p.locator('#cubeTotal')).to_have_value('99')
        p.locator('#cubeTotal').fill('12');p.locator('[data-ui-action="check"]').tap();expect(p.locator('#next')).to_be_visible();p.reload();expect(p.locator('#next')).to_be_visible()

    def test_fixed_camera_orientation_labels(self):
        p=self.page
        self.open_scene(24,'sky-castle')
        expect(p.locator('[data-orientation="front"]')).to_have_text('Front')
        expect(p.locator('[data-orientation="right"]')).to_have_text('Right')

    def test_legendary_fixed_photo_and_two_repairs(self):
        p=self.page
        self.open_scene(8,'together')
        expect(p.locator('.support-photo')).to_have_attribute('data-direction','front')
        expect(p.locator('.support-photo [data-orientation]')).to_have_count(0)
        expect(p.locator('.support-model [data-orientation="front"]')).to_have_text('Front')
        expect(p.locator('.support-model [data-orientation="right"]')).to_have_text('Right')
        expect(p.locator('[data-action="view-left"]')).to_be_enabled()
        expect(p.locator('[data-action="view-right"]')).to_be_enabled()
        photo = p.locator('.support-photo').inner_html()
        for turn in [1,2,3,0]:
            p.locator('[data-action="view-right"]').tap()
            expect(p.locator('.support-model:not(.support-photo)')).to_have_attribute('data-turn',str(turn))
            self.assertEqual(p.locator('.support-model:not(.support-photo) [data-orientation]').all_text_contents(),{1:['Right'],2:[],3:['Front'],0:['Front','Right']}[turn])
            self.assertEqual(p.locator('.support-photo').inner_html(),photo)
        p.locator('[data-action="view-left"]').tap()
        expect(p.locator('.support-model:not(.support-photo)')).to_have_attribute('data-turn','3')
        expect(p.locator('[data-action="support-0"]')).to_be_visible()
        expect(p.locator('[data-action="support-1"]')).to_be_visible()
        self.solve('runaway-hat-blocks')
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).to_be_visible()

    def test_piece_preview_palette_and_physical_board(self):
        p=self.page
        self.open_scene(39,'crystal-reactor-followup-1');expect(p.locator('.bonus-palette')).to_have_count(1);self.assertTrue(p.locator('.bonus-palette').evaluate("e=>Boolean(e.closest('.bonus-placement'))"));p.locator('[data-action="tool-A"]').tap();p.locator('[data-action="cell-0"]').tap();p.locator('[data-ui-action="undo"]').tap()

    def test_memory_timer_cancels_on_navigation(self):
        p=self.page
        self.open_scene(20,'ghost-swap-followup-1');p.get_by_role('button',name='Hide and recall',exact=True).tap();p.locator('.sequence-pad button').first.tap();p.get_by_role('button',name='Show numbers again',exact=True).tap();expect(p.locator('.card-answer')).to_have_count(0);self.assertEqual(p.evaluate("()=>{return AdventureProgress.challenge().cardTokens}"),[])

    def test_profile_resume_reset_isolation(self):
        p=self.page;self.open_scene(1,'pattern');p.locator('#answer').fill('999');p.reload();expect(p.locator('#answer')).to_have_value('')
        self.add_profile('Mia');p.goto(self.base+'#adventure-1');expect(p.locator('#answer')).to_have_value('');p.locator('#answer').fill('5');p.reload();expect(p.locator('#answer')).to_have_value('')
        self.switch_profile('p1');p.goto(self.base+'#adventure-1');expect(p.locator('#answer')).to_have_value('');p.get_by_role('button',name='Reset adventure',exact=True).tap();p.locator('#confirmAction').tap();expect(p.locator('#answer')).to_have_value('')
        self.switch_profile('p2');p.goto(self.base+'#adventure-1');expect(p.locator('#answer')).to_have_value('')

    def test_guest_export_invalid_save_and_admin_mutations_blocked(self):
        import tempfile
        from pathlib import Path
        p=self.page;p.goto(self.base+'#home')
        p.evaluate("localStorage.setItem('legendary-adventurers-progress-v2:profile:p1','{broken')");p.reload();expect(p.locator('#storageNotice')).to_contain_text('original record is kept for recovery');self.assertEqual(p.evaluate("localStorage.getItem('legendary-adventurers-progress-v2:profile:p1')"),'{broken')
        p.goto(self.base+'#adventure-1');p.locator('#answer').fill(str(p.evaluate('AdventureProgress.resolved().answer')));p.get_by_role('button',name='Check answer',exact=True).tap();p.get_by_role('button',name='Home',exact=True).tap();p.locator('summary').click()
        expect(p.locator('#editProgress')).not_to_be_visible();expect(p.locator('#importProgress')).not_to_be_visible()
        before=p.evaluate('AdventureProgress.snapshot()');p.evaluate("document.getElementById('editProgress').click();document.getElementById('saveCompletion').click();document.getElementById('importProgress').click()");expect(p.locator('#progressDialog')).not_to_be_visible();expect(p.locator('#confirmDialog')).not_to_be_visible();self.assertEqual(p.evaluate('AdventureProgress.snapshot()'),before)
        with p.expect_download() as download:p.locator('#exportProgress').click()
        with tempfile.TemporaryDirectory() as directory:
            path=Path(directory)/'progress.json';download.value.save_as(path);file=json.loads(path.read_text());self.assertEqual(file['format'],'legendary-adventurers-progress-v2');self.assertEqual(file['progress']['adventures']['1']['completedScenes'],['chest'])
            p.locator('#progressFile').set_input_files(path);expect(p.locator('#confirmDialog')).not_to_be_visible();self.assertEqual(p.evaluate('AdventureProgress.snapshot()'),before)
        p.locator('#resetAll').click();p.locator('#confirmAction').click();expect(p.locator('#totalStars')).to_have_text('0');p.reload();expect(p.locator('#totalStars')).to_have_text('0')

    def test_forward_navigation_scrolls_only_on_chapter_changes(self):
        p=self.page;self.open_scene(1,'pattern');p.locator('#answer').fill(str(p.evaluate('AdventureProgress.resolved().answer')));p.get_by_role('button',name='Check answer',exact=True).tap()
        p.locator('#next').tap();expect(p.locator('#sceneTitle')).not_to_have_text('The blue crystal');self.assertEqual(p.evaluate('scrollY'),0);self.assertEqual(p.evaluate('document.activeElement.id'),'sceneTitle')
        self.assertEqual(p.get_by_role('button',name='Previous chapter',exact=True).count(),0);self.assertEqual(p.get_by_role('button',name='Read from beginning',exact=True).count(),0)
        p.set_viewport_size({'width':390,'height':500});p.locator('#hint').scroll_into_view_if_needed();before=p.evaluate('scrollY');p.locator('#hint').tap();self.assertGreater(before,0);self.assertAlmostEqual(p.evaluate('scrollY'),before,delta=2)
        p.reload();self.assertEqual(p.evaluate('scrollY'),0);expect(p.locator('#hintArea p')).to_have_count(0)
        p.get_by_role('button',name='Reset adventure',exact=True).tap();p.locator('#confirmAction').tap();expect(p.locator('#sceneTitle')).to_have_text('Day 1: The mysterious island');self.assertEqual(p.evaluate('scrollY'),0);self.assertEqual(p.evaluate('document.activeElement.id'),'sceneTitle')

    def test_memory_card_geometry_and_shared_assignment_layout(self):
        p=self.page;self.open_scene(22,'robot-rescue-followup-2')
        metric="e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return [r.width,r.height,s.fontSize,s.padding,s.borderRadius,s.borderWidth]}"
        study=p.locator('.memory-number-card').first.evaluate(metric);p.get_by_role('button',name='Hide and recall',exact=True).tap();self.assertEqual(study,p.locator('[data-card-value]').first.evaluate(metric))
        self.open_scene(22,'correct-deliveries');spaces=p.locator('[data-space]');before=spaces.evaluate_all('es=>es.map(e=>{const r=e.getBoundingClientRect();return [r.x+scrollX,r.y+scrollY,r.width,r.height]})');p.locator('[data-assignment-piece="boots"]').tap();spaces.first.tap();self.assertEqual(before,spaces.evaluate_all('es=>es.map(e=>{const r=e.getBoundingClientRect();return [r.x+scrollX,r.y+scrollY,r.width,r.height]})'))
        self.assertEqual(p.locator('.assignment-palette').evaluate('e=>getComputedStyle(e).gridTemplateColumns.split(" ").length'),3);self.assertEqual(p.locator('.assignment-placement').evaluate('e=>getComputedStyle(e).gridTemplateColumns.split(" ").length'),3)
        p.get_by_role('button',name='Undo',exact=True).tap();expect(spaces.first).to_have_attribute('aria-label','Baker: empty');p.set_viewport_size({'width':820,'height':1180});self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
        self.open_scene(43,'party');self.assertLess(p.locator('.crown-top').bounding_box()['y'],p.locator('.crown-left').bounding_box()['y']);self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))

if __name__=='__main__':unittest.main()
