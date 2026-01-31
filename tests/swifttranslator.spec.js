import { test, expect } from '@playwright/test';

const URL = 'https://www.swifttranslator.com/';
const inputBox = 'textarea';
const outputBox = '#root';

/* =====================================================
   POSITIVE FUNCTIONAL TEST CASES (24)
   ===================================================== */

test('Pos_Fun_0001 - Simple daily statement', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'mata adha sathutui');
  await expect(page.locator(outputBox)).toContainText('මට');
});

test('Pos_Fun_0002 - Polite request', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'karunakara mata udhavvak karanna puluvandha');
  await expect(page.locator(outputBox)).toContainText('කරුණා');
});

test('Pos_Fun_0003 - Compound sentence', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'mama office yanna hadhanne, traffic nisaa late venna puluvan');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0004 - Future tense', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'api heta enavaa');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0005 - Negative form', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'mata eeka karanna bae');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0006 - Plural pronoun', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'api passe kathaa karamu');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0007 - Imperative command', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'issarahata yanna');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0008 - Question sentence', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'oyata kohomadha');
  await expect(page.locator(outputBox)).toContainText('?');
});

test('Pos_Fun_0009 - Mixed Singlish + English', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'meeting eka Teams walin daala link eka email karanna');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0010 - Place name', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'api Kandy yamu');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0011 - Repeated words', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'hari hari lassanai');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0012 - Past tense', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'mama iiyee gedhara giyaa');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0013 - Joined words', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'mamagedharayanavaa');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0014 - Currency', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'mata Rs. 5000 ganna oone');
  await expect(page.locator(outputBox)).toContainText('5000');
});

test('Pos_Fun_0015 - Time format', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, '7.30 AM venakan inna');
  await expect(page.locator(outputBox)).toContainText('7.30');
});

test('Pos_Fun_0016 - Polite long request', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'oyata puluvannam mata document tika adha yavanna');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0017 - Informal language', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'adoo hari lassanai');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0018 - Multi line input', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'mama gedhara yanavaa\noiyaa enavadha');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0019 - Medium context', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'adha weather eka narakai nisaa api trip eka cancel kala');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0020 - Plural question', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'oyaala adha enne');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0021 - Mixed politeness', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'please mata help ekak karanna');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0022 - Measurement unit', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'milk ml 250 ganna');
  await expect(page.locator(outputBox)).toContainText('250');
});

test('Pos_Fun_0023 - Future plan', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'iiLaga maase api project eka submit karamu');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_Fun_0024 - Conditional sentence', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'oya enne nam mama balagena innam');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

/* =====================================================
   NEGATIVE FUNCTIONAL TEST CASES (10)
   ===================================================== */

test('Neg_Fun_0001 - Heavy spelling errors', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'mta gdra ynna');
  await expect(page.locator(outputBox)).not.toContainText('ගෙදර යන්න');
});

test('Neg_Fun_0002 - Mostly English input', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'today meeting cancel because manager not available');
  await expect(page.locator(outputBox)).toContainText('today');
});

test('Neg_Fun_0003 - Only symbols', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, '@@@###$$$');
  await expect(page.locator(outputBox)).toBeEmpty();
});

test('Neg_Fun_0004 - Unsupported shorthand', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'pls msg danna');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Neg_Fun_0005 - Long unstructured text', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'random singlish text '.repeat(50));
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Neg_Fun_0006 - Numbers only', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, '123456789');
  await expect(page.locator(outputBox)).toContainText('123');
});

test('Neg_Fun_0007 - Pure English sentence', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'I will go to school tomorrow');
  await expect(page.locator(outputBox)).toContainText('I');
});

test('Neg_Fun_0008 - Emoji included', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'mata sathutui 😊');
  await expect(page.locator(outputBox)).toContainText('😊');
});

test('Neg_Fun_0009 - Only spaces', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, '     ');
  await expect(page.locator(outputBox)).toBeEmpty();
});

test('Neg_Fun_0010 - Random characters', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'aaaa bbbb cccc');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

/* =====================================================
   UI TEST CASES (2)
   ===================================================== */

test('Pos_UI_0001 - Real-time Sinhala output update', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'mama gedhara yanavaa');
  await expect(page.locator(outputBox)).not.toBeEmpty();
});

test('Pos_UI_0002 - Output cleared when input cleared', async ({ page }) => {
  await page.goto(URL);
  await page.fill(inputBox, 'mama gedhara yanavaa');
  await page.fill(inputBox, '');
  await expect(page.locator(outputBox)).toBeEmpty();
});
