import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import '../styles/about.css';
import Picture from '../components/Picture';
import { ArrowRightIcon } from '../components/BetaIcons';
import { useBetaUi } from '../context/BetaUiContext';
import {
  FARM_INFO,
  FARM_STATS,
  HERITAGE_TIMELINE,
  STEWARDSHIP_PILLARS,
} from '../data/farmData';

export default function About() {
  const { isBeta } = useBetaUi();

  return (
    <>
      <Helmet>
        <title>About Us | Coatesville Farm</title>
        <meta
          name="description"
          content="Learn about Coatesville Farm in Beaverdam, Virginia—our western Hanover County heritage along Old Ridge Road, sustainable Piedmont crop rotation, and community roots."
        />
        <link rel="canonical" href="https://coatesvillefarm.com/about" />
      </Helmet>
      {isBeta ? <BetaAbout /> : <ClassicAbout />}
    </>
  );
}

function BetaAbout() {
  return (
    <div>
      {/* Editorial Hero */}
      <section className="beta-page-hero">
        <div className="beta-container beta-page-hero-grid">
          <div>
            <span className="beta-eyebrow">About Us · Coatesville, Virginia</span>
            <h1 className="beta-page-title">About Us</h1>
            <p className="beta-page-lead">
              Coatesville Farm is a family-run farm nestled along historic Old Ridge Road in
              Beaverdam, Virginia—working the rolling fields of western Hanover County with
              multi-crop rotation, watershed care, and deep respect for the land.
            </p>
          </div>

          <aside className="beta-about-dossier" aria-label="Farm profile">
            <div className="beta-dossier-row">
              <span className="beta-dossier-key">Community</span>
              <span className="beta-dossier-val">{FARM_INFO.community} · Beaverdam</span>
            </div>
            <div className="beta-dossier-row">
              <span className="beta-dossier-key">Corridor</span>
              <span className="beta-dossier-val">Old Ridge Rd (SR 738) &amp; SR 671</span>
            </div>
            <div className="beta-dossier-row">
              <span className="beta-dossier-key">Terrain</span>
              <span className="beta-dossier-val">{FARM_INFO.region}</span>
            </div>
            <div className="beta-dossier-row">
              <span className="beta-dossier-key">Watershed</span>
              <span className="beta-dossier-val">Little River · Pamunkey · Bay</span>
            </div>
            <div className="beta-dossier-row">
              <span className="beta-dossier-key">Operation</span>
              <span className="beta-dossier-val">{FARM_INFO.legalName}</span>
            </div>
          </aside>
        </div>
      </section>

      {/* Featured Photography & Narrative */}
      <section className="beta-section">
        <div className="beta-container">
          <div className="beta-photo-frame" style={{ marginBottom: '3.5rem' }}>
            <Picture
              src="/assets/img/silo-rainbow.png"
              alt="Coatesville Farm barn and silo under a rainbow"
              loading="lazy"
            />
            <div className="beta-photo-caption">
              <strong>{FARM_INFO.fullAddress} · {FARM_INFO.coordinates}</strong>
              <span>Our twin grain silos and barns framed by an arching Virginia Piedmont rainbow.</span>
            </div>
          </div>

          <div className="beta-about-editorial">
            <article className="beta-about-prose">
              <span className="beta-eyebrow">Our Story &amp; Place</span>
              <h3 style={{ marginTop: '0.6rem' }}>Where Western Hanover Meets the Piedmont</h3>
              <p>
                Tucked into the historic unincorporated crossroads of <strong>Coatesville</strong> in
                northwestern Hanover County—just where Old Ridge Road (State Route 738) meets the
                rural expanse near Coatesville Road (State Route 671)—Coatesville Farm sits in a
                part of Virginia shaped by centuries of working agriculture.
              </p>
              <p>
                While eastern Hanover County is well known for its sandy Coastal Plain truck-farming
                soils, western Hanover and Beaverdam rise into the rolling terrain of the{' '}
                <strong>Virginia Piedmont</strong>. Here, larger working fields and meadows have
                anchored regional grain, hay, and livestock production since the early 19th century.
              </p>
            </article>

            <article className="beta-about-prose">
              <span className="beta-eyebrow">Soil, Water &amp; Harvest</span>
              <h3 style={{ marginTop: '0.6rem' }}>Farming for the Next Generation</h3>
              <p>
                Local streams around Beaverdam and Coatesville feed the <strong>Little River</strong>{' '}
                and <strong>North Anna</strong> corridors before converging into the Pamunkey River,
                the York River, and ultimately the <strong>Chesapeake Bay</strong>. That watershed
                connection guides every planting decision we make.
              </p>
              <p>
                Across our fields, we practice a five-crop rotation of soybeans, corn, winter wheat,
                barley, and mixed grass hay. Legumes replenish soil nitrogen naturally, winter small
                grains hold rolling Piedmont earth through seasonal rains, and our on-farm grain
                storage and transport through <strong>Coatesville Farm LLC</strong> deliver dependable
                grain, feed, and hay directly to neighboring farms and livestock operations.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Historical Timeline */}
      <section className="beta-section beta-timeline-wrap">
        <div className="beta-container">
          <div className="beta-section-header">
            <span className="beta-eyebrow" style={{ color: 'var(--beta-gold-light)' }}>
              Western Hanover County Archive
            </span>
            <h2 className="beta-section-title">A Landscape Shaped by History</h2>
            <p className="beta-section-lead">
              From colonial landholdings and 19th-century grain transitions to the historic
              railroad depot at Beaverdam, Coatesville sits at the crossroads of Virginia&rsquo;s
              agrarian story.
            </p>
          </div>

          <div className="beta-timeline">
            {HERITAGE_TIMELINE.map((item) => (
              <article key={item.era} className="beta-timeline-card">
                <span className="beta-timeline-era">{item.era}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <span className="beta-timeline-landmark">{item.landmark}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stewardship Principles */}
      <section className="beta-section">
        <div className="beta-container">
          <div className="beta-section-header">
            <span className="beta-eyebrow">How We Farm</span>
            <h2 className="beta-section-title">Four Pillars of Stewardship</h2>
            <p className="beta-section-lead">
              Sustainable agriculture isn&rsquo;t a trend on Old Ridge Road—it is the practical
              craft of leaving every acre healthier than we found it.
            </p>
          </div>

          <div className="beta-pillars-grid">
            {STEWARDSHIP_PILLARS.map((pillar) => (
              <article key={pillar.id} className="beta-pillar-card">
                <span className="beta-pillar-num" aria-hidden="true">{pillar.number}</span>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="beta-section-tight" style={{ paddingBottom: '5.5rem' }}>
        <div className="beta-container">
          <div className="beta-cta-band">
            <div className="beta-cta-inner">
              <div>
                <span className="beta-eyebrow" style={{ color: 'var(--beta-gold-light)' }}>
                  Connect With Coatesville Farm
                </span>
                <h2>Have Questions About Our Farm or Crops?</h2>
                <p>
                  Whether you are looking for mixed grass hay, regional grain, or simply want to
                  connect with a neighbor in Beaverdam, we&rsquo;d love to hear from you.
                </p>
              </div>
              <div className="beta-hero-actions">
                <Link to="/contact" className="beta-btn beta-btn-gold">
                  Get in Touch
                  <ArrowRightIcon size={16} />
                </Link>
                <Link to="/crops" className="beta-btn beta-btn-ghost">
                  See Our Crops
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ClassicAbout() {
  return (
    <div className="page about-page">
      <h2 className="page-title">About Us</h2>

      <Picture
        src="/assets/img/silo-rainbow.png"
        alt="Coatesville Farm barn and silo under a rainbow"
        className="about-hero-image"
        loading="lazy"
      />

      <div className="about-heritage-grid" aria-label="Farm key facts">
        {FARM_STATS.map((stat) => (
          <div key={stat.label} className="about-heritage-fact">
            <span className="about-heritage-fact-label">{stat.label}</span>
            <span className="about-heritage-fact-value">{stat.value}</span>
          </div>
        ))}
      </div>

      <section className="about-section">
        <h3 className="about-heading">Our Story</h3>
        <p>
          Coatesville Farm is a family-run farm nestled along historic Old Ridge Road in the heart
          of Beaverdam, Virginia. Situated in the rural unincorporated community of Coatesville in
          northwestern Hanover County, our family has worked this rolling Virginia Piedmont land
          with a simple belief: good farming starts with taking care of the soil.
        </p>
      </section>

      <section className="about-section">
        <h3 className="about-heading">Coatesville &amp; Western Hanover Heritage</h3>
        <p>
          Western Hanover County carries centuries of working agricultural history. While eastern
          Hanover became famous for its sandy truck-farming soils, the rolling hills around
          Coatesville Road (SR 671) and Old Ridge Road (SR 738) transitioned in the early 1800s
          from colonial tobacco toward diversified grain, hay, and livestock farming. Nearby stand
          historic landmarks such as <em>Springfield</em> (c.&nbsp;1820, listed on the National
          Register of Historic Places just along Old Ridge Road), Patrick Henry&rsquo;s{' '}
          <em>Scotchtown</em>, conserved working tracts like <em>Hickory Bottom</em>, and the
          historic Beaverdam Depot on the former Virginia Central Railroad that once carried
          western Hanover&rsquo;s grain and timber to Richmond.
        </p>
      </section>

      <section className="about-section">
        <h3 className="about-heading">How We Farm &amp; Watershed Stewardship</h3>
        <p>
          Sustainable agriculture isn&rsquo;t just a label for us &mdash; it&rsquo;s how we&rsquo;ve
          always done things. We practice a five-crop rotation between soybeans, corn, winter wheat,
          hay, and barley to keep our soil healthy and productive year after year. Our soybeans fix
          nitrogen naturally, reducing the need for synthetic fertilizers, while winter wheat and
          barley keep the ground covered through winter rains &mdash; protecting the Little River
          and Pamunkey tributaries that flow toward the York River and the Chesapeake Bay.
        </p>
      </section>

      <section className="about-section">
        <h3 className="about-heading">Rooted in Community</h3>
        <p>
          We believe a farm is only as strong as the community around it. Operating with on-farm
          grain storage and private agricultural transport through Coatesville Farm LLC, we supply
          grain to regional livestock operations, harvest mixed grass hay for neighboring farms,
          and work to keep western Hanover&rsquo;s rural landscape thriving for the next generation.
        </p>
      </section>

      <div className="about-cta">
        <p>
          Have questions about our farm or what we grow?
          We&rsquo;d love to hear from you.
        </p>
        <Link to="/contact" className="cta-button">Get in Touch</Link>
      </div>
    </div>
  );
}
