const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../../games/legendary-adventurers/adventure-catalog.js');
const G = require('../../games/legendary-adventurers/generator.js');

const paragraphs = text => String(text || '').trim().split(/\n\s*\n/).filter(Boolean);

test('authored story, success, and ending passages stay within two compact paragraphs', () => {
  assert.equal(C.visibleCampaigns.length, 30);
  assert.equal(C.visibleCampaigns.reduce((n, c) => n + c.scenes.length, 0), 169);

  let checked = 0;
  for (const adv of C.visibleCampaigns) {
    checked++;
    const endParas = paragraphs(adv.ending);
    assert(endParas.length >= 1 && endParas.length <= 2, `${adv.id}:ending has ${endParas.length} paragraphs`);
    for (const sc of adv.scenes) {
      checked += 2;
      const storyParas = paragraphs(sc.story);
      const afterParas = paragraphs(sc.after);
      assert(storyParas.length >= 1 && storyParas.length <= 2, `${adv.id}:${sc.id}:story has ${storyParas.length} paragraphs`);
      assert(afterParas.length >= 1 && afterParas.length <= 2, `${adv.id}:${sc.id}:after has ${afterParas.length} paragraphs`);
    }
  }
  assert.equal(checked, 368);
});

test('resolved generator story overrides do not introduce fragmented multi-paragraph prose', () => {
  for (const adv of C.visibleCampaigns) {
    for (const sc of adv.scenes) {
      for (const mode of ['explorer', 'challenge']) {
        const p = G.puzzle(sc, { seed: 'compaction-audit', sceneId: sc.id, mode, adventure: adv });
        for (const field of ['story', 'after', 'ending']) {
          if (typeof p[field] === 'string') {
            const count = paragraphs(p[field]).length;
            assert(count <= 2, `${adv.id}:${sc.id}:${mode}:${field} has ${count} paragraphs`);
          }
        }
      }
    }
  }
});
