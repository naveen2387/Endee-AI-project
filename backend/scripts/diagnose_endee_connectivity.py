#!/usr/bin/env python3
import os
import sys
import requests

# ENDEE_URL default targets the Endee container in Docker networks
ENDEE_URL = os.getenv("ENDEE_URL", "http://endee:8080/api/v1")

def http_health_check():
    try:
        resp = requests.get(ENDEE_URL, timeout=5)
        print(f"Endee HTTP health: {resp.status_code} {resp.text[:200]}")
        return resp.status_code == 200
    except Exception as e:
        print(f"Endee HTTP health check failed: {e}")
        return False

def sdk_connectivity():
    try:
        from endee import Endee
    except Exception as e:
        print("Endee SDK not available in this environment:", e)
        print("Note: Run this inside the backend container where dependencies are installed.")
        return False
    try:
        client = Endee()
        client.set_base_url(ENDEE_URL)
        indexes = client.list_indexes()
        print(f"Endee indexes: {indexes}")
        return True
    except Exception as e:
        print(f"Endee SDK connectivity error: {e}")
        return False

def main():
    http_ok = http_health_check()
    if not http_ok:
        print("Warning: Endee HTTP health check failed. Ensure ENDEE_URL is reachable from this environment.")
    sdk_ok = sdk_connectivity()
    if not sdk_ok:
        print("Endee SDK connectivity failed. If using Docker, ensure ENDEE_URL is set to 'http://endee:8080/api/v1'.")
        sys.exit(2)
    print("Endee connectivity test completed successfully.")

if __name__ == "__main__":
    main()
