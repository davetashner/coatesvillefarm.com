import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import '../styles/crops.css';
import { ArrowRightIcon, CropIconSvg } from '../components/BetaIcons';
import { useBetaUi } from '../context/BetaUiContext';
import {
  CROPS_DATA,
  CropRecord,
  MONTHS_SHORT,
  isCropInSeason,
} from '../data/farmData';

type CropFilter = 'all' | 'in-season' | 'row' | 'grain' | 'forage';

function getMonthPhase(crop: CropRecord, monthIndex: number): 'planting' | 'harvest' | 'growing' | null {
  if (crop.harvestMonths.includes(monthIndex)) return 'harvest';
  if (crop.plantingMonths.includes(monthIndex)) return 'planting';
  const active =
    crop.startMonth <= crop.endMonth
      ? monthIndex >= crop.startMonth && monthIndex <= crop.endMonth
      : monthIndex >= crop.startMonth || monthIndex <= crop.endMonth;
  return active ? 'growing' : null;
}

export default function Crops() {
  const { isBeta } = useBetaUi();

  return (
    <>
      <Helmet>
        <title>Our Crops | Coatesville Farm</title>
        <meta
          name="description"
          content="Explore the diverse crops grown at Coatesville Farm in Virginia, including soybeans, wheat, corn, hay, and barley."
        />
        <link rel="canonical" href="https://coatesvillefarm.com/crops" />
      </Helmet>
      {isBeta ? <BetaCrops /> : <ClassicCrops />}
    </>
  );
}

