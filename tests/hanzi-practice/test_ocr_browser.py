import os
import unittest
from pathlib import Path
from urllib.parse import unquote, urlsplit

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[2]
PHOTO = Path(__file__).with_name("fixtures") / "dictation-sheet.jpg"
HEIC_PHOTO = os.environ.get("OCR_HEIC_PHOTO")
EXPECTED_TEXT = (
    "附表 要准备听写的字词 共 个 括号内为\n"
    "力气 父亲 那些 重量 怎样 不够 中国 时候 需要 着急 疼痛 停下\n"
    "工具 森林 肚子 食物 奇怪 受骗 愿意 做事 小河 突然 危险 浅\n"
    "深 喜欢 快乐 关心 带着"
)
EXPECTED_WORDS = (
    "力气 父亲 那些 重量 怎样 不够 中国 时候 需要 着急 疼痛 停下 "
    "工具 森林 肚子 食物 奇怪 受骗 愿意 做事 小河 突然 危险 浅 "
    "深 喜欢 快乐 关心 带着"
)
HEIC_ROWS = (
    "上下口目中山左右十个小大手五在不只女卜公",
    "巴头子生白立二三四六七八九去门共加比走",
)


class WorksheetOcrTest(unittest.TestCase):
    def setUp(self):
        playwright = self.enterContext(sync_playwright())
        executable = os.environ.get("OCR_CHROMIUM_EXECUTABLE")
        args = os.environ.get("OCR_CHROMIUM_ARGS", "").split()
        browser = playwright.chromium.launch(executable_path=executable, args=args)
        self.addCleanup(browser.close)
        self.page = browser.new_page(viewport={"width": 390, "height": 844})

        def serve(route):
            path = ROOT / unquote(urlsplit(route.request.url).path).lstrip("/")
            route.fulfill(path=str(path / "index.html" if path.is_dir() else path))

        site = "http://worksheet.test"
        self.page.route(site + "/**", serve)
        self.page.goto(site + "/games/hanzi-practice/")
        self.page.get_by_label("Mode", exact=True).select_option("dictation")

    def scan(self, photo, *, check_loading=True):
        with self.page.expect_file_chooser() as chooser:
            self.page.get_by_role("button", name="Scan word list", exact=True).click()
        self.assertFalse(chooser.value.is_multiple())
        chooser.value.set_files(str(photo))
        status = self.page.locator('#scan-status')
        if check_loading:
            expect(status).to_have_text('Reading the photo…')
            expect(status).to_have_css('background-color', 'rgb(49, 87, 70)')
        review = self.page.get_by_role("textbox", name="Photo text")
        expect(review).to_be_visible(timeout=90_000)
        expect(status).not_to_have_text('Reading the photo…')
        expect(self.page.get_by_text("All detected text", exact=True)).to_have_count(0)
        return review

    def use_words(self, review, first_word, expected_words):
        review.evaluate(
            "(box, firstWord) => box.setSelectionRange(box.value.indexOf(firstWord), box.value.length)",
            first_word,
        )
        expect(self.page.locator("#scan-count")).to_have_text(
            f"{len(expected_words.split())} of 50 words"
        )
        self.page.get_by_role("button", name="Use words", exact=True).click()
        expect(self.page.locator("#characters")).to_have_value(expected_words)

    def test_scan_simplified_chinese_worksheet(self):
        main_input = self.page.locator("#characters")
        main_input.fill("你好")
        review = self.scan(PHOTO)
        expect(main_input).to_have_value("你好")
        review.fill("走 喜欢 走\n喜欢 山")
        self.page.get_by_role("button", name="Dedupe", exact=True).click()
        expect(review).to_have_value("走 喜欢\n 山")
        undo = self.page.get_by_role("button", name="Undo", exact=True)
        undo.click()
        expect(review).to_have_value("走 喜欢 走\n喜欢 山")
        undo.click()
        expect(review).to_have_value(EXPECTED_TEXT)
        expect(undo).to_be_disabled()
        self.page.get_by_role("button", name="Auto-split").click()
        expect(undo).to_be_enabled(timeout=20000)
        self.assertRegex(review.input_value(), r"^[\u3400-\u9fff \n]+$")
        self.assertEqual(review.input_value().count("\n"), EXPECTED_TEXT.count("\n"))
        undo.click()
        expect(review).to_have_value(EXPECTED_TEXT)
        self.assertEqual(self.page.evaluate("text => detectChineseWords(text)", "喜\n欢\n\n需要"), "喜\n欢\n\n需要")
        self.page.get_by_role("button", name="Select words").click()
        chips = self.page.get_by_role("group", name="Scanned words")
        first = chips.get_by_role("button", name="力气", exact=True)
        last = chips.get_by_role("button", name="那些", exact=True)
        first.scroll_into_view_if_needed()
        last.scroll_into_view_if_needed()
        start, end = first.bounding_box(), last.bounding_box()
        self.page.mouse.move(start["x"] + start["width"] / 2, start["y"] + start["height"] / 2)
        self.page.mouse.down()
        self.page.mouse.move(end["x"] + end["width"] / 2, end["y"] + end["height"] / 2, steps=8)
        self.page.mouse.up()
        chips.get_by_role("button", name="喜欢", exact=True).click()
        expect(self.page.locator("#scan-selected-count")).to_have_text("4 selected")
        self.page.get_by_role("button", name="Keep selected").click()
        expect(review).to_have_value("力气 父亲 那些\n喜欢")
        review.fill("中国")
        undo.click()
        expect(review).to_have_value("力气 父亲 那些\n喜欢")
        undo.click()
        expect(review).to_have_value(EXPECTED_TEXT)
        expect(undo).to_be_disabled()
        self.use_words(review, "力气", EXPECTED_WORDS)
        expect(review).to_be_hidden()
        review = self.scan(PHOTO, check_loading=False)
        expect(main_input).to_have_value(EXPECTED_WORDS)
        append = self.page.get_by_role("button", name="Append words", exact=True)
        review.fill("你好")
        append.click()
        expect(main_input).to_have_value(EXPECTED_WORDS + " 你好")
        expect(review).to_be_visible()
        main_input.fill("")
        append.click()
        expect(main_input).to_have_value("你好")
        self.page.get_by_role("button", name="Done", exact=True).click()
        expect(review).to_be_hidden()
        expect(main_input).to_have_value("你好")

    def test_spacing_follows_photo_geometry_regardless_of_heading(self):
        result = self.page.evaluate("""() => {
            const canvas = document.createElement('canvas');
            canvas.width = 160;
            canvas.height = 80;
            const context = canvas.getContext('2d');
            context.fillStyle = 'white';
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.fillStyle = 'black';
            const rows = [
                [4, [4, 16, 28, 40, 52, 64]],
                [28, [4, 16, 38, 50, 72, 84, 106, 118]],
                [52, [4, 26, 48, 70, 92, 114, 136]],
            ];
            for (const [y, columns] of rows) {
                for (const x of columns) context.fillRect(x, y, 10, 12);
            }
            const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
            return ['下面字和笔画', '请看这些例子'].map(heading => {
                const texts = [heading, '甲乙丙丁戊己庚辛', '春夏秋冬东南北'].map((text, index) => {
                    const [y, columns] = rows[index];
                    const end = columns.at(-1) + 10;
                    return { text, box: [[4, y], [end, y], [end, y + 12], [4, y + 12]] };
                });
                return formatScannedText(analyzeScannedRows({
                    texts, resizedImageWidth: canvas.width, resizedImageHeight: canvas.height,
                }, pixels));
            });
        }""")
        self.assertEqual(result, [
            "下面字和笔画\n甲乙 丙丁 戊己 庚辛\n春 夏 秋 冬 东 南 北",
            "请看这些例子\n甲乙 丙丁 戊己 庚辛\n春 夏 秋 冬 东 南 北",
        ])

    def test_compact_visual_gaps_separate_words(self):
        result = self.page.evaluate("""() => {
            const canvas = document.createElement('canvas');
            canvas.width = 140;
            canvas.height = 24;
            const context = canvas.getContext('2d');
            context.fillStyle = 'white';
            context.fillRect(0, 0, 140, 24);
            context.fillStyle = 'black';
            for (const x of [4, 18, 37, 51, 70, 84, 103, 117]) {
                context.fillRect(x, 2, 12, 20);
            }
            const pixels = context.getImageData(0, 0, 140, 24);
            return formatScannedText(analyzeScannedRows({
                texts: [{ text: '甲乙丙丁 戊己庚辛', box: [[4, 2], [129, 2], [129, 22], [4, 22]] }],
                resizedImageWidth: 140, resizedImageHeight: 24,
            }, pixels));
        }""")
        self.assertEqual(result, "甲乙 丙丁 戊己 庚辛")

    @unittest.skipUnless(HEIC_PHOTO, "Set OCR_HEIC_PHOTO to the handwritten-markup sample.")
    def test_scan_heic_standalone_character_list(self):
        review = self.scan(HEIC_PHOTO)
        lines = review.input_value().splitlines()
        self.assertIn("字和笔画", lines[0])
        self.assertEqual(lines[1:], [" ".join(row) for row in HEIC_ROWS])
        expect(self.page.get_by_role("button", name="Use words", exact=True)).to_be_enabled()
        self.use_words(review, "巴 头", " ".join(HEIC_ROWS[1]))


if __name__ == "__main__":
    unittest.main()
