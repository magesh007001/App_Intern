"""Local test server for the Campus Pocket Timetable starter (Python 3 standard library only).

Run:   python serve.py      (on Windows you can also use: py -3 serve.py)
Open:  http://127.0.0.1:8080 in Chrome or Edge.  Stop with Ctrl+C.

Only this computer can reach it: it is bound to 127.0.0.1, not to your network.
On its first run it also creates two plain placeholder icons, icon-192.png and icon-512.png.
When you finish, remove the service worker in DevTools > Application > Service workers (Unregister),
because it stays registered for http://127.0.0.1:8080.
"""
import functools
import http.server
import os
import pathlib
import struct
import zlib

HERE = pathlib.Path(__file__).resolve().parent
PORT = 8080


def placeholder_png(size, background=(35, 64, 142), centre=(255, 255, 255)):
    """Return PNG bytes for a square icon: a blue square with a white square in the middle."""
    low, high = size // 4, size - size // 4
    plain = b'\x00' + bytes(background) * size
    marked = b'\x00' + bytes(background) * low + bytes(centre) * (high - low) + bytes(background) * (size - high)
    pixels = b''.join(marked if low <= y < high else plain for y in range(size))

    def chunk(kind, data):
        return struct.pack('>I', len(data)) + kind + data + struct.pack('>I', zlib.crc32(kind + data) & 0xFFFFFFFF)

    header = struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0)  # 8-bit RGB
    return b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', header) + chunk(b'IDAT', zlib.compress(pixels, 9)) + chunk(b'IEND', b'')


class Server(http.server.ThreadingHTTPServer):
    # Python normally lets a restarted server take its port back at once. On Windows the same setting
    # would let a second copy start on a port that is already in use, so it is switched off there.
    allow_reuse_address = os.name != 'nt'


class Handler(http.server.SimpleHTTPRequestHandler):
    # Fixed types, because some Windows computers report .js files as text/plain,
    # and a browser refuses to start a service worker that is not served as JavaScript.
    extensions_map = {
        '': 'application/octet-stream',
        '.html': 'text/html; charset=utf-8',
        '.js': 'text/javascript; charset=utf-8',
        '.json': 'application/json',
        '.png': 'image/png',
        '.css': 'text/css; charset=utf-8',
    }

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')  # so your edits show up after a reload
        super().end_headers()


def main():
    for size in (192, 512):
        icon = HERE / f'icon-{size}.png'
        if not icon.exists():
            icon.write_bytes(placeholder_png(size))
            print(f'Created placeholder {icon.name} ({size} x {size} pixels).', flush=True)
    handler = functools.partial(Handler, directory=str(HERE))
    try:
        server = Server(('127.0.0.1', PORT), handler)
    except OSError:
        print(f'Port {PORT} is busy. Stop your earlier server (Ctrl+C in its window), or set PORT near the top of serve.py to another number such as 8095 and open that address instead.', flush=True)
        return
    print(f'Campus Pocket Timetable: open http://127.0.0.1:{PORT}   (stop with Ctrl+C)', flush=True)
    print('TODO: complete manifest.json and APP_FILES in sw.js, then check DevTools > Application.', flush=True)
    with server:
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print('\nServer stopped.', flush=True)


if __name__ == '__main__':
    main()
