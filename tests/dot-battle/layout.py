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
    assert 'href="../../game-touch.css"' in html
    page.add_style_tag(path=GAME.parents[1] / "game-touch.css")
    page.add_style_tag(path=GAME / "battle.css")
    if count:
        page.add_style_tag(path=GAME / "group.css")
    # No live leaderboard or advancing game timer is needed for a layout check.
    page.evaluate("""window.champions = { menu() {}, result(screen) {
        screen.insertAdjacentHTML('beforeend', '<article class="weekly"><h2>Weekly Champions</h2></article>');
    } }; window.requestAnimationFrame = () => 0""")
    page.add_script_tag(path=GAME / "patterns.js")
    if count:
        page.add_script_tag(path=GAME / "group.js")
    page.add_script_tag(path=GAME / "battle.js")
    if count:
        # The extra title line must not move any menu controls.
        assert page.evaluate("""() => {
            const title = document.querySelector("h1");
            const subtitle = title.querySelector(".group-title");
            const measure = () => [".limits", "#count", ".limits > .range", "nav"]
                .map(selector => document.querySelector(selector).getBoundingClientRect().toJSON());
            const after = measure();
            const lifted = title.getBoundingClientRect().top;
            const clear = subtitle.getBoundingClientRect().bottom <= after[0].top;
            subtitle.remove();
            const before = measure();
            const original = title.getBoundingClientRect().top;
            title.append(subtitle);
            return clear && lifted < original && JSON.stringify(before) === JSON.stringify(after);
        }""")
        page.locator(f'#count button[value="{count}"]').click()
    else:
        assert page.locator("h1 .group-title").count() == 0
    page.locator("nav button").nth(mode).click()


def check_two_player_geometry(solo, group, mode):
    def box(page, selector):
        return page.locator(selector).first.bounding_box()

    def equal(actual, expected, keys):
        for key in keys:
            assert abs(actual[key] - expected[key]) < 1, (key, actual, expected)

    equal(box(group, "#field"), box(solo, "#field"), ("x", "width", "height"))
    for selector in ("#p1", "#p2"):
        equal(box(group, selector), box(solo, "#answer"), ("x", "width", "height"))
    table, field = box(group, "#table"), box(group, "#field")
    upper, lower = box(group, "#p2"), box(group, "#p1")
    top_gap = upper["y"] - table["y"]
    bottom_gap = table["y"] + table["height"] - lower["y"] - lower["height"]
    assert abs(top_gap - bottom_gap) < 1
    assert 0 < top_gap < field["y"] - upper["y"] - upper["height"]
    assert 0 < bottom_gap < lower["y"] - field["y"] - field["height"]
    for selector in (".track", "#pause"):
        equal(box(group, selector), box(solo, selector), ("x", "y", "width", "height"))
    if not mode:
        equal(box(group, "#clock"), box(solo, "#clock"), ("x", "y", "width", "height"))
        score, stats = box(group, "#score"), box(group, ".stats")
        assert abs(score["y"] + score["height"] / 2 - stats["y"] - stats["height"] / 2) < 1
        for selector, opposite in (("#clock", "#clockOpposite"), ("#pause", "#pauseOpposite"),
                                   (".track", ".team-hud:nth-child(2) .track")):
            reference = box(solo, selector)
            mirrored = dict(reference, x=solo.viewport_size["width"] - reference["x"] - reference["width"],
                            y=solo.viewport_size["height"] - reference["y"] - reference["height"])
            equal(box(group, opposite), mirrored, ("x", "y", "width", "height"))


def check_round(page, expected, player_index=0):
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
    # Record the player's buzzer edge before answering on two-player phones.
    phone_pair = page.locator('#table[data-count="2"]').count() and page.viewport_size["width"] < 680
    buzzer = page.locator(f"#p{player_index + 1}").bounding_box() if phone_pair else None
    # Enter with an active power and expire it while answering.
    page.evaluate("(i) => { run.double = 8000; showPowers(); promptAnswer(true, run.players?.[i]); }",
                  player_index)
    answer_box = page.locator("#field").bounding_box()
    if phone_pair and player_index == 0:
        # The policy applies to background, rotated panel, and keypad; buzzers retain their override.
        assert page.evaluate("""() => ["html", "body", "#table", "#middle", "#field", ".pad", ".pad button", "dialog"]
            .every(selector => getComputedStyle(document.querySelector(selector)).touchAction === "manipulation")""")
        assert page.locator("#p1").evaluate("(el) => getComputedStyle(el).touchAction") == "none"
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
        if phone_pair:
            assert angle == (0 if player_index == 0 else 180)
            keypad = page.locator(".pad").bounding_box()
            edge = lambda box: box["y"] + box["height"] if y > 0 else box["y"]
            assert abs(edge(keypad) - edge(buzzer)) < 1, (keypad, buzzer)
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


def check_results(solo, group, mode):
    # The card's anchor must not depend on the different secondary card content.
    def equal_card(selector):
        a = solo.locator(selector).first.bounding_box()
        b = group.locator(selector).first.bounding_box()
        for key in ("x", "y", "width"):
            assert abs(a[key] - b[key]) < 1, (key, a, b)

    if not mode:
        for page in (solo, group):
            page.evaluate("showBonus(10, [], () => {})")
        equal_card("article.bonus")
    for page in (solo, group):
        page.evaluate("Math.random = () => 0.4")
    solo.evaluate("showResult({score: 24})")
    group.evaluate("showResult(mode ? {winner: 2, scores: [24, 36]} : {score: 24})")
    equal_card("#screen > article")
    equal_card("#screen > article h2")


with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    for width, height, count, mode in [(390, 844, 2, 0), (390, 844, 2, 1),
                                       (820, 1180, 4, 1), (1180, 820, 3, 0)]:
        context = browser.new_context(viewport={"width": width, "height": height}, reduced_motion="reduce")
        solo = context.new_page()
        start_game(solo, 0, mode)
        expected = board_height(solo)
        assert expected > 0
        group = context.new_page()
        start_game(group, count, mode)
        if count == 2:
            check_two_player_geometry(solo, group, mode)
        check_round(solo, expected)
        check_round(group, expected)
        if count == 2:
            check_round(group, expected, player_index=1)
            check_results(solo, group, mode)
        context.close()
    browser.close()
