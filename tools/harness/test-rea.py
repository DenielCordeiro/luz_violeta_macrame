"""Smoke test the project REA launcher with a disposable Chromium profile."""

import argparse
import base64
import hashlib
import json
import shutil
import subprocess
import tempfile
import threading
import time
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path


class Fixture(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header("Content-Type", "text/html")
        self.end_headers()
        self.wfile.write(b"<main><h1>Colecao</h1><button>Ver pecas</button></main>")

    def log_message(self, *args):
        pass


def values(value):
    yield value
    if isinstance(value, (list, dict)):
        for item in value.values() if isinstance(value, dict) else value:
            yield from values(item)


def check(browser):
    launcher = Path(__file__).with_name("rea.ps1")
    with HTTPServer(("127.0.0.1", 0), Fixture) as server, tempfile.TemporaryDirectory(
        prefix="lv-rea-", ignore_cleanup_errors=True
    ) as profile:
        origin = f"http://127.0.0.1:{server.server_port}"
        threading.Thread(target=server.serve_forever, daemon=True).start()
        process = subprocess.Popen(
            [browser, "--headless", "--no-first-run", "--disable-background-networking",
             "--remote-debugging-port=0", f"--user-data-dir={profile}", origin],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        try:
            port_file = Path(profile, "DevToolsActivePort")
            for _ in range(150):
                if port_file.exists():
                    break
                time.sleep(0.2)
            endpoint = "http://127.0.0.1:" + port_file.read_text().splitlines()[0]

            def capture(command, *args):
                output = subprocess.check_output(
                    [shutil.which("pwsh") or "powershell", "-NoProfile", "-File", launcher,
                     command, endpoint, *args, "--allowed-origins", origin, "--json"],
                    timeout=60,
                )
                return json.loads(output.decode("utf-8-sig"))

            targets = capture("list-browser-targets")
            target = next(item for item in values(targets) if isinstance(item, dict)
                          and item.get("url") == origin + "/" and "target_id" in item)
            target_id = target["target_id"]
            document = capture("inspect-web-page", target_id)
            roles = {item["role"] for item in values(document["normalized_result"])
                     if isinstance(item, dict) and "role" in item}
            if not {"heading", "button"} <= roles:
                raise ValueError("Expected a heading and a button in the fixture.")
            image = capture("capture-web-screenshot", target_id)
            artifact = image["normalized_result"]["artifact"]
            png = base64.b64decode(artifact["data_base64"], validate=True)
            if hashlib.sha256(png).hexdigest() != artifact["sha256"]:
                raise ValueError("Screenshot digest mismatch.")
            if not png.startswith(b"\x89PNG\r\n\x1a\n"):
                raise ValueError("Invalid PNG signature.")
            print(f"OK: heading, button, viewport PNG ({len(png)} bytes)")
        finally:
            process.terminate()
            process.wait(timeout=10)
            server.shutdown()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("browser", help="Path to Chrome or Edge")
    check(parser.parse_args().browser)
