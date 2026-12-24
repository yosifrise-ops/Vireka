import { readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SITE_ORIGIN = 'https://malekasilver.pages.dev';
const template = await readFile(path.join(DIST, 'index.html'), 'utf8');
const productSource = await readFile(path.join(ROOT, 'src/data/products.ts'), 'utf8');

const publicPages = [["/","ملکا | خرید زیورآلات نقره ۹۲۵، شمش و ساچمه نقره","فروشگاه ملکا؛ آشنایی و انتخاب زیورآلات نقره ۹۲۵، گردنبند، انگشتر، دستبند، گوشواره، شمش و ساچمه نقره."],["/collections","فروشگاه نقره ملکا | زیورآلات نقره ۹۲۵","مجموعه محصولات نقره ملکا را بررسی کنید؛ از انگشتر و گردنبند تا دستبند، گوشواره و سرویس‌های نقره."],["/necklaces","خرید گردنبند نقره ۹۲۵ | ملکا","مدل‌های گردنبند و زنجیر نقره را در فروشگاه ملکا بررسی کنید و برای انتخاب آگاهانه مشخصات هر محصول را بخوانید."],["/earrings","خرید گوشواره نقره ۹۲۵ | ملکا","مجموعه گوشواره‌های نقره ملکا؛ بررسی مدل‌ها، طراحی‌ها و مشخصات پیش از انتخاب و خرید."],["/rings","خرید انگشتر نقره | ملکا","مدل‌های انگشتر نقره ملکا را ببینید و برای انتخاب سایز مناسب از راهنمای سایز انگشتر استفاده کنید."],["/bracelets","خرید دستبند و پابند نقره | ملکا","انواع دستبند و پابند نقره را در مجموعه ملکا بررسی کنید؛ از مدل‌های ظریف تا طراحی‌های روزمره."],["/bridal-sets","سرویس و نیم‌ست نقره | ملکا","مجموعه سرویس‌ها و نیم‌ست‌های نقره ملکا برای هدیه و مناسبت‌های ویژه."],["/about","درباره ملکا | فروشگاه زیورآلات نقره","با داستان، ارزش‌ها و حوزه فعالیت ملکا در زمینه زیورآلات نقره ۹۲۵، ساچمه و شمش نقره آشنا شوید."],["/contact","تماس با ملکا | پشتیبانی و مشاوره خرید نقره","راه‌های ارتباط با ملکا برای دریافت راهنمایی درباره محصولات نقره، سفارش‌ها و پشتیبانی مشتریان."],["/faqs","پرسش‌های متداول خرید نقره | ملکا","پاسخ پرسش‌های متداول درباره انتخاب محصولات، سفارش، ارسال، بازگشت کالا و نگهداری زیورآلات نقره."],["/shipping","شرایط ارسال سفارش‌ها | ملکا","اطلاعات و شرایط ارسال سفارش‌های فروشگاه ملکا را پیش از ثبت خرید مطالعه کنید."],["/returns","شرایط بازگشت و تعویض کالا | ملکا","شرایط بازگشت و تعویض سفارش‌ها در فروشگاه ملکا را پیش از خرید بررسی کنید."],["/size-guide","راهنمای سایز انگشتر | ملکا","راهنمای انتخاب و اندازه‌گیری سایز انگشتر برای خرید آگاهانه زیورآلات نقره."],["/care-guide","راهنمای نگهداری زیورآلات نقره | ملکا","روش‌های اصولی تمیزکردن، نگهداری و افزایش دوام زیورآلات نقره را در راهنمای ملکا بخوانید."],["/hampers","پیشنهادهای هدیه | ملکا","پیشنهادهای ملکا برای انتخاب هدیه و محصولات مناسب مناسبت‌های مختلف."],["/careers","فرصت‌های همکاری با ملکا","اطلاعات همکاری و فرصت‌های شغلی در مجموعه ملکا."],["/press","رسانه و اخبار ملکا","اطلاعات رسانه‌ای و مطالب منتشرشده درباره برند ملکا."]];
const privatePages = [
  ['/login', 'ورود به حساب کاربری | ملکا'],
  ['/signup', 'ایجاد حساب کاربری | ملکا'],
  ['/cart', 'سبد خرید | ملکا'],
  ['/checkout', 'تکمیل سفارش | ملکا'],
  ['/profile', 'حساب کاربری | ملکا'],
  ['/orders', 'سفارش‌های من | ملکا'],
  ['/wishlist', 'علاقه‌مندی‌ها | ملکا'],
  ['/admin', 'مدیریت فروشگاه | ملکا']
];

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function setMeta(html, attribute, key, value) {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  const existing = tags.find((tag) =>
    tag.includes(attribute + '="' + key + '"') ||
    tag.includes(attribute + "='" + key + "'")
  );
  const tag = '<meta ' + attribute + '="' + key + '" content="' + escapeHtml(value) + '" />';
  if (existing) return html.replace(existing, tag);
  return html.replace('</head>', '  ' + tag + '\n</head>');
}

function setCanonical(html, url) {
  const tags = html.match(/<link\b[^>]*>/gi) || [];
  const existing = tags.find((tag) => /rel=["']canonical["']/i.test(tag));
  const tag = '<link rel="canonical" href="' + escapeHtml(url) + '" />';
  if (existing) return html.replace(existing, tag);
  return html.replace('</head>', '  ' + tag + '\n</head>');
}

function setTitle(html, title) {
  return html.replace(/<title>[\s\S]*?<\/title>/i, '<title>' + escapeHtml(title) + '</title>');
}

async function writeRoute(route, title, description, indexable) {
  const canonical = SITE_ORIGIN + route;
  let html = template;
  html = setTitle(html, title);
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'name', 'robots', indexable
    ? 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'
    : 'noindex,follow');
  html = setMeta(html, 'name', 'googlebot', indexable ? 'index,follow,max-image-preview:large' : 'noindex,follow');
  html = setMeta(html, 'property', 'og:title', title);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'property', 'og:url', canonical);
  html = setMeta(html, 'property', 'og:type', 'website');
  html = setMeta(html, 'property', 'og:locale', 'fa_IR');
  html = setMeta(html, 'property', 'og:site_name', 'ملکا');
  html = setMeta(html, 'name', 'twitter:card', 'summary');
  html = setMeta(html, 'name', 'twitter:title', title);
  html = setMeta(html, 'name', 'twitter:description', description);
  html = setCanonical(html, canonical);
  html = html.replace(/((?:src|href)=["'])\.\/assets\//g, '$1/assets/');
  const target = route === '/'
    ? path.join(DIST, 'index.html')
    : path.join(DIST, route.slice(1), 'index.html');
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html, 'utf8');
}

for (const page of publicPages) {
  await writeRoute(page[0], page[1], page[2], true);
}
for (const page of privatePages) {
  await writeRoute(page[0], page[1], 'این صفحه برای مدیریت حساب یا سفارش شماست و در نتایج جست‌وجو نمایش داده نمی‌شود.', false);
}

const productIds = [...productSource.matchAll(/\bid:\s*['"]([^'"]+)['"]/g)].map((match) => match[1]);
for (const id of new Set(productIds)) {
  await writeRoute(
    '/product/' + encodeURIComponent(id),
    'مشخصات محصول | ملکا',
    'مشخصات محصول در فروشگاه ملکا؛ اطلاعات نهایی محصول پس از تأیید کاتالوگ منتشر می‌شود.',
    false
  );
}

let notFound = setTitle(template, 'صفحه پیدا نشد | ملکا');
notFound = setMeta(notFound, 'name', 'description', 'صفحه موردنظر در وب‌سایت ملکا پیدا نشد.');
notFound = setMeta(notFound, 'name', 'robots', 'noindex,follow');
notFound = setMeta(notFound, 'name', 'googlebot', 'noindex,follow');
notFound = setCanonical(notFound, SITE_ORIGIN + '/404');
notFound = notFound.replace(/((?:src|href)=["'])\.\/assets\//g, '$1/assets/');
await writeFile(path.join(DIST, '404.html'), notFound, 'utf8');

console.log('SEO HTML generated: ' + publicPages.length + ' public pages, ' +
  privatePages.length + ' private pages, and ' + new Set(productIds).size +
  ' noindex product pages.');
