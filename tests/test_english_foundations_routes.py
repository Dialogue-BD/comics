from io import BytesIO
import unittest

import server


class _UnclosableBytesIO(BytesIO):
    """BytesIO whose close() is a no-op so handler responses remain readable."""

    def close(self) -> None:
        self.flush()


class _MockSocket:
    """Minimal socket adapter for driving server.Handler in-process."""

    def __init__(self, raw_request: bytes) -> None:
        self._rfile = BytesIO(raw_request)
        self.wfile = _UnclosableBytesIO()

    def makefile(self, mode: str, *args, **kwargs):
        if "r" in mode:
            return self._rfile
        return self.wfile

    def sendall(self, data: bytes) -> None:
        self.wfile.write(data)


class _DummyServer:
    server_name = "localhost"
    server_port = 5000


def _dispatch(method: str, path: str):
    raw_req = f"{method} {path} HTTP/1.1\r\nHost: localhost\r\n\r\n".encode("utf-8")
    sock = _MockSocket(raw_req)
    server.Handler(sock, ("127.0.0.1", 54321), _DummyServer())
    raw_resp = sock.wfile.getvalue()
    head_bytes, _, body = raw_resp.partition(b"\r\n\r\n")
    head_lines = head_bytes.decode("latin-1").split("\r\n")
    status = int(head_lines[0].split(" ", 2)[1])
    resp_headers = {}
    for line in head_lines[1:]:
        if ":" in line:
            k, v = line.split(":", 1)
            resp_headers[k.strip().lower()] = v.strip()
    return status, resp_headers, body


class EnglishFoundationsRouteTests(unittest.TestCase):
    def test_english_foundations_route_serves_course(self):
        status, hdrs, body = _dispatch("GET", "/english-foundations/")
        self.assertEqual(status, 200)
        self.assertIn("text/html", hdrs.get("content-type", ""))
        self.assertIn(b"English Foundations", body)

    def test_legacy_english_from_zero_redirects_without_trailing_slash(self):
        status, hdrs, _ = _dispatch("GET", "/english-from-zero")
        self.assertEqual(status, 301)
        self.assertEqual(hdrs.get("location"), "/english-foundations/")

    def test_legacy_english_from_zero_redirects_preserving_query(self):
        status, hdrs, _ = _dispatch("GET", "/english-from-zero/?mode=stage&lesson=L01")
        self.assertEqual(status, 301)
        self.assertEqual(hdrs.get("location"), "/english-foundations/?mode=stage&lesson=L01")

    def test_legacy_english_from_zero_head_redirects(self):
        status, hdrs, body = _dispatch("HEAD", "/english-from-zero/")
        self.assertEqual(status, 301)
        self.assertEqual(hdrs.get("location"), "/english-foundations/")
        self.assertEqual(body, b"")


if __name__ == "__main__":
    unittest.main()
