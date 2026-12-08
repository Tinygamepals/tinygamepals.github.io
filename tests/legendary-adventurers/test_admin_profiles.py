"""Synthetic identities only: never put private family exports or real codes in fixtures."""
import hashlib
import json
from pathlib import Path
import re
import tempfile
import unittest
from urllib.parse import urlsplit
from playwright.sync_api import expect
import test_bonus_mobile as mobile

CODES=['0042','0097','0109']
ACCOUNTS=[{'id':ident,'name':name,'verifier':hashlib.sha256(('legendary-adventurers/admin-code/v1|'+ident+'|'+code).encode()).hexdigest()} for (ident,name),code in zip([('raven','Raven '+('🪁'*13)),('lark','Lark '+('🌻'*10)),('otter','Otter '+('🐚'*3))],CODES)]
SOURCE=(mobile.ROOT/'games/legendary-adventurers/admin-accounts.js').read_text()
SOURCE=re.sub(r'const accounts=.*?;',lambda _: 'const accounts='+json.dumps(ACCOUNTS)+';',SOURCE,count=1)

class AdminProfilesUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls):mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self):
        mobile.BonusMobileTests.setUp(self);self.route_registry();self.requests=[];self.page.on('request',lambda r:self.requests.append(r.url))
    def tearDown(self):
        try:self.assertTrue(all(urlsplit(u).hostname in ['127.0.0.1',None] for u in self.requests),'Admin UI made a remote request')
        finally:mobile.BonusMobileTests.tearDown(self)
    def route_registry(self):self.context.route('**/admin-accounts.js?*',lambda route:route.fulfill(status=200,content_type='application/javascript',body=SOURCE))
    def help(self):
        if not self.page.locator('details.about').evaluate('n=>n.open'):self.page.locator('summary').click()
    def enter_code(self,index=0):
        p=self.page;self.help();p.locator('#adminCodeEntry').click();p.locator('#adminCode').fill(CODES[index]);p.locator('#adminLoginSubmit').click();p.wait_for_function("document.getElementById('adminAssociateDialog')?.open||document.getElementById('adminLoginError')?.textContent||window.AdventureProfiles?.isAdmin()")
    def login(self,index=0):
        p=self.page;self.enter_code(index)
        if p.locator('#adminAssociateDialog').is_visible():p.get_by_role('button',name='Add a new profile',exact=True).click()
        expect(p.locator('#profileButton .is-admin')).to_have_text(ACCOUNTS[index]['name']);self.assertTrue(p.evaluate('AdventureProfiles.isAdmin()'))
    def logout(self):self.help();self.page.locator('#adminLogout').click();expect(self.page.locator('#profileButton .is-admin')).to_have_count(0);self.help();expect(self.page.locator('#adminCodeEntry')).to_be_visible()
    def file(self,name_index=0,invalid_version=False):
        return self.page.evaluate("""({name,index,old})=>{const s=AdventureStore.fresh(),c=AdventureCatalog.campaigns[0],a=AdventureStore.getAdventure(s,c);a.completedScenes=[c.scenes[0].id];a.puzzles[c.scenes[0].id]={stateVersion:c.scenes[0].stateVersion,text:'partial work'};if(old){const other=AdventureCatalog.campaigns[1],b=AdventureStore.getAdventure(s,other);b.version=999;b.completedScenes=other.scenes.map(s=>s.id);}s.adventures[999]={version:1,seed:'obsolete',completedScenes:['removed'],puzzles:{}};return JSON.stringify(ProgressTools.pack(s,name));}""",{'name':ACCOUNTS[name_index]['name'],'index':name_index,'old':invalid_version})
    def upload(self,text):self.page.locator('#progressFile').set_input_files({'name':'synthetic-progress.json','mimeType':'application/json','buffer':text.encode()})
    def test_login_guest_isolation_logout_reopen_and_no_automatic_restore(self):
        p=self.page;p.goto(self.base+'#home');guest=p.evaluate("()=>{const s=AdventureStore.fresh(),c=AdventureCatalog.campaigns[0];AdventureStore.complete(s,c.id,c.scenes[0].id);AdventureProgress.replace(s);return localStorage.getItem(AdventureStore.KEY+'p1')}");self.login()
        self.assertIsNone(p.evaluate("localStorage.getItem(AdventureStore.KEY+'p2')"));expect(p.locator('#totalStars')).to_have_text('0');p.goto(self.base+'#adventure-1');p.locator('#answer').fill(str(p.evaluate('AdventureProgress.resolved().answer')));p.get_by_role('button',name='Check answer',exact=True).click();expect(p.locator('#totalStars')).to_have_text('1');p.reload();expect(p.locator('#totalStars')).to_have_text('1')
        p.get_by_role('button',name='Home',exact=True).click();saved=p.evaluate("localStorage.getItem(AdventureStore.KEY+'admin:raven')");self.logout();p.locator('#resetAll').click();p.locator('#confirmAction').click();expect(p.locator('#totalStars')).to_have_text('0');self.assertEqual(p.evaluate("localStorage.getItem(AdventureStore.KEY+'admin:raven')"),saved);guest=p.evaluate("localStorage.getItem(AdventureStore.KEY+'p1')");p.locator('#profileButton').click();self.assertNotIn('Raven',p.locator('#profileList').inner_text());p.locator('#profileClose').click();self.enter_code();expect(p.locator('#profileButton .is-admin')).to_have_text(ACCOUNTS[0]['name']);expect(p.locator('#adminAssociateDialog')).not_to_be_visible();self.assertEqual(p.evaluate("localStorage.getItem(AdventureStore.KEY+'admin:raven')"),saved);self.assertEqual(p.evaluate("localStorage.getItem(AdventureStore.KEY+'p1')"),guest)
        storage=self.context.storage_state();self.context.close();self.context=self.browser.new_context(storage_state=storage,viewport={'width':390,'height':844});self.route_registry();self.page=self.context.new_page();p=self.page;p.on('pageerror',lambda e:self.errors.append(str(e)));p.goto(self.base+'#home');expect(p.locator('#profileButton .is-admin')).to_have_text(ACCOUNTS[0]['name']);expect(p.locator('#totalStars')).to_have_text('1')
        p.locator('#profileButton').click();expect(p.locator('#profileRename')).not_to_be_visible();expect(p.locator('#profileDelete')).not_to_be_visible();p.locator('#profileClose').click()
    def test_override_import_name_checks_cancel_and_true_empty_reset(self):
        p=self.page;p.goto(self.base+'#home');self.login();self.help();other='other account bytes';p.evaluate("localStorage.setItem(AdventureStore.KEY+'admin:lark','other account bytes')")
        self.upload(self.file(1));expect(p.locator('#progressStatus')).to_contain_text('different account');expect(p.locator('#confirmDialog')).not_to_be_visible();self.upload(self.file(0,True));expect(p.locator('#confirmText')).to_contain_text('1 star');p.get_by_role('button',name='Cancel',exact=True).last.click();expect(p.locator('#totalStars')).to_have_text('0')
        self.upload(self.file());p.locator('#confirmAction').click();expect(p.locator('#totalStars')).to_have_text('1');expect(p.locator('#progressStatus')).to_contain_text('1 star');self.help()
        with p.expect_download() as download:p.locator('#exportProgress').click()
        with tempfile.TemporaryDirectory() as directory:
            target=Path(directory)/'synthetic.json';download.value.save_as(target);exported=json.loads(target.read_text());self.assertEqual(exported['name'],ACCOUNTS[0]['name']);self.assertEqual(exported['progress'],p.evaluate('AdventureProgress.snapshot()'))
        p.locator('#editProgress').click();expect(p.locator('#progressDialogTitle')).to_have_text('Manual override');p.locator('#markAllDone').click();p.locator('#saveCompletion').click();p.locator('#confirmAction').click();self.assertEqual(p.evaluate("AdventureProgress.snapshot().adventures[1].puzzles.chest.text"),'partial work');self.help();p.locator('#editProgress').click();p.locator('#markAllNotDone').click();p.locator('#saveCompletion').click();p.locator('#confirmAction').click();expect(p.locator('#totalStars')).to_have_text('0')
        self.help();p.locator('#editProgress').click();p.locator('#resetAdminProgress').click();expect(p.locator('#confirmTitle')).to_have_text('Reset all progress?');p.get_by_role('button',name='Cancel',exact=True).last.click();self.assertTrue(p.evaluate('Object.keys(AdventureProgress.snapshot().adventures).length>0'));p.locator('#resetAdminProgress').click();p.locator('#confirmAction').click();self.assertEqual(p.evaluate('AdventureProgress.snapshot().adventures'),{});self.assertTrue(p.evaluate('AdventureProfiles.isAdmin()'));self.assertEqual(p.evaluate("localStorage.getItem(AdventureStore.KEY+'admin:lark')"),other);self.logout();self.login();self.assertEqual(p.evaluate('AdventureProgress.snapshot().adventures'),{})
    def test_wrong_code_cancel_full_slots_and_failed_metadata_write(self):
        p=self.page;p.goto(self.base+'#home');p.evaluate("localStorage.setItem('legendary-adventurers-profiles-v1',JSON.stringify({version:1,active:'p1',profiles:[{id:'p1',name:'Guest A'},{id:'p2',name:'Guest B'},{id:'p3',name:'Guest C'}]}))");p.reload();before=p.evaluate("localStorage.getItem('legendary-adventurers-profiles-v1')");self.help();p.locator('#adminCodeEntry').click();expect(p.locator('#adminCode')).to_have_attribute('type','password');p.locator('#adminCode').fill('0000');p.locator('#adminLoginSubmit').click();expect(p.locator('#adminLoginError')).to_have_text('Incorrect code. Try again.');p.locator('#adminCode').fill('12x4');p.locator('#adminLoginSubmit').click();expect(p.locator('#adminLoginError')).to_have_text('Incorrect code. Try again.');self.assertNotIn('Raven',p.locator('#adminLoginDialog').inner_text());p.locator('#adminLoginCancel').click();expect(p.locator('#adminCode')).to_have_value('');self.enter_code();expect(p.get_by_role('button',name='Add a new profile',exact=True)).to_have_count(0);p.locator('#adminAssociateCancel').click();self.assertEqual(p.evaluate("localStorage.getItem('legendary-adventurers-profiles-v1')"),before)
        self.enter_code();p.get_by_role('button',name='Replace Guest B · 0 stars',exact=True).click();p.get_by_role('button',name='Cancel',exact=True).last.click();self.assertEqual(p.evaluate("localStorage.getItem('legendary-adventurers-profiles-v1')"),before);p.locator('#adminAssociateCancel').click()
        self.enter_code();p.get_by_role('button',name='Replace Guest B · 0 stars',exact=True).click();p.evaluate("()=>{window.originalSet=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='legendary-adventurers-profiles-v1'&&v.includes('activeAdmin'))throw Error('quota');return originalSet.call(this,k,v)};}");p.locator('#confirmAction').click();expect(p.locator('#adminAssociateError')).to_contain_text('could not save');self.assertEqual(p.evaluate("localStorage.getItem('legendary-adventurers-profiles-v1')"),before);self.assertFalse(p.evaluate('AdventureProfiles.isAdmin()'));p.evaluate('()=>{Storage.prototype.setItem=originalSet;}');p.reload();self.enter_code();p.get_by_role('button',name='Replace Guest B · 0 stars',exact=True).click();p.locator('#confirmAction').click();expect(p.locator('#profileButton .is-admin')).to_have_text(ACCOUNTS[0]['name']);expect(p.locator('#totalStars')).to_have_text('0');self.logout();self.enter_code(1);self.assertNotIn('Raven',p.locator('#adminAssociateChoices').inner_text());expect(p.get_by_role('button',name='Replace Profile 2',exact=True)).to_be_visible();p.locator('#adminAssociateCancel').click()
    def test_logout_invalidates_delayed_import_and_pending_override(self):
        p=self.page;p.goto(self.base+'#home');self.login();self.help();before=p.evaluate("localStorage.getItem(AdventureStore.KEY+'admin:raven')");p.locator('#editProgress').click();p.locator('#markAllDone').click();p.locator('#saveCompletion').click();p.evaluate("AdventureProfiles.select('p1')");expect(p.locator('#confirmDialog')).not_to_be_visible();expect(p.locator('#progressDialog')).not_to_be_visible();self.assertEqual(p.evaluate("localStorage.getItem(AdventureStore.KEY+'admin:raven')"),before)
        p.reload();self.login();self.help();text=self.file();p.evaluate("()=>{File.prototype.text=function(){return new Promise(resolve=>window.finishFileRead=resolve)};}");self.upload(text);p.wait_for_function('typeof finishFileRead==="function"');p.evaluate("AdventureProfiles.select('p1')");p.evaluate('(text)=>finishFileRead(text)',text);p.wait_for_timeout(30);expect(p.locator('#confirmDialog')).not_to_be_visible();self.assertEqual(p.evaluate("localStorage.getItem(AdventureStore.KEY+'admin:raven')"),before)
    def test_phone_tablet_names_help_and_manual_override_layout(self):
        p=self.page;p.goto(self.base+'#home');self.login()
        for width,height in [(390,844),(820,1180),(1180,820)]:
            p.set_viewport_size({'width':width,'height':height});expect(p.locator('#profileButton .is-admin')).to_have_css('color','rgb(138, 90, 11)');self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'));p.locator('#profileButton').click();self.assertFalse(p.locator('#profilesDialog').evaluate('n=>n.scrollWidth>n.clientWidth+1'));p.locator('#profileClose').click();self.help();p.locator('#editProgress').click();self.assertFalse(p.locator('#progressDialog').evaluate('n=>n.scrollWidth>n.clientWidth+1'));expect(p.locator('#resetAdminProgress')).to_have_text('Reset all progress');p.locator('#cancelCompletion').click()
