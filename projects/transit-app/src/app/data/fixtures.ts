// Fixtures: hand-written data shaped exactly like what a live source will
// return. Real line and station names, our own copy (voice-and-tone skill).
// Typed, so a typo is a build error. Static network data first, then one
// Snapshot per scenario.
import type { Elevator, Line, LineNumber, LineStation, Snapshot, Station } from './model';

/** "Spadina|1" transfers to Line 1; a trailing * means no elevator (demo data). */
function stationsOf(list: string): LineStation[] {
  return list.split(',').map((entry) => {
    const [name, transfers = ''] = entry.trim().replace(/\*$/, '').split('|');
    return {
      id: name.toLowerCase().replace(/&/g, 'and').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-'),
      name,
      transfers: [...transfers] as LineNumber[],
      hasElevator: !entry.trim().endsWith('*'),
    };
  });
}

export const LINES: Line[] = [
  {
    id: '1',
    name: 'Yonge-University',
    description: '38 stations from Finch to Vaughan Metropolitan Centre, via Union.',
    stations: stationsOf(`Finch, North York Centre, Sheppard-Yonge|4, York Mills, Lawrence, Eglinton|5, Davisville, St Clair,
      Summerhill*, Rosedale*, Bloor-Yonge|2, Wellesley, College, TMU, Queen, King, Union, St Andrew, Osgoode, St Patrick,
      Queen's Park, Museum, St George|2, Spadina|2, Dupont, St Clair West, Cedarvale|5, Glencairn*, Lawrence West, Yorkdale,
      Wilson, Sheppard West, Downsview Park, Finch West, York University, Pioneer Village, Highway 407,
      Vaughan Metropolitan Centre`),
  },
  {
    id: '2',
    name: 'Bloor-Danforth',
    description: '31 stations from Kipling to Kennedy, via St George and Bloor-Yonge.',
    stations: stationsOf(`Kipling, Islington, Royal York, Old Mill*, Jane, Runnymede, High Park*, Keele, Dundas West,
      Lansdowne, Dufferin, Ossington, Christie*, Bathurst, Spadina|1, St George|1, Bay, Bloor-Yonge|1, Sherbourne,
      Castle Frank*, Broadview, Chester*, Pape, Donlands, Greenwood*, Coxwell, Woodbine, Main Street, Victoria Park,
      Warden*, Kennedy|5`),
  },
  {
    id: '4',
    name: 'Sheppard',
    description: '5 stations from Sheppard-Yonge to Don Mills.',
    stations: stationsOf(`Sheppard-Yonge|1, Bayview, Bessarion, Leslie, Don Mills`),
  },
  {
    id: '5',
    name: 'Eglinton',
    description: '25 stations from Mount Dennis to Kennedy.',
    stations: stationsOf(`Mount Dennis, Keelesdale, Caledonia, Fairbank, Oakwood, Cedarvale|1, Forest Hill, Chaplin, Avenue,
      Eglinton|1, Mount Pleasant, Leaside, Laird, Sunnybrook Park, Don Valley, Aga Khan Park & Museum, Wynford, Sloane,
      O'Connor, Pharmacy, Hakimi Lebovic, Golden Mile, Birchmount, Ionview, Kennedy|2`),
  },
];

export const STATIONS: Station[] = [
  {
    id: 'union',
    name: 'Union',
    lines: ['1'],
    description: 'Line 1 Yonge-University. Connects to GO Transit and UP Express.',
    entrances: [
      { name: 'Front Street', stepFree: true, hours: '6 am – 1:30 am', where: 'Front Street West, by the GO concourse' },
      { name: 'York Street', stepFree: true, hours: '6 am – 1:30 am', where: 'York and Front' },
      { name: 'Bay Street', stepFree: false, hours: '6 am – 10 pm', where: 'Bay and Front' },
    ],
    hours: 'Open daily, 6 am – 1:30 am. Sundays from 8 am.',
    connections: 'Connect to GO Transit and UP Express inside the station, through the GO concourse.',
    facilities: 'Washrooms on the concourse. Bike racks at the York Street entrance.',
  },
];

const UNION_ELEVATORS_WORKING: Elevator[] = [
  { id: 'union-e1', stationId: 'union', line: '1', device: 'elevator', status: 'in-service', location: 'Elevator to the Line 1 platform' },
  { id: 'union-s1', stationId: 'union', line: '1', device: 'escalator-up', status: 'in-service', location: 'Escalator up from the Line 1 platform' },
  { id: 'union-e2', stationId: 'union', line: '1', device: 'elevator', status: 'in-service', location: 'Elevator from Front Street to the concourse' },
];

