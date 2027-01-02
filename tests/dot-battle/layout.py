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
    size = page.viewport_size
    cards = page.locator("nav > *")
    card_heights = [card.bounding_box()["height"] for card in cards.all()]
    if 701 <= size["width"] <= 1400 and 610 <= size["height"] < size["width"]:
        # Both menu variants should fit the landscape viewport with matching card heights.
        assert max(card_heights) - min(card_heights) < 1
        assert page.locator("nav").bounding_box()["y"] + max(card_heights) <= size["height"]
        assert page.locator("nav svg").first.bounding_box()["height"] <= 144
    page.locator("nav button").nth(mode).click()
    if count:
        field = page.locator("#field")
        ready = field.bounding_box()
        panel = page.locator(".ready-panel").bounding_box()
        assert panel["y"] >= ready["y"] and panel["y"] + panel["height"] <= ready["y"] + ready["height"]
        buzzers = page.locator("#table .buzzer").all()
        before = [button.bounding_box() for button in buzzers]
        assert all(button.is_visible() and button.is_disabled() for button in buzzers)
        assert page.locator("#startGame").count() == 0
        if count == 2:
            page.locator(".ready-panel").click()
        else:
            # A tap on a ready buzzer starts the game but must not claim the puzzle.
            first = before[0]
            page.mouse.click(first["x"] + first["width"] / 2, first["y"] + first["height"] / 2)
        assert page.evaluate("run.phase === 'count' && run.active === null")
        assert field.bounding_box() == ready
        assert [button.bounding_box() for button in buzzers] == before
    return card_heights[0]


def check_stacked_geometry(solo, group, mode, count):
    def box(page, selector):
        return page.locator(selector).first.bounding_box()

    def equal(actual, expected, keys):
        for key in keys:
            assert abs(actual[key] - expected[key]) < 1, (key, actual, expected)

    equal(box(group, "#field"), box(solo, "#field"), ("x", "width", "height"))
    reference = box(solo, "#answer")
    table, field = box(group, "#table"), box(group, "#field")
    width, height = (group.viewport_size[key] for key in ("width", "height"))
    wide = count > 2 and width >= 680 and height >= 610
    row_width = min(width - 60, 2 * reference["width"] + 40) if wide else reference["width"]
    column_gap = 40 if wide else 8
    assert abs(table["width"] - row_width) < 1
    buttons = {i: box(group, f"#p{i}") for i in range(1, count + 1)}
    top = [2] if count == 2 else [2, 3]
    bottom = [1, 4] if count == 4 else [1]
    for i, button in buttons.items():
        equal(button, reference, ("height",))
        if count == 2:
            equal(button, reference, ("x", "width"))
        else:
            assert abs(button["width"] - (row_width - column_gap) / 2) < 1
            assert group.locator(f"#p{i} .wide-buzz-label").is_visible() == wide
        gap = button["y"] - table["y"] if i in top else (
            table["y"] + table["height"] - button["y"] - button["height"])
        assert abs(gap - 36) < 1
        inner_gap = (field["y"] - button["y"] - button["height"] if i in top else
                     button["y"] - field["y"] - field["height"])
        assert inner_gap > gap
    # Seat 1 starts at the bottom (bottom-left for four); numbering proceeds clockwise.
    for ids in (top, bottom):
        if len(ids) == 2:
            left, right = (buttons[i] for i in ids)
            assert abs(left["x"] - table["x"]) < 1
            assert abs(right["x"] + right["width"] - table["x"] - table["width"]) < 1
            assert abs(right["x"] - left["x"] - left["width"] - column_gap) < 1
        else:
            button = buttons[ids[0]]
            assert abs(button["x"] + button["width"] / 2 - field["x"] - field["width"] / 2) < 1
    # Only widen the HUD horizontally: the pause and timer stay at the right edge.
    delta = (row_width - reference["width"]) / 2
    track = box(solo, ".track")
    equal(box(group, ".track"), dict(track, x=track["x"] - delta, width=row_width),
          ("x", "y", "width", "height"))
    pause = box(solo, "#pause")
    equal(box(group, "#pause"), dict(pause, x=pause["x"] + delta),
          ("x", "y", "width", "height"))
    for selector, opposite in (("#pause", "#pauseOpposite"),
                               (".track", ".team-hud:nth-child(2) .track")):
        reference = box(group, selector)
        mirrored = dict(reference, x=group.viewport_size["width"] - reference["x"] - reference["width"],
                        y=group.viewport_size["height"] - reference["y"] - reference["height"])
        equal(box(group, opposite), mirrored, ("x", "y", "width", "height"))
    if not mode:
        clock = box(solo, "#clock")
        equal(box(group, "#clock"), dict(clock, x=clock["x"] + delta),
              ("x", "y", "width", "height"))
        score, stats = box(group, "#score"), box(group, ".stats")
        assert abs(score["y"] + score["height"] / 2 - stats["y"] - stats["height"] / 2) < 1
        reference = box(group, "#clock")
        mirrored = dict(reference, x=solo.viewport_size["width"] - reference["x"] - reference["width"],
                        y=solo.viewport_size["height"] - reference["y"] - reference["height"])
        equal(box(group, "#clockOpposite"), mirrored, ("x", "y", "width", "height"))


