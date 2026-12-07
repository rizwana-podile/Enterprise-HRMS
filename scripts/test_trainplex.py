import os
import zipfile
import urllib.request
import urllib.error
import json
import uuid

repo_root = os.path.abspath(".")
zip_path = os.path.abspath("../enterprise-hrms-submission.zip")

print("Zipping repository to:", zip_path)

exclude_dirs = {
    "node_modules", "data", "dist", ".cache", "coverage", "__pycache__"
}
exclude_files = {
    ".env", ".DS_Store", "enterprise-hrms-submission.zip"
}

with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zipf:
    for root, dirs, files in os.walk(repo_root):
        # Modify dirs in-place to avoid descending into excluded dirs
        dirs[:] = [d for d in dirs if d not in exclude_dirs]
        for file in files:
            if file in exclude_files or file.endswith(".log"):
                continue
            full_path = os.path.join(root, file)
            rel_path = os.path.relpath(full_path, repo_root)
            zipf.write(full_path, rel_path)

zip_size_mb = os.path.getsize(zip_path) / (1024 * 1024)
print(f"Zip created successfully: {zip_size_mb:.2f} MB")

# Submit to TrainPlex Checker
url = "https://train-plex-checker-bot-1--ttejaswar1234.replit.app/api/check"
boundary = f"----WebKitFormBoundary{uuid.uuid4().hex}"

print("Uploading to TrainPlex checker:", url)

with open(zip_path, "rb") as f:
    file_bytes = f.read()

body = (
    f"--{boundary}\r\n"
    f'Content-Disposition: form-data; name="file"; filename="enterprise-hrms.zip"\r\n'
    f"Content-Type: application/zip\r\n\r\n"
).encode("utf-8") + file_bytes + f"\r\n--{boundary}--\r\n".encode("utf-8")

req = urllib.request.Request(
    url,
    data=body,
    headers={
        "Content-Type": f"multipart/form-data; boundary={boundary}",
        "User-Agent": "Enterprise-HRMS-Verifier/1.0",
    },
    method="POST"
)

try:
    with urllib.request.urlopen(req, timeout=120) as resp:
        res_data = resp.read().decode("utf-8")
        result = json.loads(res_data)
        print("\n=== TRAINPLEX CHECKER RESULTS ===")
        print(f"Overall Status: {result.get('trainplex', {}).get('summary', {}).get('overall')}")
        print(f"Compliance Score: {result.get('trainplex', {}).get('summary', {}).get('score')}%")
        passed = result.get('trainplex', {}).get('summary', {}).get('passed')
        failed = result.get('trainplex', {}).get('summary', {}).get('failed')
        warned = result.get('trainplex', {}).get('summary', {}).get('warned')
        total = result.get('trainplex', {}).get('summary', {}).get('total')
        print(f"Passed: {passed}/{total}, Failed: {failed}, Warnings: {warned}")

        print("\n--- 14 Individual Checks ---")
        for check in result.get('trainplex', {}).get('checks', []):
            status = check.get('status', '').upper()
            name = check.get('name')
            details = check.get('details', '')
            hint = check.get('hint', '')
            print(f"[{status}] {name} - {details}")
            if hint and status != 'PASS':
                print(f"     Hint: {hint}")

        print("\n--- Measure.py Quality Metrics ---")
        measure = result.get('measure', {})
        if measure:
            print("Quality measure output present:")
            for k, v in list(measure.items())[:10]:
                if isinstance(v, (int, float, str, bool)):
                    print(f"  {k}: {v}")
except urllib.error.HTTPError as e:
    print(f"HTTP Error {e.code}: {e.read().decode('utf-8')}")
except Exception as e:
    print(f"Verification Error: {str(e)}")
