/**
 * Vercel Cron calls scheduled routes with `Authorization: Bearer <CRON_SECRET>`
 * when the project has a CRON_SECRET env var. Fails closed: with no secret
 * configured, nobody (including the cron) is let in.
 */
export function isAuthorizedCron(authHeader: string | null, secret: string | undefined): boolean {
  if (!secret) return false;
  return authHeader === `Bearer ${secret}`;
}
