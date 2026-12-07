"""What is said in each clip + the "last checked" date (read from the public page, so there is one date to change)
+ the random folder the clips are in for this deploy."""
import json
import os
import re
import sys

page = open(os.path.dirname(os.path.abspath(__file__)) + '/../google/index.html').read()
clips = json.load(open(sys.argv[1]))
assert sorted(map(int, clips)) == list(range(1, 10)), 'need all nine clips'
print(json.dumps({'dir': sys.argv[2], 'checked': re.search(r'Last checked against Google: ([^<]+)<', page)[1].replace('&nbsp;', '\u00a0'), 'clips': clips}, ensure_ascii=False))
