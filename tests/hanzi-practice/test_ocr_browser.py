import os
import unittest
from pathlib import Path
from urllib.parse import unquote, urlsplit

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[2]
PHOTO = Path(__file__).with_name("fixtures") / "dictation-sheet.jpg"
HEIC_PHOTO = os.environ.get("OCR_HEIC_PHOTO")
EXPECTED_TEXT = (
    "附表2：要准备听写的字词（共29个，括号内为 extra credits)\n"
    "力气 父亲 那些 重量 怎样 不够 中国 时候 需要 着急 疼痛 停下\n"
    "工具 森林 肚子 食物 奇怪 受骗 愿意 做事 小河 突然 危险 浅\n"
    "深（喜欢 快乐 关心 带着）"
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

    def scan(self, photo):
        with self.page.expect_file_chooser() as chooser:
            self.page.get_by_role("button", name="Scan word list", exact=True).click()
        self.assertFalse(chooser.value.is_multiple())
        chooser.value.set_files(str(photo))
        review = self.page.get_by_role("textbox", name="Detected Chinese words")
        expect(review).to_be_visible(timeout=90_000)
        expect(self.page.get_by_text("All detected text", exact=True)).to_have_count(0)
        return review

    def use_words(self, review, first_word, expected_words):
        review.evaluate(
            "(box, firstWord) => box.setSelectionRange(box.value.indexOf(firstWord), box.value.length)",
            first_word,
        )
        expect(self.page.locator("#scan-count")).to_have_text(
            f"{len(expected_words.split())} of 30 words"
        )
        self.page.get_by_role("button", name="Use words", exact=True).click()
        expect(self.page.locator("#characters")).to_have_value(expected_words)

    def test_scan_simplified_chinese_worksheet(self):
        review = self.scan(PHOTO)
        expect(review).to_have_value(EXPECTED_TEXT)
        self.use_words(review, "力气", EXPECTED_WORDS)

    @unittest.skipUnless(HEIC_PHOTO, "Set OCR_HEIC_PHOTO to the handwritten-markup sample.")
    def test_scan_heic_standalone_character_list(self):
        review = self.scan(HEIC_PHOTO)
        lines = review.input_value().splitlines()
        self.assertIn("字和笔画", lines[0])
        self.assertEqual(lines[1:], [" ".join(row) for row in HEIC_ROWS])
        expect(self.page.get_by_role("button", name="Use words", exact=True)).to_be_disabled()
        self.use_words(review, "巴 头", " ".join(HEIC_ROWS[1]))


if __name__ == "__main__":
    unittest.main()
