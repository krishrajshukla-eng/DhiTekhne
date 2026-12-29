#!/usr/bin/env python3
"""Release ke baad FCM topic "app_updates" par turant update alert bhejo.

Muft bandobast: Firebase Spark, koi card/bill nahi. Service account JSON
sirf FCM_SERVICE_ACCOUNT_JSON environment/secret se aata hai — repo me
kabhi nahi rakha jata. Secret na ho to ye script notice dekar safal roop
se ruk jata hai, taaki release kabhi na atke.

Workflow me jodne ka kadam FIREBASE-SETUP.md section 8 me hai (Muse
GitHub connection ko workflow file badalne ki anumati nahi hai).
"""
import base64
import json
import os
import subprocess
import sys
import time
import urllib.parse
import urllib.request


def b64url(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


def main() -> int:
    raw = os.environ.get("FCM_SERVICE_ACCOUNT_JSON", "").strip()
    if not raw:
        print("::notice::FCM_SERVICE_ACCOUNT_JSON secret nahi hai, push "
              "alert chhoda gaya. Setup: FIREBASE-SETUP.md section 8.")
        return 0
    version = os.environ.get("RELEASE_TAG", "").lstrip("v")
    if not version:
        print("::warning::RELEASE_TAG nahi mila, push chhoda gaya.")
        return 0
    sa = json.loads(raw)
    project = sa["project_id"]
    now = int(time.time())
    header = b64url(json.dumps({"alg": "RS256", "typ": "JWT"}).encode())
    claims = b64url(json.dumps({
        "iss": sa["client_email"],
        "scope": "https://www.googleapis.com/auth/firebase.messaging",
        "aud": "https://oauth2.googleapis.com/token",
        "iat": now,
        "exp": now + 3600,
    }).encode())
    signing_input = f"{header}.{claims}".encode()
    key_path = "/tmp/fcm-key.pem"
    with open(key_path, "w") as f:
        f.write(sa["private_key"])
    try:
        signature = subprocess.run(
            ["openssl", "dgst", "-sha256", "-sign", key_path],
            input=signing_input, capture_output=True, check=True,
        ).stdout
    finally:
        os.unlink(key_path)
    jwt = f"{header}.{claims}.{b64url(signature)}"
    token_req = urllib.request.Request(
        "https://oauth2.googleapis.com/token",
        data=urllib.parse.urlencode({
            "grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer",
            "assertion": jwt,
        }).encode(),
    )
    access_token = json.load(urllib.request.urlopen(token_req))["access_token"]
    message = {
        "message": {
            "topic": "app_updates",
            "data": {"version": version},
            "android": {"priority": "high"},
        }
    }
    send_req = urllib.request.Request(
        f"https://fcm.googleapis.com/v1/projects/{project}/messages:send",
        data=json.dumps(message).encode(),
        headers={
            "Authorization": f"Bearer {access_token}",
            "Content-Type": "application/json",
        },
    )
    result = json.load(urllib.request.urlopen(send_req))
    print("FCM push gaya:", result.get("name", "ok"))
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as exc:  # push fail ho to bhi release nahi rukna chahiye
        print(f"::warning::FCM push nahi gaya ({exc}). Release phir bhi "
              "poora hai; app launch/12-ghante jaanch se alert dega.")
        sys.exit(0)
