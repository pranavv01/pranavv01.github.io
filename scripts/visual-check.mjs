import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const baseUrl = process.env.PORTFOLIO_URL || "http://localhost:3000";
const outputDir = ".artifacts";

await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const errors = [];

page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});
page.on("pageerror", (error) => errors.push(error.message));

async function activateForm() {
  await page.getByLabel("Your name").click();
  await page.waitForTimeout(150);
  await page.getByLabel("Your name").blur();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(100);
}

async function inspect(label) {
  await page.waitForLoadState("domcontentloaded");
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => Array.from(document.images).every((image) => image.complete));

  const result = await page.evaluate(() => ({
    viewportWidth: document.documentElement.clientWidth,
    pageWidth: document.documentElement.scrollWidth,
    brokenImages: Array.from(document.images)
      .filter((image) => !image.complete || image.naturalWidth === 0)
      .map((image) => image.getAttribute("src")),
    heroBottom: Math.round(document.querySelector(".hero")?.getBoundingClientRect().bottom || 0),
    proofTop: Math.round(document.querySelector(".proof-band")?.getBoundingClientRect().top || 0),
  }));

  if (result.pageWidth > result.viewportWidth) {
    throw new Error(`${label}: horizontal overflow ${result.pageWidth}px > ${result.viewportWidth}px`);
  }
  if (result.brokenImages.length) {
    throw new Error(`${label}: broken images: ${result.brokenImages.join(", ")}`);
  }
  return result;
}

await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
await activateForm();
const desktop = await inspect("desktop");
await page.screenshot({ path: `${outputDir}/portfolio-desktop-viewport.png` });
await page.screenshot({ path: `${outputDir}/portfolio-desktop.png`, fullPage: true });

const resumeResponse = await context.request.get(`${baseUrl}/Pranav-Anand-AI-Engineer-CV.pdf`);
if (!resumeResponse.ok()) throw new Error(`Resume returned HTTP ${resumeResponse.status()}`);
if (!resumeResponse.headers()["content-type"]?.includes("application/pdf")) {
  throw new Error("Resume endpoint did not return a PDF");
}

await page.setViewportSize({ width: 390, height: 844 });
await page.reload({ waitUntil: "domcontentloaded" });
await activateForm();
const mobile = await inspect("mobile");
await page.screenshot({ path: `${outputDir}/portfolio-mobile-viewport.png` });

const menuButton = page.locator(".menu-button");
await menuButton.click();
if (!(await page.getByRole("link", { name: "Selected work" }).last().isVisible())) {
  throw new Error("Mobile navigation did not open");
}
await menuButton.click();

await page.locator("#contact").scrollIntoViewIfNeeded();
await page.getByLabel("Your name").click();
await page.keyboard.type("Portfolio Visitor");
await page.getByLabel("Your email").click();
await page.keyboard.type("visitor@example.com");
await page.getByLabel("Message").click();
await page.keyboard.type("I would like to discuss an applied AI project.");
const outboundRequests = [];
const captureRequest = (request) => outboundRequests.push(request.url());
context.on("request", captureRequest);
const popupPromise = page.waitForEvent("popup");
await page.getByRole("button", { name: "Continue in Gmail" }).click();
const gmailPage = await popupPromise;
await gmailPage.waitForLoadState("domcontentloaded").catch(() => {});
context.off("request", captureRequest);
if (!outboundRequests.some((url) => url.startsWith("https://mail.google.com/mail/"))) {
  throw new Error("Contact form did not construct a Gmail compose URL");
}
await gmailPage.close();

await page.screenshot({ path: `${outputDir}/portfolio-mobile.png`, fullPage: true });

if (errors.length) throw new Error(`Browser errors:\n${errors.join("\n")}`);

console.log(JSON.stringify({ desktop, mobile, resume: "ok", gmailDraft: "ok" }, null, 2));
await browser.close();
