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
        p.route('**/firebase-profile-auth.js',lambda route:route.fulfill(content_type='application/javascript',body=FAKE_AUTH))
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

