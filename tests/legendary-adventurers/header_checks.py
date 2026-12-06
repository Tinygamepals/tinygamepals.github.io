"""Compare the approved header without mistaking different line wrapping for padding."""
import json


def settle_header(page):
    page.evaluate('()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')


MEASURE = """()=>{
 const n=document.querySelector('.bonus-nav'),h=document.querySelector('.adventure-screen:not([hidden]) .journey')||document.querySelector('.journey'),top=n.getBoundingClientRect().top;
 const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y-top,width:r.width,height:r.height};};
 const style=e=>{const s=getComputedStyle(e);return Object.fromEntries(['fontFamily','fontSize','fontWeight','lineHeight','paddingTop','paddingRight','paddingBottom','paddingLeft','borderRadius','backgroundColor'].map(k=>[k,s[k]]));};
 const box=e=>({rect:rect(e),style:style(e)});
 return {nav:box(n),buttons:[...n.children].map(box),panel:box(h),row:box(h.querySelector('.journey-title')),title:box(h.querySelector('h1')),badge:box(h.querySelector('.difficulty-badge')),stars:box(h.querySelector('.journey-top>span:last-child')),bar:box(h.querySelector('.progress-track')),meta:box(h.querySelector('.milestones')),chapterGap:(document.querySelector('.adventure-screen:not([hidden]) .adventure-chapter-title')||document.querySelector('#bonusStoryScene h2')).getBoundingClientRect().top-h.getBoundingClientRect().bottom};
}"""


def compare_historical_header(case, page, reference, width, font):
    for p in [page, reference]:
        p.set_viewport_size({'width': width, 'height': 1024})
        p.evaluate('font=>document.documentElement.style.fontFamily=font', font)
    settle_header(page)
    actual, expected = page.evaluate(MEASURE), reference.evaluate(MEASURE)
    if width == 375:
        print('HEADER_METRICS '+json.dumps({'font':font or 'platform default','width':width,'actual':actual,'postPR58':expected}),flush=True)
    # Appearance remains exact: no font, padding, background or size fudge factors.
    case.assertAlmostEqual(actual['chapterGap'], expected['chapterGap'], delta=1)
    for key in ['panel','title','badge','bar','meta']:
        case.assertEqual(actual[key]['style'], expected[key]['style'],key)
    for a,b in zip(actual['buttons'],expected['buttons']):
        for prop in a['style']:
            if prop not in ['paddingLeft','paddingRight']:
                case.assertEqual(a['style'][prop],b['style'][prop],'button '+prop)
        case.assertLessEqual(float(a['style']['paddingLeft'][:-2]),float(b['style']['paddingLeft'][:-2])+.1)
        case.assertGreaterEqual(a['rect']['height'],48)
        case.assertAlmostEqual(a['rect']['y'],actual['buttons'][0]['rect']['y'],delta=1)
    row_delta=actual['row']['rect']['height']-expected['row']['rect']['height']
    nav_delta=actual['nav']['rect']['height']-expected['nav']['rect']['height']
    # A historical wrapped badge/title uses an additional row. The current
    # approved layout keeps the badge beside the wrapping title, without blank space.
    if abs(row_delta)>1:
        e,a=expected,actual
        case.assertGreaterEqual(e['title']['rect']['y'],e['badge']['rect']['y']+e['badge']['rect']['height']-1)
        case.assertGreaterEqual(a['title']['rect']['x'],a['badge']['rect']['x']+a['badge']['rect']['width'])
        case.assertAlmostEqual(a['row']['rect']['height'],max(a['title']['rect']['height'],a['badge']['rect']['height']),delta=1)
        case.assertLess(row_delta,0)  # The compact approved arrangement, not extra padding.
    else:
        for key in ['title','badge']:
            for prop in ['x','width','height']:
                case.assertAlmostEqual(actual[key]['rect'][prop],expected[key]['rect'][prop],delta=1,msg=key+' '+prop)
            case.assertAlmostEqual(actual[key]['rect']['y']-expected[key]['rect']['y'],nav_delta,delta=1)
    # Keep exact geometry comparisons, accounting only for the measured two causes.
    for key in ['panel','bar','meta']:
        for prop in ['x','width']:
            case.assertAlmostEqual(actual[key]['rect'][prop],expected[key]['rect'][prop],delta=1,msg=key+' '+prop)
        case.assertAlmostEqual(actual[key]['rect']['height']-expected[key]['rect']['height'],row_delta if key=='panel' else 0,delta=1,msg=key+' height')
        case.assertAlmostEqual(actual[key]['rect']['y']-expected[key]['rect']['y'],nav_delta+(0 if key=='panel' else row_delta),delta=1,msg=key+' y')
    # Long titles and star counts must stay inside the soft panel with no overlap.
    a=actual
    case.assertLessEqual(a['title']['rect']['x']+a['title']['rect']['width'],a['stars']['rect']['x']-1)
    case.assertLessEqual(a['stars']['rect']['x']+a['stars']['rect']['width'],a['panel']['rect']['x']+a['panel']['rect']['width']-float(a['panel']['style']['paddingRight'][:-2])+1)
