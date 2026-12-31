import type { Alert, ServiceStatus } from './model';

const SEVERITY: ServiceStatus[] = ['normal', 'planned', 'delays', 'major-delays', 'no-service'];

/** The worst status among alerts happening now (planned ones are "coming up"). */
export function worstNow(alerts: Alert[]): ServiceStatus {
  return alerts
    .filter((a) => a.status !== 'planned')
    .reduce<ServiceStatus>((worst, a) => (SEVERITY.indexOf(a.status) > SEVERITY.indexOf(worst) ? a.status : worst), 'normal');
}

/** One line's status on a board. At night every line is closed, whatever its alerts say. */
export function boardStatus(now: Alert[], closed: boolean): { status: ServiceStatus; label?: string } {
  return closed ? { status: 'no-service', label: 'Closed' } : { status: worstNow(now) };
}

/** "1 alert", "2 alerts" — counts always read with their noun. */
export function count(n: number, one: string, many = `${one}s`): string {
  return `${n} ${n === 1 ? one : many}`;
}
