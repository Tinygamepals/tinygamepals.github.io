import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile


class RestorationBatch2UI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        mobile.BonusMobileTests.setUpClass.__func__(cls)

    @classmethod
    def tearDownClass(cls):
        mobile.BonusMobileTests.tearDownClass.__func__(cls)

    def setUp(self):
        mobile.BonusMobileTests.setUp(self)
        self.page.add_init_script(
            "window.SpeechSynthesisUtterance=function(t){this.text=t;};"
            "Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{cancel(){},speak(u){window.lastSpoken=u.text}}});"
        )

    def tearDown(self):
        mobile.BonusMobileTests.tearDown(self)

    def assert_no_overflow(self):
        self.assertFalse(self.page.evaluate('document.documentElement.scrollWidth > window.innerWidth + 1'))

    def seed_adventure(self, adventure_id, seed='batch2-ui-seed'):
        p = self.page
        p.goto(self.base + '#home')
        p.evaluate(
            """([id, seed]) => {
                const s = AdventureStore.fresh();
                s.activeAdventure = id;
                const c = AdventureCatalog.campaigns.find(x => x.id === id);
                const a = AdventureStore.getAdventure(s, c);
                a.seed = seed;
                a.currentScene = c.scenes[0].id;
                a.completedScenes = [];
                a.puzzles = {};
                AdventureProgress.replace(s);
            }""",
            [adventure_id, seed],
        )
        p.goto(self.base + f'#adventure-{adventure_id}')

    def solve_rotation_in_ui(self):
        p = self.page
        solution = p.evaluate(
            """() => {
                const d = AdventureProgress.resolved();
                const r = Array(9).fill(0);
                const dfs = i => {
                    if (i === 9) return AdventureEngine.circuit(d, r) ? [...r] : null;
                    for (let k = 0; k < 4; k++) { r[i] = k; const f = dfs(i + 1); if (f) return f; }
                    return null;
                };
                return AdventureEngine.circuit(d, r) ? r : dfs(0);
            }"""
        )
        initial = p.evaluate('AdventureProgress.resolved().initial')
        tiles = p.locator('.circuit-board .tile')
        for idx in range(9):
            turns = (solution[idx] - initial[idx]) % 4
            for _ in range(turns):
                tiles.nth(idx).tap()

    def test_cursed_carnival_full_playthrough_hints_reload_and_replay(self):
        p = self.page
        p.set_viewport_size({'width': 375, 'height': 812})
        self.seed_adventure(6, 'carnival-run-1')

        # 1. mirror (visual arrow row + vertical mirror)
        expect(p.locator('#sceneTitle')).to_have_text('The Hall of Mirrors')
        expect(p.locator('.mirror-prompt .arrow-card')).to_have_count(4)
        expect(p.locator('.mirror-line')).to_have_count(1)
        data = p.evaluate('AdventureProgress.resolved()')
        wrong = [o for o in data['options'] if o not in data['answers']][0]
        p.locator(f'[data-choice-value="{wrong}"]').tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#hint').tap()
        expect(p.locator('#hintArea p')).to_have_count(1)
        p.locator(f'[data-choice-value="{data["answers"][0]}"]').tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # 2. wheel (small-assignment with weight/basket illustrations) + reload persistence
        expect(p.locator('#sceneTitle')).to_have_text('The stranded Ferris wheel')
        expect(p.locator('.weight-icon')).to_have_count(3)
        expect(p.locator('.assignment-basket-art')).to_have_count(3)
        data = p.evaluate('AdventureProgress.resolved()')
        p.locator(f'[data-assignment-piece="{data["answer"][0]}"]').tap()
        p.locator('[data-space="0"]').tap()
        p.reload()
        expect(p.locator('[data-space="0"]')).not_to_contain_text('Empty')
        for idx in range(1, 3):
            p.locator(f'[data-assignment-piece="{data["answer"][idx]}"]').tap()
            p.locator(f'[data-space="{idx}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # 3. performance (secret character card, Read aloud does not leak secret)
        expect(p.locator('#sceneTitle')).to_have_text('The stage that forgot how to laugh')
        expect(p.locator('.performance-card')).to_have_count(1)
        secret_char = p.locator('.performance-label').inner_text()
        p.locator('#readAloud').tap()
        self.assertNotIn(secret_char, p.evaluate('window.lastSpoken || ""'))
        p.locator('#readAloud').tap()
        p.get_by_role('button', name='Challenge complete!', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # 4. coaster (rotation with START/FINISH badges)
        expect(p.locator('#sceneTitle')).to_have_text('The twisted roller coaster')
        expect(p.locator('.circuit-source')).to_have_text('START')
        expect(p.locator('.circuit-lamp')).to_have_text('FINISH')
        self.solve_rotation_in_ui()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # 5. marbles (number)
        expect(p.locator('#sceneTitle')).to_have_text('The marble booth')
        data = p.evaluate('AdventureProgress.resolved()')
        p.locator('#answer').fill(str(data['answer']))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # 6. diary (direct page ordering)
        expect(p.locator('#sceneTitle')).to_have_text('The mixed-up diary')
        expect(p.locator('.page-order-card')).to_have_count(4)
        for pid in ['arrive', 'wheel', 'lantern', 'midnight']:
            p.locator(f'.page-order-card[data-page-id="{pid}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # 7. key (separate logic clue cards + answer buttons, no duplicate clue list)
        expect(p.locator('#sceneTitle')).to_have_text('The last golden ticket')
        expect(p.locator('.logic-clue-card')).to_have_count(3)
        expect(p.locator('.choices .choice')).to_have_count(3)
        expect(p.locator('.reasoning-facts')).to_have_count(0)
        p.locator('[data-choice-value="Owl"]').tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # 8. friendship (grouped-choice)
        expect(p.locator('#sceneTitle')).to_have_text('Tomorrow’s ticket')
        p.locator('.activity-choice').nth(0).tap()
        p.locator('.activity-choice').nth(3).tap()
        p.locator('.activity-choice').nth(6).tap()
        p.locator('#ticketCount').fill('9')
        p.locator('.ui-check').tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#ticketCount').fill('27')
        p.locator('.ui-check').tap()
        expect(p.locator('#next')).to_have_text('See your ending')
        p.locator('#next').tap()

        expect(p.locator('#completionAdventure')).to_have_text('🎡 The Cursed Carnival')
        expect(p.locator('#completionStars')).to_have_text('★ 8 / 8')
        expect(p.locator('#maxStars')).to_have_text('169')
        p.locator('#completionReplay').tap()
        p.locator('#confirmAction').tap()
        expect(p.locator('#sceneTitle')).to_have_text('The Hall of Mirrors')
        expect(p.locator('#campaignStars')).to_have_text('★ 0 / 8')

    def test_mystery_mansion_full_playthrough_privacy_and_layout(self):
        p = self.page
        p.set_viewport_size({'width': 375, 'height': 812})
        self.seed_adventure(7, 'mansion-run-1')

        # 1. memory (5 words) + read-aloud privacy + shared word-card styling
        expect(p.locator('#sceneTitle')).to_have_text('The missing Diamond of Destiny')
        data = p.evaluate('AdventureProgress.resolved()')
        expect(p.locator('.memory-items .memory-word-card')).to_have_count(5)
        p.get_by_role('button', name='Hide and recall', exact=True).tap()
        p.locator('#readAloud').tap()
        spoken = p.evaluate('window.lastSpoken || ""')
        self.assertNotIn(', '.join(data['items'][:3]), spoken)
        for item in data['items']:
            p.locator(f'.sequence-pad button[data-card-value="{item}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # 2. books (4 illustrated books with proportional heights + leading zero)
        expect(p.locator('#sceneTitle')).to_have_text('The secret bookshelf')
        expect(p.locator('.illustrated-book')).to_have_count(4)
        data = p.evaluate('AdventureProgress.resolved()')
        p.locator('#answer').fill(data['answer'])
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # 3. cupcakes (escape-balance, 8 boxes, <= 3 weighings)
        expect(p.locator('#sceneTitle')).to_have_text('The cupcake clue')
        heavy = p.evaluate('AdventureProgress.resolved().heavy')
        pool = list(range(1, 9))
        on_scale = []
        while len(pool) > 1:
            if on_scale:
                p.get_by_role('button', name='Put aside', exact=True).tap()
                for n in on_scale:
                    p.locator(f'[data-scale-box="{n}"]').tap()
            k = (len(pool) + 2) // 3
            left, right, rest = pool[:k], pool[k:2 * k], pool[2 * k:]
            p.get_by_role('button', name='Left pan', exact=True).tap()
            for n in left:
                p.locator(f'[data-scale-box="{n}"]').tap()
            p.get_by_role('button', name='Right pan', exact=True).tap()
            for n in right:
                p.locator(f'[data-scale-box="{n}"]').tap()
            p.get_by_role('button', name='Weigh boxes', exact=True).tap()
            on_scale = left + right
            pool = left if heavy in left else right if heavy in right else rest
        p.locator('#heavyBoxAnswer').fill(str(heavy))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # 4. laser (5x5 maze + blocked move feedback)
        expect(p.locator('#sceneTitle')).to_have_text('The repaired light maze')
        p.get_by_role('button', name='Up', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('blocks that move')
        route = p.evaluate('AdventureEngine.shortestMaze(AdventureProgress.resolved())')
        for step in route:
            p.get_by_role('button', name=step.capitalize(), exact=True).tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # 5. piano (10-note visual piano keys, repeated notes allowed)
        expect(p.locator('#sceneTitle')).to_have_text('The colorful piano')
        expect(p.locator('.piano-slot')).to_have_count(10)
        expect(p.locator('.piano-key')).to_have_count(5)
        data = p.evaluate('AdventureProgress.resolved()')
        for note in data['answer']:
            p.locator(f'.piano-keys button[data-card-value="{note}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # 6. accuse (10-card grouped single-evidence inspection with Mr Sage)
        expect(p.locator('#sceneTitle')).to_have_text('The ten pieces of evidence')
        expect(p.locator('[data-inspect]')).to_have_count(10)
        expect(p.locator('.inspection-group-heading')).to_have_count(2)
        expect(p.locator('[data-inspect="sage"]')).to_have_count(1)
        p.locator('#readAloud').tap()
        spoken = p.evaluate('window.lastSpoken || ""')
        self.assertNotIn('crescent-shaped heel', spoken)
        p.locator('[data-inspect="footprint"]').tap()
        p.locator('[data-evidence-field="suspect"][data-evidence-choice="sparkle"]').tap()
        p.locator('[data-evidence-field="proof"][data-evidence-choice="footprint"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # 7. pedestal (6-fragment painting)
        expect(p.locator('#sceneTitle')).to_have_text('The Hidden Painting')
        order = ['D', 'B', 'F', 'E', 'A', 'C']
        for slot_idx, frag in enumerate(order):
            p.locator(f'[data-image-piece="{frag}"]').tap()
            turns = p.evaluate(f'AdventureProgress.snapshot().adventures[7].puzzles.pedestal.image.turns["{frag}"]')
            for _ in range((-turns) % 4):
                p.get_by_role('button', name='Rotate selected', exact=True).tap()
            p.locator(f'[data-image-slot="{slot_idx}"]').tap()
        p.locator('[data-image-answer="A"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('Pedestal A')
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # 8. charades (secret animal performance)
        expect(p.locator('#sceneTitle')).to_have_text('The hotel opening')
        expect(p.locator('.performance-card')).to_have_count(1)
        secret_animal = p.locator('.performance-label').inner_text()
        p.locator('#readAloud').tap()
        self.assertNotIn(secret_animal, p.evaluate('window.lastSpoken || ""'))
        p.locator('#readAloud').tap()
        p.get_by_role('button', name='Challenge complete!', exact=True).tap()
        expect(p.locator('#next')).to_have_text('See your ending')
        p.locator('#next').tap()

        expect(p.locator('#completionAdventure')).to_have_text('🔎 The Mystery Mansion')
        expect(p.locator('#completionStars')).to_have_text('★ 8 / 8')
        expect(p.locator('#completionStory')).to_contain_text('unlimited tuna.')

    def test_school_of_forbidden_magic_full_playthrough_and_milestones(self):
        p = self.page
        p.set_viewport_size({'width': 820, 'height': 1180})
        self.seed_adventure(8, 'school-run-1')

        # 1. wand (neutral feedback, 0/6 abilities earned on wand selection!)
        expect(p.locator('#sceneTitle')).to_have_text('Welcome to Moonstone Academy')
        p.get_by_role('button', name='Phoenix', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('Your chosen wand glows.')
        self.assertNotIn('Forest magic', p.locator('#feedback').inner_text())
        expect(p.locator('#milestones')).to_have_text('0/30 students safe · 0/12 spells · 0/6 abilities')
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # 2. square (Lo Shu 1-9)
        expect(p.locator('#sceneTitle')).to_have_text('The fountain room')
        inputs = p.locator('.grid-board input')
        for idx, val in enumerate([8, 1, 6, 3, 5, 7, 4, 9, 2]):
            inputs.nth(idx).fill(str(val))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#milestones')).to_have_text('6/30 students safe · 2/12 spells · 1/6 abilities')
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # 3. jug (5L / 3L -> 4L in A)
        expect(p.locator('#sceneTitle')).to_have_text('The bubble laboratory')
        for action in ['fill A', 'pour A to B', 'empty B', 'pour A to B', 'fill A', 'pour A to B']:
            p.locator(f'[data-jug-action="{action}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # 4. circuit (repaired 3x3 rotation with battery & lamp endpoints)
        expect(p.locator('#sceneTitle')).to_have_text('The lightning classroom')
        expect(p.locator('.circuit-source')).to_have_text('🔋')
        expect(p.locator('.circuit-lamp')).to_have_text('💡')
        self.solve_rotation_in_ui()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # 5. owls (separate logic clue cards + answer buttons, no duplicate clue list)
        expect(p.locator('#sceneTitle')).to_have_text('Three owls, one truth')
        expect(p.locator('.logic-clue-card')).to_have_count(3)
        expect(p.locator('.choices .choice')).to_have_count(3)
        expect(p.locator('.reasoning-facts')).to_have_count(0)
        p.locator('[data-choice-value="Oliver"]').tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # 6. silent (letter-charades) -> checkpoint 26/30, 10/12, 5/6
        expect(p.locator('#sceneTitle')).to_have_text('The Silent Magicians')
        expect(p.locator('.charades-secret')).to_have_count(1)
        p.get_by_role('button', name='My friend guessed the letter', exact=True).tap()
        expect(p.locator('#milestones')).to_have_text('26/30 students safe · 10/12 spells · 5/6 abilities')
        p.locator('#next').tap()

        # 7. phoenix (code) -> checkpoint 30/30, 12/12, 6/6
        expect(p.locator('#sceneTitle')).to_have_text('The Phoenix gate')
        data = p.evaluate('AdventureProgress.resolved()')
        p.locator('#answer').fill(data['answer'])
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#milestones')).to_have_text('30/30 students safe · 12/12 spells · 6/6 abilities')
        p.locator('#next').tap()

        # 8. wizard (inspection — Professor Quill has neutral icon, no feather)
        expect(p.locator('#sceneTitle')).to_have_text('The golden mask')
        self.assertNotIn('🪶', p.locator('[data-inspect="quill"]').inner_text())
        self.assertNotIn('🪶', p.locator('[data-evidence-field="teacher"][data-evidence-choice="quill"]').inner_text())
        p.locator('[data-evidence-field="teacher"][data-evidence-choice="quill"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # 9. thirteenth (linked-switches — auto-completes when all 6 lanterns are lit)
        expect(p.locator('#sceneTitle')).to_have_text('The thirteenth spell')
        switches = p.evaluate(
            """() => {
                const p = AdventureProgress.resolved();
                for (let mask = 0; mask < (1 << p.switches.length); mask++) {
                    let lights = [...p.initial];
                    const pressed = [];
                    p.switches.forEach((sw, i) => {
                        if (mask & (1 << i)) {
                            lights = MechanicalActivities.toggle(p, lights, sw.id);
                            pressed.push(sw.id);
                        }
                    });
                    if (MechanicalActivities.validate(p, lights)) return pressed;
                }
                return [];
            }"""
        )
        for sw in switches:
            p.locator(f'[data-switch="{sw}"]').tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # 10. together (tower-view)
        expect(p.locator('#sceneTitle')).to_have_text('The runaway hat')
        photo = p.evaluate('TowerPuzzles.photo(AdventureProgress.resolved())')
        cells = p.locator('.tower-photo button')
        for idx, on in enumerate(photo):
            if on:
                cells.nth(idx).tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_have_text('See your ending')
        p.locator('#next').tap()

        expect(p.locator('#completionAdventure')).to_have_text('🐉 The School of Forbidden Magic')
        expect(p.locator('#completionStars')).to_have_text('★ 10 / 10')
        expect(p.locator('#completionStory')).to_contain_text('Running Away')
        self.assert_no_overflow()


if __name__ == '__main__':
    unittest.main()
