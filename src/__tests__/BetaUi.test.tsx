import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';
import { CROPS_DATA, getInSeasonCrops, isCropInSeason } from '../data/farmData';

describe('Beta UI toggle and experience', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.pushState({}, '', '/');
  });

  afterEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-ui');
  });

  test('defaults to Classic UI and switches into Beta UI when Beta UI button is clicked', () => {
    render(<App />);

    expect(document.documentElement.getAttribute('data-ui')).toBe('classic');
    const betaButton = screen.getByRole('button', { name: /try beta ui/i });
    expect(betaButton).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(betaButton);

    expect(document.documentElement.getAttribute('data-ui')).toBe('beta');
    expect(window.localStorage.getItem('coatesville_beta_ui')).toBe('true');
    expect(screen.getByRole('heading', { name: /stewards of the soil/i })).toBeInTheDocument();

    const exitButton = screen.getByRole('button', { name: /exit beta ui/i });
    expect(exitButton).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(exitButton);
    expect(document.documentElement.getAttribute('data-ui')).toBe('classic');
    expect(window.localStorage.getItem('coatesville_beta_ui')).toBe('false');
  });

  test('activates Beta UI automatically via ?beta=1 query parameter', () => {
    window.history.pushState({}, '', '/?beta=1');
    render(<App />);

    expect(document.documentElement.getAttribute('data-ui')).toBe('beta');
    expect(screen.getByRole('heading', { name: /stewards of the soil/i })).toBeInTheDocument();
  });

  test('allows previewing seasonal crests and day/night modes on Beta Home', () => {
    window.localStorage.setItem('coatesville_beta_ui', 'true');
    render(<App />);

    const autumnBtn = screen.getByRole('button', { name: /^autumn$/i });
    fireEvent.click(autumnBtn);
    expect(autumnBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/autumn (day|night)/i)).toBeInTheDocument();

    const dayNightBtn = screen.getByRole('button', { name: /switch to (day|night)/i });
    const initialPressed = dayNightBtn.getAttribute('aria-pressed');
    fireEvent.click(dayNightBtn);
    expect(dayNightBtn.getAttribute('aria-pressed')).not.toBe(initialPressed);
  });

  test('renders enriched Coatesville & western Hanover history on About page in both Classic and Beta UI', () => {
    window.history.pushState({}, '', '/about');
    render(<App />);

    // Classic UI About enrichment
    expect(screen.getAllByText(/Old Ridge Road/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(/Springfield/i)).toBeInTheDocument();
    expect(screen.getByText(/Chesapeake Bay/i)).toBeInTheDocument();

    // Switch to Beta UI About
    fireEvent.click(screen.getByRole('button', { name: /try beta ui/i }));
    expect(screen.getByRole('heading', { name: /a landscape shaped by history/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /four pillars of stewardship/i })).toBeInTheDocument();
    expect(screen.getByText(/Scotchtown & Hickory Bottom Corridor/i)).toBeInTheDocument();
  });

  test('filters crops and renders the 12-month Piedmont calendar on Beta Crops page', () => {
    window.localStorage.setItem('coatesville_beta_ui', 'true');
    window.history.pushState({}, '', '/crops');
    render(<App />);

    expect(screen.getByRole('heading', { name: /virginia piedmont growing calendar/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Soybeans' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Hay' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /winter grains/i }));
    expect(screen.getByRole('heading', { name: 'Wheat' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Barley' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Corn' })).not.toBeInTheDocument();
  });

  test('applies quick inquiry starters on Beta Contact page', () => {
    window.localStorage.setItem('coatesville_beta_ui', 'true');
    window.history.pushState({}, '', '/contact');
    render(<App />);

    const hayTopicBtn = screen.getByRole('button', { name: /\+ mixed grass hay/i });
    fireEvent.click(hayTopicBtn);

    const messageBox = screen.getByLabelText(/message\*/i) as HTMLTextAreaElement;
    expect(messageBox.value).toMatch(/mixed grass hay/i);
  });
});

describe('farmData seasonal crop helpers', () => {
  const wheat = CROPS_DATA.find((c) => c.id === 'wheat')!; // Oct (9) -> Jul (6) wrap-around
  const corn = CROPS_DATA.find((c) => c.id === 'corn')!;   // Apr (3) -> Sep (8) linear

  test.each([
    ['January (winter wrap-around)', new Date(2026, 0, 15), true, false],
    ['April (start boundary for corn)', new Date(2026, 3, 1), true, true],
    ['August (corn in season, wheat off)', new Date(2026, 7, 15), false, true],
    ['September (end boundary for corn)', new Date(2026, 8, 30), false, true],
    ['October (start boundary for wheat)', new Date(2026, 9, 1), true, false],
  ])('%s evaluates seasonality accurately', (_label, date, wheatExpected, cornExpected) => {
    expect(isCropInSeason(wheat, date)).toBe(wheatExpected);
    expect(isCropInSeason(corn, date)).toBe(cornExpected);
  });

  test('getInSeasonCrops returns winter grains in December and summer crops in July', () => {
    const decNames = getInSeasonCrops(new Date(2026, 11, 22)).map((c) => c.id);
    expect(decNames).toEqual(expect.arrayContaining(['wheat', 'barley']));
    expect(decNames).not.toContain('corn');

    const julNames = getInSeasonCrops(new Date(2026, 6, 15)).map((c) => c.id);
    expect(julNames).toEqual(expect.arrayContaining(['soybeans', 'corn', 'wheat', 'hay']));
  });
});
