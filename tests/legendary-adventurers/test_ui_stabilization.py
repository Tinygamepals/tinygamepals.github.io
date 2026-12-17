import re
import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile


class UIStabilizationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        mobile.BonusMobileTests.setUpClass.__func__(cls)

    @classmethod
    def tearDownClass(cls):
        mobile.BonusMobileTests.tearDownClass.__func__(cls)

    def setUp(self):
        mobile.BonusMobileTests.setUp(self)
        self.page.add_init_script(
            "window.spokenLog=[];"
            "window.SpeechSynthesisUtterance=function(t){this.text=t;this.rate=1;this.onstart=null;this.onend=null;this.onerror=null;};"
            "Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speaking:false,pending:false,paused:false,cancel(){this.speaking=false;},speak(u){window.lastSpoken=u.text;window.spokenLog.push(u.text);this.speaking=true;setTimeout(()=>{if(u.onstart)u.onstart();},0);}}});"
        )

    def tearDown(self):
        mobile.BonusMobileTests.tearDown(self)

    def open_scene(self, adventure_id, scene_id, seed='ui-stab-seed'):
        p = self.page
        p.goto(self.base + '#home')
        p.evaluate(
            """([id, sid, seed]) => {
                const s = AdventureStore.fresh();
                s.activeAdventure = id;
                const c = AdventureCatalog.campaigns.find(x => x.id === id);
                const a = AdventureStore.getAdventure(s, c);
                a.seed = seed;
                a.currentScene = sid;
                a.completedScenes = [];
                a.puzzles = {};
                AdventureProgress.replace(s);
            }""",
            [adventure_id, scene_id, seed],
        )
        p.goto(self.base + f'#adventure-{adventure_id}')
        expect(p.locator('#playScreen')).to_be_visible()

    def test_arrow_reflection_choices_never_share_a_row(self):
        p = self.page
        for width, height in [(375, 812), (820, 1180)]:
            p.set_viewport_size({'width': width, 'height': height})
            self.open_scene(20, 'ghost-mirror')
            expect(p.locator('.arrow-choice')).to_have_count(4)
            geometry = p.locator('.arrow-choice').evaluate_all("""buttons => buttons.map(b => {
                const r = b.getBoundingClientRect();
                const arrows = [...b.querySelectorAll('.arrow-card')].map(a => a.getBoundingClientRect());
                const title = b.querySelector('.choice-card-title').getBoundingClientRect();
                return {x:r.x, y:r.y, bottom:r.bottom, width:r.width,
                    labelInset:title.left-r.left, arrowGap:arrows[0].left-title.right,
                    fits:arrows.length===4 && arrows.every(a=>a.left>=title.right && a.right<=r.right+1)
                    && arrows.every((a,i)=>!i || a.left>=arrows[i-1].right-1)};
            })""")
            self.assertTrue(all(r['fits'] for r in geometry))
            for r in geometry:
                self.assertLessEqual(r['labelInset'], 16)
                self.assertAlmostEqual(r['arrowGap'], 12, delta=1)
            for previous, current in zip(geometry, geometry[1:]):
                self.assertGreaterEqual(current['y'], previous['bottom'])
                self.assertAlmostEqual(current['x'], previous['x'], delta=1)
                self.assertAlmostEqual(current['width'], previous['width'], delta=1)
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth > innerWidth + 1'))

    def test_numeric_code_direct_entry_and_semantic_clue_wrapping(self):
        p = self.page
        self.open_scene(8, 'phoenix')
        expect(p.locator('.digit-pad')).to_have_count(0)
        expect(p.locator('#answer')).to_have_attribute('inputmode', 'numeric')
        expect(p.locator('.clue-phrase')).not_to_have_count(0)
        # Preserve leading zero input
        p.locator('#answer').fill('042')
        expect(p.locator('#answer')).to_have_value('042')
        data = p.evaluate('AdventureProgress.resolved()')
        p.locator('#answer').fill(data['answer'])
        p.locator('#answer').press('Enter')
        expect(p.locator('#next')).to_be_visible()

    def test_magic_square_layout_reset_and_valid_solution(self):
        p = self.page
        self.open_scene(8, 'square')
        board = p.locator('.grid-board')
        expect(board).to_be_visible()
        metrics = p.evaluate(
            """() => {
                const b = document.querySelector('.grid-board').getBoundingClientRect();
                const parent = document.querySelector('#puzzleControls').getBoundingClientRect();
                const cells = [...document.querySelectorAll('.grid-board input')].map(n => {
                    const r = n.getBoundingClientRect();
                    return { w: r.width, h: r.height, ro: n.readOnly, val: n.value };
                });
                return { leftOffset: b.left - parent.left, width: b.width, cells };
            }"""
        )
        self.assertLessEqual(metrics['width'], 256)
        self.assertLess(metrics['leftOffset'], 24)
        self.assertEqual(len(metrics['cells']), 9)
        for c in metrics['cells']:
            self.assertAlmostEqual(c['w'], c['h'], delta=2.0)

        # Enter wrong answer, verify feedback clears on edit, and Reset puzzle preserves givens
        inputs = p.locator('.grid-board input')
        editable = [i for i, c in enumerate(metrics['cells']) if not c['ro']]
        for i in editable:
            inputs.nth(i).fill('1')
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#feedback')).not_to_be_empty()
        inputs.nth(editable[0]).fill('9')
        expect(p.locator('#feedback')).to_have_text('')

        p.get_by_role('button', name='Reset puzzle', exact=True).tap()
        for i, c in enumerate(metrics['cells']):
            if c['ro']:
                expect(inputs.nth(i)).to_have_value(c['val'])
            else:
                expect(inputs.nth(i)).to_have_value('')

        # Solve with a valid magic square matching the given
        data = p.evaluate('AdventureProgress.resolved()')
        sol = data['answer']
        for i, val in enumerate(sol):
            if not metrics['cells'][i]['ro']:
                inputs.nth(i).fill(str(val))
        p.get_by_role('button', name='Check answer', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

    def test_logic_quote_cards_and_silent_charades_speech_isolation(self):
        p = self.page
        self.open_scene(8, 'owls')
        expect(p.locator('.logic-clue-card')).to_have_count(3)
        expect(p.locator('.choices .choice')).to_have_count(3)
        # Answer buttons do not repeat full quotes
        for i in range(3):
            self.assertNotIn('“', p.locator('.choices .choice').nth(i).inner_text())

        # Silent Magicians: letter-charades, no timer, secret excluded from Read aloud
        self.open_scene(8, 'silent')
        expect(p.locator('.charades-secret')).to_have_count(1)
        expect(p.locator('.pose-clock')).to_have_count(0)
        letter = p.evaluate('AdventureProgress.resolved().letter')
        p.locator('#readAloud').tap()
        spoken = p.evaluate('window.lastSpoken || ""')
        self.assertNotIn(f'Your secret letter: {letter}', spoken)
        expect(p.get_by_role('button', name='I practiced the letter myself', exact=True)).to_have_count(0)
        expect(p.locator('#puzzlePrompt')).to_contain_text('another person')
        self.assertNotIn('drawing',p.locator('#puzzleControls').inner_text().lower())
        p.get_by_role('button', name='They guessed it', exact=True).tap()
        expect(p.locator('#next')).to_be_visible()

    def test_wizard_shared_clue_panel_and_hidden_suspect_table(self):
        p=self.page;self.open_scene(8,'wizard')
        for width in [390,820]:
            p.set_viewport_size({'width':width,'height':1180})
            expect(p.locator('[data-inspect]')).to_have_count(6)
            expect(p.locator('#puzzlePrompt')).to_be_hidden()
            expect(p.locator('.inspection-row[data-count="3"]')).to_have_count(2)
            p.locator('[data-inspect="mask"]').tap()
            expect(p.locator('.inspection-evidence')).to_have_count(1)
            expect(p.locator('.evidence-table')).to_have_count(0)
            p.locator('[data-inspect="records"]').tap()
            expect(p.locator('.inspection-central .evidence-table tr')).to_have_count(5)
            expect(p.locator('.inspection-evidence')).to_have_count(1)
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))

    def test_subset_sum_hides_automatic_running_sum(self):
        p = self.page
        p.goto(self.base + '#home')
        # Find a subset_sum board scene dynamically from the catalog
        target = p.evaluate(
            """() => {
                for (const c of AdventureCatalog.visibleCampaigns) {
                    for (const s of c.scenes) {
                        if (s.puzzle && s.puzzle.type === 'reasoning') {
                            const bp = BoardPuzzles.find(b => b.id === s.puzzle.puzzleId);
                            if (bp && bp.mechanic === 'subset_sum') return [c.id, s.id];
                        }
                    }
                }
                return null;
            }"""
        )
        if target:
            self.open_scene(target[0], target[1])
            p.locator('.crystal-card').first.tap()
            summary = p.locator('.board-summary').inner_text()
            self.assertNotIn(' of ', summary)

    def test_visual_and_interaction_polish(self):
        p = self.page
        # 1. Storm Shelter: simple house emojis, no custom SVG diagram
        self.open_scene(1, 'shelter')
        expect(p.locator('.shelter-illustration')).to_have_count(0)
        expect(p.locator('.choice-card-icon')).to_have_count(4)
        self.assertEqual(p.locator('.choice-card-icon').first.inner_text(), '🏠')

        # 2. Mystery Mansion Bookshelf: proportional heights on a common baseline
        self.open_scene(7, 'books')
        books = p.evaluate(
            """() => [...document.querySelectorAll('.illustrated-book')].map(el => {
                const spine = el.querySelector('.book-spine').getBoundingClientRect();
                return { cm: parseInt(el.querySelector('.book-height').textContent, 10), h: spine.height, bottom: Math.round(spine.bottom) };
            })"""
        )
        self.assertEqual(len(books), 4)
        self.assertEqual(len(set(b['bottom'] for b in books)), 1)
        by_cm = {b['cm']: b['h'] for b in books}
        self.assertAlmostEqual(by_cm[151] / by_cm[91], 151 / 91, delta=0.05)

        # 3. Coral Express / Top View: simple filled square '■' instead of '■ tower'
        p.goto(self.base + '#home')
        top_target = p.evaluate(
            """() => {
                for (const c of AdventureCatalog.visibleCampaigns) {
                    for (const s of c.scenes) {
                        if (s.puzzle && s.puzzle.type === 'reasoning') {
                            const bp = BoardPuzzles.find(b => b.id === s.puzzle.puzzleId);
                            if (bp && bp.mechanic === 'top_view') return [c.id, s.id];
                        }
                    }
                }
                return null;
            }"""
        )
        if top_target:
            self.open_scene(top_target[0], top_target[1])
            first_cell = p.locator('.bonus-grid button').first
            first_cell.tap()
            self.assertEqual(first_cell.inner_text().strip(), '■')

        # 4. Audio clues (multi-recording): compact Listen rows always stay Listen, switching clears previous .is-playing
        self.open_scene(44, 'spy-investigation')
        expect(p.locator('[data-listening-speed]')).to_have_count(0)
        b1 = p.locator('[data-listening-play="w1"]')
        b2 = p.locator('[data-listening-play="w2"]')
        expect(b1).to_contain_text('Listen')
        expect(b2).to_contain_text('Listen')
        b1.tap()
        expect(b1).to_contain_text('Listen')
        expect(b1).not_to_contain_text('Stop')
        expect(b1).to_have_class(re.compile(r'is-playing'))
        b2.tap()
        expect(b1).to_contain_text('Listen')
        expect(b1).not_to_have_class(re.compile(r'is-playing'))
        expect(b2).to_contain_text('Listen')
        expect(b2).to_have_class(re.compile(r'is-playing'))
        b2.tap()
        expect(b2).to_contain_text('Listen')
        expect(b2).to_have_class(re.compile(r'is-playing'))

        # 5. Maple Syrup Investigation: concise shortLabels on buttons, full label in evidence panel
        self.open_scene(45, 'syrup-investigation')
        expect(p.locator('[data-inspect="weather-manual"]')).to_contain_text('Weather machine manual')
        p.locator('[data-inspect="weather-manual"]').tap()
        expect(p.locator('.inspection-evidence h3')).to_contain_text('Weather machine manual')

        # 6. Homework Footprints: 3 continuous colored trails with crossing halos + single-line legend
        self.open_scene(46, 'homework-footprints')
        trails = p.evaluate(
            """() => {
                const lines = [...document.querySelectorAll('.grid-code-svg polyline[data-trail]')];
                return {
                    colors: new Set(lines.map(l => l.getAttribute('stroke'))).size,
                    dashed: lines.filter(l => l.getAttribute('stroke-dasharray')).length
                };
            }"""
        )
        self.assertEqual(trails['colors'], 3)
        self.assertEqual(trails['dashed'], 0)

        # Graph lanes are direct tap targets, not a former investigation adapter.
        self.open_scene(46,'homework-investigation')
        expect(p.locator('g[data-action^="node-"]')).to_have_count(5)
        expect(p.locator('[data-inspect]')).to_have_count(0)

    def test_shared_ui_consolidation(self):
        p = self.page
        # Ordering/reverse swaps share direct source-to-numbered-seat placement.
        for aid,sid in [(20,'ghost-swap')]:
            self.open_scene(aid,sid)
            expect(p.locator('[data-seat-animal]')).to_have_count(4)
            expect(p.locator('.seat-destination')).to_have_count(4)
            expect(p.locator('[data-action="seat-0"]')).not_to_contain_text('Empty')
            expect(p.locator('[data-action="seat-0"]')).to_have_attribute('aria-label','Seat 1: empty')
            piece=p.locator('[data-seat-animal]').first
            name=piece.get_attribute('data-seat-animal')
            piece.tap();p.locator('[data-action="seat-0"]').tap()
            expect(p.locator('[data-action="seat-0"]')).to_contain_text(name)
            expect(piece).to_be_disabled()
            expect(piece).to_be_visible()
            expect(piece).to_have_attribute('aria-pressed', 'false')
            seat=p.locator('[data-action="seat-0"]')
            seat.tap();expect(seat).to_have_attribute('aria-pressed','true')
            p.locator('[data-action="seat-1"]').tap()
            expect(seat).to_have_attribute('aria-label','Seat 1: empty')
            expect(seat).not_to_contain_text('Empty')
            expect(p.locator('[data-action="seat-1"]')).to_contain_text(name)
            expect(piece).to_be_disabled()
            p.locator('[data-ui-action="undo"]').tap()
            expect(seat).to_contain_text(name)
            p.locator('[data-ui-action="undo"]').tap();expect(piece).to_be_enabled()
        # Existing spy ordinary sequence remains unchanged.
        self.open_scene(44,'spy-entrance')
        expect(p.locator('button.compact-card')).to_have_count(4)
        p.locator('button.compact-card').first.tap()
        expect(p.locator('.lineup-palette .compact-card-ref')).to_have_count(3)
        p.locator('[data-ui-action="reset"]').tap()

        # 4. Mirror palette: 5 equal buttons A..D,. aligned with editable grid track, no legend, .bonus-scroll 0 horiz padding
        self.open_scene(39, 'crystal-reactor-followup-1')
        mirror = p.evaluate(
            """() => {
                const tools = [...document.querySelectorAll('.bonus-palette .bonus-tool')];
                const boxes = tools.map(b => b.getBoundingClientRect());
                const scroll = getComputedStyle(document.querySelector('.bonus-scroll'));
                const pal = document.querySelector('.bonus-mirror-track .bonus-palette').getBoundingClientRect();
                const grid = document.querySelector('.bonus-mirror-answer .bonus-board').getBoundingClientRect();
                return {
                    actions: tools.map(b => b.dataset.action),
                    widths: boxes.map(b => b.width),
                    ys: [...new Set(boxes.map(b => Math.round(b.y)))],
                    padL: parseFloat(scroll.paddingLeft),
                    padR: parseFloat(scroll.paddingRight),
                    trackDiff: Math.abs(pal.width - grid.width) + Math.abs(pal.left - grid.left),
                    legendCount: document.querySelectorAll('.bonus-legend').length
                };
            }"""
        )
        self.assertEqual(mirror['actions'], ['tool-A', 'tool-B', 'tool-C', 'tool-D', 'tool-.'])
        self.assertEqual(len(mirror['ys']), 1)
        self.assertLessEqual(max(mirror['widths']) - min(mirror['widths']), 2.0)
        self.assertEqual(mirror['padL'], 0.0)
        self.assertEqual(mirror['padR'], 0.0)
        self.assertLessEqual(mirror['trackDiff'], 2.0)
        self.assertEqual(mirror['legendCount'], 0)

        # 5. Inspection central min-height >= 120px, centered empty state, divider + explicit question below
        for adv_id, scene_id in [(22, 'delivery-clues')]:
            self.open_scene(adv_id, scene_id)
            expect(p.locator('.inspection-divider')).to_have_count(1)
            expect(p.locator('.inspection-question')).to_have_count(1)
            info = p.evaluate(
                """() => {
                    const el = document.querySelector('.inspection-central');
                    const cs = getComputedStyle(el);
                    const inv = document.querySelector('.inspection-investigation').getBoundingClientRect();
                    const div = document.querySelector('.inspection-divider').getBoundingClientRect();
                    const form = document.querySelector('.inspection-answers').getBoundingClientRect();
                    const q = document.querySelector('.inspection-question').getBoundingClientRect();
                    const ch = document.querySelector('.inspection-choices').getBoundingClientRect();
                    return {
                        h: el.getBoundingClientRect().height,
                        isEmpty: el.classList.contains('is-empty'),
                        jc: cs.justifyContent,
                        aboveDiv: div.top - inv.bottom,
                        belowDiv: form.top - div.bottom,
                        qToCh: ch.top - q.bottom
                    };
                }"""
            )
            self.assertGreaterEqual(info['h'], 119.5)
            self.assertTrue(info['isEmpty'])
            self.assertEqual(info['jc'], 'center')
            self.assertAlmostEqual(info['aboveDiv'], 12.0, delta=2.0)
            self.assertAlmostEqual(info['belowDiv'], 12.0, delta=2.0)
            self.assertAlmostEqual(info['qToCh'], 8.0, delta=2.0)

        # 6. Direction pad centered max-width <= 250px with ~24px visible vertical separation
        self.open_scene(10, 'seeds')
        dir_info = p.evaluate(
            """() => {
                const d = document.querySelector('.directions');
                const db = d.getBoundingClientRect();
                const prev = d.previousElementSibling.getBoundingClientRect();
                const next = d.nextElementSibling.getBoundingClientRect();
                return { width: db.width, gapAbove: db.top - prev.bottom, gapBelow: next.top - db.bottom };
            }"""
        )
        self.assertLessEqual(dir_info['width'], 250.5)
        self.assertGreaterEqual(dir_info['gapAbove'], 20)
        self.assertGreaterEqual(dir_info['gapBelow'], 20)

        # 7. one-liar uses shared .clues.logic-clue-list without duplicate heading
        self.open_scene(16, 'signal')
        expect(p.locator('.clues.logic-clue-list .logic-clue-card')).to_have_count(4)
        expect(p.locator('#puzzleControls h3')).to_have_count(0)

        # 8. Responsive iPhone & iPad portrait/landscape checks + difficulty badge alignment
        for vw, vh in [(390, 844), (820, 1180), (1180, 820)]:
            p.set_viewport_size({'width': vw, 'height': vh})
            p.goto(self.base + '#home')
            expect(p.locator('#featuredMeta .difficulty-badge')).to_be_visible()
            badge_diff = p.evaluate(
                """() => {
                    const meta = document.querySelector('#featuredMeta');
                    const b = meta.querySelector('.difficulty-badge').getBoundingClientRect();
                    const s = meta.querySelector('span:not(.difficulty-badge)').getBoundingClientRect();
                    return Math.abs((b.top + b.height / 2) - (s.top + s.height / 2));
                }"""
            )
            self.assertLessEqual(badge_diff, 3.0)
            self.open_scene(20, 'ghost-swap')
            self.assertFalse(p.evaluate('document.documentElement.scrollWidth > innerWidth + 1'))

    def test_ui_and_puzzle_polish(self):
        p = self.page
        # 1. Input focus styling: neutral border -> green border on focus, no brown outer outline
        self.open_scene(45, 'syrup-flour')
        p.locator('#answer').focus()
        focus_css = p.evaluate(
            """() => {
                const cs = getComputedStyle(document.querySelector('#answer'));
                return { outlineStyle: cs.outlineStyle, borderColor: cs.borderTopColor };
            }"""
        )
        self.assertEqual(focus_css['outlineStyle'], 'none')
        self.assertEqual(focus_css['borderColor'], 'rgb(21, 107, 93)')

        # 2. Suboptimal rescue cart completion (4 trips) shows retry feedback, persists on reload, Undo recovers
        self.open_scene(45, 'syrup-cart')
        for grp in [['dog', 'mailman'], ['baker'], ['mayor'], ['flour']]:
            for pid in grp:
                p.locator(f'[data-passenger="{pid}"]').tap()
            p.get_by_role('button', name='Cross to dry platform', exact=True).tap()
            if grp != ['flour']:
                p.get_by_role('button', name='Return to sticky street', exact=True).tap()
        expect(p.locator('.crossing-trips')).to_have_text('Trips taken: 4')
        expect(p.locator('#next')).not_to_be_visible()
        expect(p.locator('#feedback')).to_contain_text('fewer trips')
        mobile.refresh_puzzle(p)
        expect(p.locator('.crossing-trips')).to_have_text('Trips taken: 4')
        p.get_by_role('button', name='Undo', exact=True).tap()
        expect(p.locator('.crossing-trips')).to_have_text('Trips taken: 3')

        # 3. Pipe endpoint alignment follows the current puzzle definition, not the former 4x5 layout.
        for vw, vh in [(390, 844), (820, 1180), (1180, 820)]:
            p.set_viewport_size({'width': vw, 'height': vh})
            self.open_scene(45, 'syrup-pipes')
            expect(p.locator('[data-pipe-empty]')).to_have_count(4)
            self.assertTrue(p.evaluate("""() => { const a=document.querySelector('[data-pipe-tile]'), b=document.querySelector('[data-pipe-empty]'); const keys=['backgroundColor','borderTopColor','borderTopWidth','borderTopStyle','borderRadius','opacity','width','height']; return keys.every(k=>getComputedStyle(a)[k]===getComputedStyle(b)[k]) && !b.querySelector('svg') && b.tagName!=='BUTTON' && b.tabIndex<0; }"""))
            pipe_metrics = p.evaluate(
                """() => {
                    const puzzle = AdventureCatalog.visibleCampaigns.find(a => a.id === 45)
                        .scenes.find(s => s.id === 'syrup-pipes').puzzle;
                    const rowCenter = cell => {
                        const t = document.querySelector(`[data-pipe-tile="${cell}"]`).getBoundingClientRect();
                        return t.top + t.height / 2;
                    };
                    const epCenter = sel => {
                        const r = document.querySelector(sel).getBoundingClientRect();
                        return r.top + r.height / 2;
                    };
                    const endpointDistance = (id, kind) => {
                        const net = puzzle.networks.find(n => n.id === id);
                        return Math.abs(epCenter(`[data-pipe-endpoint="${kind}-${id}"]`) - rowCenter(net[kind].cell));
                    };
                    const corner = [...document.querySelectorAll('[data-pipe-tile]')].find(b => {
                        const ports = puzzle.ports[Number(b.dataset.pipeTile)];
                        return ports.length === 2 && (ports[0] + 2) % 4 !== ports[1];
                    });
                    const curve = corner.querySelector('svg path');
                    const legend = document.querySelector('.pipe-legend');
                    const lb = legend.getBoundingClientRect();
                    const nextEl = legend.nextElementSibling.getBoundingClientRect();
                    const legendItems = [...legend.querySelectorAll('.pipe-legend-item')].map(e => e.getBoundingClientRect());
                    return {
                        dWater: endpointDistance('water', 'entry'),
                        dSyrup: endpointDistance('syrup', 'entry'),
                        dRain: endpointDistance('water', 'exit'),
                        dPancakes: endpointDistance('syrup', 'exit'),
                        cornerPaths: corner.querySelectorAll('svg path').length,
                        cornerCurve: curve.getAttribute('d').includes('Q40 40'),
                        gapBelowLegend: nextEl.top - (lb.bottom - parseFloat(getComputedStyle(legend).paddingBottom)),
                        legendRows: new Set(legendItems.map(b => Math.round(b.y))).size,
                        overflow: document.documentElement.scrollWidth > innerWidth + 1
                    };
                }"""
            )
            self.assertEqual(pipe_metrics['cornerPaths'], 1)
            self.assertTrue(pipe_metrics['cornerCurve'])
            self.assertLessEqual(pipe_metrics['dWater'], 4.0)
            self.assertLessEqual(pipe_metrics['dSyrup'], 4.0)
            self.assertLessEqual(pipe_metrics['dRain'], 4.0)
            self.assertLessEqual(pipe_metrics['dPancakes'], 4.0)
            self.assertGreaterEqual(pipe_metrics['gapBelowLegend'], 22.0)
            self.assertEqual(pipe_metrics['legendRows'], 1)
            self.assertFalse(pipe_metrics['overflow'])

        # 4. fold_unfold visual scale: folded reference cells match unfolded answer grid cell width
        p.set_viewport_size({'width': 390, 'height': 844})
        p.goto(self.base + '#home')
        fold_target = p.evaluate(
            """() => {
                for (const c of AdventureCatalog.visibleCampaigns) {
                    for (const s of c.scenes) {
                        if (s.puzzle && s.puzzle.type === 'reasoning') {
                            const bp = BoardPuzzles.find(b => b.id === s.puzzle.roomID);
                            if (bp && bp.mechanic === 'fold_unfold') return [c.id, s.id];
                        }
                    }
                }
                return null;
            }"""
        )
        if fold_target:
            self.open_scene(fold_target[0], fold_target[1])
            scale = p.evaluate(
                """() => {
                    const refCell = document.querySelector('.bonus-board--scaled .bonus-reference-cell').getBoundingClientRect();
                    const ansCell = document.querySelector('.bonus-board:not(.bonus-board--scaled) .bonus-cell').getBoundingClientRect();
                    return { refW: refCell.width, ansW: ansCell.width };
                }"""
            )
            self.assertAlmostEqual(scale['refW'], scale['ansW'], delta=1.5)
            expect(p.locator('.bonus-board--scaled .bonus-reference-cell')).to_have_count(4)
            expect(p.locator('.bonus-board:not(.bonus-board--scaled) .bonus-cell')).to_have_count(8)
            self.assertEqual(p.locator('.bonus-board:not(.bonus-board--scaled) .bonus-cell').evaluate_all("ns=>ns.filter(n=>n.style.borderRightStyle==='dashed').length"),2)
            self.assertEqual(p.locator('.bonus-board:not(.bonus-board--scaled) .bonus-cell').evaluate_all("ns=>ns.filter(n=>n.style.borderBottomStyle==='dashed').length"),0)

    def test_shared_polish_visual_invariants(self):
        p = self.page
        p.set_viewport_size({'width': 390, 'height': 844})

        # 1. Crossing bank heights & trips Y stable across before / split / empty return / undo
        self.open_scene(45, 'syrup-cart')
        snap = lambda: p.evaluate("""() => ({
            banks: [...document.querySelectorAll('.crossing-bank')].map(e => Math.round(e.getBoundingClientRect().height)),
            tripsY: Math.round(document.querySelector('.crossing-trips').getBoundingClientRect().top + window.scrollY),
            overflow: document.documentElement.scrollWidth > innerWidth + 1
        })""")
        s0 = snap()
        self.assertFalse(s0['overflow'])
        p.locator('[data-passenger="dog"]').tap()
        p.locator('[data-passenger="mailman"]').tap()
        p.get_by_role('button', name='Cross to dry platform', exact=True).tap()
        s1 = snap()
        self.assertEqual(s0['banks'], s1['banks'])
        self.assertEqual(s0['tripsY'], s1['tripsY'])
        p.get_by_role('button', name='Return to sticky street', exact=True).tap()
        s2 = snap()
        self.assertEqual(s0['banks'], s2['banks'])
        self.assertEqual(s0['tripsY'], s2['tripsY'])
        p.get_by_role('button', name='Undo', exact=True).tap()
        s3 = snap()
        self.assertEqual(s0['banks'], s3['banks'])

        # 2. Batteries 3x2 grid, identical card rects, no header overflow, unchanged geometry + shared selection on select
        for vw, vh in [(390, 844), (375, 812)]:
            p.set_viewport_size({'width': vw, 'height': vh})
            self.open_scene(45, 'syrup-energy')
            before = p.evaluate("""() => [...document.querySelectorAll('.battery-pack')].map(e => {
                const r = e.getBoundingClientRect();
                const h = e.querySelector('.battery-pack-head');
                return { x: Math.round(r.x), y: Math.round(r.y), w: r.width, h: r.height, headOverflow: h.scrollWidth > h.clientWidth + 1 };
            })""")
            self.assertEqual(len({b['x'] for b in before}), 3)
            self.assertEqual(len({b['y'] for b in before}), 2)
            self.assertFalse(any(b['headOverflow'] for b in before))
            p.locator('[data-subset-item="A"]').tap()
            expect(p.locator('[data-subset-item="A"]')).to_have_css('background-color','rgb(213, 235, 223)')
            sel = p.evaluate("""() => {
                const b = document.querySelector('[data-subset-item="A"]');
                const cs = getComputedStyle(b);
                const r = b.getBoundingClientRect();
                return { w: r.width, h: r.height, bg: cs.backgroundColor, color: cs.color };
            }""")
            self.assertAlmostEqual(sel['w'], before[0]['w'], delta=0.5)
            self.assertAlmostEqual(sel['h'], before[0]['h'], delta=0.5)
            self.assertEqual(sel['bg'], 'rgb(213, 235, 223)')
            self.assertEqual(sel['color'], 'rgb(40, 91, 61)')

        # 3. Gears: hub labels A/B/C only, no tooth counts, single-line direction labels at 390 and 375, dark selected text, >=44px
        for vw, vh in [(390, 844), (375, 812)]:
            p.set_viewport_size({'width': vw, 'height': vh})
            self.open_scene(46, 'homework-gears')
            p.locator('[data-gear-direction="counterclockwise"]').tap()
            expect(p.locator('[data-gear-direction="counterclockwise"]')).to_have_css('background-color', 'rgb(213, 235, 223)')
            gear_info = p.evaluate("""() => {
                const labels = [...document.querySelectorAll('.gear-svg text')].map(t => t.textContent.trim());
                const btns = [...document.querySelectorAll('.gear-dir-btn')].map(b => {
                    const r = b.getBoundingClientRect();
                    const cs = getComputedStyle(b);
                    return { h: r.height, overflow: b.scrollWidth > b.clientWidth + 1, bg: cs.backgroundColor, color: cs.color, pressed: b.getAttribute('aria-pressed') };
                });
                return { labels, btns };
            }""")
            self.assertEqual(gear_info['labels'], ['A', 'B'])
            for b in gear_info['btns']:
                self.assertGreaterEqual(b['h'], 44.0)
                self.assertFalse(b['overflow'])
            pressed = [b for b in gear_info['btns'] if b['pressed'] == 'true'][0]
            self.assertEqual(pressed['bg'], 'rgb(213, 235, 223)')
            self.assertEqual(pressed['color'], 'rgb(40, 91, 61)')

        # 4. Trail no START highlight; torn note 6 same-size scraps + Scissors single-line
        p.set_viewport_size({'width': 390, 'height': 844})
        self.open_scene(46, 'homework-footprints')
        self.assertNotIn('START', p.locator('.grid-code-svg').text_content() or '')
        self.open_scene(46, 'homework-note')
        note_info = p.evaluate("""() => {
            const scraps = [...document.querySelectorAll('.image-piece')].map(e => {
                const r = e.getBoundingClientRect();
                return [Math.round(r.width), Math.round(r.height)];
            });
            const labels = [...document.querySelectorAll('.compact-card-label')].map(e => ({
                text: e.textContent.trim(),
                overflow: e.scrollWidth > e.clientWidth + 1
            }));
            return { scraps, labels };
        }""")
        self.assertEqual(len(note_info['scraps']), 6)
        self.assertEqual(len({tuple(s) for s in note_info['scraps']}), 1)
        self.assertFalse(any(l['overflow'] for l in note_info['labels']))

        # 5. Multi-field mystery & code inspection divider and associated labels
        self.open_scene(22, 'sticky-mystery')
        expect(p.locator('.inspection-divider')).to_have_count(1)
        expect(p.locator('.inspection-question')).to_have_count(2)
        self.open_scene(12, 'island-escape-clues')
        expect(p.locator('.inspection-divider')).to_have_count(1)
        self.assertTrue(p.evaluate("() => { const l = document.querySelector('.inspection-answers label'); return !!l && !!document.getElementById(l.getAttribute('for')); }"))

        # 6. Logic clue speaker computed font-size & line-height equal body text on authored owls and generated one-liar
        for adv_id, scene_id in [(8, 'owls'), (16, 'signal')]:
            self.open_scene(adv_id, scene_id)
            typo = p.evaluate("""() => {
                const li = document.querySelector('.clues.logic-clue-list li');
                const sp = li.querySelector('.logic-clue-speaker');
                const lcs = getComputedStyle(li), scs = getComputedStyle(sp);
                return { liSize: lcs.fontSize, spSize: scs.fontSize, liLh: lcs.lineHeight, spLh: scs.lineHeight, spWeight: parseInt(scs.fontWeight, 10) };
            }""")
            self.assertEqual(typo['liSize'], typo['spSize'])
            self.assertEqual(typo['liLh'], typo['spLh'])
            self.assertGreaterEqual(typo['spWeight'], 700)

        def measure_rect_and_style(sel):
            return p.evaluate("""(sel) => {
                const el = document.querySelector(sel);
                const cs = getComputedStyle(el);
                const r = el.getBoundingClientRect();
                return { bg: cs.backgroundColor, border: cs.borderTopColor, color: cs.color, w: r.width, h: r.height };
            }""", sel)

        def assert_shared_contract(idle_sel, tap_sel=None, active_sel=None):
            idle = measure_rect_and_style(idle_sel)
            target_sel = active_sel or idle_sel
            if tap_sel:
                p.locator(tap_sel).first.tap()
            p.wait_for_function(
                "(sel) => { const el = document.querySelector(sel); return !!el && getComputedStyle(el).backgroundColor === 'rgb(213, 235, 223)' && getComputedStyle(el).borderTopColor === 'rgb(21, 107, 93)'; }",
                arg=target_sel,
                timeout=2000,
            )
            act = measure_rect_and_style(target_sel)
            self.assertEqual(act['bg'], 'rgb(213, 235, 223)', f'{target_sel} bg')
            self.assertEqual(act['border'], 'rgb(21, 107, 93)', f'{target_sel} border')
            self.assertEqual(act['color'], 'rgb(40, 91, 61)', f'{target_sel} color')
            self.assertTrue(p.locator(target_sel).first.evaluate("n=>['none','normal'].includes(getComputedStyle(n,'::after').content)||getComputedStyle(n,'::after').display==='none'"), f'{target_sel} generated selection tick')
            self.assertLess(abs(idle['w'] - act['w']), 0.5, f'{target_sel} width shift')
            self.assertLess(abs(idle['h'] - act['h']), 0.5, f'{target_sel} height shift')

        # Make 24 uses standard expression controls without a prefilled scaffold.
        self.open_scene(18, 'fraction')
        expect(p.locator('.fraction-slot')).to_have_count(0)
        expect(p.locator('#answer')).to_have_value('')
        expect(p.locator('.expression-pad')).to_be_visible()

        # 7. Shared selection & active-playback contract across ordinary controls + primary & semantic exceptions
        self.open_scene(39, 'crystal-reactor-followup-1')
        assert_shared_contract('.bonus-tool[aria-pressed="false"]', '.bonus-tool[aria-pressed="false"]', '.bonus-tool[aria-pressed="true"]')

        self.open_scene(44, 'spy-entrance')
        assert_shared_contract('[data-listening-play="main"]', '[data-listening-play="main"]', '[data-listening-play="main"].is-playing')
        prim = measure_rect_and_style('.adventure-challenge button.primary')
        self.assertEqual(prim['bg'], 'rgb(21, 107, 93)')
        self.assertEqual(prim['color'], 'rgb(255, 255, 255)')

        self.open_scene(46, 'homework-gears')
        assert_shared_contract('.gear-dir-btn[aria-pressed="false"]', '.gear-dir-btn[aria-pressed="false"]', '.gear-dir-btn[aria-pressed="true"]')

        self.open_scene(45, 'syrup-investigation')
        assert_shared_contract('[data-inspect="weather-manual"]', '[data-inspect="weather-manual"]', '[data-inspect="weather-manual"][aria-pressed="true"]')
        expect(p.locator('[data-inspect="weather-manual"] .inspection-check')).to_have_text('✓')

        self.open_scene(45, 'syrup-energy')
        assert_shared_contract('button.battery-pack[aria-pressed="false"]', 'button.battery-pack[aria-pressed="false"]', 'button.battery-pack[aria-pressed="true"]')
        self.assertEqual(measure_rect_and_style('button.battery-pack[aria-pressed="true"] .battery-pack-head')['color'], 'rgb(40, 91, 61)')

        self.open_scene(6, 'diary')
        assert_shared_contract('button.page-order-card[aria-pressed="false"]', 'button.page-order-card[aria-pressed="false"]', 'button.page-order-card[aria-pressed="true"]')
        self.assertEqual(measure_rect_and_style('button.page-order-card[aria-pressed="true"] .page-order-text')['color'], 'rgb(40, 91, 61)')
        badge = measure_rect_and_style('button.page-order-card[aria-pressed="true"] .page-order-badge')
        self.assertEqual(badge['bg'], 'rgb(213, 235, 223)')
        self.assertEqual(badge['color'], 'rgb(40, 91, 61)')

        # 8. Shared choice contract + inline clue typography parity + Read aloud on 44:spy-investigation
        self.open_scene(44, 'spy-investigation')
        assert_shared_contract('[data-evidence-choice="fox"]', '[data-evidence-choice="fox"]', '[data-evidence-choice="fox"][aria-pressed="true"]')
        inline_typo = p.evaluate("""() => {
            const pEl = document.querySelector('.inspection-inline-clue');
            const sp = pEl?.querySelector('.inline-clue-name');
            const pcs = getComputedStyle(pEl), scs = getComputedStyle(sp);
            return {
                pSize: pcs.fontSize, spSize: scs.fontSize,
                pLh: pcs.lineHeight, spLh: scs.lineHeight,
                pWeight: parseInt(pcs.fontWeight, 10),
                spWeight: parseInt(scs.fontWeight, 10)
            };
        }""")
        self.assertEqual(inline_typo['pSize'], inline_typo['spSize'])
        self.assertEqual(inline_typo['pLh'], inline_typo['spLh'])
        self.assertLess(inline_typo['pWeight'], 600)
        self.assertGreaterEqual(inline_typo['spWeight'], 700)
        clip0 = p.evaluate("AdventureProgress.resolved().listening.clips[0].text")
        p.locator('#readAloud').tap()
        spoken = p.evaluate('window.lastSpoken || ""')
        self.assertEqual(spoken,p.locator('#storyText').inner_text())
        self.assertNotIn(clip0, spoken)
        p.locator('#readAloud').tap()



