"""Check puzzle, answer and feedback geometry in both modes."""
from pathlib import Path
import math
import re

from playwright.sync_api import sync_playwright

GAME = Path(__file__).resolve().parents[2] / "games" / "dot-battle"


def board_height(page):
    # Layout height, not the screen-space bounds of a rotated board.
    return page.locator("#field").evaluate("(el) => el.offsetHeight")


def start_game(page, count, mode):
    html = (GAME / ("group.html" if count else "index.html")).read_text()
    page.set_content(re.sub(r"<script\b[^>]*>.*?</script>|<link\b[^>]*>", "", html, flags=re.S))
    page.add_style_tag(path=GAME / "battle.css")
    if count:
        page.add_style_tag(path=GAME / "group.css")
    # No live leaderboard or advancing game timer is needed for a layout check.
    page.evaluate("window.champions = { menu() {} }; window.requestAnimationFrame = () => 0")
    page.add_script_tag(path=GAME / "patterns.js")
    if count:
        page.add_script_tag(path=GAME / "group.js")
    page.add_script_tag(path=GAME / "battle.js")
    if count:
        page.locator(f'#count button[value="{count}"]').click()
    page.locator("nav button").nth(mode).click()


def check_round(page, expected):
    assert board_height(page) == expected
    puzzle_box = page.locator("#field").bounding_box()
    # Activate all applicable badges, then expire them in the same question.
    page.evaluate("""() => {
        run.freeze = mode ? 0 : 5000;
        run.double = 8000;
        run.frenzy = 3;
        puzzle();
    }""")
    assert page.locator("#powers").is_visible()
    assert page.locator("#field").bounding_box() == puzzle_box
    if page.locator(".team-hud").count() or not page.locator("#table").count():
        badges = page.locator(".track > :is(#powers, #powersOpposite)")
        assert badges.count() == (2 if page.locator(".team-hud").count() else 1)
        for badge in badges.all():
            box = badge.bounding_box()
            track = badge.locator("..").bounding_box()
            assert abs(box["x"] + box["width"] / 2 - track["x"] - track["width"] / 2) < 1
            assert abs(box["y"] + box["height"] / 2 - track["y"] - track["height"] / 2) < 1
    assert board_height(page) == expected
    page.evaluate("() => { run.freeze = run.double = run.frenzy = 0; showPowers(); }")
    assert board_height(page) == expected
    assert page.locator("#field").bounding_box() == puzzle_box
    # Enter with an active power and expire it while answering.
    page.evaluate("() => { run.double = 8000; showPowers(); promptAnswer(true, run.players?.[0]); }")
    answer_box = page.locator("#field").bounding_box()
    if page.locator("#table").count():
        assert page.locator("#field").evaluate("(el) => getComputedStyle(el).flexGrow") == "1"
        angle = page.locator("#middle").evaluate(
            "(el) => parseFloat(getComputedStyle(el).getPropertyValue('--angle'))")
        x, y = -math.sin(math.radians(angle)), math.cos(math.radians(angle))

        def center_projection(box):
            return x * (box["x"] + box["width"] / 2) + y * (box["y"] + box["height"] / 2)

        depth = abs(x) * puzzle_box["width"] + abs(y) * puzzle_box["height"]
        height = page.locator("#field").evaluate("(el) => parseFloat(getComputedStyle(el).height)")
        assert abs(center_projection(puzzle_box) - depth / 2 -
                   center_projection(answer_box) + height / 2) < 1.5
    else:
        assert answer_box == puzzle_box
        assert board_height(page) == expected
    page.evaluate("() => { run.double = 0; showPowers(); }")
    assert page.locator("#field").bounding_box() == answer_box
    assert page.locator(".pad button").first.evaluate("(el) => el.offsetHeight") >= 44
    page.evaluate("() => { run.offer = 'double'; run.value = String(run.n); resolve(); }")
    if page.locator("#table").count():
        assert page.locator("#turn").text_content() == ""
    else:
        assert page.locator("#answer").text_content() == "Next up…"
    feedback_box = page.locator("#field").bounding_box()
    for key in ("x", "y", "width", "height"):
        assert abs(feedback_box[key] - puzzle_box[key]) < 1, (key, puzzle_box, feedback_box)
    page.evaluate("puzzle()")
    assert board_height(page) == expected


with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    for width, height, count, mode in [(390, 844, 2, 0), (820, 1180, 4, 1), (1180, 820, 3, 0)]:
        context = browser.new_context(viewport={"width": width, "height": height}, reduced_motion="reduce")
        solo = context.new_page()
        start_game(solo, 0, mode)
        expected = board_height(solo)
        assert expected > 0
        check_round(solo, expected)
        group = context.new_page()
        start_game(group, count, mode)
        check_round(group, expected)
        context.close()
    browser.close()
