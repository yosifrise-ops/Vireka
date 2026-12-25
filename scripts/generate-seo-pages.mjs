import { readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT=process.cwd();
const DIST=path.join(ROOT,'dist');
const SITE_ORIGIN='https://malekasilver.pages.dev';
const template=await readFile(path.join(DIST,'index.html'),'utf8');
const productSource=await readFile(path.join(ROOT,'src/data/products.ts'),'utf8');
const categories=JSON.parse(await readFile(path.join(ROOT,'src/data/category-content.json'),'utf8'));
const articles=JSON.parse(await readFile(path.join(ROOT,'src/data/journal.json'),'utf8'));

const publicPages=[
["/","نقره ملکا | فروشگاه اینترنتی زیورآلات نقره ۹۲۵","نقره ملکا؛ فروشگاه اینترنتی زیورآلات نقره ۹۲۵، گردنبند، انگشتر، دستبند و گوشواره. با ملکا مدل‌های خاص نقره را بشناسید و انتخاب کنید."],
["/collections","فروشگاه نقره ملکا | زیورآلات نقره ۹۲۵","مجموعه محصولات نقره ملکا را بررسی کنید؛ از انگشتر و گردنبند تا دستبند، گوشواره و سرویس‌های نقره."],
["/necklaces","خرید گردنبند نقره ۹۲۵ | ملکا","مدل‌های گردنبند و زنجیر نقره را در فروشگاه ملکا بررسی کنید و برای انتخاب آگاهانه مشخصات هر محصول را بخوانید."],
["/earrings","خرید گوشواره نقره ۹۲۵ | ملکا","مجموعه گوشواره‌های نقره ملکا؛ بررسی مدل‌ها، طراحی‌ها و مشخصات پیش از انتخاب و خرید."],
["/rings","خرید انگشتر نقره | ملکا","مدل‌های انگشتر نقره ملکا را ببینید و برای انتخاب سایز مناسب از راهنمای سایز انگشتر استفاده کنید."],
["/bracelets","خرید دستبند و پابند نقره | ملکا","انواع دستبند و پابند نقره را در مجموعه ملکا بررسی کنید؛ از مدل‌های ظریف تا طراحی‌های روزمره."],
["/bridal-sets","سرویس و نیم‌ست نقره | ملکا","مجموعه سرویس‌ها و نیم‌ست‌های نقره ملکا برای هدیه و مناسبت‌های ویژه."],
["/about","درباره ملکا | فروشگاه زیورآلات نقره","با داستان، ارزش‌ها و حوزه فعالیت ملکا در زمینه زیورآلات نقره ۹۲۵، ساچمه و شمش نقره آشنا شوید."],
["/contact","تماس با ملکا | پشتیبانی و مشاوره خرید نقره","راه‌های ارتباط با ملکا برای دریافت راهنمایی درباره محصولات نقره، سفارش‌ها و پشتیبانی مشتریان."],
["/faqs","پرسش‌های متداول خرید نقره | ملکا","پاسخ پرسش‌های متداول درباره انتخاب محصولات، سفارش، ارسال، بازگشت کالا و نگهداری زیورآلات نقره."],
["/shipping","شرایط ارسال سفارش‌ها | ملکا","اطلاعات و شرایط ارسال سفارش‌های فروشگاه ملکا را پیش از ثبت خرید مطالعه کنید."],
["/returns","شرایط بازگشت و تعویض کالا | ملکا","شرایط بازگشت و تعویض سفارش‌ها در فروشگاه ملکا را پیش از خرید بررسی کنید."],
["/size-guide","راهنمای سایز انگشتر | ملکا","راهنمای انتخاب و اندازه‌گیری سایز انگشتر برای خرید آگاهانه زیورآلات نقره."],
["/care-guide","راهنمای نگهداری زیورآلات نقره | ملکا","روش‌های اصولی تمیزکردن، نگهداری و افزایش دوام زیورآلات نقره را در راهنمای ملکا بخوانید."],
["/hampers","پیشنهادهای هدیه | ملکا","پیشنهادهای ملکا برای انتخاب هدیه و محصولات مناسب مناسبت‌های مختلف."],
["/careers","فرصت‌های همکاری با ملکا","اطلاعات همکاری و فرصت‌های شغلی در مجموعه ملکا."],
["/press","رسانه و اخبار ملکا","اطلاعات رسانه‌ای و مطالب منتشرشده درباره برند ملکا."],
["/magazine","مجله نقره ملکا | راهنمای خرید و نگهداری زیورآلات","راهنماهای کاربردی ملکا درباره عیار نقره، انتخاب زیورآلات، سایز انگشتر و نگهداری از نقره."]
];
const privatePages=[['/login','ورود به حساب کاربری | ملکا'],['/signup','ایجاد حساب کاربری | ملکا'],['/cart','سبد خرید | ملکا'],['/checkout','تکمیل سفارش | ملکا'],['/profile','حساب کاربری | ملکا'],['/orders','سفارش‌های من | ملکا'],['/wishlist','علاقه‌مندی‌ها | ملکا'],['/admin','مدیریت فروشگاه | ملکا']];

function esc(v){return String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');}
function link(label,route){return '<a href="'+esc(route)+'" class="text-[#c5d0d9] underline underline-offset-4">'+esc(label)+'</a>';}
function setMeta(html,attribute,key,value){
 const tags=html.match(/<meta\b[^>]*>/gi)||[];
 const old=tags.find(t=>t.includes(attribute+'="'+key+'"')||t.includes(attribute+"='"+key+"'"));
 const tag='<meta '+attribute+'="'+key+'" content="'+esc(value)+'" />';
 return old?html.replace(old,tag):html.replace('</head>','  '+tag+'\n</head>');
}
function setCanonical(html,url){
 const tags=html.match(/<link\b[^>]*>/gi)||[];
 const old=tags.find(t=>/rel=["']canonical["']/i.test(t));
 const tag='<link rel="canonical" href="'+esc(url)+'" />';
 return old?html.replace(old,tag):html.replace('</head>','  '+tag+'\n</head>');
}
function setTitle(html,title){return html.replace(/<title>[\s\S]*?<\/title>/i,'<title>'+esc(title)+'</title>');}
function setJsonLd(html,data){
 const json=JSON.stringify(data).replaceAll('<','\\u003c');
 const tag='<script id="maleka-page-jsonld" type="application/ld+json">'+json+'</script>';
 const pattern=/<script id="maleka-page-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/i;
 return pattern.test(html)?html.replace(pattern,tag):html.replace('</head>','  '+tag+'\n</head>');
}
function breadcrumb(items){
 return {'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':items.map((it,i)=>({'@type':'ListItem',position:i+1,name:it.name,item:SITE_ORIGIN+it.path}))};
}
function categoryBody(item){
 return '<main class="mx-auto max-w-5xl px-5 py-12 sm:px-8" dir="rtl"><h1 class="text-3xl font-bold text-white mb-5">'+esc(item.heading)+'</h1><p class="text-white/75 leading-9 mb-8">'+esc(item.intro)+'</p>'+
 item.sections.map(s=>'<section class="mb-7"><h2 class="text-xl font-semibold text-[#dce4ea] mb-3">'+esc(s.title)+'</h2><p class="text-white/70 leading-9">'+esc(s.text)+'</p></section>').join('')+
 '<section class="mt-10"><h2 class="text-2xl font-bold text-white mb-5">پرسش‌های متداول</h2>'+item.faqs.map(f=>'<div class="mb-5"><h3 class="font-semibold text-[#dce4ea] mb-2">'+esc(f.question)+'</h3><p class="text-white/70 leading-8">'+esc(f.answer)+'</p></div>').join('')+'</section><nav class="mt-8 flex flex-wrap gap-4" aria-label="صفحات مرتبط">'+item.related.map(r=>link(r.label,r.path)).join('')+'</nav></main>';
}
function articleBody(article){
 return '<main class="maleka-magazine mx-auto max-w-4xl px-5 py-12 sm:px-8" dir="rtl"><nav class="text-sm text-white/55 mb-6">'+link('خانه','/')+' / '+link('مجله نقره ملکا','/magazine')+' / '+esc(article.title)+'</nav><article><p class="text-sm text-[#c5d0d9] mb-3">'+esc(article.category)+' · '+esc(article.readTime)+' دقیقه مطالعه</p><h1 class="text-3xl sm:text-4xl font-bold text-white leading-[1.7] mb-5">'+esc(article.title)+'</h1><p class="text-lg text-white/80 leading-9 mb-8">'+esc(article.intro)+'</p>'+
 article.sections.map(s=>'<section class="mb-9"><h2 class="text-2xl font-semibold text-[#dce4ea] mb-4">'+esc(s.heading)+'</h2>'+(s.paragraphs||[]).map(p=>'<p class="text-white/75 leading-9 mb-4">'+esc(p)+'</p>').join('')+(s.faqs||[]).map(f=>'<div class="mb-4"><h3 class="text-lg font-semibold text-[#dce4ea] mb-2">'+esc(f.question)+'</h3><p class="text-white/70 leading-8">'+esc(f.answer)+'</p></div>').join('')+'</section>').join('')+(article.images||[]).map(src=>'<figure class="magazine-gallery-image mb-5"><img src="'+esc(src)+'" alt="'+esc(article.title)+'" loading="lazy" style="width:100%;height:auto;object-fit:cover" /></figure>').join('')+
 '<section class="border-t border-white/10 pt-7 mt-10"><h2 class="text-xl font-semibold text-white mb-4">منابع و مطالعه بیشتر</h2><ul class="list-disc pr-6 space-y-3">'+article.sources.map(s=>'<li><a href="'+esc(s.url)+'" rel="noopener noreferrer" target="_blank" class="text-[#c5d0d9] underline underline-offset-4">'+esc(s.label)+'</a></li>').join('')+'</ul></section><nav class="mt-9 flex flex-wrap gap-4" aria-label="ادامه مطالعه">'+article.related.map(r=>link(r.label,r.path)).join('')+'</nav></article></main>';
}
function magazineBody(items){
 return '<main class="mx-auto max-w-6xl px-5 py-12 sm:px-8" dir="rtl"><h1 class="text-3xl sm:text-4xl font-bold text-white mb-5">مجله نقره ملکا</h1><p class="text-white/75 leading-9 mb-9">راهنماهای کاربردی برای شناخت عیار نقره، انتخاب زیورآلات، اندازه‌گیری سایز انگشتر و نگهداری درست از قطعات نقره.</p><div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">'+
 items.map(a=>'<article class="rounded-xl border border-white/10 p-5"><p class="text-sm text-[#c5d0d9] mb-3">'+esc(a.category)+' · '+esc(a.readTime)+' دقیقه مطالعه</p><h2 class="text-xl text-white font-semibold leading-8 mb-3">'+link(a.title,'/magazine/'+a.slug)+'</h2><p class="text-white/65 leading-8">'+esc(a.description)+'</p><p class="mt-4">'+link('ادامه مطلب ←','/magazine/'+a.slug)+'</p></article>').join('')+'</div></main>';
}
async function writeRoute(route,title,description,indexable,options={}){
 const canonical=SITE_ORIGIN+route;
 let html=template;
 html=setTitle(html,title);
 html=setMeta(html,'name','description',description);
 html=setMeta(html,'name','robots',indexable?'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1':'noindex,follow');
 html=setMeta(html,'name','googlebot',indexable?'index,follow,max-image-preview:large':'noindex,follow');
 html=setMeta(html,'property','og:title',title);
 html=setMeta(html,'property','og:description',description);
 html=setMeta(html,'property','og:url',canonical);
 html=setMeta(html,'property','og:type',options.type||'website');
 html=setMeta(html,'property','og:locale','fa_IR');
 html=setMeta(html,'property','og:site_name','ملکا');
 html=setMeta(html,'name','twitter:card','summary');
 html=setMeta(html,'name','twitter:title',title);
 html=setMeta(html,'name','twitter:description',description);
 if(options.image)html=setMeta(html,'property','og:image',SITE_ORIGIN+options.image);
 html=setCanonical(html,canonical);
 if(options.jsonLd)html=setJsonLd(html,options.jsonLd);
 html=html.replace(/((?:src|href)=["'])\.\/assets\//g,'$1/assets/');
 if(options.body)html=html.replace('<div id="root"></div>','<div id="seo-content">'+options.body+'</div><div id="root"></div>');
 const target=route==='/'?path.join(DIST,'index.html'):path.join(DIST,route.slice(1),'index.html');
 await mkdir(path.dirname(target),{recursive:true});
 await writeFile(target,html,'utf8');
}
for(const page of publicPages){
 const route=page[0],title=page[1],description=page[2];
 const category=categories[route.slice(1)];
 let body=null,jsonLd=null;
 if(category){
  body=categoryBody(category);
  jsonLd={'@context':'https://schema.org','@graph':[{'@type':'CollectionPage',name:title,description,url:SITE_ORIGIN+route},breadcrumb([{name:'خانه',path:'/'},{name:category.label,path:route}])]};
 }else if(route==='/magazine'){
  body=magazineBody(articles);
  jsonLd={'@context':'https://schema.org','@graph':[{'@type':'Blog',name:'مجله نقره ملکا',url:SITE_ORIGIN+'/magazine',inLanguage:'fa-IR'},breadcrumb([{name:'خانه',path:'/'},{name:'مجله نقره ملکا',path:'/magazine'}])]};
 }
 await writeRoute(route,title,description,true,{body,jsonLd});
}
for(const article of articles){
 const route='/magazine/'+article.slug;
 const jsonLd={'@context':'https://schema.org','@graph':[
  {'@type':'Article',headline:article.title,description:article.description,datePublished:article.publishedAt,dateModified:article.updatedAt,image:[article.image,...(article.images||[])].map(src=>SITE_ORIGIN+src),mainEntityOfPage:{'@type':'WebPage','@id':SITE_ORIGIN+route},author:{'@type':'Organization',name:'ملکا'},publisher:{'@type':'Organization',name:'ملکا'}},
  breadcrumb([{name:'خانه',path:'/'},{name:'مجله نقره ملکا',path:'/magazine'},{name:article.title,path:route}])
 ]};
 await writeRoute(route,article.title+' | مجله نقره ملکا',article.description,true,{body:articleBody(article),jsonLd,image:article.image,type:'article'});
}
for(const page of privatePages)await writeRoute(page[0],page[1],'این صفحه برای مدیریت حساب یا سفارش شماست و در نتایج جست‌وجو نمایش داده نمی‌شود.',false);
const productIds=[...productSource.matchAll(/\bid:\s*['"]([^'"]+)['"]/g)].map(m=>m[1]);
for(const id of new Set(productIds))await writeRoute('/product/'+encodeURIComponent(id),'مشخصات محصول | ملکا','مشخصات محصول در فروشگاه ملکا؛ اطلاعات نهایی محصول پس از تأیید کاتالوگ منتشر می‌شود.',false);
const sitemapRoutes=[...publicPages.map(p=>p[0]),...articles.map(a=>'/magazine/'+a.slug)];
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+sitemapRoutes.map(route=>'  <url><loc>'+SITE_ORIGIN+(route==='/'?'/':route)+'</loc></url>').join('\n')+'\n</urlset>\n';
await writeFile(path.join(DIST,'sitemap.xml'),sitemap,'utf8');
console.log('SEO HTML generated: '+publicPages.length+' public routes, '+articles.length+' magazine articles, '+privatePages.length+' private routes, and '+new Set(productIds).size+' noindex product routes.');
