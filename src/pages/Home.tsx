import { useState, useEffect, useRef, useMemo, KeyboardEvent } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import '../styles/home.css';
import SeasonalLogo from '../components/SeasonalLogo';
import Picture from '../components/Picture';
import { ArrowRightIcon, CropIconSvg, SoundWaveIcon } from '../components/BetaIcons';
import { playAudio } from '../utils/audioUtils';
import { getSeason, isNightTime, type Season } from '../utils/logoUtils';
import { ANIMATION_TIMING, BIRD_FRAMES } from '../constants';
import { useBetaUi } from '../context/BetaUiContext';
import {
  CROPS_DATA,
  FARM_INFO,
  FARM_STATS,
  getInSeasonCrops,
  isCropInSeason,
  MONTHS_SHORT,
} from '../data/farmData';

interface GooseItem {
  src: string;
  className: string;
  alt: string;
  isGosling: boolean;
}

const GOOSE_ITEMS: GooseItem[] = [
  { src: '/assets/img/canada-goose-1.png', className: 'goose', alt: 'Goose - click to hear honk', isGosling: false },
  { src: '/assets/img/canada-goose-2.png', className: 'goose goose-2', alt: 'Goose - click to hear honk', isGosling: false },
  { src: '/assets/img/canada-goose-3.png', className: 'goose goose-3', alt: 'Gosling - click to hear chirp', isGosling: true },
];

const SEASONS: Season[] = ['spring', 'summer', 'autumn', 'winter'];

export default function Home() {
  const { isBeta } = useBetaUi();

  return (
    <>
      <Helmet>
        <title>Coatesville Farm | Fresh Produce in Beaverdam, VA</title>
        <meta
          name="description"
          content="Coatesville Farm is a family-run farm in Beaverdam, Virginia growing fresh produce with sustainable practices across generations."
        />
        <link rel="canonical" href="https://coatesvillefarm.com/" />
      </Helmet>
      {isBeta ? <BetaHome /> : <ClassicHome />}
    </>
  );
}

