import type { Alert, ServiceStatus } from './model';

const SEVERITY: ServiceStatus[] = ['normal', 'planned', 'delays', 'major-delays', 'no-service'];

/** The worst status among alerts happening now (planned ones are "coming up"). */
export function worstNow(alerts: Alert[]): ServiceStatus {
  return alerts
    .filter((a) => a.status !== 'planned')
    .reduce<ServiceStatus>((worst, a) => (SEVERITY.indexOf(a.status) > SEVERITY.indexOf(worst) ? a.status : worst), 'normal');
}

/** "1 alert", "2 alerts" — counts always read with their noun. */
export function count(n: number, one: string, many = `${one}s`): string {
  return `${n} ${n === 1 ? one : many}`;
}
