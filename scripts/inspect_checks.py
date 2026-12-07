import urllib.request
import json
import uuid

url = 'https://train-plex-checker-bot-1--ttejaswar1234.replit.app/api/check'
boundary = f'----WebKitFormBoundary{uuid.uuid4().hex}'

with open('../enterprise-hrms-submission.zip', 'rb') as f:
    file_bytes = f.read()

body = (
    f'--{boundary}\r\n'
    f'Content-Disposition: form-data; name="file"; filename="enterprise-hrms.zip"\r\n'
    f'Content-Type: application/zip\r\n\r\n'
).encode('utf-8') + file_bytes + f'\r\n--{boundary}--\r\n'.encode('utf-8')

req = urllib.request.Request(
    url,
    data=body,
    headers={'Content-Type': f'multipart/form-data; boundary={boundary}'},
    method='POST'
)

with urllib.request.urlopen(req, timeout=120) as resp:
    res = json.loads(resp.read().decode('utf-8'))
    for c in res['trainplex']['checks']:
        if c['status'] != 'pass':
            print(json.dumps(c, indent=2))
