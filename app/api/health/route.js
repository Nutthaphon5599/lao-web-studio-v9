export const dynamic = 'force-static';
export function GET() {
  return Response.json({ ok: true, app: 'Lao Web Studio', version: '9.0.0' });
}