def check_battle_scoreboard(page, count):
    # Three-digit scores must fit without shifting either pause button or progress bar.
    selectors = ("#pause", "#pauseOpposite", ".track", ".team-hud:nth-child(2) .track")
    before = [page.locator(selector).first.bounding_box() for selector in selectors]
    cells = page.locator(".battle-score")
    positions = [cell.bounding_box() for cell in cells.all()]
    page.evaluate("""() => {
        run.players.forEach((p, i) => p.score = [8, 24, 108, 0][i]);
        controls();
    }""")
    assert [cell.bounding_box() for cell in cells.all()] == positions
    page.evaluate("() => { run.players.forEach(p => p.score = 100); controls(); }")
    assert [cell.bounding_box() for cell in cells.all()] == positions
    assert page.locator(".battle-scores").evaluate_all("""huds => huds.every(hud => {
        const cells = [...hud.children];
        const first = cells[0], last = cells.at(-1);
        const span = last.offsetLeft + last.offsetWidth - first.offsetLeft;
        const step = (last.offsetLeft - first.offsetLeft) / (cells.length - 1);
        return Math.abs(span - hud.clientWidth) <= 1 &&
            cells.every((cell, i) => Math.abs(cell.offsetLeft - first.offsetLeft - i * step) <= 1);
    })""")
    assert page.locator(".battle-score").count() == 2 * count
    assert page.locator(".battle-score").evaluate_all("""cells => cells.every(cell => {
        const score = cell.querySelector("strong");
        const label = cell.querySelector("span");
        const center = el => el.offsetLeft + el.offsetWidth / 2;
        return score.offsetWidth <= cell.clientWidth && cell.offsetHeight <= cell.parentElement.clientHeight
            && Math.abs(center(label) - center(score)) <= 1;
    })""")
    assert [page.locator(selector).first.bounding_box() for selector in selectors] == before
    page.evaluate("() => { run.players.forEach(p => p.score = 0); controls(); }")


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
            if page.locator(".team-hud").count() and page.viewport_size["width"] >= 680:
                assert badge.evaluate("(el) => getComputedStyle(el).fontSize") == "16px"
                # The badge is intentionally overlaid on the track, not clipped to the HUD.
                for axis, size in (("x", "width"), ("y", "height")):
                    assert box[axis] >= -1
                    assert box[axis] + box[size] <= page.viewport_size[size] + 1
    assert board_height(page) == expected
    page.evaluate("() => { run.freeze = run.double = run.frenzy = 0; showPowers(); }")
    assert board_height(page) == expected
    assert page.locator("#field").bounding_box() == puzzle_box
    # All stacked seats share the same keypad and buzzer outer edge.
    size = page.viewport_size
    stacked_group = page.locator("#table").count() and (
        size["height"] >= size["width"] or size["height"] >= 610)
    buzzer = page.locator(f"#p{player_index + 1}").bounding_box() if stacked_group else None
    # Enter with an active power and expire it while answering.
    page.evaluate("(i) => { run.double = 8000; showPowers(); promptAnswer(true, run.players?.[i]); }",
                  player_index)
    answer_box = page.locator("#field").bounding_box()
    if stacked_group and player_index == 0:
        # The policy applies to background, rotated panel, and keypad; buzzers retain their override.
        assert page.evaluate("""() => ["html", "body", "#table", "#middle", "#field", ".pad", ".pad button", "dialog"]
            .every(selector => getComputedStyle(document.querySelector(selector)).touchAction === "pan-x pan-y")""")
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
        if stacked_group:
            assert angle == (0 if player_index in (0, 3) else 180)
            keypad = page.locator(".pad").bounding_box()
            assert abs(keypad["width"] - puzzle_box["width"]) < 1
            assert abs(keypad["x"] - puzzle_box["x"]) < 1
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
    if page.locator("#table").count():
        content = page.locator("#field > .feedback-content")
        matrix = content.evaluate("""el => {
            const m = new DOMMatrixReadOnly(getComputedStyle(el).transform);
            return [m.a, m.b];
        }""")
        assert abs(matrix[0] - math.cos(math.radians(angle))) < 1e-5
        assert abs(matrix[1] - math.sin(math.radians(angle))) < 1e-5
        inner = content.bounding_box()
        for start, size in (("x", "width"), ("y", "height")):
            assert abs(inner[start] + inner[size] / 2 -
                       puzzle_box[start] - puzzle_box[size] / 2) < 1
            assert inner[size] <= puzzle_box[size] + 1
    else:
        assert page.locator(".feedback-content").count() == 0
    page.evaluate("puzzle()")
    assert page.locator(".feedback-content").count() == 0
    assert board_height(page) == expected


