#!/usr/bin/env python3
"""Private Google guide links, one per paying client. The list lives in the vault, never in this public repo.

  client.py list
  client.py add details.json      details: {"name","whatsapp":"1868...","description","services":[...]}  → prints the link
  client.py off <token>           switch one link off (the others keep working)
  client.py on <token>
Then run ./deploy.sh: a change is live only after a deploy."""
import json
import os
import re
import secrets
import sys
from datetime import date

F = os.environ.get('GOOGLE_CLIENTS', '/Users/homebass/Akashic Records/LimeLogic/Clients/LimeLogic/Google-Guide/google-clients.json')
BASE = 'https://limelogicstudio.com/google/c/'


def load():
    return json.load(open(F)) if os.path.exists(F) else {}


def save(d):
    os.makedirs(os.path.dirname(F), exist_ok=True)
    with open(F + '.tmp', 'w') as f:
        json.dump(d, f, indent=1, ensure_ascii=False)
    os.replace(F + '.tmp', F)


def check(c):
    bad = []
    if not c.get('name'):
        bad.append('name is missing')
    if not re.fullmatch(r'\d{8,15}', c.get('whatsapp', '')):
        bad.append('whatsapp must be digits only with the country code, like 18685550123')
    if not 0 < len(c.get('description', '')) <= 750:
        bad.append(f"description is {len(c.get('description', ''))} characters, Google allows 750")
    if not c.get('services'):
        bad.append('services are missing')
    bad += [f'service over 120 characters: {s[:40]}...' for s in c.get('services', []) if len(s) > 120]
    return bad


def main(a):
    d = load()
    if a[:1] == ['list']:
        for t, c in d.items():
            print('OFF' if c.get('off') else 'on ', c['name'], '|', c.get('added', ''), '|', BASE + t + '/')
        print(len(d), 'client links')
    elif a[:1] == ['add'] and len(a) == 2:
        c = json.load(open(a[1]))
        if check(c):
            sys.exit('NOT ADDED:\n- ' + '\n- '.join(check(c)))
        t = secrets.token_urlsafe(18)
        d[t] = {**{k: c[k] for k in ('name', 'whatsapp', 'description', 'services')}, 'added': date.today().isoformat()}
        save(d)
        print('Added. After ./deploy.sh the link is:\n' + BASE + t + '/')
    elif a[:1] in (['off'], ['on']) and len(a) == 2 and a[1] in d:
        d[a[1]]['off'] = a[0] == 'off'
        save(d)
        print(d[a[1]]['name'], 'is now', a[0] + '. Run ./deploy.sh to make it live.')
    else:
        sys.exit(__doc__)


main(sys.argv[1:])