function BetaCrops() {
  const [filter, setFilter] = useState<CropFilter>('all');
  const now = useMemo(() => new Date(), []);
  const currentMonth = now.getMonth();

  const filteredCrops = useMemo(() => {
    switch (filter) {
      case 'in-season':
        return CROPS_DATA.filter((crop) => isCropInSeason(crop, now));
      case 'row':
      case 'grain':
      case 'forage':
        return CROPS_DATA.filter((crop) => crop.category === filter);
      default:
        return CROPS_DATA;
    }
  }, [filter, now]);

  const filters: { key: CropFilter; label: string }[] = [
    { key: 'all', label: `All Crops (${CROPS_DATA.length})` },
    { key: 'in-season', label: `In Season (${MONTHS_SHORT[currentMonth]})` },
    { key: 'row', label: 'Row Crops' },
    { key: 'grain', label: 'Winter Grains' },
    { key: 'forage', label: 'Forage & Hay' },
  ];

  return (
    <div>
      {/* Editorial Header */}
      <section className="beta-page-hero">
        <div className="beta-container">
          <span className="beta-eyebrow">Piedmont Agronomy · 5-Crop Rotation</span>
          <h1 className="beta-page-title">Our Crops</h1>
          <p className="beta-page-lead" style={{ maxWidth: '44rem', marginBottom: '1.75rem' }}>
            Every field on Coatesville Farm rotates thoughtfully across legumes, warm-season corn,
            winter small grains, and perennial hay meadows—building organic matter while supplying
            grain and forage across Hanover County.
          </p>

          <div className="beta-filter-bar" role="group" aria-label="Filter crops by category">
            {filters.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                className={`beta-filter-pill ${filter === key ? 'active' : ''}`}
                onClick={() => setFilter(key)}
                aria-pressed={filter === key}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="beta-section">
        <div className="beta-container">
          {/* 12-Month Piedmont Crop Calendar */}
          <div className="beta-calendar-card" aria-label="12-month Virginia Piedmont crop calendar">
            <div className="beta-calendar-header">
              <div>
                <span className="beta-eyebrow">Annual Field Schedule</span>
                <h2 style={{ fontSize: '1.55rem', fontWeight: 500, margin: '0.35rem 0 0' }}>
                  Virginia Piedmont Growing Calendar
                </h2>
              </div>
              <div className="beta-calendar-legend" aria-label="Calendar legend">
                <span className="beta-legend-item">
                  <span className="beta-legend-swatch planting" aria-hidden="true" />
                  Planting
                </span>
                <span className="beta-legend-item">
                  <span className="beta-legend-swatch growing" aria-hidden="true" />
                  Growing / Cover
                </span>
                <span className="beta-legend-item">
                  <span className="beta-legend-swatch harvest" aria-hidden="true" />
                  Harvest
                </span>
              </div>
            </div>

            <div className="beta-calendar-grid">
              <div className="beta-cal-month" style={{ textAlign: 'left', paddingLeft: '0.4rem' }}>
                Crop
              </div>
              {MONTHS_SHORT.map((month, idx) => (
                <div
                  key={month}
                  className={`beta-cal-month ${idx === currentMonth ? 'current' : ''}`}
                >
                  {month}
                </div>
              ))}

              {CROPS_DATA.map((crop) => (
                <div key={crop.id} style={{ display: 'contents' }}>
                  <div className="beta-cal-crop-label">
                    <CropIconSvg cropId={crop.id} size={18} />
                    <span>{crop.name}</span>
                  </div>
                  {MONTHS_SHORT.map((month, idx) => {
                    const phase = getMonthPhase(crop, idx);
                    return (
                      <div
                        key={`${crop.id}-${month}`}
                        className={`beta-cal-cell ${idx === currentMonth ? 'current-col' : ''}`}
                        title={phase ? `${crop.name} — ${month}: ${phase}` : `${crop.name} — ${month}: resting`}
                      >
                        {phase && <span className={`beta-cal-bar ${phase}`} />}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Crop Detail Cards */}
          <div className="beta-crops-detail-grid">
            {filteredCrops.map((crop) => {
              const active = isCropInSeason(crop, now);
              return (
                <article key={crop.id} className="beta-crop-detail-card">
                  <div className="beta-crop-detail-head">
                    <div className="beta-crop-detail-title-group">
                      <span className="beta-crop-svg-wrap">
                        <CropIconSvg cropId={crop.id} size={26} />
                      </span>
                      <div>
                        <span className="beta-crop-category-tag">{crop.categoryLabel}</span>
                        <h3>{crop.name}</h3>
                      </div>
                    </div>
                    <span className={`beta-status-badge ${active ? 'in-season' : 'off-season'}`}>
                      {active ? 'In Season' : crop.season}
                    </span>
                  </div>

                  <p style={{ margin: 0 }}>{crop.extendedNote}</p>

                  <div className="beta-crop-specs">
                    <div>
                      <span className="beta-crop-spec-label">Growing Window</span>
                      <span className="beta-crop-spec-value">{crop.season}</span>
                    </div>
                    <div>
                      <span className="beta-crop-spec-label">Soil Benefit</span>
                      <span className="beta-crop-spec-value">{crop.soilRole}</span>
                    </div>
                    <div>
                      <span className="beta-crop-spec-label">Rotation Fit</span>
                      <span className="beta-crop-spec-value">{crop.rotationPair}</span>
                    </div>
                    <div>
                      <span className="beta-crop-spec-label">Primary Use</span>
                      <span className="beta-crop-spec-value">{crop.primaryUse}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Crop Rotation Cycle */}
          <div className="beta-rotation-card">
            <span className="beta-eyebrow" style={{ color: 'var(--beta-gold-light)' }}>
              Regenerative Field Cadence
            </span>
            <h3>How Our Rotation Keeps Virginia Soil Alive</h3>
            <p style={{ color: 'rgba(246, 242, 232, 0.82)', maxWidth: '42rem', margin: 0 }}>
              Rather than forcing one crop from the same ground year after year, our fields move
              through a complementary cycle tuned to Hanover County&rsquo;s Piedmont rainfall and seasons.
            </p>

            <div className="beta-rotation-steps">
              <div className="beta-rotation-step">
                <span>PHASE 01 · SPRING</span>
                <strong>Corn</strong>
                <p>Draws on residual nitrogen left behind by soybeans and builds rich organic stover.</p>
              </div>
              <div className="beta-rotation-step">
                <span>PHASE 02 · AUTUMN</span>
                <strong>Winter Wheat &amp; Barley</strong>
                <p>Drilled after harvest to shield rolling hillsides from winter rain and watershed runoff.</p>
              </div>
              <div className="beta-rotation-step">
                <span>PHASE 03 · SUMMER</span>
                <strong>Soybeans</strong>
                <p>Double-cropped behind small grains to naturally fix atmospheric nitrogen back into the soil.</p>
              </div>
              <div className="beta-rotation-step">
                <span>PHASE 04 · MULTI-YEAR</span>
                <strong>Mixed Grass Hay</strong>
                <p>Perennial meadows rest the earth, store carbon, and provide local livestock forage.</p>
              </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <Link to="/contact" className="beta-btn beta-btn-gold">
                Inquire About Grain or Hay Availability
                <ArrowRightIcon size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ClassicCrops() {
  return (
    <div className="page">
      <h2 className="page-title">Our Crops</h2>
      <div className="crops-grid">
        {CROPS_DATA.map((crop) => (
          <div key={crop.name} className="crop-card">
            <span className="crop-icon">{crop.icon}</span>
            <h3 className="crop-name">{crop.name}</h3>
            <span className="crop-season">{crop.season}</span>
            <p className="crop-description">{crop.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
