"""Admin-only Adventure Creator browser checks using synthetic accounts and intercepted GitHub endpoints."""
import json
import os
import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile

FIXTURE_TWO = """
const C=require('./games/legendary-adventurers/cloud-credential'),{webcrypto}=require('node:crypto');
(async()=>{
 const config={enabled:true,game:'legendary-adventurers',owner:'Tinygamepals',repo:'game-progress',branch:'main',catalogRevision:3,credentialVersion:1,sessionMinutes:30,profiles:{}};
 config.profiles.demo={profileId:'demo-family-progress',envelope:await C.seal(config,'demo-family-progress','0042','synthetic-demo-token',{crypto:webcrypto})};
 config.profiles.second={profileId:'second-family-progress',envelope:await C.seal(config,'second-family-progress','0097','synthetic-second-token',{crypto:webcrypto})};
 console.log(JSON.stringify(config));
})();
"""
REGISTRY = """window.AdminAccounts={accounts:[{id:'demo',name:'Demo family'},{id:'second',name:'Second family'}],verify:async c=>c==='0042'?{id:'demo',name:'Demo family'}:c==='0097'?{id:'second',name:'Second family'}:null,importOwner:()=>null};"""

class AdventureCreatorUI(unittest.TestCase):
 setUpClass = classmethod(mobile.BonusMobileTests.setUpClass.__func__)
 tearDownClass = classmethod(mobile.BonusMobileTests.tearDownClass.__func__)

 def setUp(self):
  import subprocess
  self.config = json.loads(subprocess.check_output(['node', '-e', FIXTURE_TWO], cwd=mobile.ROOT, text=True))
  self.errors = []
  self.api_calls = []
  self.issue_mode = 'ok'
  self.repo_meta = {'private': True, 'full_name': 'Tinygamepals/game-progress', 'has_issues': True}
  self.created_issues = []
  self.pending_post = None
  self.pending_get = None
  self.context, self.page = self.device()

 def tearDown(self):
  try:
   self.context.close()
  finally:
   self.assertEqual(self.errors, [])

 def device(self):
  context = self.browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=os.environ.get('GAME_BROWSER') != 'chromium')
  context.route('**/cloud-progress-config.js*', lambda route: route.fulfill(status=200, content_type='application/javascript', body='window.CloudProgressConfig=' + json.dumps(self.config) + ';'))
  context.route('**/admin-accounts.js*', lambda route: route.fulfill(status=200, content_type='application/javascript', body=REGISTRY))
  context.route('https://api.github.com/**', self.github)
  page = context.new_page()
  page.on('pageerror', lambda err: self.errors.append(str(err)))
  return context, page

 def github(self, route):
  req = route.request
  url = req.url
  self.api_calls.append({'method': req.method, 'url': url, 'headers': dict(req.headers), 'body': req.post_data_json if req.method == 'POST' else None})
  cors = {'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET,POST,PUT,OPTIONS', 'access-control-allow-headers': 'authorization,content-type,x-github-api-version,accept', 'access-control-expose-headers': 'Link'}
  if req.method == 'OPTIONS':
   route.fulfill(status=204, headers=cors)
   return
  if '/contents/' in url:
   if req.method == 'GET':
    import base64
    pid = 'second-family-progress' if 'second-family-progress' in url else 'demo-family-progress'
    encoded = json.dumps({'schemaVersion': 1, 'game': 'legendary-adventurers', 'profileId': pid, 'revision': 1, 'profileEpoch': '00000000-0000-4000-8000-000000000001', 'catalogRevision': 3, 'adventures': {}}).encode()
    route.fulfill(status=200, headers=cors, json={'type': 'file', 'path': f'legendary-adventurers/{pid}.json', 'encoding': 'base64', 'size': len(encoded), 'sha': '0'*40, 'content': base64.b64encode(encoded).decode()})
   else:
    route.fulfill(status=200, headers=cors, json={'content': {'sha': '1'*40}})
   return
  if url == 'https://api.github.com/repos/Tinygamepals/game-progress':
   if self.issue_mode == 'repo_404':
    route.fulfill(status=404, headers=cors, json={'message': 'Not Found'})
    return
   if self.issue_mode == 'repo_403':
    route.fulfill(status=403, headers=cors, json={'message': 'Resource not accessible'})
    return
   route.fulfill(status=200, headers=cors, json=self.repo_meta)
   return
  if '/issues' in url and req.method == 'GET':
   if self.issue_mode == 'hold_reconcile':
    self.pending_get = route
    return
   if self.issue_mode == 'reconcile_fail':
    route.fulfill(status=503, headers=cors, json={'message': 'Upstream down'})
    return
   if self.issue_mode == 'reconcile_closed_page2':
    if url.endswith('&page=1'):
     items = [{'number': i + 1, 'title': 'Other', 'body': 'None', 'state': 'open', 'labels': []} for i in range(100)]
     route.fulfill(status=200, headers={**cors, 'link': '<https://api.github.com/repos/Tinygamepals/game-progress/issues?page=2>; rel="next"'}, json=items)
    else:
     route.fulfill(status=200, headers=cors, json=self.created_issues)
    return
   route.fulfill(status=200, headers=cors, json=self.created_issues)
   return
  if url == 'https://api.github.com/repos/Tinygamepals/game-progress/issues' and req.method == 'POST':
   if self.issue_mode == 'hold_post':
    self.pending_post = route
    return
   if self.issue_mode == 'post_500':
    route.fulfill(status=500, headers=cors, json={'message': 'Provider internal failure secret-xyz'})
    return
   if self.issue_mode == 'post_429':
    route.fulfill(status=429, headers=cors, json={'message': 'Too many requests'})
    return
   if self.issue_mode == 'post_422_label':
    route.fulfill(status=422, headers=cors, json={'message': 'Validation Failed', 'errors': [{'resource': 'Issue', 'field': 'labels'}]})
    return
   if self.issue_mode == 'post_201_missing_label':
    route.fulfill(status=201, headers=cors, json={'number': 44, 'labels': []})
    return
   if self.issue_mode == 'post_403':
    route.fulfill(status=403, headers=cors, json={'message': 'Integration forbidden'})
    return
   data = req.post_data_json
   issue = {'number': 50 + len(self.created_issues), 'title': data['title'], 'body': data['body'], 'state': 'open', 'labels': [{'name': 'adventure-idea'}]}
   self.created_issues.append(issue)
   route.fulfill(status=201, headers=cors, json=issue)
   return
  route.fulfill(status=404, headers=cors, json={'message': 'Unexpected'})

 def login(self, code='0042', unlock=True):
  p = self.page
  p.goto(self.base + '#home')
  expect(p.locator('.about > summary')).to_be_visible()
  # Hash-only navigation can retain Help state after logout; avoid toggling it closed.
  if not p.locator('.about').evaluate('(el) => el.open'):
   p.locator('.about > summary').click()
  expect(p.locator('#adminCodeEntry')).to_be_visible()
  if not p.locator('#adminLoginDialog').is_visible():
   p.locator('#adminCodeEntry').click()
  expect(p.locator('#adminLoginDialog')).to_be_visible()
  p.locator('#adminCode').fill(code)
  p.locator('#adminLoginSubmit').click()
  p.wait_for_function("document.getElementById('adminAssociateDialog')?.open||document.getElementById('adminLoginError')?.textContent||window.AdventureProfiles?.isAdmin()")
  if p.locator('#adminAssociateDialog').is_visible():
   p.get_by_role('button', name='Add a new profile', exact=True).click()
  expect(p.locator('#profileButton .is-admin')).to_be_visible()
  expect(p.locator('#syncStatus')).to_have_text('Synced')
  # Existing creator form tests start with an already-earned island.
  if unlock:
   p.evaluate('AdventureProfiles.imaginaryUnlocked(true)')

 def test_guest_hides_card_blocks_creator_route_and_preserves_catalog(self):
  p = self.page
  p.goto(self.base + '#map')
  expect(p.locator('.catalog-world')).to_have_count(5)
  expect(p.locator('.world-card')).to_have_count(30)
  expect(p.locator('.creator-catalog-card')).to_have_count(0)
  expect(p.locator('#maxStars')).to_have_text('177')
  p.evaluate("location.hash='#creator'")
  expect(p.locator('#chooseScreen')).to_be_visible()
  expect(p.locator('#creatorScreen')).to_be_hidden()
  self.assertEqual(p.locator('#creatorScreen').inner_html(), '')
  self.assertEqual([c for c in self.api_calls if '/issues' in c['url'] or c['url'].endswith('/game-progress')], [])
  island = p.locator('[data-world="imaginary"]')
  expect(island).to_contain_text('Unlock Requirements')
  # Eight distinct completions without the finale do not unlock.
  p.evaluate("""()=>{const s=AdventureStore.fresh(),cs=AdventureCatalog.visibleCampaigns.filter(c=>!c.finalAdventure).slice(0,8);for(const c of cs)AdventureStore.getAdventure(s,c).completedScenes=c.scenes.map(x=>x.id);AdventureProgress.replace(s)}""")
  p.goto(self.base+'#map')
  expect(island).to_contain_text('8/8')
  expect(island).to_contain_text('Unlock Requirements')
  # The finale counts as one of eight; an unlocked guest still has no creator.
  p.evaluate("""()=>{const s=AdventureStore.fresh(),cs=[...AdventureCatalog.visibleCampaigns.filter(c=>!c.finalAdventure).slice(0,7),AdventureCatalog.visibleCampaigns.find(c=>c.finalAdventure)];for(const c of cs)AdventureStore.getAdventure(s,c).completedScenes=c.scenes.map(x=>x.id);AdventureProgress.replace(s)}""")
  p.goto(self.base+'#map')
  expect(island.locator('.imaginary-requirements')).to_have_count(0)
  expect(island.locator('.creator-catalog-card')).to_have_count(0)
  p.reload()
  expect(island.locator('.imaginary-requirements')).to_have_count(0)
  p.evaluate("location.hash='#creator'")
  expect(p.locator('#chooseScreen')).to_be_visible()

 def test_admin_catalog_card_form_tiles_layout_and_validation(self):
  p = self.page
  self.login('0042', unlock=False)
  self.api_calls.clear()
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
  expect(p.locator('.world-card')).to_have_count(30)
  expect(p.locator('#maxStars')).to_have_text('177')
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
  expect(p.locator('#creatorPuzzleCount')).to_have_text('0 puzzle types selected')

  tiles = p.locator('.creator-puzzle-tile')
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
  expect(p.locator('#creatorPuzzleCount')).to_have_text('1 puzzle type selected')
  tiles.last.click()
  expect(p.locator('#creatorPuzzleCount')).to_have_text('2 puzzle types selected')

  for width, height, expected_cols in [(320, 568, 2), (390, 844, 2), (820, 1180, 3), (1180, 820, 3)]:
   p.set_viewport_size({'width': width, 'height': height})
   cols = len(p.locator('.creator-puzzle-grid').evaluate('n=>getComputedStyle(n).gridTemplateColumns').split())
   self.assertEqual(cols, expected_cols)
   self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))

  p.locator('#creatorSubmitIdea').click()
  expect(p.locator('#creatorTitleError')).to_have_text('Please give your adventure a name.')
  expect(p.locator('#creatorStoryError')).to_have_text('Please tell us your story.')
  expect(p.locator('#confirmDialog')).not_to_be_visible()
  self.assertEqual([c for c in self.api_calls if '/contents/' not in c['url']], [])

 def test_draft_persistence_isolation_confirm_dialog_and_direct_submit(self):
  p = self.page
  self.login('0042')
  self.api_calls.clear()
  p.evaluate("location.hash='#creator'")
  p.locator('#creatorAdventureTitle').fill('  <script>alert(1)</script> 🐉 @hero #5  ')
  p.locator('#creatorStory').fill('Line one\n- bullet <img src=x>\nPing @alice and #42!')
  p.locator('#creatorExtras').fill('Make it funny!\nSecond line')
  p.locator('[data-puzzle-id="clues"]').click()
  p.locator('[data-puzzle-id="surprise"]').click()
  expect(p.locator('#creatorPuzzleCount')).to_have_text('2 puzzle types selected')

  # Navigating back and reloading preserves per-admin draft outside ProgressTools exports/sync.
  p.locator('#creatorScreen .chooser-nav button').click()
  expect(p.locator('#chooseScreen')).to_be_visible()
  p.reload()
  p.evaluate("location.hash='#creator'")
  expect(p.locator('#creatorStory')).to_have_value('Line one\n- bullet <img src=x>\nPing @alice and #42!')
  expect(p.locator('[data-puzzle-id="clues"]')).to_have_attribute('aria-pressed', 'true')
  expect(p.locator('[data-puzzle-id="surprise"]')).to_have_attribute('aria-pressed', 'true')
  packed = p.evaluate("JSON.stringify(ProgressTools.pack(AdventureProgress.snapshot(), 'Demo family'))")
  self.assertNotIn('Line one', packed)
  self.assertNotIn('creator-draft', packed)

  # Logout clears credential and blocks creator without erasing admin:demo's draft; second admin stays isolated.
  p.evaluate("location.hash='#home'")
  p.locator('.about > summary').click()
  p.locator('#adminLogout').click()
  expect(p.locator('#profileButton')).not_to_contain_text('Demo family')
  p.evaluate("location.hash='#creator'")
  expect(p.locator('#chooseScreen')).to_be_visible()

  self.login('0097')
  p.evaluate("location.hash='#creator'")
  expect(p.locator('#creatorStory')).to_have_value('')

  p.evaluate("location.hash='#home'")
  p.locator('.about > summary').click()
  # Logout reloads the document; wait for the new page rather than the transient guest label.
  with p.expect_event('load'):
   p.locator('#adminLogout').click()
  expect(p.locator('#profileButton')).to_contain_text('Player 1')
  self.login('0042')
  self.api_calls.clear()
  p.evaluate("location.hash='#creator'")
  expect(p.locator('#creatorStory')).to_have_value('Line one\n- bullet <img src=x>\nPing @alice and #42!')

  # Submit opens shared confirmation dialog without a separate review screen; Keep editing sends zero requests.
  p.locator('#creatorSubmitIdea').click()
  expect(p.locator('#confirmDialog')).to_be_visible()
  expect(p.locator('#confirmTitle')).to_have_text('Ready to send your adventure?')
  expect(p.locator('#confirmText')).to_have_text('Make sure a grown-up has checked your idea.')
  expect(p.locator('#confirmCancel')).to_have_text('Keep editing')
  expect(p.locator('#confirmAction')).to_have_text('Send idea')
  self.assertEqual([c for c in self.api_calls if '/contents/' not in c['url']], [])
  p.locator('#confirmCancel').click()
  expect(p.locator('#confirmDialog')).not_to_be_visible()
  expect(p.locator('#creatorStory')).to_have_value('Line one\n- bullet <img src=x>\nPing @alice and #42!')

  # Confirming sends GET repo check + POST /issues directly (zero pre-POST GET /issues searches).
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  expect(p.locator('#creatorSuccessTitle')).to_have_text('Your idea is on its way!')
  expect(p.locator('#creatorLabelNotice')).to_have_count(0)
  self.assertIsNone(p.evaluate("localStorage.getItem(AdventureCreator.DRAFT_PREFIX+'admin:demo')"))
  issue_calls = [c for c in self.api_calls if '/contents/' not in c['url']]
  self.assertEqual([(c['method'], c['url'].endswith('/issues')) for c in issue_calls], [('GET', False), ('POST', True)])
  posted = issue_calls[1]['body']
  self.assertTrue(posted['title'].startswith('LA Idea: '))
  self.assertEqual(posted['labels'], ['adventure-idea'])
  self.assertNotIn('Demo family', posted['body'])
  self.assertNotIn('demo-family-progress', posted['body'])
  self.assertNotIn('synthetic-demo-token', posted['body'])
  self.assertIn('Hidden clues, Surprise me!', posted['body'])
  self.assertIn('\\- bullet &lt;img src=x&gt;', posted['body'])
  self.assertIn('`@alice`', posted['body'])

 def test_setup_errors_missing_label_double_tap_and_ambiguous_recovery(self):
  p = self.page
  self.login('0042')
  p.evaluate("location.hash='#creator'")
  p.locator('#creatorAdventureTitle').fill('The Marshmallow Castle')
  p.locator('#creatorStory').fill('A giant marshmallow fell from the sky!')
  p.locator('[data-puzzle-id="codes"]').click()

  # Missing credential -> setup screen with NO token entry field, draft kept.
  p.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('tinygamepals-cloud-session')).forEach(k=>localStorage.removeItem(k)); Object.keys(sessionStorage).filter(k=>k.startsWith('tinygamepals-cloud-session')).forEach(k=>sessionStorage.removeItem(k));")
  p.reload()
  p.evaluate("location.hash='#creator'")
  expect(p.locator('#creatorSetupTitle')).to_have_text("Adventure Creator isn't ready yet")
  expect(p.locator('#creatorScreen input[type="password"]')).to_have_count(0)
  self.assertIsNotNone(p.evaluate("localStorage.getItem(AdventureCreator.DRAFT_PREFIX+'admin:demo')"))

  # Restore unlocked session via logout + login -> draft intact.
  p.evaluate("location.hash='#home'")
  p.locator('.about > summary').click()
  # Wait for the logout-triggered document reload before interacting again.
  with p.expect_event('load'):
   p.locator('#adminLogout').click()
  expect(p.locator('#profileButton')).to_contain_text('Player 1')
  self.login('0042')
  p.evaluate("location.hash='#creator'")

  # Repo 403 -> setup screen without leaked provider text; draft preserved.
  self.issue_mode = 'repo_403'
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  expect(p.locator('#creatorSetupTitle')).to_have_text("Adventure Creator isn't ready yet")
  self.assertNotIn('Resource not accessible', p.locator('#creatorScreen').inner_text())

  # Public repo -> fails closed before POST.
  self.issue_mode = 'ok'
  self.repo_meta = {'private': False, 'full_name': 'Tinygamepals/game-progress', 'has_issues': True}
  p.get_by_role('button', name='Back to adventures', exact=True).click()
  p.locator('.creator-card-button').click()
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  expect(p.locator('#creatorSetupTitle')).to_have_text("Adventure Creator isn't ready yet")
  self.assertEqual([c for c in self.api_calls if c['method'] == 'POST'], [])
  self.repo_meta = {'private': True, 'full_name': 'Tinygamepals/game-progress', 'has_issues': True}

  # 422 missing label -> setup screen (draft preserved); 429 -> inline error + enabled retry; Clear draft cancels/confirms.
  p.get_by_role('button', name='Back to adventures', exact=True).click()
  p.locator('.creator-card-button').click()
  self.issue_mode = 'post_422_label'
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  expect(p.locator('#creatorSetupTitle')).to_have_text("Adventure Creator isn't ready yet")
  self.assertIsNotNone(p.evaluate("localStorage.getItem(AdventureCreator.DRAFT_PREFIX+'admin:demo')"))

  p.get_by_role('button', name='Back to adventures', exact=True).click()
  p.locator('.creator-card-button').click()
  self.issue_mode = 'post_429'
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  expect(p.locator('#creatorSendStatus')).to_have_text("Your idea couldn't be sent. Please try again.")
  expect(p.locator('#creatorSubmitIdea')).to_be_enabled()
  expect(p.locator('#creatorReconcileRow')).to_be_hidden()

  # Ambiguous 500 persists pendingSubmission, disables resend across reload, and uses single inline Check button (no checkbox).
  self.issue_mode = 'post_500'
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  expect(p.locator('#creatorSendStatus')).to_have_text("We couldn't confirm if your idea was sent. Check delivery before trying again.")
  expect(p.locator('#creatorSubmitIdea')).to_be_disabled()
  expect(p.locator('#creatorCheckReceived')).to_be_visible()
  expect(p.locator('#creatorScreen input[type="checkbox"]')).to_have_count(0)
  saved = p.evaluate("JSON.parse(localStorage.getItem(AdventureCreator.DRAFT_PREFIX+'admin:demo'))")
  self.assertTrue(saved['pendingSubmission'])

  p.reload()
  p.evaluate("location.hash='#creator'")
  expect(p.locator('#creatorSendStatus')).to_have_text("We couldn't confirm if your idea was sent. Check delivery before trying again.")
  expect(p.locator('#creatorSubmitIdea')).to_be_disabled()
  expect(p.locator('#creatorCheckReceived')).to_be_visible()

  # Failed reconcile keeps Submit disabled & draft saved; clean not-found reconcile clears pendingSubmission and re-enables Submit.
  self.issue_mode = 'reconcile_fail'
  p.locator('#creatorCheckReceived').click()
  expect(p.locator('#creatorSendStatus')).to_have_text("We still couldn't confirm delivery. Try checking again in a moment.")
  expect(p.locator('#creatorSubmitIdea')).to_be_disabled()

  self.issue_mode = 'ok'
  p.locator('#creatorCheckReceived').click()
  expect(p.locator('#creatorSendStatus')).to_have_text("We checked and your idea wasn't sent yet. You can send it now.")
  expect(p.locator('#creatorSubmitIdea')).to_be_enabled()
  expect(p.locator('#creatorReconcileRow')).to_be_hidden()

  # Ambiguous again, then paginated page-2 closed unlabeled match -> confirmed success with missing-label note, zero extra POST.
  ref = saved['submissionRef']
  self.created_issues.append({'number': 91, 'title': 'Renamed', 'body': 'Story\n\nSubmission reference: ' + ref, 'state': 'closed', 'labels': []})
  self.issue_mode = 'post_500'
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  expect(p.locator('#creatorCheckReceived')).to_be_visible()
  self.issue_mode = 'reconcile_closed_page2'
  p.locator('#creatorCheckReceived').click()
  expect(p.locator('#creatorSuccessTitle')).to_have_text('Your idea is on its way!')
  expect(p.locator('#creatorLabelNotice')).to_contain_text('no need to send again')
  self.assertIsNone(p.evaluate("localStorage.getItem(AdventureCreator.DRAFT_PREFIX+'admin:demo')"))

  # Verify Clear draft + 201 without label succeeds cleanly and disables double tap during in-flight POST.
  self.api_calls.clear()
  self.created_issues.clear()
  self.issue_mode = 'hold_post'
  p.get_by_role('button', name='Back to adventures', exact=True).click()
  p.locator('.creator-card-button').click()
  p.locator('#creatorAdventureTitle').fill('Scratch Draft')
  p.locator('#creatorClearDraft').click()
  expect(p.locator('#confirmTitle')).to_have_text('Clear this draft?')
  p.locator('#confirmAction').click()
  expect(p.locator('#creatorAdventureTitle')).to_have_value('')

  p.locator('#creatorAdventureTitle').fill('Second Idea')
  p.locator('#creatorStory').fill('A dragon makes pancakes!')
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  expect(p.locator('#creatorSendStatus')).to_have_text('Sending your idea…')
  expect(p.locator('#creatorSubmitIdea')).to_be_disabled()
  for _ in range(50):
   if self.pending_post: break
   p.wait_for_timeout(20)
  self.assertIsNotNone(self.pending_post)
  # pendingSubmission was already persisted before POST was issued.
  self.assertTrue(p.evaluate("JSON.parse(localStorage.getItem(AdventureCreator.DRAFT_PREFIX+'admin:demo')).pendingSubmission"))
  post_calls = [c for c in self.api_calls if c['method'] == 'POST']
  self.assertEqual(len(post_calls), 1)
  req = self.pending_post
  self.pending_post = None
  req.fulfill(status=201, headers={'access-control-allow-origin': '*'}, json={'number': 99, 'labels': []})
  expect(p.locator('#creatorSuccessTitle')).to_have_text('Your idea is on its way!')
  expect(p.locator('#creatorLabelNotice')).to_contain_text('adventure-idea label is missing')
  self.assertIsNone(p.evaluate("localStorage.getItem(AdventureCreator.DRAFT_PREFIX+'admin:demo')"))

 def test_interrupted_leave_reopen_and_profile_switch_invalidate_stale_requests(self):
  p = self.page
  self.login('0042')
  p.evaluate("location.hash='#creator'")
  p.locator('#creatorAdventureTitle').fill('Interrupted Idea')
  p.locator('#creatorStory').fill('Leaving mid-send must invalidate callbacks.')
  self.issue_mode = 'hold_post'
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  for _ in range(50):
   if self.pending_post: break
   p.wait_for_timeout(20)
  self.assertIsNotNone(self.pending_post)

  # Close and immediately reopen creator while previous request hasn't resolved cleanly yet.
  p.evaluate("location.hash='#map'")
  expect(p.locator('#chooseScreen')).to_be_visible()
  p.locator('.creator-card-button').click()
  expect(p.locator('#creatorTitle')).to_have_text('✏️ Adventure Creator')
  expect(p.locator('#creatorCheckReceived')).to_be_visible()
  expect(p.locator('#creatorSubmitIdea')).to_be_disabled()
  self.pending_post.fulfill(status=201, headers={'access-control-allow-origin': '*'}, json={'number': 100, 'labels': [{'name': 'adventure-idea'}]})
  self.pending_post = None
  p.wait_for_timeout(50)
  expect(p.locator('#creatorTitle')).to_have_text('✏️ Adventure Creator')
  expect(p.locator('#creatorSuccessTitle')).to_have_count(0)
  self.assertIsNotNone(p.evaluate("localStorage.getItem(AdventureCreator.DRAFT_PREFIX+'admin:demo')"))

  # Reset pendingSubmission via clean check, resend, and test profile switch mid-send.
  self.issue_mode = 'ok'
  p.locator('#creatorCheckReceived').click()
  expect(p.locator('#creatorSubmitIdea')).to_be_enabled()
  self.issue_mode = 'hold_post'
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  for _ in range(50):
   if self.pending_post: break
   p.wait_for_timeout(20)
  self.assertIsNotNone(self.pending_post)
  p.evaluate("AdventureProfiles.select('p1')")
  expect(p.locator('#creatorScreen')).to_be_hidden()
  self.pending_post.fulfill(status=201, headers={'access-control-allow-origin': '*'}, json={'number': 101, 'labels': [{'name': 'adventure-idea'}]})
  self.pending_post = None
  p.wait_for_timeout(50)
  self.assertIsNotNone(p.evaluate("localStorage.getItem(AdventureCreator.DRAFT_PREFIX+'admin:demo')"))

 def test_failed_draft_persistence_before_post_and_failed_clear_after_success(self):
  p = self.page
  self.login('0042')
  self.api_calls.clear()
  p.evaluate("location.hash='#creator'")
  p.locator('#creatorAdventureTitle').fill('Persistence Guard Idea')
  p.locator('#creatorStory').fill('Storage failures before POST must stop submission.')
  p.locator('#creatorExtras').fill('Keep every word safe.')
  p.locator('[data-puzzle-id="logic"]').click()

  # 1) setItem failure before POST aborts before POST, preserves draft, and restores controls.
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
  self.assertEqual([c for c in self.api_calls if c['method'] == 'POST'], [])
  expect(p.locator('#creatorReconcileRow')).to_be_hidden()
  expect(p.locator('#creatorAdventureTitle')).to_be_enabled()
  expect(p.locator('#creatorAdventureTitle')).to_have_value('Persistence Guard Idea')
  expect(p.locator('#creatorStory')).to_have_value('Storage failures before POST must stop submission.')
  expect(p.locator('[data-puzzle-id="logic"]')).to_have_attribute('aria-pressed', 'true')
  expect(p.locator('#creatorSubmitIdea')).to_be_enabled()

  # 2) getItem read-back verification mismatch before POST also aborts before POST.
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
  self.assertEqual([c for c in self.api_calls if c['method'] == 'POST'], [])
  expect(p.locator('#creatorSubmitIdea')).to_be_enabled()

  # Recover storage -> submission succeeds normally.
  p.evaluate("()=>{Storage.prototype.getItem = window.__origGet;}")
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  expect(p.locator('#creatorSuccessTitle')).to_have_text('Your idea is on its way!')
  self.assertIsNone(p.evaluate("localStorage.getItem(AdventureCreator.DRAFT_PREFIX+'admin:demo')"))

  # 3) Failed removeItem after confirmed 201 shows non-resubmission clear notice and keeps pendingSubmission lock if reopened.
  p.get_by_role('button', name='Back to adventures', exact=True).click()
  p.locator('.creator-card-button').click()
  p.locator('#creatorAdventureTitle').fill('Unclearable Draft Idea')
  p.locator('#creatorStory').fill('Already delivered even if browser cannot delete draft.')
  p.evaluate("""()=>{
   window.__origRemove = Storage.prototype.removeItem;
   Storage.prototype.removeItem = function(k) {
    if (k.startsWith(AdventureCreator.DRAFT_PREFIX)) throw Error('Remove blocked');
    return window.__origRemove.call(this, k);
   };
  }""")
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  expect(p.locator('#creatorSuccessTitle')).to_have_text('Your idea is on its way!')
  expect(p.locator('#creatorClearNotice')).to_contain_text('No need to send again.')
  expect(p.locator('#creatorSubmitIdea')).to_have_count(0)
  p.evaluate("()=>{Storage.prototype.removeItem = window.__origRemove;}")

  # Stuck localStorage draft still holds pendingSubmission:true, so reopening blocks blind POST until reconciled.
  p.get_by_role('button', name='Back to adventures', exact=True).click()
  p.locator('.creator-card-button').click()
  expect(p.locator('#creatorSendStatus')).to_contain_text("couldn't confirm if your idea was sent")
  expect(p.locator('#creatorSubmitIdea')).to_be_disabled()
  expect(p.locator('#creatorClearDraft')).to_be_disabled()
  expect(p.locator('#creatorAdventureTitle')).to_be_disabled()
  p.locator('#creatorCheckReceived').click()
  expect(p.locator('#creatorSuccessTitle')).to_have_text('Your idea is on its way!')
  expect(p.locator('#creatorClearNotice')).to_have_count(0)
  self.assertIsNone(p.evaluate("localStorage.getItem(AdventureCreator.DRAFT_PREFIX+'admin:demo')"))

 def test_controls_locked_during_sending_checking_and_unresolved_states(self):
  p = self.page
  def assert_locked(expected_locked, busy=False):
   for sel in ['#creatorAdventureTitle', '#creatorStory', '#creatorExtras', '#creatorClearDraft', '#creatorSubmitIdea']:
    if expected_locked: expect(p.locator(sel)).to_be_disabled()
    else: expect(p.locator(sel)).to_be_enabled()
   self.assertTrue(p.locator('.creator-puzzle-tile').evaluate_all('(ns,v)=>ns.length===15&&ns.every(n=>n.disabled===v)', expected_locked))
   if busy: expect(p.locator('#creatorScreen .chooser-nav button')).to_be_disabled()
   else: expect(p.locator('#creatorScreen .chooser-nav button')).to_be_enabled()
   if p.locator('#creatorCheckReceived').is_visible():
    if busy: expect(p.locator('#creatorCheckReceived')).to_be_disabled()
    else: expect(p.locator('#creatorCheckReceived')).to_be_enabled()

  self.login('0042')
  p.evaluate("location.hash='#creator'")
  p.locator('#creatorAdventureTitle').fill('Locked Form Idea')
  p.locator('#creatorStory').fill('Inputs and tiles must lock while requests run.')
  p.locator('#creatorExtras').fill('Original extras')
  p.locator('[data-puzzle-id="logic"]').click()
  assert_locked(False, busy=False)

  # Sending phase: all editable fields, tiles, Clear, Send, and Back are disabled.
  self.issue_mode = 'hold_post'
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  for _ in range(50):
   if self.pending_post: break
   p.wait_for_timeout(20)
  self.assertIsNotNone(self.pending_post)
  assert_locked(True, busy=True)
  req = self.pending_post
  self.pending_post = None
  self.assertEqual(req.request.post_data_json['title'], 'LA Idea: Locked Form Idea')
  req.fulfill(status=500, headers={'access-control-allow-origin': '*'}, json={'message': 'Server error'})

  # Unresolved phase: editable fields, tiles, Clear, and Send remain disabled; Check and Back are enabled.
  expect(p.locator('#creatorCheckReceived')).to_be_visible()
  assert_locked(True, busy=False)
  p.reload()
  p.evaluate("location.hash='#creator'")
  expect(p.locator('#creatorCheckReceived')).to_be_visible()
  assert_locked(True, busy=False)

  # Checking phase: Check and Back become disabled too.
  self.issue_mode = 'hold_reconcile'
  p.locator('#creatorCheckReceived').click()
  for _ in range(50):
   if self.pending_get: break
   p.wait_for_timeout(20)
  self.assertIsNotNone(self.pending_get)
  assert_locked(True, busy=True)
  get_req = self.pending_get
  self.pending_get = None
  get_req.fulfill(status=503, headers={'access-control-allow-origin': '*'}, json={'message': 'Unavailable'})
  assert_locked(True, busy=False)

  # Clean not-found reconcile restores idle state and unlocks all controls.
  p.locator('#creatorCheckReceived').click()
  for _ in range(50):
   if self.pending_get: break
   p.wait_for_timeout(20)
  self.assertIsNotNone(self.pending_get)
  get_req = self.pending_get
  self.pending_get = None
  get_req.fulfill(status=200, headers={'access-control-allow-origin': '*'}, json=[])
  expect(p.locator('#creatorSendStatus')).to_contain_text("wasn't sent yet")
  assert_locked(False, busy=False)

  # Confirmed definite failure (429) also restores all controls.
  self.issue_mode = 'post_429'
  p.locator('#creatorSubmitIdea').click()
  p.locator('#confirmAction').click()
  expect(p.locator('#creatorSendStatus')).to_have_text("Your idea couldn't be sent. Please try again.")
  assert_locked(False, busy=False)
