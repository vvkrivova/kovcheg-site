import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(rootDir, 'src', 'data');
const publicDir = path.join(rootDir, 'public');

const errors = [];
const fail = (msg) => errors.push(msg);

function readJson(filename) {
  const fullPath = path.join(dataDir, filename);
  if (!fs.existsSync(fullPath)) {
    fail(`Missing required data file: src/data/${filename}`);
    return null;
  }
  try {
    return JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  } catch (err) {
    fail(`Invalid JSON in src/data/${filename}: ${err.message}`);
    return null;
  }
}

function assertNonEmptyString(val, label) {
  if (typeof val !== 'string' || val.trim().length === 0) {
    fail(`${label} must be a non-empty string`);
  }
}

function assertPublicImage(imgPath, label) {
  if (typeof imgPath !== 'string' || !imgPath.startsWith('/images/')) {
    fail(`${label} must start with /images/ (got: ${JSON.stringify(imgPath)})`);
    return;
  }
  const diskPath = path.join(publicDir, imgPath.replace(/^\//, ''));
  if (!fs.existsSync(diskPath)) {
    fail(`${label} points to missing file: public${imgPath}`);
  }
}

function assertSafeHref(href, label, { allowEmpty = false } = {}) {
  const value = typeof href === 'string' ? href.trim() : '';
  if (!value) {
    if (!allowEmpty) fail(`${label} must not be empty`);
    return;
  }
  if (/^(?:javascript|data|vbscript|file):/i.test(value) || value.startsWith('//')) {
    fail(`${label} uses disallowed URL scheme: ${value}`);
    return;
  }
  if (value.startsWith('http://')) {
    fail(`${label} must use https:// instead of http://: ${value}`);
    return;
  }
  if (!value.startsWith('https://') && !value.startsWith('/')) {
    fail(`${label} must be https://... or root-relative /... (got: ${value})`);
  }
}

// 1. home.json
const home = readJson('home.json');
if (home) {
  for (const key of ['titleTop', 'titleMiddle', 'titleAccentTop', 'titleAccentBottom', 'subtitle', 'primaryCta', 'secondaryCta', 'yearsValue', 'yearsLabel', 'patientsValue', 'patientsLabel']) {
    assertNonEmptyString(home.hero?.[key], `home.hero.${key}`);
  }
  assertNonEmptyString(home.triage?.title, 'home.triage.title');
  assertNonEmptyString(home.triage?.subtitle, 'home.triage.subtitle');
  for (const group of ['relative', 'self']) {
    const arr = home.triage?.[group];
    if (!Array.isArray(arr) || arr.length < 1 || arr.length > 6) {
      fail(`home.triage.${group} must contain 1 to 6 items`);
    } else {
      arr.forEach((item, i) => {
        for (const k of ['say', 'eyebrow', 'title', 'desc', 'fact']) {
          assertNonEmptyString(item?.[k], `home.triage.${group}[${i}].${k}`);
        }
        assertSafeHref(item?.href, `home.triage.${group}[${i}].href`, { allowEmpty: true });
      });
    }
  }
  assertNonEmptyString(home.course?.title, 'home.course.title');
  assertNonEmptyString(home.course?.leadBeforePrice, 'home.course.leadBeforePrice');
  assertNonEmptyString(home.course?.price, 'home.course.price');
  assertNonEmptyString(home.course?.leadAfterPrice, 'home.course.leadAfterPrice');
  if (!Array.isArray(home.course?.steps) || home.course.steps.length !== 4) {
    fail('home.course.steps must contain exactly 4 items');
  } else {
    home.course.steps.forEach((st, i) => {
      assertNonEmptyString(st?.title, `home.course.steps[${i}].title`);
      assertNonEmptyString(st?.text, `home.course.steps[${i}].text`);
    });
  }
  if (!Array.isArray(home.faq?.items) || home.faq.items.length < 1) {
    fail('home.faq.items must contain at least 1 item');
  }
}

// 2. prices.json
const prices = readJson('prices.json');
if (prices) {
  const validCategories = new Set(['consultations', 'detox', 'rehab', 'diagnostics']);
  if (!Array.isArray(prices.items) || prices.items.length < 1) {
    fail('prices.items must contain at least 1 item');
  } else {
    const ids = new Set();
    prices.items.forEach((item, i) => {
      if (!validCategories.has(item?.category)) {
        fail(`prices.items[${i}].category invalid: ${item?.category}`);
      }
      assertNonEmptyString(item?.name, `prices.items[${i}].name`);
      assertNonEmptyString(item?.price, `prices.items[${i}].price`);
      if (item?.id) {
        if (ids.has(item.id)) fail(`Duplicate price id: ${item.id}`);
        ids.add(item.id);
      }
    });
  }
  if (!Array.isArray(prices.detoxOutpatient) || prices.detoxOutpatient.length < 1) {
    fail('prices.detoxOutpatient must contain at least 1 item');
  }
  if (!Array.isArray(prices.detoxInpatient) || prices.detoxInpatient.length < 1) {
    fail('prices.detoxInpatient must contain at least 1 item');
  }
}

// 3. team.json
const team = readJson('team.json');
if (team) {
  const validGroups = new Set(['doctors', 'psychologists', 'consultants', 'nursing']);
  if (!Array.isArray(team.specialists) || team.specialists.length < 1) {
    fail('team.specialists must contain at least 1 specialist');
  } else {
    const slugs = new Set();
    team.specialists.forEach((sp, i) => {
      assertNonEmptyString(sp?.fullName, `team.specialists[${i}].fullName`);
      assertNonEmptyString(sp?.role, `team.specialists[${i}].role`);
      if (!validGroups.has(sp?.group)) {
        fail(`team.specialists[${i}].group invalid: ${sp?.group}`);
      }
      assertPublicImage(sp?.photo, `team.specialists[${i}].photo`);
      if (sp?.slug) {
        if (slugs.has(sp.slug)) fail(`Duplicate specialist slug: ${sp.slug}`);
        slugs.add(sp.slug);
      }
    });
  }
}

// 4. faq.json
const faq = readJson('faq.json');
if (faq) {
  assertNonEmptyString(faq.pageSubtitle, 'faq.pageSubtitle');
  for (const key of ['treatment', 'detox']) {
    if (!Array.isArray(faq[key]) || faq[key].length < 1) {
      fail(`faq.${key} must contain at least 1 item`);
    }
  }
}

// 5. vacancies.json
const vacancies = readJson('vacancies.json');
if (vacancies) {
  assertNonEmptyString(vacancies.statusSubtitle, 'vacancies.statusSubtitle');
  assertNonEmptyString(vacancies.sectionTitle, 'vacancies.sectionTitle');
  assertNonEmptyString(vacancies.sectionNote, 'vacancies.sectionNote');
  if (!Array.isArray(vacancies.roles) || vacancies.roles.length < 1) {
    fail('vacancies.roles must contain at least 1 item');
  }
}

// 6. media.json
const media = readJson('media.json');
if (media) {
  for (const key of ['rehabPhotos', 'detoxPhotos', 'legalScans']) {
    if (!Array.isArray(media[key]) || media[key].length < 1) {
      fail(`media.${key} must contain at least 1 item`);
    } else {
      media[key].forEach((entry, i) => {
        assertPublicImage(entry?.src, `media.${key}[${i}].src`);
        assertNonEmptyString(entry?.title, `media.${key}[${i}].title`);
        assertNonEmptyString(entry?.alt, `media.${key}[${i}].alt`);
      });
    }
  }
  if (!Array.isArray(media.patientLetters) || media.patientLetters.length < 1) {
    fail('media.patientLetters must contain at least 1 item');
  } else {
    media.patientLetters.forEach((letter, i) => {
      assertNonEmptyString(letter?.title, `media.patientLetters[${i}].title`);
      if (!Array.isArray(letter?.pages) || letter.pages.length < 1) {
        fail(`media.patientLetters[${i}].pages must contain at least 1 page`);
      } else {
        letter.pages.forEach((page, j) => {
          assertPublicImage(page?.src, `media.patientLetters[${i}].pages[${j}].src`);
          assertNonEmptyString(page?.label, `media.patientLetters[${i}].pages[${j}].label`);
          assertNonEmptyString(page?.alt, `media.patientLetters[${i}].pages[${j}].alt`);
        });
      }
    });
  }
}

// 7. site.json
const site = readJson('site.json');
if (site) {
  for (const key of [
    'brand', 'legalName', 'shortLegalName', 'address', 'fullAddress',
    'phoneDisplay', 'email', 'clinicHoursShort', 'inn', 'ogrn',
    'licenseNumber', 'licenseFull', 'foundedYear', 'disclaimer',
  ]) {
    assertNonEmptyString(site[key], `site.${key}`);
  }
  if (typeof site.email === 'string' && !site.email.includes('@')) {
    fail(`site.email must contain "@": ${site.email}`);
  }
  for (const urlField of [
    'yandexMapsUrl', 'yandexMapEmbedUrl', 'yandexReviewsWidgetUrl',
    'prodoctorovUrl', 'prodoctorovRateUrl', 'prodoctorovWidgetApiUrl',
  ]) {
    if (site[urlField]) {
      assertSafeHref(site[urlField], `site.${urlField}`);
      if (String(site[urlField]).includes('yandex.com')) {
        fail(`site.${urlField} must use yandex.ru instead of yandex.com`);
      }
    }
  }
  (site.messengers ?? []).forEach((m, i) => {
    assertNonEmptyString(m?.label, `site.messengers[${i}].label`);
    assertSafeHref(m?.href, `site.messengers[${i}].href`);
  });
  (site.socials ?? []).forEach((s, i) => {
    assertNonEmptyString(s?.label, `site.socials[${i}].label`);
    assertSafeHref(s?.href, `site.socials[${i}].href`);
  });
}

if (errors.length > 0) {
  console.error(`CMS validation failed (${errors.length} error(s)):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log('CMS validation passed: 7 JSON files and all referenced public/images/* assets verified.');
