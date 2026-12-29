"""Firebase-only creator browser coverage with synthetic profiles and an intercepted store.""" 
import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile
from test_firebase_profiles import FAKE_AUTH

AUTH=FAKE_AUTH.replace('observe:async()=>()=>{}', '''observe:async()=>()=>{},
cloud:async(key)=>({
 isAdmin:async()=>JSON.parse(localStorage.getItem('fake-auth:'+key))?.displayName!=='Regular player',
 sync:async local=>local,
 getSubmissionQuota:async()=>window.fakeQuota??null,
 getPublication:async c=>localStorage.getItem('fake-publication:'+c.submissionRef)||(c.id===47?'published':'in_creation'),
 publishAdventure:async c=>{localStorage.setItem('fake-publication:'+c.submissionRef,'published');return 'published';},
 submit:async draft=>{
  const response=await fetch('/fake-creator/'+key+'/'+draft.submissionRef,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(draft)});
  if(!response.ok)throw Error('Save unavailable');
 },
 listFollowUps:async()=>{const idea=AdventureCreator.followUpIdea(JSON.parse(localStorage.getItem('fake-follow-up:'+key)));return idea?[idea]:[];},
 getFollowUp:async ref=>{const idea=AdventureCreator.followUpIdea(JSON.parse(localStorage.getItem('fake-follow-up:'+key)));return idea?.submissionRef===ref?idea:null;},
 submitFollowUp:async(idea,answers)=>{if(window.failFollowUp)throw Object.assign(Error('Synthetic failure'),{code:window.failFollowUp});localStorage.setItem('fake-follow-up:'+key,JSON.stringify({...idea,status:'in_creation',followUpAnswers:AdventureCreator.encodeFollowUpAnswers(idea.followUpForm,answers)}));},
 findSubmission:async ref=>{
  const response=await fetch('/fake-creator/'+key+'/'+ref);
  if(!response.ok)throw Error('Check unavailable');
  return (await response.json()).found;
 }
})''')

