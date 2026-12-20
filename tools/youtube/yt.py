#!/usr/bin/env python3
"""OfficerOS YouTube helper. Reads YT_OAUTH_TOKEN (JSON: client_id, client_secret, refresh_token) from the
environment (cloud env variable, or the GitHub secret in a workflow) and gets a fresh access token each run.

  yt.py whoami                    channel name, id, subscribers, views
  yt.py videos [N]                latest N uploads with views / likes / comments
  yt.py comments [N]              latest N comment threads on the channel (unanswered first)
  yt.py reply <comment_id> <text> reply to a comment            (outward-facing: owner's OK first)
  yt.py analytics [days]          views, watch hours, subs gained, avg view duration per day
  yt.py upload <file> <meta.json> upload (privacyStatus from meta; default private) (owner's OK first)
"""
import json, os, sys, urllib.parse, urllib.request, datetime

API = 'https://www.googleapis.com/youtube/v3/'
ANA = 'https://youtubeanalytics.googleapis.com/v2/reports'

def token():
    t = json.loads(os.environ['YT_OAUTH_TOKEN'])
    data = urllib.parse.urlencode({'client_id': t['client_id'], 'client_secret': t['client_secret'],
                                   'refresh_token': t['refresh_token'], 'grant_type': 'refresh_token'}).encode()
    return json.load(urllib.request.urlopen('https://oauth2.googleapis.com/token', data))['access_token']

TOK = None
def call(url, params=None, body=None, method=None, headers=None, raw=None):
    global TOK
    TOK = TOK or token()
    if params: url += '?' + urllib.parse.urlencode(params)
    h = {'Authorization': f'Bearer {TOK}', **(headers or {})}
    data = raw if raw is not None else (json.dumps(body).encode() if body is not None else None)
    if body is not None: h['Content-Type'] = 'application/json'
    r = urllib.request.Request(url, data=data, headers=h, method=method)
    try:
        with urllib.request.urlopen(r) as f:
            txt = f.read()
            ok = txt and f.headers.get('Content-Type', '').startswith('application/json')
            return f, (json.loads(txt) if ok else None)  # a delete answers 204 with no body
    except urllib.error.HTTPError as e:
        sys.exit(f'{e.code}: {e.read().decode()[:600]}')

def me():
    return call(API + 'channels', {'part': 'snippet,statistics,contentDetails', 'mine': 'true'})[1]['items'][0]

def whoami():
    c = me(); s = c['statistics']
    print(f"{c['snippet']['title']} ({c['id']}): {s.get('subscriberCount')} subs, {s['viewCount']} views, {s['videoCount']} videos")

def videos(n=10):
    up = me()['contentDetails']['relatedPlaylists']['uploads']
    items = call(API + 'playlistItems', {'part': 'contentDetails', 'playlistId': up, 'maxResults': n})[1]['items']
    ids = ','.join(i['contentDetails']['videoId'] for i in items)
    for v in call(API + 'videos', {'part': 'snippet,statistics,status', 'id': ids})[1]['items']:
        s = v['statistics']
        print(f"{v['id']} {v['status']['privacyStatus']:8} {s.get('viewCount',0):>7} views {s.get('likeCount',0):>5} likes "
              f"{s.get('commentCount',0):>4} cmts  {v['snippet']['title']}")

def comments(n=20):
    cid = me()['id']
    items = call(API + 'commentThreads', {'part': 'snippet', 'allThreadsRelatedToChannelId': cid,
                                          'maxResults': n, 'order': 'time', 'textFormat': 'plainText'})[1]['items']
    items.sort(key=lambda i: i['snippet']['totalReplyCount'] > 0)
    for i in items:
        top = i['snippet']['topLevelComment']; s = top['snippet']
        print(f"[{top['id']}] video {s['videoId']} replies {i['snippet']['totalReplyCount']} "
              f"{s['publishedAt'][:10]} {s['authorDisplayName']}: {s['textDisplay'][:300]}")

def reply(parent, text):
    r = call(API + 'comments', {'part': 'snippet'}, body={'snippet': {'parentId': parent, 'textOriginal': text}})[1]
    print('replied', r['id'])

def analytics(days=28):
    end = datetime.date.today(); start = end - datetime.timedelta(days=int(days))
    r = call(ANA, {'ids': 'channel==MINE', 'startDate': start.isoformat(), 'endDate': end.isoformat(),
                   'metrics': 'views,estimatedMinutesWatched,subscribersGained,subscribersLost,averageViewDuration',
                   'dimensions': 'day', 'sort': 'day'})[1]
    print('day        views  watch_h  +subs -subs avg_s')
    tot = [0, 0, 0, 0]
    for d, v, m, sg, sl, a in r.get('rows', []):
        print(f'{d} {v:>6} {m/60:>8.1f} {sg:>5} {sl:>5} {a:>5}'); tot = [tot[0]+v, tot[1]+m, tot[2]+sg, tot[3]+sl]
    print(f'total      {tot[0]:>6} {tot[1]/60:>8.1f} {tot[2]:>5} {tot[3]:>5}')

def upload(path, meta_path):
    meta = json.load(open(meta_path))
    body = {'snippet': {k: meta[k] for k in ('title', 'description', 'tags', 'categoryId', 'defaultLanguage',
                                             'defaultAudioLanguage') if k in meta},
            'status': {'privacyStatus': meta.get('privacyStatus', 'private'), 'selfDeclaredMadeForKids': False,
                       **({'publishAt': meta['publishAt']} if 'publishAt' in meta else {}),
                       **({'containsSyntheticMedia': meta['containsSyntheticMedia']} if 'containsSyntheticMedia' in meta else {})}}
    size = os.path.getsize(path)
    f, _ = call('https://www.googleapis.com/upload/youtube/v3/videos', {'uploadType': 'resumable', 'part': 'snippet,status'},
                body=body, headers={'X-Upload-Content-Type': 'video/mp4', 'X-Upload-Content-Length': str(size)})
    loc = f.headers['Location']
    with open(path, 'rb') as fh:
        _, v = call(loc, raw=fh.read(), method='PUT', headers={'Content-Type': 'video/mp4'})
    print('uploaded', v['id'], v['status']['privacyStatus'], v['status'].get('uploadStatus'))

if __name__ == '__main__':
    cmd, *a = sys.argv[1:] or ['whoami']
    {'whoami': whoami, 'videos': videos, 'comments': comments, 'reply': reply, 'analytics': analytics,
     'upload': upload}[cmd](*a)
