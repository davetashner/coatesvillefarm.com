export type CropCategory = 'row' | 'grain' | 'forage';

export type CropId = 'soybeans' | 'corn' | 'wheat' | 'hay' | 'barley';

export interface CropRecord {
  id: CropId;
  name: string;
  icon: string;
  category: CropCategory;
  categoryLabel: string;
  season: string;
  startMonth: number; // 0-indexed (0 = Jan)
  endMonth: number;
  plantingMonths: number[];
  harvestMonths: number[];
  description: string;
  extendedNote: string;
  soilRole: string;
  rotationPair: string;
  primaryUse: string;
}

export const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const;

export const FARM_INFO = {
  name: 'Coatesville Farm',
  legalName: 'Coatesville Farm LLC',
  address: '14072 Old Ridge Road',
  cityStateZip: 'Beaverdam, VA 23015',
  fullAddress: '14072 Old Ridge Road, Beaverdam, VA 23015',
  county: 'Hanover County, Virginia',
  region: 'Virginia Piedmont',
  community: 'Coatesville',
  watershed: 'Pamunkey & York River Basin (Chesapeake Bay)',
  coordinates: '37.8477° N, 77.6523° W',
  phoneDisplay: '(804) 449-6016',
  phoneHref: 'tel:+18044496016',
  email: 'coatesvillefarm@gmail.com',
  mapsUrl: 'https://maps.app.goo.gl/7daPheXtBUPiJES87',
  responseTime: '1–2 business days',
} as const;

export const CROPS_DATA: CropRecord[] = [
  {
    id: 'soybeans',
    name: 'Soybeans',
    icon: '🌱',
    category: 'row',
    categoryLabel: 'Row Crop · Legume',
    season: 'May – October',
    startMonth: 4,
    endMonth: 9,
    plantingMonths: [4, 5],
    harvestMonths: [8, 9],
    description:
      'Nitrogen-fixing legume that enriches the soil while producing a valuable harvest.',
    extendedNote:
      'Planted across rolling Piedmont acreage in late spring—often double-cropped right behind early summer small grains—soybeans naturally capture atmospheric nitrogen through root nodules, leaving the ground richer for the corn crop that follows.',
    soilRole: 'Natural Nitrogen Fixation',
    rotationPair: 'Follows Corn or Winter Wheat',
    primaryUse: 'Regional grain & feed supply',
  },
  {
    id: 'corn',
    name: 'Corn',
    icon: '🌽',
    category: 'row',
    categoryLabel: 'Row Crop · Grain',
    season: 'April – September',
    startMonth: 3,
    endMonth: 8,
    plantingMonths: [3, 4],
    harvestMonths: [7, 8],
    description:
      'Sweet and field varieties grown in rotation with soybeans for optimal soil health.',
    extendedNote:
      'A cornerstone of Hanover County agriculture for over two centuries. Our corn fields thrive on the nitrogen left behind by soybeans and receive careful moisture and residue management through warm Virginia summers.',
    soilRole: 'Deep-Root Organic Residue',
    rotationPair: 'Follows Soybeans',
    primaryUse: 'Grain, silage & local livestock feed',
  },
  {
    id: 'wheat',
    name: 'Wheat',
    icon: '🌾',
    category: 'grain',
    categoryLabel: 'Winter Grain',
    season: 'October – July',
    startMonth: 9,
    endMonth: 6,
    plantingMonths: [9, 10],
    harvestMonths: [5, 6],
    description:
      'Winter wheat planted in fall, providing ground cover and harvested in early summer.',
    extendedNote:
      'Drilled into fields each autumn after row-crop harvest, winter wheat carpets the hillsides in green through winter rains—locking soil and nutrients in place to protect the Little River and Pamunkey watersheds before turning golden for June harvest.',
    soilRole: 'Winter Erosion & Runoff Shield',
    rotationPair: 'Planted after Corn / before Soybeans',
    primaryUse: 'Milling grain, feed & winter cover',
  },
  {
    id: 'hay',
    name: 'Hay',
    icon: '🌿',
    category: 'forage',
    categoryLabel: 'Perennial Forage',
    season: 'April – October',
    startMonth: 3,
    endMonth: 9,
    plantingMonths: [3],
    harvestMonths: [4, 5, 7, 8, 9],
    description:
      'Mixed grass hay harvested multiple times per season for livestock feed.',
    extendedNote:
      'Cut, cured in the Virginia sun, and baled across multiple cuttings from late spring through early fall. Perennial hay meadows rest the ground, build soil carbon, and supply dependable nutrition for horses and cattle on neighboring farms.',
    soilRole: 'Perennial Root Carbon & Rest',
    rotationPair: 'Multi-year Meadow Stand',
    primaryUse: 'Livestock & equine forage',
  },
  {
    id: 'barley',
    name: 'Barley',
    icon: '🫘',
    category: 'grain',
    categoryLabel: 'Winter Grain',
    season: 'September – June',
    startMonth: 8,
    endMonth: 5,
    plantingMonths: [8, 9],
    harvestMonths: [4, 5],
    description:
      "Hardy grain crop that thrives in Virginia's climate, used for feed and cover.",
    extendedNote:
      'Our earliest-maturing winter grain. Barley establishes rapidly in cool autumn soils, shelters fields through winter freezes, and finishes in late spring—opening an early window for double-crop soybeans.',
    soilRole: 'Early Cover & Nutrient Scavenging',
    rotationPair: 'Precedes Double-Crop Soybeans',
    primaryUse: 'Livestock feed & cover grain',
  },
];