function BetaHome() {
  const [previewSeason, setPreviewSeason] = useState<Season>(() => getSeason());
  const [previewNight, setPreviewNight] = useState<boolean>(() => isNightTime());
  const [chirped, setChirped] = useState(false);
  const [activeSound, setActiveSound] = useState<'cardinal' | 'goose' | 'gosling' | null>(null);

  const cardinalAudioRef = useRef<HTMLAudioElement>(null);
  const gooseAudioRef = useRef<HTMLAudioElement>(null);
  const goslingAudioRef = useRef<HTMLAudioElement>(null);

  const now = useMemo(() => new Date(), []);
  const currentMonthName = MONTHS_SHORT[now.getMonth()];
  const inSeasonCount = useMemo(() => getInSeasonCrops(now).length, [now]);

  const triggerSound = (kind: 'cardinal' | 'goose' | 'gosling') => {
    setActiveSound(kind);
    if (kind === 'cardinal') {
      playAudio(cardinalAudioRef);
      setChirped(true);
      setTimeout(() => setChirped(false), ANIMATION_TIMING.CHIRP_BUBBLE);
    } else if (kind === 'goose') {
      playAudio(gooseAudioRef);
    } else {
      playAudio(goslingAudioRef);
    }
    setTimeout(() => {
      setActiveSound((curr) => (curr === kind ? null : curr));
    }, 1500);
  };

  const handleGooseKeyDown = (e: KeyboardEvent, isGosling = false) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerSound(isGosling ? 'gosling' : 'goose');
    }
  };

  return (
    <div className="beta-home">
      {/* Cinematic Photographic Hero */}
      <section className="beta-hero">
        <div className="beta-hero-backdrop">
          <Picture
            src="/assets/img/silo-rainbow.png"
            alt="Twin grain silos and white barn at Coatesville Farm beneath a rainbow in Beaverdam, Virginia"
          />
        </div>
        <div className="beta-hero-scrim" aria-hidden="true" />

        <div className="beta-container beta-hero-grid">
          <div className="beta-hero-copy">
            <span className="beta-eyebrow beta-hero-eyebrow">
              Western Hanover County · Virginia Piedmont
            </span>
            <h1 className="beta-hero-title">
              Stewards of the Soil, <em>Season After Season.</em>
            </h1>
            <p className="beta-hero-lead">
              A family-run grain and hay farm on Old Ridge Road in Beaverdam, Virginia—cultivating
              soybeans, corn, winter wheat, barley, and mixed grass hay across generations of
              thoughtful Piedmont agriculture.
            </p>
            <div className="beta-hero-actions">
              <Link to="/crops" className="beta-btn beta-btn-gold">
                Explore Our Crops
                <ArrowRightIcon size={16} />
              </Link>
              <Link to="/about" className="beta-btn beta-btn-ghost">
                Discover Our Heritage
              </Link>
            </div>
          </div>

          <aside className="beta-crest-card" aria-label="Seasonal farm crest preview">
            <div className="beta-crest-top">
              <SeasonalLogo
                className="beta-crest-logo"
                season={previewSeason}
                night={previewNight}
              />
              <div className="beta-crest-meta">
                <span className="beta-crest-label">Farm Crest · Live Emblem</span>
                <span className="beta-crest-season">
                  {previewSeason} {previewNight ? 'Night' : 'Day'}
                </span>
                <span className="beta-crest-coords">{FARM_INFO.coordinates}</span>
              </div>
            </div>

            <div className="beta-season-controls">
              <div className="beta-season-pills" role="group" aria-label="Preview seasonal crests">
                {SEASONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`beta-season-btn ${previewSeason === s ? 'active' : ''}`}
                    onClick={() => setPreviewSeason(s)}
                    aria-pressed={previewSeason === s}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="beta-daynight-row">
                <span className="beta-daynight-hint">Preview our 8 illustrated badges</span>
                <button
                  type="button"
                  className="beta-daynight-toggle"
                  onClick={() => setPreviewNight((prev) => !prev)}
                  aria-pressed={previewNight}
                >
                  {previewNight ? '☀ Switch to Day' : '☾ Switch to Night'}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Piedmont Facts Ribbon */}
      <section className="beta-stats-strip" aria-label="Farm overview">
        <div className="beta-container beta-stats-grid">
          {FARM_STATS.map((stat) => (
            <div key={stat.label} className="beta-stat-item">
              <span className="beta-stat-label">{stat.label}</span>
              <span className="beta-stat-value">{stat.value}</span>
              <span className="beta-stat-detail">{stat.detail}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Field Almanac: What's Growing Now */}
      <section className="beta-section">
        <div className="beta-container">
          <div className="beta-section-header-split">
            <div className="beta-section-header" style={{ marginBottom: 0 }}>
              <span className="beta-eyebrow">
                Field Almanac · {currentMonthName} in Beaverdam
              </span>
              <h2 className="beta-section-title">What&rsquo;s Growing in Our Fields</h2>
              <p className="beta-section-lead">
                {inSeasonCount} of our 5 rotation crops are actively in season this month. Every field
                follows a planned cadence that keeps Virginia Piedmont topsoil covered and fertile year-round.
              </p>
            </div>
            <Link to="/crops" className="beta-btn beta-btn-outline">
              View 12-Month Crop Calendar
              <ArrowRightIcon size={16} />
            </Link>
          </div>

          <div className="beta-crop-bento">
            {CROPS_DATA.map((crop) => {
              const active = isCropInSeason(crop, now);
              return (
                <article
                  key={crop.id}
                  className={`beta-crop-tile ${active ? 'is-active' : ''}`}
                >
                  <div className="beta-crop-tile-head">
                    <span className="beta-crop-svg-wrap">
                      <CropIconSvg cropId={crop.id} size={26} />
                    </span>
                    <span className={`beta-status-badge ${active ? 'in-season' : 'off-season'}`}>
                      {active ? 'In Season' : 'Off-Season'}
                    </span>
                  </div>
                  <div>
                    <h3>{crop.name}</h3>
                    <span className="beta-crop-tile-season">{crop.season}</span>
                  </div>
                  <p>{crop.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Illustrated Meadow & Soundscape */}
      <section className="beta-section beta-meadow-section">
        <div className="beta-container">
          <div className="beta-section-header">
            <span className="beta-eyebrow">Interactive Farm Soundscape</span>
            <h2 className="beta-section-title">Listen to the Meadow</h2>
            <p className="beta-section-lead">
              Click the flying Northern Cardinal or the Canada Geese along the pond—or use the field
              audio controls below—to hear the familiar wildlife of western Hanover County.
            </p>
          </div>

          <div className="beta-meadow-card">
            <div className="beta-meadow-stage">
              <Picture
                src="/assets/img/hero.png"
                alt="Coatesville Farm landscape"
                className="hero-image"
              />
              <AnimatedBird
                onClick={() => triggerSound('cardinal')}
                chirped={chirped}
                externalAudio
              />
              <Picture src="/assets/img/cloud-1.png" alt="" className="cloud cloud-1" aria-hidden="true" />
              <Picture src="/assets/img/cloud-2.png" alt="" className="cloud cloud-2" aria-hidden="true" />
              <Picture src="/assets/img/cloud-3.png" alt="" className="cloud cloud-3" aria-hidden="true" />
              {GOOSE_ITEMS.map(({ src, className, alt, isGosling }) => (
                <Picture
                  key={src}
                  src={src}
                  alt={alt}
                  className={className}
                  role="button"
                  tabIndex={0}
                  onClick={() => triggerSound(isGosling ? 'gosling' : 'goose')}
                  onKeyDown={(e) => handleGooseKeyDown(e, isGosling)}
                />
              ))}
            </div>

            <div className="beta-meadow-bar">
              <div>
                <strong style={{ color: 'var(--beta-pine)', fontFamily: 'var(--beta-font-display)', fontSize: '1.1rem' }}>
                  Field Recordings · Coatesville Meadow
                </strong>
                <p style={{ fontSize: '0.85rem', margin: '0.15rem 0 0' }}>
                  Tap a bird in the illustration or play directly below.
                </p>
              </div>
              <div className="beta-sound-buttons">
                <button
                  type="button"
                  className={`beta-sound-btn ${activeSound === 'cardinal' ? 'playing' : ''}`}
                  onClick={() => triggerSound('cardinal')}
                >
                  <SoundWaveIcon size={15} />
                  <span>Northern Cardinal</span>
                </button>
                <button
                  type="button"
                  className={`beta-sound-btn ${activeSound === 'goose' ? 'playing' : ''}`}
                  onClick={() => triggerSound('goose')}
                >
                  <SoundWaveIcon size={15} />
                  <span>Canada Goose</span>
                </button>
                <button
                  type="button"
                  className={`beta-sound-btn ${activeSound === 'gosling' ? 'playing' : ''}`}
                  onClick={() => triggerSound('gosling')}
                >
                  <SoundWaveIcon size={15} />
                  <span>Gosling Chirp</span>
                </button>
              </div>
            </div>
          </div>

          <audio ref={cardinalAudioRef} src="/assets/audio/northern-cardinal-chirp.m4a" preload="none" />
          <audio ref={gooseAudioRef} src="/assets/audio/canada-goose-1.m4a" preload="none" />
          <audio ref={goslingAudioRef} src="/assets/audio/canada-gosling-1.m4a" preload="none" />
        </div>
      </section>

      {/* Heritage Story Split */}
      <section className="beta-section">
        <div className="beta-container beta-story-grid">
          <div>
            <span className="beta-eyebrow">Old Ridge Road · Beaverdam, VA</span>
            <h2 className="beta-section-title" style={{ marginTop: '0.75rem', marginBottom: '1rem' }}>
              Rooted in Western Hanover&rsquo;s Agricultural Heritage
            </h2>
            <p>
              Coatesville Farm sits along historic Old Ridge Road in the rural crossroads community
              of Coatesville—minutes from Beaverdam&rsquo;s 19th-century rail depot, Patrick Henry&rsquo;s
              Scotchtown, and the c.&nbsp;1820 Federal manor of Springfield.
            </p>
            <p>
              While eastern Hanover earned fame for sandy truck-farming soils, western Hanover&rsquo;s
              rolling Piedmont terrain has long been grain and hay country. We keep that living
              landscape productive through multi-crop rotation, winter cover grains, and direct
              farm-to-neighbor grain and forage delivery.
            </p>

            <div className="beta-feature-list">
              <div className="beta-feature-mini">
                <strong>Chesapeake Watershed</strong>
                <span>Winter wheat &amp; barley anchor topsoil draining toward the Little River and Pamunkey.</span>
              </div>
              <div className="beta-feature-mini">
                <strong>Direct Farm Logistics</strong>
                <span>Coatesville Farm LLC hauls grain, feed, and hay directly to neighboring operations.</span>
              </div>
            </div>

            <Link to="/about" className="beta-btn beta-btn-primary">
              Read the Full Coatesville Story
              <ArrowRightIcon size={16} />
            </Link>
          </div>

          <div className="beta-photo-frame">
            <Picture
              src="/assets/img/silo-rainbow.png"
              alt="Coatesville Farm silo with rainbow"
              loading="lazy"
            />
            <div className="beta-photo-caption">
              <strong>14072 Old Ridge Road · Beaverdam</strong>
              <span>Twin galvanized grain silos overlooking late-season fields after a Piedmont rain.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural CTA Band */}
      <section className="beta-section-tight" style={{ paddingBottom: '5.5rem' }}>
        <div className="beta-container">
          <div className="beta-cta-band">
            <div className="beta-cta-inner">
              <div>
                <span className="beta-eyebrow" style={{ color: 'var(--beta-gold-light)' }}>
                  Farm Desk · Direct Inquiries
                </span>
                <h2>Looking for Hay, Grain, or Want to Connect?</h2>
                <p>
                  Reach us directly at {FARM_INFO.phoneDisplay} or send a note online. We typically
                  respond within {FARM_INFO.responseTime}.
                </p>
              </div>
              <div className="beta-hero-actions">
                <Link to="/contact" className="beta-btn beta-btn-gold">
                  Contact Us
                  <ArrowRightIcon size={16} />
                </Link>
                <a href={FARM_INFO.phoneHref} className="beta-btn beta-btn-ghost">
                  Call {FARM_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ClassicHome() {
  const [chirped, setChirped] = useState(false);
  const gooseAudioRef = useRef<HTMLAudioElement>(null);
  const goslingAudioRef = useRef<HTMLAudioElement>(null);

  const handleGooseClick = () => {
    playAudio(gooseAudioRef);
  };

  const handleGoslingClick = () => {
    playAudio(goslingAudioRef);
  };

  const handleGooseKeyDown = (e: KeyboardEvent, isGosling = false) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      isGosling ? handleGoslingClick() : handleGooseClick();
    }
  };

  const handleBirdClick = () => {
    setChirped(true);
    setTimeout(() => setChirped(false), ANIMATION_TIMING.CHIRP_BUBBLE);
  };

  return (
    <div className="home">
      <section className="hero">
        <Picture
          src="/assets/img/hero.png"
          alt="Coatesville Farm landscape"
          className="hero-image"
        />

        <div className="hero-overlay">
          <SeasonalLogo />
        </div>

        <AnimatedBird onClick={handleBirdClick} chirped={chirped} />
        <Picture src="/assets/img/cloud-1.png" alt="" className="cloud cloud-1" aria-hidden="true" />
        <Picture src="/assets/img/cloud-2.png" alt="" className="cloud cloud-2" aria-hidden="true" />
        <Picture src="/assets/img/cloud-3.png" alt="" className="cloud cloud-3" aria-hidden="true" />

        {GOOSE_ITEMS.map(({ src, className, alt, isGosling }) => (
          <Picture
            key={src}
            src={src}
            alt={alt}
            className={className}
            role="button"
            tabIndex={0}
            onClick={isGosling ? handleGoslingClick : handleGooseClick}
            onKeyDown={(e) => handleGooseKeyDown(e, isGosling)}
          />
        ))}

        <audio ref={gooseAudioRef} src="/assets/audio/canada-goose-1.m4a" preload="none" />
        <audio ref={goslingAudioRef} src="/assets/audio/canada-gosling-1.m4a" preload="none" />
      </section>

      <HomeContent />
    </div>
  );
}

function HomeContent() {
  const inSeason = useMemo(() => getInSeasonCrops(), []);

  return (
    <div className="home-content">
      {inSeason.length > 0 && (
        <section className="home-section">
          <h2 className="home-section-title">What&rsquo;s Growing Now</h2>
          <div className="season-chips">
            {inSeason.map((crop) => (
              <span key={crop.name} className="season-chip">
                <span aria-hidden="true">{crop.icon}</span> {crop.name}
              </span>
            ))}
          </div>
          <Link to="/crops" className="home-link">See all our crops &rarr;</Link>
        </section>
      )}

      <section className="home-section home-about-preview">
        <div className="home-about-content">
          <div className="home-about-text">
            <h2 className="home-section-title">Our Farm</h2>
            <p>
              Coatesville Farm is a family-run farm in the heart of Beaverdam, Virginia.
              With a passion for sustainable agriculture and a commitment to community
              values, we grow crops with care and purpose across generations.
            </p>
            <Link to="/about" className="home-link">Learn more about us &rarr;</Link>
          </div>
          <div className="home-about-image">
            <Picture
              src="/assets/img/silo-rainbow.png"
              alt="Coatesville Farm silo with rainbow"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="home-section home-cta">
        <h2 className="home-section-title">Get in Touch</h2>
        <p>Have questions about our crops or want to learn more? We&rsquo;d love to hear from you.</p>
        <Link to="/contact" className="cta-button">Contact Us</Link>
      </section>
    </div>
  );
}

/**
 * Props for the AnimatedBird component.
 */
interface AnimatedBirdProps {
  /** Callback fired when the bird is clicked or activated via keyboard */
  onClick: () => void;
  /** Whether the bird has recently chirped (shows speech bubble) */
  chirped: boolean;
  /** When true, parent handles audio playback */
  externalAudio?: boolean;
}

function AnimatedBird({ onClick, chirped, externalAudio = false }: AnimatedBirdProps) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [positionX, setPositionX] = useState(100);
  const chirpAudio = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    let rafId: number;
    let lastFlapTime = 0;
    let lastFlyTime = 0;

    const animate = (timestamp: number) => {
      if (!lastFlapTime) {
        lastFlapTime = timestamp;
        lastFlyTime = timestamp;
      }

      if (timestamp - lastFlapTime >= ANIMATION_TIMING.BIRD_FLAP) {
        setFrameIndex((prev) => (prev + 1) % BIRD_FRAMES.length);
        lastFlapTime = timestamp;
      }

      if (timestamp - lastFlyTime >= ANIMATION_TIMING.BIRD_FLY) {
        setPositionX((prev) => (prev < window.innerWidth + 100 ? prev + 2 : -100));
        lastFlyTime = timestamp;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleInteraction = () => {
    if (!externalAudio) {
      playAudio(chirpAudio);
    }
    onClick();
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleInteraction();
    }
  };

  return (
    <>
      {!externalAudio && (
        <audio ref={chirpAudio} src="/assets/audio/northern-cardinal-chirp.m4a" preload="none" />
      )}
      <Picture
        src={BIRD_FRAMES[frameIndex]}
        alt="Flying cardinal - click to hear chirp"
        className="animated-bird"
        style={{ left: `${positionX}px` }}
        role="button"
        tabIndex={0}
        onClick={handleInteraction}
        onKeyDown={handleKeyDown}
      />
      {chirped && (
        <div
          className="chirp-bubble"
          style={{ left: `${positionX + 40}px` }}
          aria-live="polite"
        >
          chirp
        </div>
      )}
    </>
  );
}
