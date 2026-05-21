#!/usr/bin/env node
/* Render an Open Design HTML artifact to a PNG screenshot. */

const path = require("path");
const { chromium } = require("playwright");

async function main() {
  const [htmlFile, outputFile, widthArg, heightArg, scrollArg] = process.argv.slice(2);

  if (!htmlFile || !outputFile) {
    console.error("Usage: node render-open-design.js <html-file> <output-png> [width] [height] [scrollTop]");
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

    await page.screenshot({ path: outputFile, fullPage: false });
    console.log(outputFile);
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

