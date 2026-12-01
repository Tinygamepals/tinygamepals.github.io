import os
import unittest
from contextlib import ExitStack
from pathlib import Path
from urllib.parse import unquote, urlsplit

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[2]
PHOTO = Path(__file__).with_name("fixtures") / "dictation-sheet.jpg"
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



class WorksheetOcrTest(unittest.TestCase):
    def test_scan_simplified_chinese_worksheet(self):
        """Read the photo with the real PaddleOCR models, then use its word list."""
        with sync_playwright() as playwright, ExitStack() as cleanup:
            executable = os.environ.get("OCR_CHROMIUM_EXECUTABLE")
            args = os.environ.get("OCR_CHROMIUM_ARGS", "").split()
            browser = playwright.chromium.launch(executable_path=executable, args=args)
            cleanup.callback(browser.close)
            page = browser.new_page(viewport={"width": 390, "height": 844})

            def serve(route):
                path = ROOT / unquote(urlsplit(route.request.url).path).lstrip("/")
                route.fulfill(path=str(path / "index.html" if path.is_dir() else path))

            site = "http://worksheet.test"
            page.route(site + "/**", serve)
            page.goto(site + "/games/hanzi-practice/")
            page.get_by_label("Mode", exact=True).select_option("dictation")
            with page.expect_file_chooser() as chooser:
                page.get_by_role("button", name="Scan word list", exact=True).click()
            self.assertFalse(chooser.value.is_multiple())
            chooser.value.set_files(str(PHOTO))

            review = page.get_by_role("textbox", name="Detected Chinese words")
            expect(review).to_be_visible(timeout=90_000)
            expect(review).to_have_value(EXPECTED_TEXT)
            expect(page.get_by_text("All detected text", exact=True)).to_have_count(0)

            # Exclude the heading with a single text selection, then start a practice list.
            review.evaluate(
                "(box, firstWord) => box.setSelectionRange(box.value.indexOf(firstWord), box.value.length)",
                "力气",
            )
            expect(page.locator("#scan-count")).to_have_text("29 of 30 words")
            page.get_by_role("button", name="Use words", exact=True).click()
            expect(page.locator("#characters")).to_have_value(EXPECTED_WORDS)


if __name__ == "__main__":
    unittest.main()
