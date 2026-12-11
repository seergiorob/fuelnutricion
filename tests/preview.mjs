import { chromium } from "playwright";
import sharp from "sharp";
const browser = await chromium.launch();
for (const width of [1440, 375]) {
  const page = await browser.newPage({ viewport: { width, height: 950 } });
  await page.goto("http://127.0.0.1:3000");
  await page.waitForLoadState("networkidle");
  await sharp(await page.screenshot())
    .resize(width === 1440 ? 850 : 320)
    .png()
    .toFile("/tmp/fuel" + width + ".png");
}
await browser.close();
