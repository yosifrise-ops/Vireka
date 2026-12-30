type CategoryHeroProps = {
  image: string;
  title: string;
  description: string;
  position?: string;
  fullBleed?: boolean;
};

const CategoryHero = ({ image, title, description, position = 'center top', fullBleed = true }: CategoryHeroProps) => (
  <section
    className={`maleka-category-hero maleka-category-hero--page relative isolate flex items-center justify-center overflow-hidden ${fullBleed ? 'maleka-category-hero-fullbleed' : ''}`}
    aria-label={title}
  >
    <div
      className="maleka-category-hero-media absolute inset-0"
      style={{ backgroundImage: `url("${image}")`, backgroundPosition: position, transformOrigin: 'top center' }}
      aria-hidden="true"
    />
    <div className="maleka-category-hero-overlay absolute inset-0" aria-hidden="true" />
    <div className="maleka-category-hero-copy relative z-10 mx-auto w-full max-w-5xl px-5 py-20 text-center sm:px-8">
      <span className="maleka-category-eyebrow">مجموعه منتخب ملکا</span>
      <h1 className="mb-4 text-4xl font-bold leading-tight text-white sm:text-5xl md:text-7xl">{title}</h1>
      <p className="mx-auto max-w-2xl text-base leading-8 text-white/85 sm:text-lg md:text-2xl">{description}</p>
      <span className="maleka-category-hero-rule" aria-hidden="true" />
    </div>
  </section>
);

export default CategoryHero;
