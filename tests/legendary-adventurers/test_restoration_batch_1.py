import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile


class RestorationBatch1UI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        mobile.BonusMobileTests.setUpClass.__func__(cls)

    @classmethod
    def tearDownClass(cls):
        mobile.BonusMobileTests.tearDownClass.__func__(cls)

    def setUp(self):
        mobile.BonusMobileTests.setUp(self)

    def tearDown(self):
        mobile.BonusMobileTests.tearDown(self)

    open_scene = mobile.BonusMobileTests.open_scene
    open_checkpoint = mobile.BonusMobileTests.open_checkpoint

    def seed_adventure(self, ident, seed, mode='explorer'):
        p = self.page
        p.goto(self.base + '#home')
        p.evaluate(
            """({id,seed,mode})=>{
                const s=AdventureStore.fresh(),c=AdventureCatalog.campaigns.find(c=>c.id===id),a=AdventureStore.getAdventure(s,c);
                s.activeAdventure=id;s.difficulty=mode;a.seed=seed;AdventureProgress.replace(s);
            }""",
            {'id': ident, 'seed': seed, 'mode': mode},
        )
        p.goto(self.base + '#adventure-' + str(ident))

    def install_speech_stub(self):
        self.page.add_init_script(
            "window.SpeechSynthesisUtterance=function(t){this.text=t};"
            "Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.lastSpoken=u.text}}});"
        )

    def assert_no_overflow(self):
        self.assertFalse(self.page.evaluate('document.documentElement.scrollWidth>innerWidth+1'))

    def find_seed_for_answer(self, ident, scene_id, target_answer):
        return self.page.evaluate(
            """({id,sceneId,target})=>{
                const c=AdventureCatalog.campaigns.find(c=>c.id===id),s=c.scenes.find(x=>x.id===sceneId);
                for(let i=0;i<200;i++){
                    const seed='batch1-seed-'+i,p=AdventureGenerator.puzzle(s,{seed,sceneId,mode:'explorer',adventure:c});
                    if(String(p.answer)===String(target))return seed;
                }
                return null;
            }""",
            {'id': ident, 'sceneId': scene_id, 'target': target_answer},
        )

    def test_survival_island_full_playthrough_reload_hints_and_replay(self):
        p = self.page
        p.goto(self.base + '#home')
        seed = self.find_seed_for_answer(1, 'chest', '663')
        self.assertIsNotNone(seed)
        self.seed_adventure(1, seed)

        # Chapter 1: chest (repeated digits 663, wrong answer, hint, reload, digit pad)
        expect(p.locator('#sceneTitle')).to_have_text('Day 1: The mysterious island')
        data = p.evaluate('AdventureProgress.resolved()')
        self.assertEqual(data['answer'], '663')
        expect(p.locator('#answer')).to_have_attribute('placeholder', '···')
        p.locator('#answer').fill('123')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#hint').tap()
        expect(p.locator('#hintArea p')).to_have_count(1)
        expect(p.locator('#hintArea p').first).to_contain_text('Start with the last digit')
        p.reload()
        expect(p.locator('#answer')).to_have_value('123')
        expect(p.locator('#hintArea p')).to_have_count(1)
        p.locator('#answer').fill('')
        for digit in '663':
            p.locator('.digit-pad button', has_text=digit).first.tap()
        expect(p.locator('#answer')).to_have_value('663')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Chapter 2: shelter
        expect(p.locator('#sceneTitle')).to_have_text('The storm shelter')
        expect(p.locator('.reasoning-facts')).to_have_count(0)
        p.get_by_role('button', name='Low beach — no roof, waves reach it', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button', name='High rocky ledge — solid overhang, away from loose branches', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 3: pattern
        expect(p.locator('#sceneTitle')).to_have_text('The blue crystal')
        data = p.evaluate('AdventureProgress.resolved()')
        p.locator('#answer').fill(str(data['answer'] - 2))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#answer').fill(str(data['answer']))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 4: fruit (order of operations)
        expect(p.locator('#sceneTitle')).to_have_text('The green crystal')
        data = p.evaluate('AdventureProgress.resolved()')
        expect(p.locator('.clues li')).to_have_count(3)
        p.locator('#answer').fill(str(data['answer'] + 10))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#answer').fill(str(data['answer']))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 5: interactive birthday line
        expect(p.locator('#sceneTitle')).to_have_text('The red crystal')
        p.locator('#birthdayMonth').select_option('5')
        p.locator('#birthdayNumber').fill('6')
        p.locator('[data-person="mia"]').tap()
        p.locator('[data-person="leo"]').tap()
        p.locator('[data-person="you"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#birthdayNumber').fill('5')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_have_text('See your ending')
        p.locator('#next').tap()

        # Completion + reload + replay
        expect(p.locator('#completionAdventure')).to_have_text('🏝️ Survival Island')
        expect(p.locator('#completionStars')).to_have_text('★ 5 / 5')
        expect(p.locator('#completionStory')).to_contain_text('THE DRAGON RIDERS!')
        expect(p.locator('#maxStars')).to_have_text('178')
        p.reload()
        expect(p.locator('#completionStars')).to_have_text('★ 5 / 5')
        p.locator('#completionReplay').tap()
        p.locator('#confirmAction').tap()
        expect(p.locator('#sceneTitle')).to_have_text('Day 1: The mysterious island')
        expect(p.locator('#campaignStars')).to_have_text('★ 0 / 5')

    def test_candy_kingdom_full_playthrough_memory_privacy_and_rainbow(self):
        self.install_speech_stub()
        p = self.page
        self.seed_adventure(5, 'candy-e2e-seed')

        # Chapter 1: candies
        expect(p.locator('#sceneTitle')).to_have_text('The red Rainbow Candy')
        data = p.evaluate('AdventureProgress.resolved()')
        p.locator('#answer').fill('999')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#hint').tap()
        expect(p.locator('#hintArea p').first).to_contain_text('Multiply before adding.')
        p.reload()
        expect(p.locator('#answer')).to_have_value('999')
        p.locator('#answer').fill(str(data['answer']))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('1 of 6 Rainbow Candies found')
        p.locator('#next').tap()

        # Chapter 2: memory (12 pantry items, hide/show, no read-aloud leak when hidden)
        expect(p.locator('#sceneTitle')).to_have_text('The royal pantry')
        data = p.evaluate('AdventureProgress.resolved()')
        self.assertEqual(len(data['items']), 12)
        expect(p.locator('.memory-items span')).to_have_count(12)
        p.locator('#readAloud').tap()
        spoken_visible = p.evaluate('window.lastSpoken')
        self.assertIn(data['items'][0], spoken_visible)
        p.locator('#readAloud').tap()
        p.get_by_role('button', name='Hide and recall', exact=True).tap()
        expect(p.locator('.memory-items')).to_be_hidden()
        p.locator('#readAloud').tap()
        spoken_hidden = p.evaluate('window.lastSpoken')
        self.assertNotIn(', '.join(data['items'][:4]), spoken_hidden)
        self.assertNotIn(data['items'][0] + '. ' + data['items'][1], spoken_hidden)
        p.locator('#readAloud').tap()
        # Tap one card then Show words again clears entered recall
        p.locator(f'.sequence-pad button[data-card-value="{data["items"][0]}"]').tap()
        expect(p.locator('.card-answer')).to_contain_text(data['items'][0])
        p.get_by_role('button', name='Show words again', exact=True).tap()
        expect(p.locator('.memory-items')).to_be_visible()
        p.get_by_role('button', name='Hide and recall', exact=True).tap()
        expect(p.locator('.card-answer')).to_have_text('Your answer will appear here.')
        # Repeated/wrong submission rejected
        p.locator(f'.sequence-pad button[data-card-value="{data["items"][0]}"]').tap()
        p.locator(f'.sequence-pad button[data-card-value="{data["items"][0]}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button', name='Undo', exact=True).tap()
        p.get_by_role('button', name='Undo', exact=True).tap()
        # Exact 12-item recall accepted
        for item in data['answer']:
            p.locator(f'.sequence-pad button[data-card-value="{item}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('3 of 6 Rainbow Candies found')
        p.locator('#next').tap()

        # Chapter 3: diary sequence
        expect(p.locator('#sceneTitle')).to_have_text('The mixed-up royal diary')
        for letter in ['A', 'B', 'C', 'D']:
            p.locator(f'.sequence-pad button[data-card-value="{letter}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        for _ in range(4):
            p.get_by_role('button', name='Undo', exact=True).tap()
        for letter in ['B', 'D', 'C', 'A']:
            p.locator(f'.sequence-pad button[data-card-value="{letter}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('4 of 6 Rainbow Candies found')
        p.locator('#next').tap()

        # Chapter 4: silent-cookie physical
        expect(p.locator('#sceneTitle')).to_have_text('The silent cookie challenge')
        for i in range(3):
            p.locator('.task input[type="checkbox"]').nth(i).check()
        p.get_by_role('button', name='We did it together', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('5 of 6 Rainbow Candies found')
        p.locator('#next').tap()

        # Chapter 5: rescue small-assignment row
        expect(p.locator('#sceneTitle')).to_have_text('The twelve missing villagers')
        p.locator('[data-assignment-piece="heart"]').tap()
        p.locator('[data-space="0"]').tap()
        p.locator('[data-assignment-piece="star"]').tap()
        p.locator('[data-space="1"]').tap()
        p.locator('[data-assignment-piece="moon"]').tap()
        p.locator('[data-space="2"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button', name='Reset puzzle', exact=True).tap()
        for idx, piece in enumerate(['moon', 'star', 'heart']):
            p.locator(f'[data-assignment-piece="{piece}"]').tap()
            p.locator(f'[data-space="{idx}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('6 of 6 Rainbow Candies found')
        expect(p.locator('#feedback')).to_contain_text('all twelve cookie villagers')
        p.locator('#next').tap()

        # Chapter 6: party physical
        expect(p.locator('#sceneTitle')).to_have_text('The Chocolate King’s birthday')
        for i in range(3):
            p.locator('.task input[type="checkbox"]').nth(i).check()
        p.get_by_role('button', name='We did it together', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 7: rainbow sequence with emoji labels and Undo
        expect(p.locator('#sceneTitle')).to_have_text('The rainbow bridge')
        data = p.evaluate('AdventureProgress.resolved()')
        palette_values = p.locator('.sequence-pad button[data-card-value]').evaluate_all(
            'ns=>ns.map(n=>n.dataset.cardValue)'
        )
        self.assertEqual(palette_values, ['Blue', 'Green', 'Orange', 'Purple', 'Red', 'Yellow'])
        # Repeated color submission rejected
        for _ in range(6):
            p.locator('.sequence-pad button[data-card-value="Red"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        for _ in range(6):
            p.get_by_role('button', name='Undo', exact=True).tap()
        for color in data['answer']:
            p.locator(f'.sequence-pad button[data-card-value="{color}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_have_text('See your ending')
        p.locator('#next').tap()

        expect(p.locator('#completionAdventure')).to_have_text('🍭 The Candy Kingdom')
        expect(p.locator('#completionStars')).to_have_text('★ 7 / 7')
        expect(p.locator('#completionStory')).to_contain_text('LEGENDARY VICTORY')
        expect(p.locator('#completionStory')).to_contain_text('Princess Sugar')
        p.reload()
        expect(p.locator('#completionStars')).to_have_text('★ 7 / 7')

    def test_haunted_castle_full_playthrough_including_friend_crossing_and_portal(self):
        self.install_speech_stub()
        p = self.page
        self.seed_adventure(3, 'castle-e2e-seed')

        # Chapter 1: bronze 4-digit code
        expect(p.locator('#sceneTitle')).to_have_text('The bronze key')
        data = p.evaluate('AdventureProgress.resolved()')
        p.locator('#answer').fill('0000')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#hint').tap()
        expect(p.locator('#hintArea p').first).to_contain_text('SUN and MOON')
        p.reload()
        expect(p.locator('#answer')).to_have_value('0000')
        p.locator('#answer').fill(data['answer'])
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 2: silver 8-item memory
        expect(p.locator('#sceneTitle')).to_have_text('Oliver’s keepsakes')
        data = p.evaluate('AdventureProgress.resolved()')
        self.assertEqual(len(data['items']), 8)
        expect(p.locator('.memory-items span')).to_have_count(8)
        p.get_by_role('button', name='Hide and recall', exact=True).tap()
        expect(p.locator('.memory-items')).to_be_hidden()
        p.locator('#readAloud').tap()
        self.assertNotIn(data['items'][0] + '. ' + data['items'][1], p.evaluate('window.lastSpoken'))
        p.locator('#readAloud').tap()
        for item in data['answer']:
            p.locator(f'.sequence-pad button[data-card-value="{item}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 3: gold chests
        expect(p.locator('#sceneTitle')).to_have_text('The golden chest')
        expect(p.locator('.chest-choice')).to_have_count(3)
        p.get_by_role('button', name='Chest B', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button', name='Chest A', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 4: friend (bring Oliver)
        expect(p.locator('#sceneTitle')).to_have_text('The ghost in the mirror')
        p.get_by_role('button', name='Leave Oliver behind', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button', name='Bring Oliver with us', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 5: wisdom owls
        expect(p.locator('#sceneTitle')).to_have_text('The wisdom stone')
        data = p.evaluate('AdventureProgress.resolved()')
        p.locator('#answer').fill(str(data['answer'] + 1))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#answer').fill(str(data['answer']))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 6: unity physical
        expect(p.locator('#sceneTitle')).to_have_text('The unity stone')
        for i in range(3):
            p.locator('.task input[type="checkbox"]').nth(i).check()
        p.get_by_role('button', name='We did it together', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 7: courage doors
        expect(p.locator('#sceneTitle')).to_have_text('The courage stone')
        p.get_by_role('button', name='Door A', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button', name='Door C', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 8: escape-bridge crossing (alternate valid route accepted)
        expect(p.locator('#sceneTitle')).to_have_text('The escape bridge')
        route = p.evaluate('PlanningActivities.shortestCrossing(AdventureProgress.resolved())')
        action = p.evaluate('AdventureProgress.resolved().actionLabel')
        # Alternate route: extra round-trip first, then shortest route
        for load in [route[0], route[0], *route]:
            for passenger in load:
                p.locator(f'[data-passenger="{passenger}"]').tap()
            p.get_by_role('button', name=action, exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 9: portal illustration
        expect(p.locator('#sceneTitle')).to_have_text('The final portal')
        expect(p.locator('.portal-choice')).to_have_count(3)
        p.locator('[data-portal="Portal A"]').tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('[data-portal="Portal B"]').tap()
        expect(p.locator('#next')).to_have_text('See your ending')
        p.locator('#next').tap()

        expect(p.locator('#completionAdventure')).to_have_text('🏰 Haunted Castle')
        expect(p.locator('#completionStars')).to_have_text('★ 9 / 9')
        expect(p.locator('#completionStory')).to_contain_text('THE CURSE OF MIDNIGHT IS BROKEN!')
        p.reload()
        expect(p.locator('#completionStars')).to_have_text('★ 9 / 9')

    def test_phone_and_tablet_layouts_mode_parity_and_neighbor_navigation(self):
        p = self.page
        for width, height in [(375, 812), (820, 1180)]:
            p.set_viewport_size({'width': width, 'height': height})
            # 12 pantry memory cards (shown and recall pad)
            self.open_scene(5, 'memory')
            expect(p.locator('.memory-items span')).to_have_count(12)
            self.assert_no_overflow()
            p.get_by_role('button', name='Hide and recall', exact=True).tap()
            cards = p.locator('.sequence-pad button[data-card-value]')
            expect(cards).to_have_count(12)
            for box in cards.evaluate_all('ns=>ns.map(n=>n.getBoundingClientRect())'):
                self.assertGreaterEqual(box['height'], 48)
                self.assertLessEqual(box['right'], width + 1)
            self.assert_no_overflow()

            # Rainbow 6 labeled cards
            self.open_scene(5, 'rainbow')
            rb_cards = p.locator('.sequence-pad button[data-card-value]')
            expect(rb_cards).to_have_count(6)
            for box in rb_cards.evaluate_all('ns=>ns.map(n=>n.getBoundingClientRect())'):
                self.assertGreaterEqual(box['height'], 48)
                self.assertLessEqual(box['right'], width + 1)
            self.assert_no_overflow()

            # Code clues & rescue row slots
            for ident, sid in [(1, 'chest'), (3, 'bronze'), (5, 'rescue')]:
                self.open_scene(ident, sid)
                self.assert_no_overflow()
                if sid == 'rescue':
                    for box in p.locator('[data-space]').evaluate_all('ns=>ns.map(n=>n.getBoundingClientRect())'):
                        self.assertGreaterEqual(box['width'], 44)
                        self.assertGreaterEqual(box['height'], 48)

        # Mode parity: Explorer and Challenge keep identical authored variants & mechanics
        p.set_viewport_size({'width': 375, 'height': 812})
        for ident, sid in [(1, 'pattern'), (5, 'memory'), (3, 'silver')]:
            exp = p.evaluate(
                """({id,sid})=>{
                    const c=AdventureCatalog.campaigns.find(c=>c.id===id),s=c.scenes.find(x=>x.id===sid);
                    return AdventureGenerator.puzzle(s,{seed:'mode-parity',sceneId:sid,mode:'explorer',adventure:c});
                }""",
                {'id': ident, 'sid': sid},
            )
            ch = p.evaluate(
                """({id,sid})=>{
                    const c=AdventureCatalog.campaigns.find(c=>c.id===id),s=c.scenes.find(x=>x.id===sid);
                    return AdventureGenerator.puzzle(s,{seed:'mode-parity',sceneId:sid,mode:'challenge',adventure:c});
                }""",
                {'id': ident, 'sid': sid},
            )
            self.assertEqual(exp, ch)

        # Catalog adjacency (Candy Kingdom ID 5 followed by Gingerbread ID 43) and unrelated adventure navigation
        p.goto(self.base + '#map')
        ids = p.locator('.world-card').evaluate_all('ns=>ns.map(n=>Number(n.dataset.adventureId))')
        self.assertEqual(len(ids), 37)
        self.assertEqual(ids.index(43), ids.index(5) + 1)
        p.locator('[data-adventure-id="43"]').click()
        expect(p.locator('#campaignName')).to_have_text('The Gingerbread Army')
        expect(p.locator('#campaignStars')).to_have_text('★ 0 / 8')
        p.goto(self.base + '#adventure-2')
        expect(p.locator('#campaignName')).to_have_text('The Sleepy City Rescue')
        expect(p.locator('#campaignStars')).to_have_text('★ 0 / 4')
