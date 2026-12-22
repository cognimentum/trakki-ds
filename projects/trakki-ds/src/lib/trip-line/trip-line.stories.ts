import type { Meta, StoryObj } from '@storybook/angular-vite';
import type { RouteStation } from '../route-diagram/route-layout';
import type { TripLeg } from './trip-layout';
import { TripLine } from './trip-line';

const s = (id: string, name: string, more: Partial<RouteStation> = {}): RouteStation => ({ id, name, transfers: [], hasElevator: true, ...more });

const line2: TripLeg = {
  line: '2',
  toward: 'Kennedy',
  stations: [s('dufferin', 'Dufferin'), s('ossington', 'Ossington'), s('christie', 'Christie', { hasElevator: false }), s('bathurst', 'Bathurst'), s('spadina', 'Spadina'), s('st-george', 'St George')],
};
const line1: TripLeg = {
  line: '1',
  toward: 'Finch',
  stations: [s('st-george', 'St George'), s('museum', 'Museum'), s('queens-park', "Queen's Park"), s('st-patrick', 'St Patrick'), s('osgoode', 'Osgoode'), s('st-andrew', 'St Andrew'), s('union', 'Union')],
};
const broken: TripLeg = { ...line2, stations: [{ ...line2.stations[0], elevatorOut: true, note: 'Until 6 pm' }, ...line2.stations.slice(1)] };

const meta: Meta<TripLine> = {
  title: 'Components/Trip Line',
  component: TripLine,
  tags: ['autodocs'],
  args: { legs: [line2, line1] },
};
export default meta;
type Story = StoryObj<TripLine>;

export const StepFree: Story = {};
export const ElevatorOut: Story = { args: { legs: [broken, line1] } };
export const AlertOnTheWay: Story = { args: { legs: [line2, { ...line1, alerts: [{ status: 'delays', label: 'Delays up to 5 min' }] }] } };
export const OneStop: Story = { args: { legs: [{ ...line2, stations: line2.stations.slice(0, 2) }] } };
