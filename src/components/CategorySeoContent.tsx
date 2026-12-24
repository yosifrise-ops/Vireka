import { Link } from 'react-router-dom';
import content from '@/data/category-content.json';

type CategorySeoContentProps = { category: keyof typeof content };

const CategorySeoContent = ({ category }: CategorySeoContentProps) => {
  const item = content[category];
  return (
    <section className="section-padding mx-auto max-w-6xl py-10 sm:py-14" aria-labelledby={'seo-' + category + '-heading'}>
      <div className="rounded-2xl border border-[#aebbc6]/15 bg-gradient-to-br from-white/[0.045] to-transparent p-5 sm:p-8 lg:p-10">
        <p className="text-xs sm:text-sm text-[#c5d0d9]/75 mb-3">راهنمای انتخاب · مجله ملکا</p>
        <h2 id={'seo-' + category + '-heading'} className="text-2xl sm:text-3xl font-bold text-white mb-5">{item.heading}</h2>
        <p className="text-white/70 leading-9 max-w-4xl">{item.intro}</p>
        <div className="grid gap-7 md:grid-cols-2 mt-8">
          {item.sections.map((section) => (
            <section key={section.title}><h3 className="text-lg font-semibold text-[#dce4ea] mb-2">{section.title}</h3><p className="text-sm sm:text-base text-white/60 leading-8">{section.text}</p></section>
          ))}
        </div>
        <div className="mt-9 border-t border-white/10 pt-7"><h3 className="text-xl font-semibold text-white mb-5">پرسش‌های متداول</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {item.faqs.map((faq) => <details key={faq.question} className="group rounded-xl border border-white/10 bg-black/15 p-4">
              <summary className="cursor-pointer list-none text-sm font-semibold text-[#dce4ea]"><span className="inline-flex items-center gap-2"><span className="text-[#c5d0d9]">+</span>{faq.question}</span></summary>
              <p className="pt-3 text-sm text-white/60 leading-8">{faq.answer}</p>
            </details>)}
          </div>
        </div>
        <nav className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm" aria-label="صفحات مرتبط">
          {item.related.map((related) => <Link key={related.path} to={related.path} className="text-[#c5d0d9] hover:text-white underline underline-offset-4 transition-colors">{related.label}</Link>)}
        </nav>
      </div>
    </section>
  );
};
export default CategorySeoContent;
