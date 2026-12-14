import Link from 'next/link';

function HomePageContent({
  classNames,
  brand = 'Dadgad',
  headline = 'Build the ultimate song bracket',
  supporting = 'Pick favorites round by round until one track is left standing.',
  ctaLabel = 'Search artists',
  ctaHref = '/search',
}) {
  return (
    <section className={`home-hero ${classNames || ''}`.trim()} aria-label="Dadgad home">
      <div className="home-hero__atmosphere" aria-hidden="true" />
      <div className="home-hero__content">
        <p className="home-hero__brand">{brand}</p>
        <h1 className="home-hero__headline">{headline}</h1>
        <p className="home-hero__supporting">{supporting}</p>
        <div className="home-hero__actions">
          <Link href={ctaHref} className="btn btn-primary btn-lg home-hero__cta">
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomePageContent;
