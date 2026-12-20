"""Local test server for the Building Finder starter (Python 3 standard library only).

Run:   python serve.py      (on Windows you can also use: py -3 serve.py)
Open:  http://127.0.0.1:8091 in Chrome or Edge.  Stop with Ctrl+C.

Browsers allow location requests only on secure pages; http://127.0.0.1 counts as one.
The server is bound to 127.0.0.1, so only this computer can reach it.
"""
import functools
import http.server
import os
import pathlib

HERE = pathlib.Path(__file__).resolve().parent
PORT = 8091


class Server(http.server.ThreadingHTTPServer):
    # Python normally lets a restarted server take its port back at once. On Windows the same setting
    # would let a second copy start on a port that is already in use, so it is switched off there.
    allow_reuse_address = os.name != 'nt'


class Handler(http.server.SimpleHTTPRequestHandler):
    # Fixed types, because some Windows computers report .js files as text/plain.
    extensions_map = {
        '': 'application/octet-stream',
        '.html': 'text/html; charset=utf-8',
        '.js': 'text/javascript; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
    }

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')  # so your edits show up after a reload
        super().end_headers()


def main():
    handler = functools.partial(Handler, directory=str(HERE))
    try:
        server = Server(('127.0.0.1', PORT), handler)
    except OSError:
        print(f'Port {PORT} is busy. Stop your earlier server (Ctrl+C in its window), or set PORT near the top of serve.py to another number such as 8095 and open that address instead.', flush=True)
        return
    print(f'Building Finder: open http://127.0.0.1:{PORT}   (stop with Ctrl+C)', flush=True)
    print('TODO: complete TODO 1 to 3 in app.js, then test with DevTools > Sensors.', flush=True)
    with server:
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print('\nServer stopped.', flush=True)


if __name__ == '__main__':
    main()
