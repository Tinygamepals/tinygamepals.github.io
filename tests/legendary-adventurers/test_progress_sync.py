"""Cloud-enabled integration against an intercepted synthetic GitHub Contents service."""
import base64
import json
import os
from pathlib import Path
import subprocess
import unittest
import uuid
from playwright.sync_api import expect
import test_bonus_mobile as mobile

FIXTURE = """
const C=require('./games/legendary-adventurers/cloud-credential'),{webcrypto}=require('node:crypto');
(async()=>{const config={enabled:true,game:'legendary-adventurers',owner:'Tinygamepals',repo:'game-progress',branch:'main',catalogRevision:1,credentialVersion:1,sessionMinutes:30,profiles:{}};const profileId='demo-family-progress';config.profiles.demo={profileId,envelope:await C.seal(config,profileId,'0042','synthetic-browser-token',{crypto:webcrypto})};console.log(JSON.stringify(config));})();
"""
REGISTRY = """window.AdminAccounts={accounts:[{id:'demo',name:'Demo family'}],verify:async code=>code==='0042'?{id:'demo',name:'Demo family'}:null,importOwner:()=>null};"""

class ProgressSyncUI(unittest.TestCase):
    setUpClass = classmethod(mobile.BonusMobileTests.setUpClass.__func__)
    tearDownClass = classmethod(mobile.BonusMobileTests.tearDownClass.__func__)

    def setUp(self):
        self.config=json.loads(subprocess.check_output(['node','-e',FIXTURE],cwd=mobile.ROOT,text=True))
        self.record=None;self.blob=1;self.puts=0;self.gets=0;self.errors=[]
        self.context,self.page=self.device()
        self.page.goto(self.base+'#home')
        catalog=self.page.evaluate('AdventureCatalog.visibleCampaigns.map(c=>({id:c.id,version:c.version||1,scenes:c.scenes.map(s=>s.id)}))')
        epoch=str(uuid.uuid4())
        self.record={'schemaVersion':1,'game':'legendary-adventurers','profileId':'demo-family-progress','revision':1,'profileEpoch':epoch,'catalogRevision':1,'adventures':{str(c['id']):{'version':c['version'],'epoch':str(uuid.uuid4()),'completedScenes':['chest'] if c['id']==1 else []} for c in catalog}}

    def tearDown(self):
        self.context.close()
        self.assertEqual(self.errors,[])

    def device(self, state=None):
        context=self.browser.new_context(viewport={'width':390,'height':844},has_touch=os.environ.get('GAME_BROWSER')!='chromium',storage_state=state)
        context.add_init_script("Object.defineProperty(navigator,'onLine',{get:()=>sessionStorage.getItem('test-offline')!=='1'});")
        context.route('**/cloud-progress-config.js*',lambda route: route.fulfill(status=200,content_type='application/javascript',body='window.CloudProgressConfig='+json.dumps(self.config)+';'))
        context.route('**/admin-accounts.js*',lambda route: route.fulfill(status=200,content_type='application/javascript',body=REGISTRY))
        context.route('https://api.github.com/**',self.github)
        page=context.new_page();page.on('pageerror',lambda error:self.errors.append(str(error)))
        return context,page

    def github(self,route):
        req=route.request
        headers={'access-control-allow-origin':'*','access-control-allow-methods':'GET,PUT,OPTIONS','access-control-allow-headers':'authorization,content-type,x-github-api-version,accept'}
        if req.method=='OPTIONS':route.fulfill(status=204,headers=headers);return
        self.assertIn('/game-progress/contents/legendary-adventurers/demo-family-progress.json',req.url)
        self.assertEqual(req.headers.get('authorization'),'Bearer synthetic-browser-token')
        if req.method=='GET':
            if getattr(self,'failure_status',None):
                route.fulfill(status=self.failure_status,headers=headers,json={'message':'Resource not accessible by integration'});return
            self.gets+=1
            encoded=json.dumps(self.record,separators=(',',':')).encode()
            route.fulfill(status=200,headers=headers,json={'type':'file','path':'legendary-adventurers/demo-family-progress.json','encoding':'base64','size':len(encoded),'sha':str(self.blob).zfill(40),'content':base64.b64encode(encoded).decode()})
        else:
            self.assertEqual(req.method,'PUT');data=req.post_data_json
            if data['sha']!=str(self.blob).zfill(40):route.fulfill(status=409,headers=headers,json={'message':'Conflict'});return
            self.record=json.loads(base64.b64decode(data['content']));self.blob+=1;self.puts+=1
            route.fulfill(status=200,headers=headers,json={'content':{'sha':str(self.blob).zfill(40)}})

    def login(self,p):
        p.goto(self.base+'#home');p.locator('.about > summary').click();p.locator('#adminCodeEntry').click()
        p.locator('#adminCode').fill('0041');p.locator('#adminLoginSubmit').click();expect(p.locator('#adminLoginError')).to_have_text('Incorrect code. Try again.')
        p.locator('#adminCode').fill('0042');p.locator('#adminLoginSubmit').click()
        p.locator('#adminAssociateDialog').get_by_role('button',name='Add a new profile',exact=True).click()
        expect(p.locator('#syncStatus')).to_have_text('Synced')
        expect(p.locator('#totalStars')).to_have_text('1')
        expect(p.locator('#profileButton .profile-name')).to_have_css('color','rgb(138, 90, 11)')

    def earn_shelter(self,p):
        p.evaluate("location.hash='#adventure-1'")
        expect(p.locator('#sceneTitle')).to_have_text('The storm shelter')
        answer=p.evaluate('AdventureProgress.resolved().answers[0]')
        p.locator('[data-choice-value="'+answer+'"]').click()
        expect(p.locator('#next')).to_be_visible()
        expect(p.locator('#totalStars')).to_have_text('2')

    def test_pin_login_two_devices_remote_credit_and_logout(self):
        p=self.page;self.login(p)
        second_context,second=self.device()
        try:
            self.login(second);second.evaluate("location.hash='#adventure-1'")
            second.locator('#puzzleControls').evaluate("e=>e.dataset.interaction='kept'")
            self.earn_shelter(p);p.evaluate('FamilyCloud.syncNow()')
            second.evaluate('FamilyCloud.syncNow()')
            expect(second.locator('#totalStars')).to_have_text('2')
            expect(second.locator('#puzzleControls')).to_have_attribute('data-interaction','kept')
            expect(second.locator('#next')).to_be_visible()
            second.locator('#next').click();expect(second.locator('#sceneTitle')).not_to_have_text('The storm shelter')
            self.assertEqual(self.puts,1)
            for width,height in [(390,844),(820,1180),(1180,820),(1280,800)]:
                p.set_viewport_size({'width':width,'height':height})
                self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
                self.capture(p,'synced-'+str(width))
            self.assertFalse(p.evaluate("Object.entries(localStorage).filter(([k])=>k.startsWith('legendary-adventurers-progress')).some(([,v])=>v.includes('synthetic-browser-token'))"))
            p.evaluate("location.hash='#home'");p.locator('.about > summary').click();p.locator('#adminLogout').click()
            expect(p.locator('#profileButton')).to_contain_text('Player 1')
            self.assertEqual(p.evaluate("Object.keys(sessionStorage).filter(k=>k.startsWith('tinygamepals-cloud-session')).length"),0)
        finally:second_context.close()

    def test_offline_journal_reload_reset_fencing_and_confirmation_conflict(self):
        p=self.page;self.login(p);self.earn_shelter(p);p.evaluate('FamilyCloud.syncNow()')
        p.evaluate("sessionStorage.setItem('test-offline','1')")
        p.locator('#next').click();answer=p.evaluate('AdventureProgress.resolved().answer');p.locator('#answer').fill(str(answer));p.get_by_role('button',name='Check answer',exact=True).click()
        expect(p.locator('#totalStars')).to_have_text('3')
        p.reload();expect(p.locator('#syncStatus')).to_have_text('No internet');expect(p.locator('#totalStars')).to_have_text('3');self.capture(p,'offline-phone')
        p.locator('#newPlaythrough').click();expect(p.locator('#confirmDialog')).to_be_visible();p.locator('#confirmAction').click();expect(p.locator('#newPlaythrough')).to_be_enabled();expect(p.locator('#syncStatus')).to_have_text('No internet');expect(p.locator('#totalStars')).to_have_text('3')
        self.record['adventures']['1']['epoch']=str(uuid.uuid4());self.record['adventures']['1']['completedScenes']=[];self.record['revision']+=1;self.blob+=1
        p.evaluate("sessionStorage.removeItem('test-offline')");p.evaluate('FamilyCloud.syncNow()')
        expect(p.locator('#totalStars')).to_have_text('0');self.assertEqual(p.evaluate('FamilyCloud.pending().length'),0)
        p.locator('#newPlaythrough').click();expect(p.locator('#confirmDialog')).to_be_visible()
        self.record['adventures']['1']['completedScenes']=['chest'];self.record['revision']+=1;self.blob+=1
        p.locator('#confirmDialog button[value="confirm"]').click()
        expect(p.locator('#syncStatus')).to_have_text('Sync conflict');expect(p.locator('#storageNotice')).to_have_text('')
        self.assertEqual(self.record['adventures']['1']['completedScenes'],['chest'])
        p.evaluate('FamilyCloud.syncNow()');expect(p.locator('#totalStars')).to_have_text('1')

    def capture(self,p,name):
        directory=os.environ.get('SYNC_QA_DIR')
        if directory:
            Path(directory).mkdir(parents=True,exist_ok=True)
            p.screenshot(path=str(Path(directory)/(name+'.png')),full_page=True)

    def test_new_tab_remembers_login_and_offline_import_cannot_replace_cloud(self):
        p=self.page;self.login(p)
        new=self.context.new_page();new.on('pageerror',lambda error:self.errors.append(str(error)))
        try:
            new.goto(self.base+'#home')
            expect(new.locator('#syncStatus')).to_have_text('Synced')
            self.assertTrue(new.locator('#syncNow').evaluate('e=>e.hidden'))
            self.assertFalse(new.evaluate('FamilyCloud.needsUnlock()'))
            new.locator('.about > summary').click()
            self.capture(new,'help-phone')
            new.evaluate("sessionStorage.setItem('test-offline','1')")
            exported=new.evaluate("ProgressTools.pack(AdventureStore.fresh(),'Demo family')")
            new.locator('#progressFile').set_input_files({'name':'synthetic-progress.json','mimeType':'application/json','buffer':json.dumps(exported).encode()})
            expect(new.locator('#progressStatus')).to_contain_text('Connect and sign in again')
            expect(new.locator('#totalStars')).to_have_text('1')
            expect(new.locator('#confirmDialog')).not_to_be_visible()
            self.assertEqual(self.puts,0)
        finally:new.close()

    def test_puzzle_interactions_do_not_sync_and_retry_is_event_driven(self):
        p=self.page;self.login(p);p.evaluate("location.hash='#adventure-1'")
        expect(p.locator('#sceneTitle')).to_have_text('The storm shelter')
        gets,puts=self.gets,self.puts
        wrong=p.evaluate('AdventureProgress.resolved().options.find(x=>!AdventureProgress.resolved().answers.includes(x))')
        p.locator('[data-choice-value="'+wrong+'"]').click()
        p.locator('#hint').click()
        p.evaluate('new Promise(requestAnimationFrame)')
        self.assertEqual((self.gets,self.puts),(gets,puts))
        p.evaluate("sessionStorage.setItem('test-offline','1')")
        answer=p.evaluate('AdventureProgress.resolved().answers[0]')
        p.locator('[data-choice-value="'+answer+'"]').click()
        expect(p.locator('#syncStatus')).to_have_text('No internet')
        expect(p.locator('#copySyncError')).to_be_hidden()
        expect(p.locator('#syncRetryIcon')).to_be_visible()
        expect(p.locator('#syncRetry')).to_have_css('color','rgb(146, 112, 14)')
        self.assertFalse(p.locator('#syncNow').evaluate('e=>e.hidden'))
        self.assertEqual(self.puts,puts)
        p.evaluate("sessionStorage.removeItem('test-offline')")
        self.assertEqual(self.puts,puts)
        p.evaluate('FamilyCloud.syncNow()')
        expect(p.locator('#syncStatus')).to_have_text('Synced')
        self.assertEqual(self.puts,puts+1)

    def test_copy_error_redacts_diagnostics_and_hides_after_recovery(self):
        p=self.page;p.add_init_script("Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.copiedDiagnostic=text}}});")
        self.login(p);expect(p.locator('#copySyncError')).to_be_hidden()
        self.failure_status=403;p.evaluate('FamilyCloud.syncNow().catch(()=>{})')
        expect(p.locator('#syncStatus')).to_have_text('Sync failed')
        expect(p.locator('#copySyncError')).to_have_accessible_name('Copy error logs')
        self.assertFalse(p.locator('#syncNow').evaluate('e=>e.hidden'))
        for w,h in [(320,568),(390,844)]:
            p.set_viewport_size({'width':w,'height':h})
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
            geom=p.evaluate("""()=>{const s=document.querySelector('#syncStatus').getBoundingClientRect(),b=document.querySelector('#copySyncError').getBoundingClientRect(),p=document.querySelector('#profileButton').getBoundingClientRect();const strip=document.querySelector('.profile-strip'),style=getComputedStyle(strip);return{s,b,p,iw:innerWidth,edge:strip.getBoundingClientRect().right-parseFloat(style.paddingRight)-parseFloat(style.borderRightWidth)};}""")
            self.assertGreaterEqual(geom['b']['x'],0);self.assertLessEqual(geom['b']['right'],geom['iw']+1)
            self.assertGreater(geom['b']['height'],0);self.assertLessEqual(abs(geom['s']['y']+geom['s']['height']/2-(geom['b']['y']+geom['b']['height']/2)),20)
            self.assertGreaterEqual(geom['b']['x'],geom['s']['right']-1)
            self.assertAlmostEqual(geom['b']['right'],geom['edge'],delta=1)
            if w==390:self.assertGreaterEqual(geom['s']['x'],geom['p']['right']-1)
        p.locator('#copySyncError').click();expect(p.locator('#syncCopyFeedback')).to_have_text('Copied!')
        expect(p.locator('#copySyncError')).to_have_accessible_name('Copy error logs')
        expect(p.locator('#syncCopyFeedback')).to_have_css('color','rgb(82, 109, 117)')
        text=p.evaluate('window.copiedDiagnostic');report=json.loads(text)
        self.assertEqual(report['http'],{'method':'GET','status':403})
        self.assertEqual(report['errors'][0]['code'],'permission')
        self.assertEqual(report['errors'][0]['message'],'permission')
        self.assertNotIn('Resource not accessible by integration',text)
        self.assertTrue(report['errors'][0]['stack']);self.assertTrue(report['timestamp'])
        self.assertTrue(report['gameBuildVersion']);self.assertEqual(report['pendingStars'],0)
        self.assertNotIn('synthetic-browser-token',text);self.assertNotIn('0042',text)
        self.assertNotIn('demo-family-progress',text);self.assertNotIn('completedScenes',text)
        expect(p.locator('#syncCopyFeedback')).to_have_text('')
        for http,label in [(409,'Sync conflict'),(503,'Server error')]:
            self.failure_status=http;p.locator('#syncStatus').click();expect(p.locator('#syncStatus')).to_have_text(label)
            expect(p.locator('#copySyncError')).to_be_visible()
            expect(p.locator('#syncRetry')).to_have_css('color','rgb(196, 61, 61)')
        self.failure_status=None;p.locator('#syncStatus').click()
        expect(p.locator('#syncStatus')).to_have_text('Synced');expect(p.locator('#copySyncError')).to_be_hidden()
        expect(p.locator('#syncRetryIcon')).to_be_hidden()
        expect(p.locator('#syncRetry')).to_be_disabled()
        self.assertIsNone(p.evaluate('FamilyCloud.diagnostics()'))
        self.assertTrue(p.locator('#syncNow').evaluate('e=>e.hidden'))
        # The status text itself (not just its button) reaches the strip's right content edge.
        for w,h in [(320,568),(390,844),(820,1180),(1280,800)]:
            p.set_viewport_size({'width':w,'height':h})
            geom=p.evaluate("""()=>{const strip=document.querySelector('.profile-strip'),style=getComputedStyle(strip),r=strip.getBoundingClientRect();return {edge:r.right-parseFloat(style.paddingRight)-parseFloat(style.borderRightWidth),status:document.querySelector('#syncStatus').getBoundingClientRect().right,group:document.querySelector('#syncInline').getBoundingClientRect().right};}""")
            self.assertAlmostEqual(geom['status'],geom['edge'],delta=1)
            self.assertAlmostEqual(geom['group'],geom['edge'],delta=1)
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))

    def test_browser_restart_restores_family_credit_offline_and_cloud_without_login(self):
        p=self.page;self.login(p);self.earn_shelter(p);p.evaluate('FamilyCloud.syncNow()')
        saved=self.context.storage_state()
        context,page=self.device(saved)
        try:
            context.add_init_script("sessionStorage.setItem('test-offline','1')")
            page.goto(self.base+'#home')
            expect(page.locator('#profileButton')).to_contain_text('Demo family')
            expect(page.locator('#totalStars')).to_have_text('2')
            expect(page.locator('#syncStatus')).to_be_visible()
            expect(page.locator('#syncStatus')).to_have_text('No internet')
            # Even loss of the main local record must not lose the verified cached cloud credit.
            page.evaluate("localStorage.removeItem(AdventureStore.KEY+'admin:demo')")
            page.reload();expect(page.locator('#totalStars')).to_have_text('2')
            expect(page.locator('#syncStatus')).to_have_text('No internet')
            page.evaluate("sessionStorage.removeItem('test-offline')")
            page.evaluate('FamilyCloud.syncNow()')
            expect(page.locator('#syncStatus')).to_have_text('Synced')
            expect(page.locator('#copySyncError')).to_be_hidden()
            expect(page.locator('#totalStars')).to_have_text('2')
        finally:context.close()

    def test_initialization_failure_keeps_visible_status_diagnostics_and_original_record(self):
        p=self.page;self.login(p)
        p.evaluate("localStorage.setItem('tinygamepals-sync-v1:legendary-adventurers:admin:demo:meta','{broken metadata')")
        p.reload()
        expect(p.locator('#profileButton')).to_contain_text('Demo family')
        expect(p.locator('#syncStatus')).to_be_visible()
        expect(p.locator('#syncStatus')).to_have_text('Sync failed')
        expect(p.locator('#copySyncError')).to_be_visible()
        expect(p.locator('#totalStars')).to_have_text('1')
        self.assertEqual(p.evaluate("localStorage.getItem('tinygamepals-sync-v1:legendary-adventurers:admin:demo:meta')"),'{broken metadata')
        self.assertIn('Invalid sync metadata JSON',p.evaluate('FamilyCloud.diagnostics()'))
