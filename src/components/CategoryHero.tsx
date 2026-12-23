type CategoryHeroProps = {
  image: string;
  title: string;
  description: string;
  position?: string;
  fullBleed?: boolean;
};

const CategoryHero = ({ image, title, description, position = 'center', fullBleed = false }: CategoryHeroProps) => (
  <section
    className={`maleka-category-hero relative isolate flex min-h-[360px] h-[52svh] max-h-[620px] items-center justify-center overflow-hidden ${fullBleed ? 'maleka-category-hero-fullbleed' : ''}`}
    style={{ backgroundImage: `url("${image}")`, backgroundPosition: position }}
    aria-label={title}
  >
    <div className="maleka-category-hero-overlay absolute inset-0" aria-hidden="true" />
    <div className="relative z-10 mx-auto w-full max-w-4xl px-5 py-16 text-center sm:px-8">
      <h1 className="mb-4 text-4xl font-bold leading-tight text-white sm:text-5xl md:text-7xl">{title}</h1>
      <p className="mx-auto max-w-2xl text-base leading-8 text-white/85 sm:text-lg md:text-2xl">{description}</p>
    </div>
  </section>
);

export default CategoryHero;