def check_results(solo, group, mode):
    # The card's anchor must not depend on the different secondary card content.
    def equal_card(selector):
        a = solo.locator(selector).first.bounding_box()
        b = group.locator(selector).first.bounding_box()
        for key in ("x", "y", "width"):
            assert abs(a[key] - b[key]) < 1, (key, a, b)

    bonus_tops = []
    if not mode:
        for page in (solo, group):
            page.evaluate("showBonus([], () => {})")
        equal_card("article.bonus")
        if solo.viewport_size["height"] > solo.viewport_size["width"]:
            for page in (solo, group):
                top = page.locator("article.bonus").bounding_box()["y"]
                page.evaluate("""showBonus(
                    Array.from({length: 5}, (_, i) => ['Award ' + i, 5]), () => {})""")
                assert abs(page.locator("article.bonus").bounding_box()["y"] - top) < 1
                assert not page.locator("#menuHeader").is_visible()
                bonus_tops.append(top)
    for page in (solo, group):
        page.evaluate("Math.random = () => 0.4")
    solo.evaluate("showResult({score: 24})")
    group.evaluate("showResult(mode ? {winners: [2], scores: [24, 36]} : {score: 24})")
    equal_card("#screen > article")
    equal_card("#screen > article h2")
    for page in (solo, group):
        assert not page.locator("#menuHeader").is_visible()
        if page.viewport_size["height"] > page.viewport_size["width"]:
            top = page.locator("#screen > article").first.bounding_box()["y"]
            padding = page.locator("#screen").evaluate("el => parseFloat(getComputedStyle(el).paddingTop)")
            assert abs(top - padding) < 1
    for page, top in zip((solo, group), bonus_tops):
        assert abs(page.locator("#screen > article").first.bounding_box()["y"] - top) < 1


with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    for width, height, count, mode in [(390, 844, 2, 0), (390, 844, 2, 1),
                                       (390, 844, 3, 0), (390, 844, 4, 1),
                                       (820, 1180, 2, 0), (820, 1180, 4, 1),
                                       (1180, 820, 3, 0), (1024, 768, 4, 1)]:
        context = browser.new_context(viewport={"width": width, "height": height}, reduced_motion="reduce")
        solo = context.new_page()
        solo_menu_height = start_game(solo, 0, mode)
        expected = board_height(solo)
        assert expected > 0
        group = context.new_page()
        group_menu_height = start_game(group, count, mode)
        if width > height and width >= 701 and height >= 610:
            assert abs(solo_menu_height - group_menu_height) < 1
        check_stacked_geometry(solo, group, mode, count)
        if mode:
            check_battle_scoreboard(group, count)
            if width == 390 and count == 4:
                group.set_viewport_size({"width": 320, "height": height})
                check_battle_scoreboard(group, count)
                group.set_viewport_size({"width": width, "height": height})
        check_round(solo, expected)
        check_round(group, expected)
        if width < 680 or (width == 820 and count == 4):
            for i in range(1, count):
                check_round(group, expected, player_index=i)
        if count == 2:
            check_results(solo, group, mode)
        context.close()
    browser.close()
