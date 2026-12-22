"""Responsive careers regression against the already-built static site."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

out = Path("careers-review")
out.mkdir(exist_ok=True)
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory="dist"))
Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"
routes = [
    ("/careers", "Explore our internships.", "overview"),
    ("/careers/ui-ux-design-intern-unpaid", "UI/UX Design Intern", "design"),
    ("/careers/software-development-intern-unpaid", "Software Development Intern", "software"),
]

def bottom(locator):
    box = locator.bounding_box()
    assert box is not None, "Expected visible element"
    return round(box["y"] + box["height"])

try:
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome", headless=True)
        for width, height in [(360, 800), (1440, 900)]:
            page = browser.new_page(viewport={"width": width, "height": height}, reduced_motion="reduce")
            for route, title, name in routes:
                page.goto(base + route + "/", wait_until="domcontentloaded")
                h1 = page.locator("main h1:visible")
                h1.wait_for()
                assert h1.count() == 1, (route, width, "h1 count")
                assert " ".join(h1.inner_text().split()) == title, (route, h1.inner_text())
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
                terms = page.locator("main:visible").inner_text()
                assert page.get_by_text("Unpaid internship · 3 months · Remote, India · 9 am–6 pm IST", exact=True).filter(visible=True).count() == 1
                assert page.locator("main dl:visible").count() == 0, "Terms must remain inline, without a facts box"
                assert "6 months" not in terms and "THE STUDIO WORKBENCH" not in terms
                if name == "overview":
                    actions = [page.locator("main a[href$='/" + slug + "']:visible") for slug in ("ui-ux-design-intern-unpaid", "software-development-intern-unpaid")]
                else:
                    actions = [page.locator("main a[href^='mailto:hr@builtbygsv.in']:visible")]
                for action in actions:
                    assert action.count() == 1, (route, width, "action count")
                    action.wait_for()
                positions = [bottom(action) for action in actions]
                print(f"CAREERS {width}x{height} {route} action-bottoms={positions}", flush=True)
                if width == 360:
                    assert all(y < height - 56 for y in positions), (route, positions, "action may overlap mobile bottom navigation")
                page.screenshot(path=str(out / f"{width}-{name}.png"))
            page.close()
        browser.close()
finally:
    server.shutdown()
