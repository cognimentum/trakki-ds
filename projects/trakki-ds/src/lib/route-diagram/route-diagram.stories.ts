import type { Meta, StoryObj } from '@storybook/angular-vite';
import { RouteDiagram } from './route-diagram';
import type { RouteStation, RouteStretch } from './route-layout';

const s = (id: string, name: string, more: Partial<RouteStation> = {}): RouteStation => ({ id, name, transfers: [], hasElevator: true, ...more });

const stations: RouteStation[] = [
  s('kipling', 'Kipling'), s('islington', 'Islington'), s('royal-york', 'Royal York'), s('old-mill', 'Old Mill', { hasElevator: false }),
  s('jane', 'Jane'), s('runnymede', 'Runnymede'), s('dufferin', 'Dufferin', { elevatorOut: true }), s('ossington', 'Ossington'),
  s('spadina', 'Spadina', { transfers: ['1'] }), s('kennedy', 'Kennedy', { transfers: ['5'] }),
];
const stretches: RouteStretch[] = [{ from: 'kipling', to: 'jane', status: 'delays', label: 'Delays up to 10 min' }];

const meta: Meta<RouteDiagram> = {
  title: 'Components/Route Diagram',
  component: RouteDiagram,
  tags: ['autodocs'],
  args: { line: '2', heading: 'Line 2 stations', headingLevel: 2, stations, stretches: [], stepFree: false, openAll: false },
};
export default meta;
type Story = StoryObj<RouteDiagram>;

export const NormalService: Story = {};
export const Disrupted: Story = { args: { stretches } };
export const StepFree: Story = { args: { stretches, stepFree: true } };
export const AllOpen: Story = { args: { stretches, openAll: true } };
