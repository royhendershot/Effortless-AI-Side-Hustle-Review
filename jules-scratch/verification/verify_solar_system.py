import os
from playwright.sync_api import sync_playwright, expect

def run_verification():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Get the absolute path to the index.html file
        file_path = os.path.abspath('index.html')

        # Go to the local HTML file
        page.goto(f'file://{file_path}')

        # Take a screenshot of the initial state
        page.screenshot(path="jules-scratch/verification/initial_view.png")

        # Click on Earth
        earth = page.locator("#earth")
        earth.click()

        # Wait for the info box to be visible
        info_box = page.locator("#info-box")
        expect(info_box).to_be_visible()

        # Take a screenshot with the info box
        page.screenshot(path="jules-scratch/verification/earth_info.png")

        browser.close()

if __name__ == "__main__":
    run_verification()
