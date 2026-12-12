"""Focused shared UI checks for the diversity increments."""
import unittest
from playwright.sync_api import expect
import test_bonus_mobile as mobile

class DiversityUI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):mobile.BonusMobileTests.setUpClass.__func__(cls)
    @classmethod
    def tearDownClass(cls):mobile.BonusMobileTests.tearDownClass.__func__(cls)
    def setUp(self):mobile.BonusMobileTests.setUp(self)
    def tearDown(self):mobile.BonusMobileTests.tearDown(self)
    open_scene=mobile.BonusMobileTests.open_scene
    open_checkpoint=mobile.BonusMobileTests.open_checkpoint
    def test_three_jug_instances_and_history(self):
        p=self.page
        for ident,scene,length in [(38,'dragon-bath-jugs',6),(43,'goblin-market-followup-1',6),(8,'jug',6)]:
            self.open_scene(ident,scene);path=p.evaluate('AdventureEngine.shortestJug(AdventureProgress.resolved())');self.assertEqual(len(path),length);p.locator('[data-jug-action="'+path[0]+'"]').tap();p.reload();before=p.evaluate('AdventureProgress.snapshot().adventures[AdventureProgress.snapshot().activeAdventure].puzzles[AdventureProgress.snapshot().adventures[AdventureProgress.snapshot().activeAdventure].currentScene].jugs');p.get_by_role('button',name='Undo',exact=True).tap();p.get_by_role('button',name='Reset puzzle',exact=True).tap()
            for action in path:p.locator('[data-jug-action="'+action+'"]').tap()
            p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible();self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
    def test_single_evidence_selection_reload_and_accumulated_mode(self):
        p=self.page;p.add_init_script("window.SpeechSynthesisUtterance=function(t){this.text=t};Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},speak(u){window.hostText=u.text}}});")
        for ident,scene,first,second in [(38,'dragon-hiding-clues','basket','diary'),(22,'delivery-clues','notebook','calendar'),(12,'island-escape-clues','receipt','catalog')]:
            self.open_scene(ident,scene);expect(p.locator('.inspection-row')).to_have_count(2);expect(p.locator('.inspection-row').first.locator('[data-inspect]')).to_have_count(3);self.assertNotIn('Inspect',p.locator('.inspection-objects').first.inner_text());p.locator('#readAloud').tap();self.assertIn('Tap an object to inspect it.',p.evaluate('hostText'));p.locator('#readAloud').tap();heights=p.locator('[data-inspect]').evaluate_all('(nodes)=>nodes.map(n=>n.getBoundingClientRect().height)');p.locator('[data-inspect="'+first+'"]').tap();first_text=p.locator('.inspection-evidence').inner_text();height=p.locator('.inspection-central').evaluate('n=>n.getBoundingClientRect().height');p.locator('[data-inspect="'+second+'"]').scroll_into_view_if_needed();y=p.evaluate('scrollY');p.locator('[data-inspect="'+second+'"]').tap();self.assertAlmostEqual(y,p.evaluate('scrollY'),delta=1);expect(p.locator('.inspection-evidence')).to_have_count(1);self.assertEqual(p.locator('.inspection-central').evaluate('n=>getComputedStyle(n).minHeight'),'120px');self.assertTrue(p.locator('.inspection-central').evaluate('n=>n.scrollHeight<=n.clientHeight+1'));self.assertEqual(heights,p.locator('[data-inspect]').evaluate_all('(nodes)=>nodes.map(n=>n.getBoundingClientRect().height)'));expect(p.locator('.is-inspected')).to_have_count(2);p.locator('#readAloud').tap();self.assertNotIn(first_text,p.evaluate('hostText'));p.locator('#readAloud').tap();p.reload();expect(p.locator('[data-inspect="'+second+'"]').first).to_have_attribute('aria-current','true');expect(p.locator('.is-inspected')).to_have_count(2);p.get_by_role('button',name='Reset puzzle',exact=True).tap();expect(p.locator('.is-inspected')).to_have_count(0)
        self.open_scene(22,'sticky-mystery');p.locator('[data-inspect]').nth(0).tap();p.locator('[data-inspect]').nth(1).tap();expect(p.locator('.inspection-evidence')).to_have_count(2);expect(p.locator('.is-inspected')).to_have_count(2)
    def test_grouped_jug_controls_align_with_their_containers(self):
        p=self.page
        for width,height in [(375,812),(820,1180),(1180,820)]:
            p.set_viewport_size({'width':width,'height':height})
            for ident,scene in [(38,'dragon-bath-jugs'),(43,'goblin-market-followup-1'),(8,'jug')]:
                data=self.open_scene(ident,scene);groups=p.locator('[data-jug-source]');self.assertEqual(groups.count(),len(data['capacities']))
                centers=p.locator('.jug-vessels>div').evaluate_all('(nodes)=>nodes.map(n=>{const r=n.getBoundingClientRect();return r.x+r.width/2})');top_rows=[]
                for i in range(groups.count()):
                    source=chr(65+i);group=groups.nth(i);r=group.bounding_box();self.assertAlmostEqual(r['x']+r['width']/2,centers[i],delta=1);top_rows.append(group.locator('button').first.bounding_box()['y'])
                    actions=group.locator('button').evaluate_all('(nodes)=>nodes.map(n=>n.dataset.jugAction)');expected=([f'fill {source}',f'empty {source}'] if data.get('allowFill',True) else [])+[f'pour {source} to {chr(65+j)}' for j in range(len(data['capacities'])) if j!=i];self.assertEqual(actions,expected)
                    for b in group.locator('button').all():self.assertGreaterEqual(b.bounding_box()['height'],48)
                self.assertLess(max(top_rows)-min(top_rows),1);self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
    def test_compact_assignment_geometries_guidance_and_history(self):
        p=self.page
        for width,height in [(375,812),(820,1180),(1180,820)]:
            p.set_viewport_size({'width':width,'height':height})
            for ident,scene in [(38,'dragon-bedrooms'),(19,'rune-floor-followup-1'),(22,'correct-deliveries'),(43,'party'),(27,'carnival-parade')]:
                data=self.open_scene(ident,scene);palette=p.locator('.assignment-palette');pieces=palette.locator('[data-assignment-piece]');first=pieces.first;label=first.get_attribute('aria-label');expect(p.locator('.assignment-guidance')).to_contain_text('Choose');first.tap();expect(p.locator('.assignment-guidance')).to_have_text('Tap '+data['placementTarget']+' to place '+label+'.');expect(first).to_have_attribute('aria-pressed','true')
                self.assertTrue(pieces.evaluate_all("nodes=>nodes.every(n=>getComputedStyle(n,'::after').display==='none')"));self.assertTrue(pieces.evaluate_all('nodes=>nodes.every(n=>n.getBoundingClientRect().height>=48&&n.getBoundingClientRect().height<(n.closest(".small-assignment--grid")?160:125))'))
                if data.get('spaceLayout') in ['row','circle']:
                    ys=pieces.evaluate_all('(nodes)=>nodes.map(n=>n.getBoundingClientRect().y)');self.assertLess(max(ys)-min(ys),1)
                if data.get('spaceLayout')=='row':
                    row=p.locator('.assignment-placement--row');self.assertTrue(row.evaluate('n=>n.scrollWidth<=n.clientWidth+1'));boxes=p.locator('[data-space]').evaluate_all('nodes=>nodes.map(n=>n.getBoundingClientRect().toJSON())');self.assertLess(max(r['y'] for r in boxes)-min(r['y'] for r in boxes),1);self.assertTrue(all(r['width']>=44 for r in boxes));self.assertLessEqual(boxes[-1]['right'],width)
                dest=next(i for i in range(len(data['spaces'])) if str(i) not in data.get('fixedPlacements',{}));p.locator('[data-space="'+str(dest)+'"]').tap();placed=p.locator('[data-space="'+str(dest)+'"] .activity-icon');self.assertAlmostEqual(placed.bounding_box()['width'],first.locator('.activity-icon').bounding_box()['width'],delta=1);p.reload();expect(p.locator('[data-space="'+str(dest)+'"]')).to_have_attribute('aria-label',data['spaces'][dest]+': '+label);p.get_by_role('button',name='Undo',exact=True).tap();expect(p.locator('[data-space="'+str(dest)+'"]')).to_have_attribute('aria-label',data['spaces'][dest]+': empty');p.get_by_role('button',name='Reset puzzle',exact=True).tap();expect(p.locator('.assignment-guidance')).to_contain_text('Choose')
                if width==375:
                    for i,piece in enumerate(data['answer']):
                        if str(i) in data.get('fixedPlacements',{}):continue
                        p.locator('[data-assignment-piece="'+piece+'"]').tap();p.locator('[data-space="'+str(i)+'"]').tap()
                    p.get_by_role('button',name='Check answer',exact=True).tap();expect(p.locator('#next')).to_be_visible()
                self.assertFalse(p.evaluate('document.documentElement.scrollWidth>innerWidth+1'))
    def test_inspection_order_and_existing_id_state_survive_all_presentations(self):
        p=self.page
        for ident,scene in [(38,'dragon-hiding-clues'),(22,'delivery-clues'),(12,'island-escape-clues'),(22,'sticky-mystery')]:
            data=self.open_scene(ident,scene);order=p.locator('[data-inspect]').evaluate_all('nodes=>nodes.map(n=>n.dataset.inspect)');first,second=order[:2];p.locator('[data-inspect="'+first+'"]').tap();p.locator('[data-inspect="'+second+'"]').tap();field=data['fields'][0]
            if field['kind']=='choice':p.locator('[data-evidence-field="'+field['id']+'"]').first.tap()
            else:p.locator('#evidence-'+field['id']).fill('0007')
            before=p.evaluate('()=>{const s=AdventureProgress.snapshot(),a=s.adventures[s.activeAdventure];return a.puzzles[a.currentScene].inspection}')
            p.evaluate('()=>{const s=AdventureProgress.snapshot(),a=s.adventures[s.activeAdventure];delete a.puzzles[a.currentScene].inspection.selected;AdventureProgress.replace(s)}');p.goto(self.base+'#adventure-'+str(ident));expect(p.locator('[data-inspect]').first).to_be_visible();self.assertEqual(p.locator('[data-inspect]').evaluate_all('nodes=>nodes.map(n=>n.dataset.inspect)'),order);expect(p.locator('.is-inspected')).to_have_count(2)
            restored=p.evaluate('()=>{const s=AdventureProgress.snapshot(),a=s.adventures[s.activeAdventure];return a.puzzles[a.currentScene].inspection}');self.assertEqual(restored['answers'],before['answers']);self.assertEqual(restored['history'],before['history'])
            if data.get('displayMode')=='single':expect(p.locator('[data-inspect="'+second+'"]').first).to_have_attribute('aria-current','true')
            p.get_by_role('button',name='Reset puzzle',exact=True).tap();expect(p.locator('.is-inspected')).to_have_count(0);self.assertEqual(p.locator('[data-inspect]').evaluate_all('nodes=>nodes.map(n=>n.dataset.inspect)'),order)
