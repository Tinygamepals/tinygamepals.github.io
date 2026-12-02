"""Filter the Tatoeba Mandarin detailed export for Chinese Character Practice.

Usage: python scripts/build_hanzi_examples.py cmn_sentences_detailed.tsv.bz2
Requires opencc-python-reimplemented. Source sentences are kept verbatim.
"""
import bz2
import json
from pathlib import Path
import re
import sys

from opencc import OpenCC


OUTPUT = Path(__file__).resolve().parents[1] / 'games/hanzi-practice/data/examples.json'
SENTENCE = re.compile(r'[\u3400-\u9fff]{2,}(?:[，、][\u3400-\u9fff]{2,})?[。！？]')
# Exclude common unsuitable topics from a general-purpose corpus used in kids' practice.
EXCLUDED = re.compile(r'色情|性交|妓|强奸|性欲|阴道|裸体|裸照|脱衣|乳房|乳头|屁股|屎|操你|混蛋|狗屁|他妈的|'
                      r'杀|尸|死|血|毒|枪|战争|暴力|恐怖|自残|自杀|绑架|凶|鬼|犯罪|坐牢|监狱|'
                      r'酒|抽烟|香烟|赌博|仇恨|歧视|蠢|白痴|笨蛋|变态|纳粹|总统|政党|政府')

simplify = OpenCC('t2s')
sentences = {}
with bz2.open(sys.argv[1], 'rt', encoding='utf-8') as source:
    for line in source:
        sentence_id, language, text, author, *_ = line.rstrip('\n').split('\t')
        if language != 'cmn' or not author or author == '\\N':
            continue
        if not 5 <= len(text) <= 18 or not SENTENCE.fullmatch(text):
            continue
        if EXCLUDED.search(text) or simplify.convert(text) != text:
            continue
        sentences.setdefault(text, [int(sentence_id), text, author])

entries = sorted(sentences.values(), key=lambda row: (len(row[1]), row[0]))
rows = ',\n'.join(json.dumps(entry, ensure_ascii=False, separators=(',', ':')) for entry in entries)
OUTPUT.write_text('[\n' + rows + '\n]\n', encoding='utf-8')
