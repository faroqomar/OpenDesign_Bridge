#!/usr/bin/env node
/* Check whether two sets of elements overlap in a rendered HTML file. */

const path = require("path");
const { chromium } = require("playwright");

function intersects(a, b) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

async function main() {
  const [htmlFile, selectorA, selectorB, widthArg, heightArg, scrollArg] = process.argv.slice(2);

  if (!htmlFile || !selectorA || !selectorB) {
    console.error("Usage: node check-overlap.js <html-file> <selector-a> <selector-b> [width] [height] [scrollTop]");
    process.exit(2);
  }

  const width = Number(widthArg || 430);
  const height = Number(heightArg || 932);
  const scrollTop = Number(scrollArg || 0);
  const chromePath = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

  const browser = await chromium.launch({
    headless: true,
    executablePath: chromePath,
  });

  try {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: 2,
    });

    const fileUrl = `file://${path.resolve(htmlFile).replaceAll(" ", "%20")}`;
    await page.goto(fileUrl, { waitUntil: "networkidle" });

    if (scrollTop > 0) {
      await page.evaluate((value) => {
        const screen = document.querySelector(".screen") || document.scrollingElement;
        if (screen) screen.scrollTop = value;
      }, scrollTop);
    }

    const result = await page.evaluate(
      ({ selectorA, selectorB }) => {
        const rectsFor = (selector) =>
          Array.from(document.querySelectorAll(selector)).map((element, index) => {
            const rect = element.getBoundingClientRect();
            return {
              selector,
              index,
              text: (element.textContent || "").trim().slice(0, 80),
              left: rect.left,
              top: rect.top,
              right: rect.right,
              bottom: rect.bottom,
              width: rect.width,
              height: rect.height,
            };
          });

        return {
          a: rectsFor(selectorA),
          b: rectsFor(selectorB),
        };
      },
      { selectorA, selectorB },
    );

    const overlaps = [];
    for (const a of result.a) {
      for (const b of result.b) {
        if (intersects(a, b)) overlaps.push({ a, b });
      }
    }

    console.log(JSON.stringify({ selectorA, selectorB, overlaps }, null, 2));
    process.exit(overlaps.length > 0 ? 1 : 0);
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

