import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock3 } from 'lucide-react';
import rawArticles from '@/data/journal.json';

type JournalSection = { heading: string; paragraphs?: string[]; faqs?: { question: string; answer: string }[] };
type JournalArticle = {
  slug: string; title: string; description: string; category: string;
  publishedAt: string; updatedAt: string; readTime: number; image: string;
  intro: string; sections: JournalSection[];
  sources: { label: string; url: string }[];
  related: { label: string; path: string }[];
};
const articles = rawArticles as JournalArticle[];
const formatPublishedDate = (date: string) => new Intl.DateTimeFormat('fa-IR', { dateStyle: 'long' }).format(new Date(date + 'T12:00:00'));

const Magazine = () => {
  const { slug } = useParams<{ slug?: string }>();
  const article = slug ? articles.find((item) => item.slug === slug) : undefined;
  if (slug && !article) return <Navigate to="/magazine" replace />;

  if (!article) {
    return (
      <main className="min-h-screen bg-[#080c10] pt-28 pb-20" dir="rtl">
        <header className="section-padding mx-auto max-w-6xl text-center mb-12">
          <span className="text-sm text-[#c5d0d9]">دانش و راهنمای انتخاب</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-5">مجله نقره <span className="gold-gradient">ملکا</span></h1>
          <p className="text-white/65 leading-9 max-w-3xl mx-auto">
            راهنماهای کاربردی برای شناخت عیار نقره، انتخاب زیورآلات، اندازه‌گیری سایز انگشتر و نگهداری درست از قطعات نقره؛ با تکیه بر منابع تخصصی و نکات قابل استفاده هنگام خرید.
          </p>
        </header>
        <section className="section-padding mx-auto max-w-6xl grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((item) => (
            <article key={item.slug} className="luxury-card overflow-hidden group">
              <Link to={'/magazine/' + item.slug} className="block">
                <div className="aspect-[16/10] overflow-hidden bg-white/5">
                  <img src={item.image} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-3 text-xs text-[#c5d0d9]/75 mb-3"><span>{item.category}</span><span>•</span><span>{item.readTime} دقیقه مطالعه</span></div>
                  <h2 className="text-xl font-semibold text-white leading-9 mb-3 group-hover:text-[#dce4ea]">{item.title}</h2>
                  <p className="text-sm text-white/60 leading-8">{item.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm text-[#c5d0d9]">مطالعه راهنما <ArrowLeft className="w-4 h-4" /></span>
                </div>
              </Link>
            </article>
          ))}
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#080c10] pt-28 pb-20" dir="rtl">
      <article className="mx-auto max-w-4xl px-5 sm:px-8">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-white/45 mb-8" aria-label="مسیر صفحه">
          <Link to="/" className="hover:text-white">خانه</Link><span>/</span>
          <Link to="/magazine" className="hover:text-white">مجله نقره ملکا</Link><span>/</span>
          <span className="text-[#c5d0d9]">{article.title}</span>
        </nav>
        <header className="mb-9">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#c5d0d9]/75 mb-4">
            <span>{article.category}</span>
            <span className="inline-flex items-center gap-1"><Clock3 className="w-4 h-4" /> {article.readTime} دقیقه مطالعه</span>
            <time dateTime={article.publishedAt}>{formatPublishedDate(article.publishedAt)}</time>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl leading-[1.7] font-bold text-white mb-5">{article.title}</h1>
          <p className="text-lg leading-10 text-white/70">{article.intro}</p>
        </header>
        <figure className="rounded-2xl overflow-hidden border border-white/10 mb-10">
          <img src={article.image} alt="" loading="eager" fetchPriority="high" decoding="async" className="w-full max-h-[440px] object-cover" />
        </figure>
        <div className="space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-semibold text-[#dce4ea] mb-4">{section.heading}</h2>
              {section.paragraphs?.map((paragraph, index) => <p key={index} className="text-white/70 leading-9 mb-4">{paragraph}</p>)}
              {section.faqs && <div className="grid gap-4 mt-5">{section.faqs.map((faq) => (
                <div key={faq.question} className="rounded-xl border border-white/10 p-4">
                  <h3 className="font-semibold text-white mb-2">{faq.question}</h3>
                  <p className="text-sm text-white/65 leading-8">{faq.answer}</p>
                </div>
              ))}</div>}
            </section>
          ))}
        </div>
        <section className="mt-12 border-t border-white/10 pt-8">
          <h2 className="text-xl font-semibold text-white mb-4">منابع و مطالعه بیشتر</h2>
          <ul className="space-y-3">{article.sources.map((source) => (
            <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-sm text-[#c5d0d9] underline underline-offset-4 hover:text-white">{source.label}</a></li>
          ))}</ul>
        </section>
        <nav className="mt-10 flex flex-wrap gap-4" aria-label="صفحات مرتبط">
          {article.related.map((related) => <Link key={related.path} to={related.path} className="text-sm text-[#c5d0d9] underline underline-offset-4 hover:text-white">{related.label}</Link>)}
        </nav>
        <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
          <Link to="/magazine" className="text-sm text-white/65 hover:text-white inline-flex items-center gap-2"><BookOpen className="w-4 h-4" /> بازگشت به مجله</Link>
          <Link to="/collections" className="text-sm text-[#c5d0d9] hover:text-white">مشاهده محصولات ←</Link>
        </div>
      </article>
    </main>
  );
};
export default Magazine;
