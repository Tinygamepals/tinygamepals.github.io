import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile

# A synthetic Auth transport exercises the actual game UI and persistent profile lifecycle.
FAKE_AUTH = """window.FirebaseProfileAuth={create:()=>({
restore:async k=>JSON.parse(localStorage.getItem('fake-auth:'+k)),
register:async(k,email,name)=>{const u={uid:k,displayName:name};localStorage.setItem('fake-auth:'+k,JSON.stringify(u));return u;},
login:async(k)=>JSON.parse(localStorage.getItem('fake-auth:'+k)),
remove:async k=>localStorage.removeItem('fake-auth:'+k),
observe:async()=>()=>{}
})};"""

class FirebaseProfilesUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls): mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls): mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self): mobile.BonusMobileTests.setUp(self)
    def tearDown(self): mobile.BonusMobileTests.tearDown(self)

    def test_registration_switch_and_remove(self):
        p=self.page
        p.route('**/firebase-profile-auth.js',lambda route:route.fulfill(content_type='application/javascript',body=FAKE_AUTH.replace('observe:async()=>()=>{}','observe:async()=>()=>{}, cloud:async()=>({isAdmin:async()=>false,sync:async local=>local})')))
        p.goto(self.base+'?firebaseProfiles=1#home')
        expect(p.locator('#profileButton')).to_contain_text('Guest')
        p.wait_for_function('window.AdventureProgress!==undefined')
        p.evaluate("()=>{const s=AdventureStore.fresh(),c=AdventureCatalog.visibleCampaigns[0];AdventureStore.complete(s,c.id,c.scenes[0].id);AdventureProgress.replace(s)}")
        def register(name):
            p.locator('#profileButton').click()
            p.locator('#profileAdd').click()
            p.locator('#profileName').fill(name)
            p.locator('#firebaseProfilePin').fill('123456')
            p.locator('#firebaseProfileConfirm').fill('123456')
            p.locator('#profileForm button[type=submit]').click()
            expect(p.locator('#profileButton')).to_contain_text(name)
        register('Moon 🦄')
        self.assertEqual(p.evaluate('AdventureStore.stars(AdventureProgress.snapshot())'),1)
        p.locator('#profileButton').click()
        expect(p.locator('[data-profile-id=p1] .profile-choice-status')).to_have_text('Current')
        p.locator('#profileAdd').click()
        p.locator('#profileName').fill('PlayerX '+'🦒'*9)
        expect(p.locator('#firebaseNameNote')).to_contain_text('too long')
        p.locator('#profileName').fill('Moon@')
        expect(p.locator('#firebaseNameNote')).to_contain_text('English letters')
        p.locator('#profileName').fill('moon 🦄')
        p.locator('#firebaseProfilePin').fill('123456')
        p.locator('#firebaseProfileConfirm').fill('123456')
        p.locator('#profileForm button[type=submit]').click()
        expect(p.locator('#firebaseNameNote')).to_contain_text('already taken')
        expect(p.locator('#firebaseProfilePin')).to_have_value('123456')
        expect(p.locator('#firebaseProfileConfirm')).to_have_value('123456')
        p.locator('#firebaseShowPin').check()
        expect(p.locator('#firebaseProfilePin')).to_have_attribute('type','text')
        p.locator('#profileName').fill('Star 🌟')
        p.locator('#profileForm button[type=submit]').click()
        expect(p.locator('#profileButton')).to_contain_text('Star 🌟')
        self.assertEqual(p.evaluate('AdventureStore.stars(AdventureProgress.snapshot())'),0)
        p.locator('#profileButton').click()
        p.locator('[data-profile-id=p1]').click()
        expect(p.locator('#profileButton')).to_contain_text('Moon 🦄')
        p.locator('#profileButton').click()
        p.get_by_role('button',name='Remove Moon 🦄').click()
        p.locator('#profileDeleteConfirmButton').click()
        expect(p.locator('#profileButton')).to_contain_text('Star 🌟')



    def test_admin_progress_grid_and_help_cleanup(self):
        p=self.page
        auth=FAKE_AUTH.replace('observe:async()=>()=>{}','observe:async()=>()=>{}, cloud:async()=>({isAdmin:async()=>true,sync:async local=>local,getPublication:async c=>c.id===47?"published":"in_creation"})')
        p.route('**/firebase-profile-auth.js',lambda route:route.fulfill(content_type='application/javascript',body=auth))
        p.goto(self.base+'?firebaseProfiles=1#home')
        expect(p.locator('#profileButton')).to_contain_text('Guest')
        p.locator('#profileButton').click()
        p.locator('#profileAdd').click()
        p.locator('#profileName').fill('Demo admin')
        p.locator('#firebaseProfilePin').fill('123456')
        p.locator('#firebaseProfileConfirm').fill('123456')
        p.locator('#profileForm button[type=submit]').click()
        expect(p.locator('#syncStatus')).to_have_text('Synced')
        p.locator('.about > summary').click()
        expect(p.locator('#syncInline')).to_be_visible()
        expect(p.locator('#syncHelp, #syncLast, #exportProgress, #importProgress, #progressFile')).to_have_count(0)
        p.locator('#editProgress').click()
        expect(p.locator('#progressDialogTitle')).to_have_text('Manage progress')
        close=p.locator('#progressDialog .profile-dialog-heading #cancelCompletion')
        expect(close).to_have_text('Close')
        tiles=p.locator('.progress-tile')
        expect(tiles).to_have_count(30)
        expect(tiles.first).to_have_css('font-weight','400')
        expect(tiles.first).to_have_attribute('aria-pressed','false')
        tiles.first.click()
        expect(tiles.first).to_have_attribute('aria-pressed','true')
        tiles.first.click()
        expect(tiles.first).to_have_attribute('aria-pressed','false')
        close.click()
        p.locator('#editProgress').click()
        expect(close).to_be_visible()
        close.click()
        # A confirmed admin keeps the published story catalog, not admin actions, when the SDK is blocked.
        p.evaluate("AdventureProfiles.imaginaryUnlocked(true);location.hash='#map'")
        expect(p.locator('[data-adventure-id="47"]')).to_be_visible()
        expect(p.locator('[data-adventure-id="47"]')).not_to_contain_text('Beta')
        p.unroute('**/firebase-profile-auth.js')
        p.route('https://www.gstatic.com/**',lambda route:route.abort())
        p.reload()
        expect(p.locator('#syncStatus')).to_have_text('Sync failed')
        expect(p.locator('[data-adventure-id="47"]')).to_be_visible()
        expect(p.locator('[data-adventure-id="47"]')).not_to_contain_text('Beta')
        self.assertFalse(p.evaluate('AdventureProfiles.isAdmin()'))
        p.locator('[data-adventure-id="47"]').click()
        expect(p.locator('#playScreen')).to_be_visible()

    def test_google_unreachable_keeps_local_game_playable(self):
        p=self.page
        p.route('https://www.gstatic.com/**',lambda route:route.abort())
        p.goto(self.base+'?firebaseProfiles=1#home')
        expect(p.locator('#profileButton')).to_contain_text('Guest')
        expect(p.locator('#syncStatus')).to_have_text('Sync failed')
        p.locator('.about > summary').click()
        expect(p.locator('#syncInline')).not_to_be_visible()
        p.locator('#profileButton').click()
        expect(p.locator('#profileAdd')).to_be_disabled()
        expect(p.locator('#profilePicker .map-note')).to_contain_text('You can still play as Guest')
        p.locator('#profileClose').click()
        self.assertTrue(p.evaluate('navigator.onLine'))
        p.evaluate("""()=>{const s=AdventureStore.fresh(),c=AdventureCatalog.visibleCampaigns[0];
            AdventureStore.complete(s,c.id,c.scenes[0].id);AdventureProgress.replace(s);
            const profile={id:'p1',uid:'local-uid',key:'a'.repeat(64),name:'Local player'};
            localStorage.setItem(FirebaseProfiles.META,JSON.stringify({profiles:[profile],active:'p1'}));
            localStorage.setItem(FirebaseProfiles.KEY+'firebase:'+profile.uid,localStorage.getItem(FirebaseProfiles.KEY+FirebaseProfiles.GUEST));
        }""")
        p.reload()
        expect(p.locator('#profileButton')).to_contain_text('Local player')
        expect(p.locator('#syncStatus')).to_have_text('Sync failed')
        p.locator('.about > summary').click()
        expect(p.locator('#syncInline')).not_to_be_visible()
        self.assertEqual(p.evaluate('AdventureStore.stars(AdventureProgress.snapshot())'),1)
        p.locator('#continueArea .primary').click()
        expect(p.locator('#playScreen')).to_be_visible()
        self.assertEqual(p.evaluate('AdventureProfiles.current().uid'),'local-uid')
        self.assertFalse(p.evaluate('AdventureProfiles.isAdmin()'))

        # The same remembered profile must render and play before a slow provider resolves.
        delayed=FAKE_AUTH.replace(
            "restore:async k=>JSON.parse(localStorage.getItem('fake-auth:'+k)),",
            "restore:async()=>{await window.firebaseGate;return {uid:'local-uid'};}, cloud:async()=>{await window.firebaseGate;return {isAdmin:async()=>false,sync:async local=>local};},")
        delayed="window.firebaseGate=new Promise(resolve=>{window.releaseFirebase=resolve;});"+delayed
        p.route('**/firebase-profile-auth.js',lambda route:route.fulfill(content_type='application/javascript',body=delayed))
        p.evaluate("location.hash='#home'")
        p.reload()
        expect(p.locator('#profileButton')).to_contain_text('Local player')
        expect(p.locator('#syncStatus')).to_have_text('Syncing…')
        self.assertEqual(p.evaluate('AdventureStore.stars(AdventureProgress.snapshot())'),1)
        p.locator('#continueArea .primary').click()
        expect(p.locator('#playScreen')).to_be_visible()
        p.evaluate('window.releaseFirebase()')
        expect(p.locator('#syncStatus')).to_have_text('Synced')
        expect(p.locator('#playScreen')).to_be_visible()
