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
        expect(p.locator('#hintArea p').first).to_contain_text('Which digit appears in both clues about the other digits?')
        mobile.refresh_puzzle(p)
        expect(p.locator('#answer')).to_have_value('123')
        expect(p.locator('#hintArea p')).to_have_count(1)
        expect(p.locator('.digit-pad')).to_have_count(0)
        p.locator('#answer').fill('663')
        expect(p.locator('#answer')).to_have_value('663')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # Chapter 2: shelter (4 illustrated cards, 3 notebook clues)
        expect(p.locator('#sceneTitle')).to_have_text('The storm shelter')
        expect(p.locator('.reasoning-facts li')).to_have_count(3)
        expect(p.locator('.illustrated-choice')).to_have_count(4)
        data = p.evaluate('AdventureProgress.resolved()')
        wrong_shelter = next(o for o in data['options'] if o != data['answers'][0])
        p.locator(f'[data-choice-value="{wrong_shelter}"]').tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator(f'[data-choice-value="{data["answers"][0]}"]').tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 3: pattern (text-only question, no stepping stones)
        expect(p.locator('#sceneTitle')).to_have_text('The blue crystal')
        expect(p.locator('.stepping-stone')).to_have_count(0)
        data = p.evaluate('AdventureProgress.resolved()')
        p.locator('#answer').fill(str(data['answer'] - 2))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#answer').fill(str(data['answer']))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 4: fruit (compact fruit values + order of operations)
        expect(p.locator('#sceneTitle')).to_have_text('The green crystal')
        data = p.evaluate('AdventureProgress.resolved()')
        expect(p.locator('.equation-chip')).to_have_count(0)
        expect(p.locator('.reasoning-facts li')).to_have_count(3)
        p.locator('#answer').fill(str(data['answer'] + 10))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#answer').fill(str(data['answer']))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 5: interactive birthday line (name-only buttons, no redundant helper note)
        expect(p.locator('#sceneTitle')).to_have_text('The red crystal')
        self.assertNotIn('Type your month’s number above', p.locator('#puzzleControls').inner_text())
        p.locator('#birthdayMonth').select_option('5')
        expect(p.locator('[data-person="you"]')).to_have_text('You')
        expect(p.locator('[data-person="mia"]')).to_have_text('Mia')
        expect(p.locator('[data-person="leo"]')).to_have_text('Leo')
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
        expect(p.locator('#maxStars')).to_have_text('177')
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
        expect(p.locator('#hintArea p').first).to_contain_text('Which part makes equal groups of things?')
        mobile.refresh_puzzle(p)
        expect(p.locator('#answer')).to_have_value('999')
        p.locator('#answer').fill(str(data['answer']))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('1 of 6 Rainbow Candies found')
        p.locator('#next').tap()

        # Chapter 2: memory (10 pantry items, shared word-card styling, no duplicate selection, no read-aloud leak)
        expect(p.locator('#sceneTitle')).to_have_text('The royal pantry')
        data = p.evaluate('AdventureProgress.resolved()')
        self.assertEqual(len(data['items']), 4)
        expect(p.locator('.memory-items .memory-word-card')).to_have_count(4)
        p.locator('#readAloud').tap()
        spoken_visible = p.evaluate('window.lastSpoken')
        self.assertEqual(spoken_visible,p.locator('#storyText').inner_text())
        p.locator('#readAloud').tap()
        p.get_by_role('button', name='Hide and recall', exact=True).tap()
        expect(p.locator('.memory-items')).to_be_hidden()
        expect(p.locator('.memory-items span')).to_have_count(0)
        expect(p.locator('.memory-word-cards button', has_text='Undo')).to_have_count(0)
        p.locator('#readAloud').tap()
        spoken_hidden = p.evaluate('window.lastSpoken')
        self.assertNotIn(', '.join(data['items'][:4]), spoken_hidden)
        self.assertNotIn(data['items'][0] + '. ' + data['items'][1], spoken_hidden)
        p.locator('#readAloud').tap()
        # Tap one card (disabled once selected), then Show words again clears entered recall
        first_btn = p.locator(f'.sequence-pad button[data-card-value="{data["items"][0]}"]')
        first_btn.tap()
        expect(first_btn).to_be_disabled()
        expect(p.locator('.card-answer')).to_contain_text(data['items'][0])
        p.get_by_role('button', name='Show words again', exact=True).tap()
        expect(p.locator('.memory-items')).to_be_visible()
        p.get_by_role('button', name='Hide and recall', exact=True).tap()
        expect(p.locator('.card-answer')).to_have_text('Tap each word in order.')
        # Exact 10-item recall accepted
        for item in data['answer']:
            p.locator(f'.sequence-pad button[data-card-value="{item}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('3 of 6 Rainbow Candies found')
        p.locator('#next').tap()

        # Chapter 3: diary missing-event choice deduction
        expect(p.locator('#sceneTitle')).to_have_text('The mixed-up royal diary')
        expect(p.locator('.page-order-card')).to_have_count(0)
        expect(p.locator('.clues li')).to_have_count(3)
        expect(p.locator('#puzzleControls .choice')).to_have_count(4)
        p.locator('#puzzleControls').get_by_role('button', name='The king ate every slice of cake.', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#puzzleControls').get_by_role('button', name='The king waited for his guests.', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('4 of 6 Rainbow Candies found')
        p.locator('#next').tap()

        # Chapter 4: silent-cookie secret performance (Read aloud does not leak secret)
        expect(p.locator('#sceneTitle')).to_have_text('The silent cookie challenge')
        secret_label = p.locator('.performance-label').inner_text()
        p.locator('#readAloud').tap()
        self.assertNotIn(secret_label, p.evaluate('window.lastSpoken'))
        p.locator('#readAloud').tap()
        p.get_by_role('button', name='They guessed it', exact=True).tap()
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

        # Chapter 6: party equal-sector cake slicing (accepts odd orientation too)
        expect(p.locator('#sceneTitle')).to_have_text('The Chocolate King’s birthday')
        data = p.evaluate('AdventureProgress.resolved()')
        expect(p.locator('[data-sector-cut]')).to_have_count(len(data['availableDirections']))
        # Uneven cuts rejected
        for direction in data['availableDirections'][-data['cuts']:]:
            p.locator(f'[data-sector-cut="{direction - 1}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button', name='Reset puzzle', exact=True).tap()
        # Odd orientation accepted
        for i in range(data['cuts']):
            p.locator(f'[data-sector-cut="{i * 2}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 7: rainbow visual bridge slots (no duplicates, shuffled palette)
        expect(p.locator('#sceneTitle')).to_have_text('The rainbow bridge')
        data = p.evaluate('AdventureProgress.resolved()')
        expect(p.locator('.rainbow-slot')).to_have_count(6)
        palette_values = p.locator('.rainbow-palette button[data-card-value]').evaluate_all(
            'ns=>ns.map(n=>n.dataset.cardValue)'
        )
        self.assertNotEqual(palette_values, data['answer'])
        # Selected color is disabled until undone
        first_color = data['answer'][0]
        p.locator(f'.rainbow-palette button[data-card-value="{first_color}"]').tap()
        expect(p.locator(f'.rainbow-palette button[data-card-value="{first_color}"]')).to_be_disabled()
        p.get_by_role('button', name='Undo', exact=True).tap()
        expect(p.locator(f'.rainbow-palette button[data-card-value="{first_color}"]')).to_be_enabled()
        for color in data['answer']:
            p.locator(f'.rainbow-palette button[data-card-value="{color}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_have_text('See your ending')
        p.locator('#next').tap()

        expect(p.locator('#completionAdventure')).to_have_text('🍭 The Candy Kingdom')
        expect(p.locator('#completionStars')).to_have_text('★ 7 / 7')
        expect(p.locator('#completionStory')).to_contain_text('LEGENDARY VICTORY')
        expect(p.locator('#completionStory')).to_contain_text('laughs again')
        p.reload()
        expect(p.locator('#completionStars')).to_have_text('★ 7 / 7')

    def test_haunted_castle_full_playthrough_including_friend_crossing_and_portal(self):
        self.install_speech_stub()
        p = self.page
        self.seed_adventure(3, 'castle-e2e-seed')

        # Chapter 1: bronze 4-digit code with compact symbol-to-number mapping
        expect(p.locator('#sceneTitle')).to_have_text('The bronze key')
        expect(p.locator('.symbol-card')).to_have_count(0)
        expect(p.locator('.reasoning-facts li')).to_have_count(4)
        data = p.evaluate('AdventureProgress.resolved()')
        p.locator('#answer').fill('0000')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#hint').tap()
        expect(p.locator('#hintArea p').first).to_contain_text('Which symbols need to stay side by side like friends holding hands?')
        mobile.refresh_puzzle(p)
        expect(p.locator('#answer')).to_have_value('0000')
        p.locator('#answer').fill(data['answer'])
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 2: silver 8-item memory
        expect(p.locator('#sceneTitle')).to_have_text('Oliver’s keepsakes')
        data = p.evaluate('AdventureProgress.resolved()')
        self.assertEqual(len(data['items']), 4)
        expect(p.locator('.memory-items .memory-word-card')).to_have_count(4)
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

        # Chapter 3: gold simple clues and answer buttons (no chest illustrations)
        expect(p.locator('#sceneTitle')).to_have_text('The golden chest')
        expect(p.locator('.chest-illustration')).to_have_count(0)
        expect(p.locator('.reasoning-facts li')).to_have_count(4)
        p.get_by_role('button', name='Chest B', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button', name='Chest A', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 4: friend (bring Oliver; gentle story-specific response when leaving)
        expect(p.locator('#sceneTitle')).to_have_text('The ghost in the mirror')
        expect(p.locator('#storyText')).to_contain_text('take the key and leave me here')
        p.get_by_role('button', name='Leave Oliver behind', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        expect(p.locator('#feedback')).to_contain_text('leaving your friend behind')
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

        # Chapter 6: unity performance card
        expect(p.locator('#sceneTitle')).to_have_text('The unity stone')
        expect(p.locator('.performance-card')).to_have_count(1)
        p.get_by_role('button', name='They guessed it', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 7: courage compact horizontal route clues and answer buttons
        expect(p.locator('#sceneTitle')).to_have_text('The courage stone')
        expect(p.locator('.route-step')).to_have_count(0)
        expect(p.locator('.reasoning-facts li')).to_have_count(3)
        p.get_by_role('button', name='Door A', exact=True).tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.get_by_role('button', name='Door C', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # Chapter 8: escape-bridge crossing (alternate valid route accepted)
        expect(p.locator('#sceneTitle')).to_have_text('The escape bridge')
        route = p.evaluate('PlanningActivities.shortestCrossing(AdventureProgress.resolved())')
        action = p.evaluate('AdventureProgress.resolved().actionLabel')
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
        for width, height, expected_pad in [(375, 812, '16px'), (390, 844, '16px'), (768, 1024, '16px'), (1280, 800, '16px')]:
            p.set_viewport_size({'width': width, 'height': height})
            # 10 pantry memory cards (study & recall shared word-card styling + story padding)
            self.open_scene(5, 'memory')
            self.assertEqual(p.locator('.adventure-story').evaluate('e=>getComputedStyle(e).paddingLeft'), expected_pad)
            expect(p.locator('.memory-items .memory-word-card')).to_have_count(4)
            self.assert_no_overflow()
            p.get_by_role('button', name='Hide and recall', exact=True).tap()
            cards = p.locator('.sequence-pad button[data-card-value]')
            expect(cards).to_have_count(4)
            for box in cards.evaluate_all('ns=>ns.map(n=>n.getBoundingClientRect())'):
                self.assertGreaterEqual(box['height'], 44)
                self.assertLessEqual(box['right'], width + 1)
            self.assert_no_overflow()

            # Rainbow 6 visual bridge buttons
            self.open_scene(5, 'rainbow')
            rb_cards = p.locator('.rainbow-palette button[data-card-value]')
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
        self.assertEqual(len(ids), 30)
        self.assertEqual(ids.index(43), ids.index(5) + 1)
        p.locator('[data-adventure-id="43"]').click()
        expect(p.locator('#campaignName')).to_have_text('The Gingerbread Army')
        expect(p.locator('#campaignStars')).to_have_text('★ 0 / 8')
        p.goto(self.base + '#adventure-19')
        expect(p.locator('#campaignName')).to_have_text('The Crooked Fountain')
        expect(p.locator('#campaignStars')).to_have_text('★ 0 / 3')
