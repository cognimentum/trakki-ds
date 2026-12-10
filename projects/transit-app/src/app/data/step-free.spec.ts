import { LINES, SCENARIOS } from './fixtures';
import type { Elevator } from './model';
import { checkStepFree } from './step-free';
import { planRoute } from './trip';

const elevatorsIn = (id: string) => SCENARIOS.find((s) => s.id === id)!.snapshot.elevators;
const check = (from: string, to: string, elevators: Elevator[] = []) => checkStepFree(LINES, elevators, planRoute(LINES, from, to)!);

describe('step-free check', () => {
  it('passes when the start, transfer and end all work', () => {
    expect(check('dufferin', 'union', elevatorsIn('normal'))).toBeUndefined();
  });

  it('starts further along when the first elevator is out', () => {
    expect(check('dufferin', 'union', elevatorsIn('line-2-disruption'))).toEqual({
      place: 'start',
      stationId: 'dufferin',
      reason: 'The elevator at Dufferin is out until 6 pm.',
      wayAround: { stationId: 'ossington', label: 'Start at Ossington' },
    });
  });

  it('gets off earlier when the last elevator is out', () => {
    const problem = check('dufferin', 'union', elevatorsIn('elevator-out'))!;
    expect(problem.place).toBe('end');
    expect(problem.reason).toBe('The elevator at Union is out until Oct 12.');
    expect(problem.wayAround).toEqual({ stationId: 'st-andrew', label: 'Get off at St Andrew' });
  });

  it('transfers elsewhere when the transfer elevator is out', () => {
    const problem = check('broadview', 'college', elevatorsIn('elevator-out'))!;
    expect(problem.place).toBe('transfer');
    expect(problem.wayAround).toEqual({ stationId: 'st-george', label: 'Transfer at St George' });
  });

  it('offers Spadina when St George is out', () => {
    const out: Elevator = { id: 'x', stationId: 'st-george', device: 'elevator', status: 'out-of-service', location: 'St George' };
    const problem = check('dufferin', 'union', [out])!;
    expect(problem.reason).toBe('The elevator at St George is out.');
    expect(problem.wayAround?.label).toBe('Transfer at Spadina');
  });

  it('says so when a station has no elevator, with no way around', () => {
    expect(check('warden', 'kennedy')).toEqual({ place: 'start', stationId: 'warden', reason: 'Warden has no elevator.', wayAround: undefined });
  });

  it('ignores a broken elevator at a station the rider rides through', () => {
    expect(check('lansdowne', 'ossington', elevatorsIn('line-2-disruption'))).toBeUndefined();
  });
});