const BLOOR_YONGE_WORKING: Elevator = {
  id: 'by-e1',
  stationId: 'bloor-yonge',
  line: '2',
  device: 'elevator',
  status: 'in-service',
  location: 'Elevator to the Line 2 platform · Bloor-Yonge',
};

const WEEKEND_CLOSURE = {
  id: 'l2-weekend',
  line: '2' as const,
  type: 'closure' as const,
  status: 'planned' as const,
  heading: 'Sat–Sun: no trains Broadview to Warden',
  body: 'Shuttle buses run every 5 minutes, stopping at every station.',
  meta: 'Sat 6 am – Sun close',
};

export type ScenarioId = 'normal' | 'line-2-disruption' | 'elevator-out' | 'night' | 'offline';

export interface Scenario {
  id: ScenarioId;
  /** Shown in the Demo switcher. */
  label: string;
  description: string;
  snapshot: Snapshot;
  /** Loading fails, to show the error state. */
  fails?: boolean;
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'normal',
    label: 'Normal morning',
    description: 'Every line running, every elevator working.',
    snapshot: {
      updated: 'Updated 7:48 am',
      alerts: [WEEKEND_CLOSURE],
      elevators: [...UNION_ELEVATORS_WORKING, BLOOR_YONGE_WORKING],
    },
  },
  {
    id: 'line-2-disruption',
    label: 'Line 2 disruption',
    description: 'A signal problem at Kipling, and trains not stopping at Main Street.',
    snapshot: {
      updated: 'Updated 7:48 am',
      alerts: [
        {
          id: 'l2-main',
          line: '2',
          type: 'delay',
          status: 'major-delays',
          heading: 'Trains not stopping at Main Street',
          body: 'Use Victoria Park or Woodbine instead. Shuttle buses run between them.',
          meta: 'Posted 7:30 am · until 10 am',
          stations: ['main-street'],
          useInstead: ['woodbine', 'victoria-park'],
          stationLabel: 'Not stopping',
        },
        {
          id: 'l2-kipling',
          line: '2',
          type: 'delay',
          status: 'delays',
          heading: 'Signal problem at Kipling',
          body: 'Trains are moving slowly between Kipling and Jane. Allow an extra 10 minutes.',
          meta: 'Posted 7:42 am · until 9 am',
          stretch: { from: 'kipling', to: 'jane' },
          stationLabel: 'Delays up to 10 min',
        },
        WEEKEND_CLOSURE,
      ],
      elevators: [
        ...UNION_ELEVATORS_WORKING,
        BLOOR_YONGE_WORKING,
        {
          id: 'duf-e1',
          stationId: 'dufferin',
          line: '2',
          device: 'elevator',
          status: 'out-of-service',
          location: 'Elevator to the Line 2 platforms · Dufferin',
          alternative: 'Use Ossington or Lansdowne instead.',
          until: '6 pm',
        },
      ],
    },
  },
  {
    id: 'elevator-out',
    label: 'Elevator out at Union',
    description: 'The Line 1 platform elevator at Union is out of service.',
    snapshot: {
      updated: 'Updated 7:48 am',
      alerts: [
        {
          id: 'l1-stclair',
          line: '1',
          type: 'delay',
          status: 'delays',
          heading: 'Slow trains near St Clair',
          body: 'Track work is slowing trains between St Clair and Summerhill. Allow an extra 5 minutes.',
          meta: 'Posted 7:10 am · until 9 am',
          stretch: { from: 'st-clair', to: 'summerhill' },
          stationLabel: 'Delays up to 5 min',
        },
      ],
      elevators: [
        {
          ...UNION_ELEVATORS_WORKING[0],
          status: 'out-of-service',
          alternative: 'Use the elevator at the Front Street entrance.',
          until: 'Oct 12',
        },
        { ...UNION_ELEVATORS_WORKING[1], status: 'planned', alternative: 'Use the elevator or the stairs beside it.', until: 'Sun close' },
        UNION_ELEVATORS_WORKING[2],
        { ...BLOOR_YONGE_WORKING, status: 'out-of-service', alternative: 'Use the next step-free station on Line 2.', until: '6 pm' },
      ],
    },
  },
  {
    id: 'night',
    label: 'After 1:30 am',
    description: 'The subway is closed for the night.',
    snapshot: {
      updated: 'Updated 1:52 am',
      alerts: [],
      elevators: [...UNION_ELEVATORS_WORKING, BLOOR_YONGE_WORKING],
      closed: {
        heading: 'The subway is closed for the night.',
        body: 'Trains run again from 6 am (8 am on Sundays). Blue Night buses run every 30 minutes or better.',
      },
    },
  },
  {
    id: 'offline',
    label: 'Connection problem',
    description: "Live status can't load, to show the error state.",
    fails: true,
    snapshot: { updated: '', alerts: [], elevators: [] },
  },
];