export function isCropInSeason(crop: Pick<CropRecord, 'startMonth' | 'endMonth'>, date: Date = new Date()): boolean {
  const month = date.getMonth();
  return crop.startMonth <= crop.endMonth
    ? month >= crop.startMonth && month <= crop.endMonth
    : month >= crop.startMonth || month <= crop.endMonth;
}

export function getInSeasonCrops(date: Date = new Date()): CropRecord[] {
  return CROPS_DATA.filter((crop) => isCropInSeason(crop, date));
}

export interface HeritageMilestone {
  era: string;
  title: string;
  summary: string;
  landmark: string;
}

export const HERITAGE_TIMELINE: HeritageMilestone[] = [
  {
    era: '1700s',
    title: 'Piedmont Crossroads & Early Settlement',
    summary:
      'Western Hanover County took shape along rolling ridges between the North Anna and South Anna rivers. Neighboring historic estates such as Scotchtown—home of Patrick Henry—and surrounding rural tracts established the working farmland corridor that still defines Beaverdam and Coatesville today.',
    landmark: 'Scotchtown & Hickory Bottom Corridor',
  },
  {
    era: 'c. 1820',
    title: 'From Tobacco to Diversified Grain',
    summary:
      'As early colonial tobacco exhausted Virginia soils, western Hanover farmers pioneered a lasting shift toward wheat, corn, hay, and livestock. Along Old Ridge Road near Coatesville, historic homesteads like Springfield (c. 1820, listed on the National Register of Historic Places) stand as enduring witnesses to that agricultural turning point.',
    landmark: 'Springfield · Old Ridge Road (SR 738)',
  },
  {
    era: 'Mid-1800s',
    title: 'Beaverdam Depot & the Railroad Lifeline',
    summary:
      'The arrival of the Virginia Central Railroad (later the Chesapeake & Ohio) turned nearby Beaverdam into an agrarian hub, giving western Hanover farms a direct link to ship grain, timber, and livestock to Richmond and markets across the Commonwealth.',
    landmark: 'Historic Beaverdam Depot',
  },
  {
    era: 'Modern Era',
    title: 'Watershed Care & Rural Preservation',
    summary:
      'Streams across Beaverdam and Coatesville drain toward the Little River, Pamunkey, and Chesapeake Bay. Across western Hanover, conservation-minded landowners and family farms pair cover crops, rotational stewardship, and land preservation to keep prime Piedmont farmland working and open.',
    landmark: 'Pamunkey & York River Watershed',
  },
  {
    era: 'Today',
    title: 'Coatesville Farm on Old Ridge Road',
    summary:
      'Anchored by our twin grain silos along Old Ridge Road, Coatesville Farm carries forward western Hanover’s grain and hay tradition—rotating soybeans, corn, winter wheat, barley, and mixed grass hay, and hauling grain and forage directly to neighboring farms and regional agricultural markets.',
    landmark: '14072 Old Ridge Road, Beaverdam, VA',
  },
];

export const STEWARDSHIP_PILLARS = [
  {
    id: 'rotation',
    number: '01',
    title: 'Five-Crop Soil Rotation',
    description:
      'Rotating soybeans, corn, winter wheat, barley, and mixed grass hay breaks pest cycles naturally and balances soil nutrients without over-reliance on synthetic inputs.',
  },
  {
    id: 'watershed',
    number: '02',
    title: 'Chesapeake Bay Watershed Care',
    description:
      'Positioned within the Little River and Pamunkey drainage of the York River basin, we rely on winter cover grains to hold rolling Piedmont topsoil in place through winter rains.',
  },
  {
    id: 'silo',
    number: '03',
    title: 'Harvest to Neighbor Logistics',
    description:
      'With on-farm grain storage and private agricultural transport through Coatesville Farm LLC, we move grain, feed, and hay directly from our fields to local livestock operations.',
  },
  {
    id: 'community',
    number: '04',
    title: 'Western Hanover Roots',
    description:
      'Unlike the sandy truck-farming soils of eastern Hanover, western Hanover’s rolling Piedmont acres were built for grain and pasture—a rural heritage we are proud to keep alive.',
  },
] as const;

export const FARM_STATS = [
  { label: 'Location', value: 'Beaverdam, VA', detail: 'Western Hanover County' },
  { label: 'Crossroads', value: 'Coatesville', detail: 'Old Ridge Rd · SR 738' },
  { label: 'Rotation', value: '5 Core Crops', detail: 'Grains, Legumes & Hay' },
  { label: 'Watershed', value: 'Pamunkey Basin', detail: 'Chesapeake Bay Tributary' },
] as const;