class AdventureCreatorUI(unittest.TestCase):
 setUpClass=classmethod(mobile.BonusMobileTests.setUpClass.__func__)
 tearDownClass=classmethod(mobile.BonusMobileTests.tearDownClass.__func__)

 def setUp(self):
  mobile.BonusMobileTests.setUp(self)
  self.calls=[]
  self.records={}
  self.mode='ok'
  self.pending=None
  self.page.route('**/firebase-profile-auth.js',lambda route:route.fulfill(content_type='application/javascript',body=AUTH))
  self.page.route('**/fake-creator/**',self.store)
  self.page.goto(self.base+'?firebaseProfiles=1#home')
  expect(self.page.locator('#profileButton')).to_contain_text('Guest')

 def tearDown(self):
  mobile.BonusMobileTests.tearDown(self)

 def store(self,route):
  req=route.request
  self.calls.append({'method':req.method,'url':req.url,'body':req.post_data_json if req.method=='POST' else None})
  if self.mode=='hold':
   self.pending=route
   return
  if self.mode=='fail':
   route.fulfill(status=503,json={'error':'Synthetic failure'})
   return
  if req.method=='POST':
   self.records.setdefault(req.url,req.post_data_json)
   route.fulfill(status=200,json={})
  else:
   route.fulfill(status=200,json={'found':req.url in self.records})

 def register(self,name,unlock=True):
  p=self.page
  p.evaluate("location.hash='#home'")
  p.locator('#profileButton').click()
  p.locator('#profileAdd').click()
  p.locator('#profileName').fill(name)
  p.locator('#firebaseProfilePin').fill('123456')
  p.locator('#firebaseProfileConfirm').fill('123456')
  p.locator('#profileForm button[type=submit]').click()
  expect(p.locator('#profileButton')).to_contain_text(name)
  expect(p.locator('#syncStatus')).to_have_text('Synced')
  if unlock:p.evaluate('AdventureProfiles.imaginaryUnlocked(true)')

 def open_creator(self):
  self.page.evaluate("location.hash='#creator'")
  expect(self.page.locator('#creatorTitle')).to_be_visible()

 def fill_missing_preferences(self):
  self.page.evaluate("""() => {
   for(const group of AdventureCreator.PREFERENCES){
    const tiles=[...document.querySelectorAll('[data-preference="'+group.key+'"]')];
    if(!tiles.some(tile=>tile.getAttribute('aria-pressed')==='true'))tiles.find(tile=>tile.dataset.choice==='surprise').click();
   }
  }""")

 def submit(self):
  self.fill_missing_preferences()
  self.page.locator('#creatorSubmitIdea').click()
  self.page.locator('#confirmAction').click()

 def test_ice_cream_castle_mirror_adventure(self):
  p=self.page
  self.register('Demo family')
  p.evaluate("location.hash='#adventure-49'")
  expect(p.locator('#sceneTitle')).to_have_text('The Waving Reflection')
  def check():
   p.get_by_role('button',name='Check answer',exact=True).tap()
   expect(p.locator('#next')).to_be_visible()
   p.locator('#next').tap()
  expect(p.locator('.mirror-real .mirror-cell')).to_have_count(4)
  expect(p.locator('.mirror-reflected .mirror-cell')).to_have_count(4)
  p.locator('[data-puzzle-focus="mirror-cell-3"]').tap()
  check()
  expect(p.locator('#sceneTitle')).to_have_text('The Chocolate River')
  expect(p.locator('#puzzlePrompt')).to_have_text('Guide both unicorns to their castles.')
  expect(p.locator('#puzzlePrompt')).to_be_visible()
  expect(p.get_by_text('Move the left unicorn. Its reflection follows in the mirror. If either hits a rock, both stop.',exact=True)).to_have_count(1)
  for direction in ['right','right','up','up']:
   p.locator('[data-puzzle-focus="mirror-move-'+direction+'"]').tap()
  check()
  expect(p.locator('#sceneTitle')).to_have_text('The Candy Multiplying Mirror')
  question=p.locator('.mirror-example + .evidence-question')
  expect(question).to_have_text('Where should you put the mirror to see exactly 4 candies?')
  expect(question).to_be_visible()
  expect(p.locator('.mirror-example')).to_have_css('border-bottom-style','none')
  expect(question).to_have_css('border-top-style','solid')
  expect(p.get_by_text('Only count the candies to the left of the mirror and their reflections.',exact=True)).to_have_count(1)
  expect(p.locator('#puzzlePrompt')).to_be_hidden()
  expect(p.locator('.mirror-count-marker')).to_have_text(['A','B','C'])
  expect(p.locator('.mirror-pair')).to_have_count(1)
  p.get_by_role('button',name='B',exact=True).tap()
  check()
  expect(p.locator('#sceneTitle')).to_have_text("The Rainbow's Secret")
  expect(p.locator('.mirror-target .mirror-cell')).to_have_count(16)
  expect(p.locator('.mirror-canvas button')).to_have_count(8)
  for color,cells in [('Blue',[1,2]),('Yellow',[3,4]),('Red',[5,6])]:
   p.get_by_role('button',name=color,exact=True).tap()
   for cell in cells:p.locator('[data-puzzle-focus="mirror-paint-'+str(cell)+'"]').tap()
  check()
  expect(p.locator('#sceneTitle')).to_have_text('A Little Act of Kindness')
  for mirror in [0,1]:p.locator('[data-mirror="'+str(mirror)+'"]').tap()
  p.get_by_role('button',name='Test beam',exact=True).tap()
  expect(p.locator('#next')).to_be_visible()
  p.locator('#next').tap()
  expect(p.locator('#completionScreen')).to_be_visible()
  expect(p.locator('#completionAttribution')).to_have_text('Inspired by an original adventure idea by Bella 🤗🤗🤗.')

 def test_funniest_day_selection_and_search_guidance(self):
  p=self.page
  self.register('Demo family')
  p.evaluate("location.hash='#adventure-50'")
  expect(p.locator('#sceneTitle')).to_have_text('A Very Silly Morning')
  choices=p.locator('.scene-mirror-choices')
  wrong=choices.get_by_role('button',name='🥪 🐕 🧍',exact=True)
  wrong.tap()
  expect(wrong).to_have_attribute('aria-pressed','true')
  expect(wrong).to_have_css('background-color','rgb(213, 235, 223)')
  correct=choices.get_by_role('button',name='🥪 🧍 🐕',exact=True)
  correct.tap()
  expect(correct).to_have_attribute('aria-pressed','true')
  expect(wrong).to_have_attribute('aria-pressed','false')
  expect(p.locator('#next')).to_be_visible()
  p.locator('#next').tap()
  expect(p.locator('#sceneTitle')).to_have_text("The World's Fastest Snail")
  instruction=p.get_by_text('Some objects can be moved. Try looking around!',exact=True)
  expect(instruction).to_be_visible()
  self.assertTrue(instruction.evaluate("e=>e.nextElementSibling.matches('.hidden-reveal-room')"))

 def test_sweet_kingdom_new_puzzles_and_ending(self):
  p=self.page
  self.register('Demo family')
  p.evaluate("location.hash='#adventure-51'")
  expect(p.locator('#sceneTitle')).to_have_text('The Runaway Marshmallow')
  def advance():
   expect(p.locator('#next')).to_be_visible()
   p.locator('#next').tap()
  expect(p.locator('.trail-pattern-symbols')).to_have_text('● ● ▲')
  expect(p.locator('.trail-pattern .arrow-card')).to_have_count(0)
  p.locator('.trail-choices button').nth(1).tap()
  advance()
  expect(p.locator('#sceneTitle')).to_have_text('The Tiny Mysterious Letter')
  expect(p.locator('.word-cipher-key .cipher-mapping')).to_have_count(8)
  p.locator('#escapeAnswer').fill('clouds')
  p.get_by_role('button',name='Check answer',exact=True).tap()
  advance()
  expect(p.locator('#sceneTitle')).to_have_text("The Kingdom's Fastest Messenger")
  expect(p.locator('.numeric-path-board button')).to_have_count(9)
  expect(p.get_by_role('button',name='Reset puzzle',exact=True)).to_be_enabled()
  p.locator('[data-path-cell="1"]').tap()
  expect(p.locator('.path-points')).to_have_text('Candy points collected: 4')
  p.get_by_role('button',name='Reset puzzle',exact=True).tap()
  expect(p.locator('.path-points')).to_have_text('Candy points collected: 0')
  for i in [3,6,7,8]:p.locator('[data-path-cell="'+str(i)+'"]').tap()
  expect(p.locator('.path-points')).to_have_text('Candy points collected: 18')
  expect(p.locator('.path-points')).to_have_css('text-align','center')
  p.get_by_role('button',name='Check answer',exact=True).tap()
  advance()
  expect(p.locator('#sceneTitle')).to_have_text('The Secret Candy Door')
  expect(p.locator('.cube-net-face')).to_have_count(6)
  p.locator('[data-cube-choice="Cherries"]').tap()
  expect(p.locator('[data-cube-choice="Cherries"]')).to_have_attribute('aria-pressed','true')
  p.get_by_role('button',name='Check answer',exact=True).tap()
  expect(p.locator('.cube-net')).to_have_class('cube-net puzzle-facts is-folded')
  advance()
  expect(p.locator('#sceneTitle')).to_have_text('The Terrifying Cloud Monster')
  expect(p.locator('.logic-clue-list .logic-clue-speaker')).to_have_text(['Cat:','Frog:','Owl:'])
  expect(p.locator('.evidence-question')).to_have_text('What frightens the monster?')
  p.locator('[data-choice-value="Chicken"]').tap()
  advance()
  p.locator('[data-choice-value="C"]').tap()
  advance()
  for switch in ['A','B']:p.locator('[data-switch="'+switch+'"]').tap()
  advance()
  expect(p.locator('#completionScreen')).to_be_visible()
  expect(p.locator('#completionAttribution')).to_have_text('Inspired by an original adventure idea by Shirley 🦒🦒🦒🦒🦒🦒🦒🦒.')

 def test_unusual_day_approved_challenges(self):
  p=self.page
  self.register('Demo family')
  p.evaluate("location.hash='#adventure-52'")
  expect(p.locator('#sceneTitle')).to_have_text('The Mischievous Santa Hat')
  def advance():
   expect(p.locator('#next')).to_be_visible()
   p.locator('#next').tap()
  expect(p.locator('.shell-game-board')).to_have_count(1)
  expect(p.locator('.shell-position-labels span')).to_have_text(['A','B','C'])
  gaps=p.evaluate("""()=>{const gap=s=>{const cards=[...document.querySelectorAll(s)];return cards[1].getBoundingClientRect().left-cards[0].getBoundingClientRect().right;};return [gap('.shell-game-board .shell-present'),gap('.shell-answers button')];}""")
  self.assertAlmostEqual(gaps[0],gaps[1],delta=1)
  expect(p.locator('.shell-game-board [data-shell-slot="1"] .shell-hat')).to_be_visible()
  expect(p.locator('.shell-swap-step')).to_have_text(['A ↔ B','B ↔ C','A ↔ C'])
  expect(p.locator('.shell-game-question')).to_have_text('Where is the talking Santa hat now?')
  expect(p.locator('[data-shell-choice="C"]')).to_be_enabled()
  expect(p.get_by_role('button',name='Start animation')).to_be_enabled()
  p.locator('[data-shell-choice="A"]').tap()
  expect(p.locator('[data-shell-choice="A"]')).to_have_attribute('aria-pressed','true')
  p.get_by_role('button',name='Start animation').tap()
  expect(p.get_by_role('button',name='Start animation')).to_be_disabled()
  expect(p.locator('.shell-game-board .shell-hat:visible')).to_have_count(0)
  expect(p.get_by_role('button',name='Start animation')).to_be_enabled(timeout=10000)
  expect(p.locator('.shell-game-board [data-shell-slot="1"] .shell-hat')).to_be_visible()
  expect(p.locator('[data-shell-choice="A"]')).to_have_attribute('aria-pressed','true')
  p.get_by_role('button',name='Start animation').tap()
  expect(p.get_by_role('button',name='Start animation')).to_be_enabled(timeout=10000)
  expect(p.locator('.shell-game-board [data-shell-slot="1"] .shell-hat')).to_be_visible()
  p.locator('[data-shell-choice="C"]').tap()
  advance()
  expect(p.locator('#sceneTitle')).to_have_text('The Mysterious Present')
  p.locator('[data-gift-choice="Star"]').tap()
  advance()
  expect(p.locator('#sceneTitle')).to_have_text('The Unfinished Christmas Tree')
  expect(p.locator('[data-corner]')).to_have_count(15)
  for n in [18,19,25,27,32]:p.locator('[data-corner="'+str(n)+'"]').tap()
  p.get_by_role('button',name='Check answer',exact=True).tap()
  advance()
  expect(p.locator('#sceneTitle')).to_have_text("The Ghost's Magical Hats")
  for i,color in enumerate(['red','blue','green']):
   p.locator('[data-assignment-piece="'+color+'"]').tap()
   p.locator('[data-space="'+str(i)+'"]').tap()
  p.get_by_role('button',name='Check answer',exact=True).tap()
  advance()
  expect(p.locator('#sceneTitle')).to_have_text('A Present That Moves!')
  expect(p.locator('[data-gift-swipe]')).to_have_count(3)
  expect(p.locator('.gift-swipe-mirrors mask path[d=""]')).to_have_count(3)
  mirror=p.locator('[data-gift-swipe="yellow"]')
  rect=mirror.bounding_box()
  p.mouse.move(rect['x']+rect['width']/2,rect['y']+rect['height']/4)
  p.mouse.down()
  p.mouse.move(rect['x']+rect['width']/2,rect['y']+rect['height']*3/4,steps=5)
  expect(p.locator('#gift-swipe-mask-1 path')).not_to_have_attribute('d','')
  p.mouse.up()
  expect(p.locator('#gift-swipe-mask-1 path')).to_have_attribute('d','')
  expect(p.locator('[data-gift-choice="yellow"]')).to_have_attribute('aria-label','yellow present')
  p.locator('[data-gift-choice="yellow"]').tap()
  advance()
  expect(p.locator('#completionScreen')).to_be_visible()
  expect(p.locator('#completionAttribution')).to_have_text('Inspired by an original adventure idea by Bella 🤗🤗🤗.')

 def test_grey_rainbow_approved_challenges(self):
  p=self.page
  self.register('Demo family')
  p.evaluate("location.hash='#adventure-53'")
  expect(p.locator('#sceneTitle')).to_have_text('The Laughing Cloud')
  def advance():
   expect(p.locator('#next')).to_be_visible(timeout=10000)
   p.locator('#next').tap()
  expect(p.locator('#puzzlePrompt')).to_be_visible()
  expect(p.locator('.playground-block-choices')).to_have_css('border-top-width','1px')
  expect(p.locator('#puzzleBody .inspection-divider, #puzzleBody .evidence-question')).to_have_count(0)
  p.locator('[data-block-choice="B"]').tap()
  advance()
  expect(p.locator('#sceneTitle')).to_have_text("The Sheep's Wool Cannon")
  wool=p.locator('[data-cannon-wool]')
  origin={axis:wool.get_attribute(axis) for axis in ['x','y']}
  launch=p.get_by_role('button',name='🤧 ACHOO!')
  p.locator('[data-cannon-pad="1"]').tap()
  launch.tap()
  expect(p.locator('#feedback')).to_contain_text('missed the basket',timeout=10000)
  expect(launch).to_be_enabled(timeout=10000)
  for axis,value in origin.items():expect(wool).to_have_attribute(axis,value)
  expect(p.locator('#next')).to_be_hidden()
  expect(p.locator('[data-cannon-pad="1"]')).to_have_attribute('data-turn','1')
  p.locator('[data-cannon-pad="0"]').tap()
  launch.tap()
  expect(p.locator('#next')).to_be_visible(timeout=10000)
  for axis in ['x','y']:
   expect(p.locator('[data-cannon-wool]')).to_have_attribute(axis,p.locator('[data-cannon-basket]').get_attribute(axis))
  advance()
  expect(p.locator('#sceneTitle')).to_have_text("The Giraffe's X-Ray Glasses")
  p.get_by_role('button',name='Put glasses on').tap()
  expect(p.get_by_text('X-ray view',exact=True)).to_be_visible()
  p.locator('[data-xray-choice="E"]').tap()
  advance()
  expect(p.locator('#sceneTitle')).to_have_text('The Frog Who Painted Everything Wrong')
  p.locator('[data-cube-turn="down"]').tap()
  p.get_by_role('button',name='Check answer',exact=True).tap()
  advance()
  expect(p.locator('#sceneTitle')).to_have_text('The Great Cloud Pillow Fight')
  original=p.locator('.reasoning-picture').inner_html()
  for id in ['clover','drop','star','moon']:p.locator('[data-layer-id="'+id+'"]').tap()
  self.assertEqual(p.locator('.reasoning-picture').inner_html(),original)
  p.get_by_role('button',name='Check answer',exact=True).tap()
  advance()
  expect(p.locator('#sceneTitle')).to_have_text("That Doesn't Look Like a Rainbow!")
  for id in ['gear','raindrop','star','feather']:p.locator('[data-stack-piece="'+id+'"]').tap()
  p.get_by_role('button',name='Check answer',exact=True).tap()
  advance()
  expect(p.locator('#completionScreen')).to_be_visible()
  expect(p.locator('#completionAttribution')).to_have_text('Inspired by an original adventure idea by Shirley 🦒🦒🦒🦒🦒🦒🦒🦒.')

 def test_locked_room_approved_puzzle_layouts(self):
  p=self.page
  self.register('Demo family')
  def scene(sid,title):
   p.evaluate("location.hash='#home'")
   p.evaluate("""sid=>{const s=AdventureStore.fresh(),c=AdventureCatalog.campaigns.find(c=>c.id===48),a=AdventureStore.getAdventure(s,c),index=c.scenes.findIndex(x=>x.id===sid);s.activeAdventure=48;a.seed='locked-room-ui';a.currentScene=sid;a.completedScenes=c.scenes.slice(0,index).map(x=>x.id);AdventureProgress.replace(s);}""",sid)
   p.evaluate("location.hash='#adventure-48'")
   expect(p.locator('#sceneTitle')).to_have_text(title)
  scene('locked-room-locks','The Hundred Locks')
  expect(p.get_by_text('0 / 4 packs selected',exact=True)).to_be_visible()
  for i in [0,1,3,5]:p.locator('[data-action="crystal-'+str(i)+'"]').tap()
  expect(p.get_by_text('4 / 4 packs selected',exact=True)).to_be_visible()
  p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible()
  scene('locked-room-lunch','A Lock on Its Lunch Break')
  expect(p.locator('.integrated-balance')).to_be_visible()
  expect(p.locator('.distribution-pans h3')).to_have_count(0)
  expect(p.locator('.sled-art')).to_have_count(0)
  expect(p.locator('.parcel-piece strong')).to_have_text(['11','21','5','17','14','8'])
  p.locator('[data-parcel]').first.tap();p.locator('[data-parcel-side="L"]').tap()
  expect(p.locator('.distribution-pans [data-parcel-slot]')).to_have_count(1)
  scene('locked-room-cat','The Suspicious Royal Cat')
  expect(p.locator('[data-liar]')).to_have_text(['Owl','Guard','Cat','Frog'])
  p.locator('[data-liar="Cat"]').tap();expect(p.locator('#next')).to_be_visible()
  scene('locked-room-key','The Shape-Shifting Key')
  instruction=p.get_by_text('Choose a piece, then tap each of its four squares on the board.',exact=True)
  expect(instruction).to_be_visible()
  self.assertTrue(instruction.evaluate("e=>e.nextElementSibling.matches('.fit-palette')"))
  scene('locked-room-memories','The Two Kings')
  expect(p.locator('[data-action="map-B"]')).to_contain_text('Memory B')
  p.locator('[data-action="map-B"]').tap()
  p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible()
  scene('locked-room-clock','The Backward Clock')
  p.emulate_media(reduced_motion='reduce')
  expect(p.locator('[data-clock]')).to_have_attribute('aria-label','Mirror reflection of an analog clock')
  minute=p.locator('[data-clock-hand="minute"]')
  original=minute.get_attribute('d')
  p.locator('[data-action="clock-backward"]').tap()
  self.assertNotEqual(minute.get_attribute('d'),original)
  p.locator('[data-action="clock-backward"]').tap()
  expect(p.locator('[data-action="clock-backward"]')).to_be_disabled()
  expect(p.locator('[data-action="clock-reset"]')).to_be_enabled()
  p.locator('#clockAnswer').fill('2:30')
  p.locator('[data-action="clock-reset"]').tap()
  expect(minute).to_have_attribute('d',original)
  expect(p.locator('#clockAnswer')).to_have_value('2:30')
  p.locator('[data-ui-action="clear"]').tap()
  expect(p.locator('#clockAnswer')).to_have_value('')
  scene('locked-room-final','The Final Lock')
  expect(p.locator('.signal-experiment')).to_be_visible()
  expect(p.locator('.signal-schedule')).to_contain_text('Flashes every')
  for _ in range(7):p.get_by_role('button',name='Next beat',exact=True).tap()
  expect(p.get_by_role('button',name='Next beat',exact=True)).to_be_disabled()
  expect(p.locator('.pulse-clock')).to_have_text('Beat 7 / 7')

 def test_guest_and_locked_profile_cannot_open_creator_but_regular_unlocked_can(self):
  p=self.page
  p.evaluate("location.hash='#map'")
  expect(p.locator('.catalog-world')).to_have_count(5)
  expect(p.locator('.world-card')).to_have_count(30)
  expect(p.locator('[data-adventure-id="47"]')).to_have_count(0)
  expect(p.locator('#maxStars')).to_have_text('177')
  p.evaluate("location.hash='#creator'")
  expect(p.locator('#chooseScreen')).to_be_visible()
  expect(p.locator('#creatorScreen')).to_be_hidden()
  self.assertEqual(self.calls,[])
  self.register('Regular player',unlock=False)
  p.evaluate("location.hash='#map'")
  expect(p.locator('.creator-catalog-card')).to_have_count(0)
  p.evaluate("location.hash='#creator'")
  expect(p.locator('#chooseScreen')).to_be_visible()
  expect(p.locator('#creatorScreen')).to_be_hidden()
  expect(p.locator('[data-world="imaginary"]')).to_contain_text('Design your own adventure')
  p.evaluate("AdventureProfiles.imaginaryUnlocked(true); location.hash='#home'")
  p.evaluate("location.hash='#map'")
  expect(p.locator('.creator-catalog-card')).to_have_count(1)
  p.locator('.creator-card-button').click()
  expect(p.locator('#creatorTitle')).to_be_visible()

 def test_form_one_limit_cards(self):
  p=self.page
  self.register('Regular player')
  p.evaluate("window.fakeQuota={lastAt:Date.now(),thirdAt:null}; location.hash='#map'")
  card=p.locator('.creator-limit')
  expect(card).to_have_css('background-color','rgb(246, 240, 223)')
  expect(card).to_contain_text("You've shared an adventure idea today. Come back tomorrow!")
  expect(p.locator('.creator-card-button')).to_have_count(0)
  p.evaluate("location.hash='#creator'")
  expect(p.locator('#chooseScreen')).to_be_visible()
  expect(p.locator('#creatorScreen')).to_be_hidden()
  p.evaluate("window.fakeQuota={lastAt:Date.now(),thirdAt:Date.now()}; location.hash='#home'")
  p.evaluate("location.hash='#map'")
  expect(card).to_contain_text("You've shared 3 adventure ideas this week. Come back next week!")
  p.evaluate("window.fakeQuota=null; location.hash='#home'")
  p.evaluate("location.hash='#map'")
  expect(p.locator('.creator-card-button')).to_be_visible()

 def test_selected_follow_up_can_be_completed_once(self):
  p=self.page
  self.register('Regular player')
  p.evaluate("""() => {
   const idea={title:'Cloud Castle',submissionRef:'idea-00112233445566778899aabb',status:'selected',
    followUpForm:{intro:'Choose what happens next!',questions:[
     {key:'story',question:'Which story?',max:1,options:['a','b','c','d'].map(id=>({id,label:'Story '+id,description:'A short magical direction.'}))},
     {key:'friends',question:'Choose friends',max:3,options:['cat','dog','ghost','dragon'].map(id=>({id,label:id}))}
    ]}};
   localStorage.setItem('fake-follow-up:'+AdventureProfiles.current().key,JSON.stringify(idea));
   window.fakeQuota={lastAt:Date.now(),thirdAt:Date.now()};
   location.hash='#map';
  }""")
  invitation=p.locator('.creator-invitation')
  expect(invitation).to_contain_text('Cloud Castle')
  expect(p.get_by_text('🪄 Story choices waiting!', exact=True)).to_have_count(0)
  expect(p.locator('.creator-card-button')).to_have_count(0)
  expect(invitation).to_have_css('background-color','rgb(246, 240, 223)')
  invitation.get_by_role('button').click()
  expect(p.locator('#followUpTitle')).to_have_text('🪄 Bring Your Adventure to Life!')
  p.locator('#followUpSubmit').click()
  expect(p.locator('#followUpChoiceError-story')).to_have_text('Choose at least one.')
  expect(p.locator('#followUpChoiceError-friends')).to_have_text('Choose at least one.')
  p.locator('[data-follow-up-choice="a"]').click()
  p.locator('[data-follow-up-choice="b"]').click()
  expect(p.locator('[data-follow-up-choice="a"]')).to_have_attribute('aria-pressed','false')
  for choice in ['cat','dog','ghost','dragon']:
   p.locator('[data-follow-up-choice="'+choice+'"]').click()
  expect(p.locator('[data-follow-up-choice="dragon"]')).to_have_attribute('aria-pressed','false')
  p.locator('#followUpExtras').fill('A funny ending')
  for code,reason in [('invalid-argument','unknown error'),('permission-denied','permission error'),('unavailable','server error')]:
   p.evaluate('(code)=>{window.failFollowUp=code}',code)
   p.locator('#followUpSubmit').click()
   expect(p.locator('.creator-status')).to_have_text('Submission failed: '+reason+'.')
  expect(p.locator('#followUpExtras')).to_have_value('A funny ending')
  p.evaluate('window.failFollowUp=false')
  p.locator('#followUpSubmit').click()
  expect(p.locator('#followUpTitle')).to_have_text('✨ Let the Magic Begin!')
  saved=p.evaluate("JSON.parse(localStorage.getItem('fake-follow-up:'+AdventureProfiles.current().key))")
  self.assertEqual(saved['followUpAnswers'],{'selections':[{'ids':['b']},{'ids':['cat','dog','ghost']}],'extras':'A funny ending'})
  p.get_by_role('button',name='Back to adventures').click()
  expect(invitation).to_have_count(0)
  expect(p.locator('.creator-limit')).to_contain_text('3 adventure ideas this week')
  p.evaluate("location.hash='#follow-up-idea-00112233445566778899aabb'")
  expect(p.locator('#chooseScreen')).to_be_visible()

 def test_admin_catalog_card_form_tiles_layout_and_validation(self):
  p = self.page
  self.register('Demo family', unlock=False)
  p.evaluate("location.hash='#map'")
  island = p.locator('[data-world="imaginary"]')
  expect(island).to_contain_text('Unlock Requirements')
  expect(island.locator('.creator-card-button')).to_have_count(0)
  p.evaluate("location.hash='#creator'")
  expect(p.locator('#chooseScreen')).to_be_visible()
  expect(p.locator('#creatorScreen')).to_be_hidden()
  p.evaluate("AdventureProfiles.imaginaryUnlocked(true); location.hash='#home'")
  p.evaluate("location.hash='#map'")
  expect(p.locator('.catalog-world')).to_have_count(5)
  # Personal adventures can grow without changing the public baseline.
  self.assertGreaterEqual(p.locator('.world-card').count(), 30)
  expect(p.locator('[data-adventure-id="47"]')).to_have_count(1)
  expect(p.locator('[data-adventure-id="47"]')).not_to_contain_text('Beta')
  beta=p.locator('[data-adventure-id="48"]')
  release=p.locator('.personal-release-card').filter(has=p.locator('[data-adventure-id="48"]'))
  trigger=release.locator('summary')
  expect(trigger).to_have_text('Beta')
  expect(release.get_by_role('button',name='Publish',exact=True)).to_be_hidden()
  card_geometry="e=>{const r=e.getBoundingClientRect(),g=e.closest('.campaign-grid').getBoundingClientRect();return {x:r.x-g.x,y:r.y-g.y,width:r.width,height:r.height}}"
  before=beta.evaluate(card_geometry)
  trigger.click()
  expect(release.get_by_role('button',name='Publish',exact=True)).to_be_visible()
  self.assertEqual(beta.evaluate(card_geometry),before)
  release.get_by_role('button',name='Publish',exact=True).click()
  p.locator('#confirmAction').click()
  expect(release).to_have_count(0)
  expect(beta).not_to_contain_text('Beta')
  self.assertEqual(beta.evaluate(card_geometry),before)
  expect(beta).to_be_visible()
  self.assertGreaterEqual(int(p.locator('#maxStars').inner_text()), 177)
  card = p.locator('.creator-catalog-card')
  expect(card).to_have_count(1)
  expect(card.locator('.creator-card-title')).to_have_text('Create Your Own Adventure!')
  expect(card.locator('.creator-card-description')).to_have_text('Every great adventure starts with an idea. What will yours be?')
  expect(card.locator('.creator-card-button')).to_have_text('Design my adventure')
  self.assertTrue(card.locator('.creator-map-art').evaluate('img=>img.complete && img.naturalWidth > 0'))
  # The unchanged creator card belongs to the fifth island.
  expect(island.locator('.creator-catalog-card')).to_have_count(1)
  expect(island.locator('.imaginary-requirements')).to_have_count(0)

  card.locator('.creator-card-button').click()
  expect(p.locator('#creatorScreen')).to_be_visible()
  expect(p.locator('#creatorTitle')).to_have_text('✏️ Adventure Creator')
  expect(p.locator('#creatorAdventureTitle')).to_have_attribute('placeholder', 'The Castle Made of Ice Cream...')
  expect(p.locator('#creatorStory')).to_have_attribute('placeholder', 'One day, a giant marshmallow fell from the sky...')
  expect(p.locator('#creatorExtras')).to_have_attribute('placeholder', 'I want a really funny ending!')
  expect(p.locator('#creatorScreen')).to_contain_text("Keep your story imaginary. Don't include your name, address, school or other personal details.")
  expect(p.locator('#creatorPuzzleCount')).to_have_text('0 of 3 selected')

  tiles = p.locator('[data-puzzle-id]')
  expect(tiles).to_have_count(15)
  before_box = tiles.first.bounding_box()
  self.assertGreaterEqual(before_box['height'], 44)
  tiles.first.click()
  expect(tiles.first).to_have_attribute('aria-pressed', 'true')
  expect(tiles.first).to_have_css('background-color', 'rgb(213, 235, 223)')
  expect(tiles.first).to_have_css('border-top-color', 'rgb(67, 131, 99)')
  expect(tiles.first).to_have_css('color', 'rgb(40, 91, 61)')
  after_box = tiles.first.bounding_box()
  self.assertAlmostEqual(before_box['width'], after_box['width'], delta=0.5)
  self.assertAlmostEqual(before_box['height'], after_box['height'], delta=0.5)
  expect(p.locator('#creatorPuzzleCount')).to_have_text('1 of 3 selected')
  tiles.nth(1).click()
  tiles.nth(2).click()
  tiles.nth(3).click()
  expect(p.locator('#creatorPuzzleCount')).to_have_text('3 of 3 selected')
  expect(tiles.nth(3)).to_have_attribute('aria-pressed','false')
  tiles.last.click()
  expect(p.locator('#creatorPuzzleCount')).to_have_text('1 of 3 selected')
  expect(tiles.first).to_have_attribute('aria-pressed','false')

  for width, height, expected_cols in [(320, 568, 2), (390, 844, 2), (820, 1180, 3), (1180, 820, 3)]:
   p.set_viewport_size({'width': width, 'height': height})
   cols = len(p.locator('.creator-puzzle-grid').first.evaluate('n=>getComputedStyle(n).gridTemplateColumns').split())
   self.assertEqual(cols, expected_cols)
   self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'),
                    f'Viewport {width}: ' + str(p.evaluate("""() => ({
                      scrollWidth: document.documentElement.scrollWidth,
                      overflowing: [...document.querySelectorAll('body *')]
                        .filter(n => n.getBoundingClientRect().right > innerWidth + 1)
                        .slice(0, 12).map(n => [n.tagName, n.id, String(n.className),
                                               n.getBoundingClientRect().right])
                    })""")))

  p.locator('#creatorSubmitIdea').click()
  expect(p.locator('#creatorTitleError')).to_have_text('Please give your adventure a name.')
  expect(p.locator('#creatorStoryError')).to_have_text('Please tell us your story.')
  expect(p.locator('#confirmDialog')).not_to_be_visible()
  self.assertEqual(self.calls, [])

 def test_draft_isolation_confirmation_and_submit(self):
  p=self.page
  self.register('Regular player')
  self.open_creator()
  p.locator('#creatorAdventureTitle').fill('  Cloud Castle  ')
  p.locator('#creatorStory').fill('Line one\nLine two')
  p.locator('#creatorExtras').fill('Funny ending')
  p.locator('[data-puzzle-id="clues"]').click()
  p.locator('[data-preference="atmosphere"][data-choice="humor"]').click()
  p.locator('[data-preference="length"][data-choice="classic"]').click()
  p.reload()
  expect(p.locator('#syncStatus')).to_have_text('Synced')
  self.open_creator()
  expect(p.locator('#creatorStory')).to_have_value('Line one\nLine two')
  expect(p.locator('[data-puzzle-id="clues"]')).to_have_attribute('aria-pressed','true')
  self.register('Second family')
  self.open_creator()
  expect(p.locator('#creatorStory')).to_have_value('')
  p.evaluate("location.hash='#home'")
  p.locator('#profileButton').click()
  p.locator('[data-profile-id=p1]').click()
  expect(p.locator('#profileButton')).to_contain_text('Regular player')
  expect(p.locator('#syncStatus')).to_have_text('Synced')
  self.open_creator()
  expect(p.locator('#creatorStory')).to_have_value('Line one\nLine two')
  expect(p.locator('[data-preference="length"][data-choice="classic"]')).to_have_attribute('aria-pressed','true')
  p.locator('#creatorSubmitIdea').click()
  expect(p.locator('#creatorChoiceError-characters')).to_have_text('Choose at least one.')
  expect(p.locator('#confirmDialog')).not_to_be_visible()
  self.fill_missing_preferences()
  p.locator('#creatorSubmitIdea').click()
  expect(p.locator('#confirmTitle')).to_have_text('Ready to send your adventure?')
  expect(p.locator('#confirmText')).to_be_hidden()
  expect(p.locator('#confirmCancel')).to_have_text('Keep editing')
  expect(p.locator('#confirmAction')).to_have_text('Send idea')
  p.locator('#confirmCancel').click()
  self.assertEqual(self.calls,[])
  self.submit()
  expect(p.locator('#creatorSuccessTitle')).to_have_text('Adventure Idea Submitted!')
  self.assertEqual(len(self.calls),1)
  posted=self.calls[0]['body']
  self.assertEqual(posted['title'],'Cloud Castle')
  self.assertEqual(posted['story'],'Line one\nLine two')
  self.assertEqual(posted['puzzles'],['clues'])
  self.assertEqual(posted['atmosphere'],['humor'])
  self.assertEqual(posted['length'],'classic')
  self.assertEqual(set(posted),{'title','story','puzzles','atmosphere','characters','magic','surprises','length','difficulty','extras','submissionRef'})
  self.assertIsNone(p.evaluate("localStorage.getItem(AdventureCreator.DRAFT_PREFIX+AdventureProfiles.effectiveKey())"))

 def test_ambiguous_save_and_recovery_without_duplicate(self):
  p=self.page
  self.register('Demo family')
  self.open_creator()
  p.locator('#creatorAdventureTitle').fill('Interrupted idea')
  p.locator('#creatorStory').fill('A dragon learns ballet.')
  self.mode='hold'
  self.submit()
  expect(p.locator('#creatorSendStatus')).to_have_text('Sending your idea…')
  expect(p.locator('#creatorAdventureTitle')).to_be_disabled()
  expect(p.locator('#creatorSubmitIdea')).to_be_disabled()
  for _ in range(50):
   if self.pending:break
   p.wait_for_timeout(20)
  self.assertIsNotNone(self.pending)
  pending=self.pending
  self.pending=None
  # Simulate a confirmed remote write with a lost response and an intervening navigation.
  self.records[pending.request.url]=pending.request.post_data_json
  p.evaluate("location.hash='#map'")
  expect(p.locator('#chooseScreen')).to_be_visible()
  p.locator('.creator-card-button').click()
  pending.fulfill(status=503,json={'error':'Synthetic connection failure'})
  expect(p.locator('#creatorCheckReceived')).to_be_visible()
  expect(p.locator('#creatorSubmitIdea')).to_be_disabled()
  p.reload()
  expect(p.locator('#syncStatus')).to_have_text('Synced')
  self.open_creator()
  expect(p.locator('#creatorCheckReceived')).to_be_visible()
  self.mode='fail'
  p.locator('#creatorCheckReceived').click()
  expect(p.locator('#creatorSendStatus')).to_have_text("We still couldn't confirm delivery. Try checking again in a moment.")
  self.mode='ok'
  p.locator('#creatorCheckReceived').click()
  expect(p.locator('#creatorSuccessTitle')).to_have_text('Adventure Idea Submitted!')
  self.assertEqual(len([c for c in self.calls if c['method']=='POST']),1)

 def test_failed_draft_persistence_before_post_and_failed_clear_after_success(self):
  p = self.page
  self.register('Demo family')
  p.evaluate("location.hash='#creator'")
  p.locator('#creatorAdventureTitle').fill('Persistence Guard Idea')
  p.locator('#creatorStory').fill('Storage failures before save must stop submission.')
  p.locator('#creatorExtras').fill('Keep every word safe.')
  p.locator('[data-puzzle-id="logic"]').click()
  self.fill_missing_preferences()

  # 1) setItem failure before save aborts before save, preserves draft, and restores controls.
  p.evaluate("""()=>{
   window.__origSet = Storage.prototype.setItem;
   Storage.prototype.setItem = function(k, v) {
    if (k.startsWith(AdventureCreator.DRAFT_PREFIX)) throw Error('Quota exceeded');
    return window.__origSet.call(this, k, v);
   };
  }""")
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  expect(p.locator('#creatorSendStatus')).to_contain_text("couldn't save your draft before sending, so nothing was sent")
  self.assertEqual([c for c in self.calls if c['method'] == 'POST'], [])
  expect(p.locator('#creatorReconcileRow')).to_be_hidden()
  expect(p.locator('#creatorAdventureTitle')).to_be_enabled()
  expect(p.locator('#creatorAdventureTitle')).to_have_value('Persistence Guard Idea')
  expect(p.locator('#creatorStory')).to_have_value('Storage failures before save must stop submission.')
  expect(p.locator('[data-puzzle-id="logic"]')).to_have_attribute('aria-pressed', 'true')
  expect(p.locator('#creatorSubmitIdea')).to_be_enabled()

  # 2) getItem read-back verification mismatch before save also aborts before save.
  p.evaluate("""()=>{
   Storage.prototype.setItem = window.__origSet;
   window.__origGet = Storage.prototype.getItem;
   Storage.prototype.getItem = function(k) {
    if (k.startsWith(AdventureCreator.DRAFT_PREFIX)) return null;
    return window.__origGet.call(this, k);
   };
  }""")
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  expect(p.locator('#creatorSendStatus')).to_contain_text("couldn't save your draft before sending, so nothing was sent")
  self.assertEqual([c for c in self.calls if c['method'] == 'POST'], [])
  expect(p.locator('#creatorSubmitIdea')).to_be_enabled()

  # Recover storage -> submission succeeds normally.
  p.evaluate("()=>{Storage.prototype.getItem = window.__origGet;}")
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  expect(p.locator('#creatorSuccessTitle')).to_have_text('Adventure Idea Submitted!')
  self.assertIsNone(p.evaluate("localStorage.getItem(AdventureCreator.DRAFT_PREFIX+AdventureProfiles.effectiveKey())"))

  # 3) Failed removeItem after confirmed save shows non-resubmission clear notice and keeps pendingSubmission lock if reopened.
  p.get_by_role('button', name='Back to adventures', exact=True).click()
  p.locator('.creator-card-button').click()
  p.locator('#creatorAdventureTitle').fill('Unclearable Draft Idea')
  p.locator('#creatorStory').fill('Already delivered even if browser cannot delete draft.')
  self.fill_missing_preferences()
  p.evaluate("""()=>{
   window.__origRemove = Storage.prototype.removeItem;
   Storage.prototype.removeItem = function(k) {
    if (k.startsWith(AdventureCreator.DRAFT_PREFIX)) throw Error('Remove blocked');
    return window.__origRemove.call(this, k);
   };
  }""")
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  expect(p.locator('#creatorSuccessTitle')).to_have_text('Adventure Idea Submitted!')
  expect(p.locator('#creatorClearNotice')).to_contain_text('No need to send again.')
  expect(p.locator('#creatorSubmitIdea')).to_have_count(0)
  p.evaluate("()=>{Storage.prototype.removeItem = window.__origRemove;}")

  # Stuck localStorage draft still holds pendingSubmission:true, so reopening blocks blind resend until reconciled.
  p.get_by_role('button', name='Back to adventures', exact=True).click()
  p.locator('.creator-card-button').click()
  expect(p.locator('#creatorSendStatus')).to_contain_text("couldn't confirm if your idea was sent")
  expect(p.locator('#creatorSubmitIdea')).to_be_disabled()
  expect(p.locator('#creatorClearDraft')).to_be_disabled()
  expect(p.locator('#creatorAdventureTitle')).to_be_disabled()
  p.locator('#creatorCheckReceived').click()
  expect(p.locator('#creatorSuccessTitle')).to_have_text('Adventure Idea Submitted!')
  expect(p.locator('#creatorClearNotice')).to_have_count(0)
  self.assertIsNone(p.evaluate("localStorage.getItem(AdventureCreator.DRAFT_PREFIX+AdventureProfiles.effectiveKey())"))

