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

    open_checkpoint = mobile.BonusMobileTests.open_checkpoint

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

    def test_garden_partition_paint_erase_and_solve(self):
        p = self.page
        p.set_viewport_size({'width': 375, 'height': 812})
        # Open the seeded checkpoint via the same navigation path as other browser tests.
        mobile.BonusMobileTests.open_scene(self, 40, 'garden-partition')
        expect(p.locator('#sceneTitle')).to_have_text('The Great Garden Mix-Up')
        expect(p.locator('.fit-palette .fit-tool')).to_have_count(4)
        expect(p.locator('.partition-shape-ref')).to_have_count(0)
        expect(p.locator('.fit-board .fit-cell')).to_have_count(12)
        expect(p.locator('.fit-edit-tools button')).to_have_count(2)
        first = p.locator('[data-fit-piece="A"]')
        expect(first.locator('small')).to_have_text('0 / 3')
        original = first.locator('svg').inner_html()
        p.get_by_role('button', name='Rotate', exact=True).tap()
        self.assertNotEqual(original, first.locator('svg').inner_html())
        p.locator('[data-ui-action="reset"]').tap()
        answer = p.evaluate('BoardEngine.solve(AdventureProgress.resolved()).examples[0].cells')
        cell = p.locator('[data-action="cell-0"]')
        p.locator(f'[data-action="tool-{answer[0]}"]').tap()
        cell.tap()
        expect(cell).to_have_attribute('data-piece', answer[0])
        cell.tap()
        expect(cell).not_to_have_attribute('data-piece', answer[0])
        # Capacity, not geometry or marker correctness, controls tool availability.
        size = p.evaluate('AdventureProgress.resolved().data.shape.length')
        value = answer[0]
        tool = p.locator(f'[data-action="tool-{value}"]')
        tool.tap()
        for i in range(size):
            expect(tool).to_be_enabled()
            p.locator(f'[data-action="cell-{i}"]').tap()
        expect(tool).to_be_disabled()
        expect(tool).to_have_attribute('aria-pressed', 'false')
        self.assertEqual(tool.evaluate('(e)=>getComputedStyle(e).backgroundColor'), 'rgb(255, 255, 255)')
        p.locator(f'[data-action="cell-{size}"]').tap()
        expect(p.locator(f'[data-action="cell-{size}"]')).not_to_have_attribute('data-piece', value)
        expect(tool.locator('small')).to_have_text(f'{size} / {size}')
        p.get_by_role('button', name='Erase', exact=True).tap()
        cell.tap()
        expect(tool).to_be_enabled()
        expect(tool.locator('small')).to_have_text(f'{size - 1} / {size}')
        p.locator('[data-ui-action="undo"]').tap()
        expect(tool).to_be_disabled()
        p.locator('[data-ui-action="undo"]').tap()
        expect(tool).to_be_enabled()
        p.locator('[data-ui-action="reset"]').tap()
        expect(tool).to_be_enabled()
        for value in dict.fromkeys(answer):
            section = p.locator(f'[data-action="tool-{value}"]')
            section.tap()
            for i, expected in enumerate(answer):
                if expected != value:
                    continue
                p.locator(f'[data-action="cell-{i}"]').tap()
                expect(p.locator(f'[data-action="cell-{i}"]')).to_have_attribute('data-piece', value)
            expect(section).to_be_disabled()
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).to_be_visible()

    def test_shell_lock_select_slots_in_any_order(self):
        p = self.page
        # Open the seeded checkpoint via the same navigation path as other browser tests.
        mobile.BonusMobileTests.open_scene(self, 12, 'code')
        expect(p.locator('#sceneTitle')).to_have_text('The Secret Shell Lock')
        expect(p.locator('#answer')).to_have_count(0)
        expect(p.locator('[data-code-slot]')).to_have_count(4)
        expect(p.locator('[data-ui-action="check"]')).to_be_disabled()
        p.locator('[data-code-slot="3"]').tap()
        p.locator('[data-code-digit="4"]').tap()
        expect(p.locator('[data-code-slot="3"]')).to_have_attribute('aria-label','Code position 4: 4')
        expect(p.locator('[data-code-slot="0"]')).to_have_text('·')
        expect(p.locator('[data-code-digit="4"]')).to_be_disabled()
        p.locator('[data-code-slot="3"]').tap()
        p.get_by_role('button', name='Erase', exact=True).tap()
        expect(p.locator('[data-code-digit="4"]')).to_be_enabled()
        p.get_by_role('button', name='Undo', exact=True).tap()
        expect(p.locator('[data-code-slot="3"]')).to_have_attribute('aria-label','Code position 4: 4')
        for i, value in [(1, '0'), (2, '2'), (0, '6')]:
            p.locator(f'[data-code-slot="{i}"]').tap()
            p.locator(f'[data-code-digit="{value}"]').tap()
        expect(p.locator('[data-ui-action="check"]')).to_be_enabled()
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).to_be_visible()

    def solve_rotation_in_ui(self):
        p = self.page
        data = p.evaluate('AdventureProgress.resolved()')
        for idx, rot in enumerate(data['initial']):
            for _ in range((data['answer'][idx] - rot) % 4):
                p.locator(f'[data-pipe-tile="{idx}"]').tap()

    def test_cursed_carnival_full_playthrough_hints_reload_and_replay(self):
        p = self.page
        p.set_viewport_size({'width': 375, 'height': 812})
        self.seed_adventure(6, 'carnival-run-1')

        # 1. Expert mirror reconstruction
        expect(p.locator('#sceneTitle')).to_have_text('The Hall of Mirrors')
        expect(p.locator('.bonus-mirror-answer .bonus-cell')).to_have_count(9)
        p.locator('[data-ui-action="check"]').tap()
        expect(p.locator('#next')).not_to_be_visible()
        p.locator('#hint').tap()
        expect(p.locator('#hintArea p')).to_have_count(1)
        sol = p.evaluate('BoardEngine.solve(AdventureProgress.resolved()).examples[0].cells')
        for i, sym in enumerate(sol):
            if sym != '.':
                p.locator(f'[data-action="tool-{sym}"]').tap()
                p.locator(f'[data-action="cell-{i}"]').tap()
        p.locator('[data-ui-action="check"]').tap()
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
        mobile.refresh_puzzle(p)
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
        p.get_by_role('button', name='They guessed it', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # 4. coaster (rotation with START/FINISH badges)
        expect(p.locator('#sceneTitle')).to_have_text('The twisted roller coaster')
        expect(p.locator('[data-pipe-tile]')).to_have_count(12)
        expect(p.locator('[data-pipe-empty]')).to_have_count(4)
        expect(p.locator('[data-pipe-endpoint^="entry-"]')).to_have_count(2)
        expect(p.locator('[data-pipe-endpoint^="exit-"]')).to_have_count(2)
        self.solve_rotation_in_ui()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # 5. marbles (number)
        expect(p.locator('#sceneTitle')).to_have_text('The marble booth')
        data = p.evaluate('AdventureProgress.resolved()')
        for blank in ['', '   ']:
            p.locator('#answer').fill(blank)
            p.get_by_role('button', name='Check answer', exact=True).tap()
            expect(p.locator('#next')).to_be_hidden()
            expect(p.locator('#sceneTitle')).to_have_text('The marble booth')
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
        expect(p.locator('#maxStars')).to_have_text('177')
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
            p.get_by_role('button', name='Clear plan', exact=True).tap()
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

        # 5. exact-cover piano keys: construct a complete selection before checking.
        expect(p.locator('.bell-keys button')).to_have_count(6)
        data = p.evaluate('AdventureProgress.resolved()')
        for key in data['answerSet']:
            p.locator(f'[data-switch-toggle="{key}"]').tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        self.assert_no_overflow()
        p.locator('#next').tap()

        # 6. reconstruct the complete path, with no automatic row-count assistance.
        expect(p.locator('.route-room')).to_have_count(25)
        for step in ['Right','Right','Right','Down','Right','Down','Left','Left','Down','Right','Right','Down']:
            p.get_by_role('button', name=step, exact=True).tap()
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()
        expect(p.locator('#feedback')).to_contain_text('Madame Sparkle')
        self.assert_no_overflow()
        p.locator('#next').tap()

        # 7. pedestal (6-fragment painting)
        expect(p.locator('#sceneTitle')).to_have_text('The Hidden Painting')
        order = ['D', 'B', 'F', 'E', 'A', 'C']
        for slot_idx, frag in enumerate(order):
            p.locator(f'[data-image-piece="{frag}"]').tap()
            turns = p.evaluate(f'AdventureProgress.challenge().image.turns["{frag}"]')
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
        p.get_by_role('button', name='They guessed it', exact=True).tap()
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
        p.locator('[data-wand="Phoenix"]').tap()
        p.get_by_role('button', name='Choose Phoenix Wand', exact=True).tap()
        expect(p.locator('#feedback')).to_contain_text('Your Phoenix Wand jumps into your hand.')
        self.assertNotIn('Forest magic', p.locator('#feedback').inner_text())
        expect(p.locator('#milestones')).to_have_text('1 / 10 challenges complete')
        expect(p.locator('#next')).to_be_visible()
        p.locator('#next').tap()

        # 2. square (Lo Shu 1-9)
        expect(p.locator('#sceneTitle')).to_have_text('The fountain room')
        expect(p.locator('#storyText')).to_contain_text("Your friend's Forest Wand")
        inputs = p.locator('.grid-board input')
        for idx, val in enumerate([8, 1, 6, 3, 5, 7, 4, 9, 2]):
            if not inputs.nth(idx).evaluate("e => e.readOnly"):
                inputs.nth(idx).fill(str(val))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#milestones')).to_have_text('2 / 10 challenges complete')
        expect(p.locator('.wand-reward')).to_contain_text('Forest magic awakened!')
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
        expect(p.locator('[data-pipe-tile]')).to_have_count(16)
        expect(p.locator('[data-pipe-endpoint^="entry-"]')).to_have_count(2)
        expect(p.locator('[data-pipe-endpoint^="exit-"]')).to_have_count(2)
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
        p.get_by_role('button', name='They guessed it', exact=True).tap()
        expect(p.locator('#milestones')).to_have_text('6 / 10 challenges complete')
        p.locator('#next').tap()

        # 7. phoenix (code) -> checkpoint 30/30, 12/12, 6/6
        expect(p.locator('#sceneTitle')).to_have_text('The Phoenix gate')
        data = p.evaluate('AdventureProgress.resolved()')
        p.locator('#answer').fill(data['answer'])
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#milestones')).to_have_text('7 / 10 challenges complete')
        p.locator('#next').tap()

        # 8. wizard (inspection — Professor Quill has neutral icon, no feather)
        expect(p.locator('#sceneTitle')).to_have_text('The golden mask')
        for clue in ['mask','feather','passage','records']:p.locator('[data-inspect="'+clue+'"]').tap()
        expect(p.locator('.inspection-central .evidence-table')).to_contain_text('Quill')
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
        expect(p.locator('.support-photo')).to_have_attribute('data-direction','front')
        expect(p.locator('[data-action="view-right"]')).to_be_enabled()
        p.locator('[data-action="view-right"]').tap()
        expect(p.locator('.support-model:not(.support-photo)')).to_have_attribute('data-turn','1')
        p.locator('[data-action="view-left"]').tap()
        for action in mobile.PLANS['runaway-hat-blocks']:
            if action.startswith('total-answer-'):p.locator('#cubeTotal').fill(action[13:])
            else:p.locator('[data-action="'+action+'"]').tap()
        p.get_by_role('button',name='Check answer',exact=True).tap()
        expect(p.locator('#next')).to_have_text('See your ending')
        p.locator('#next').tap()

        expect(p.locator('#completionAdventure')).to_have_text('Master of the Phoenix Wand')
        expect(p.locator('#completionStars')).to_have_text('★ 10 / 10')
        expect(p.locator('#completionStory')).to_contain_text('Togetherlight')
        expect(p.locator('#wandEndingStats')).to_have_count(0)
        self.assert_no_overflow()


if __name__ == '__main__':
    unittest.main()
