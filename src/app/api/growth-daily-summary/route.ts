// PM portfolio (Product Research mode): the overview Leo opening is the PM summary in home-growth-chat
// (grounded in the Product Research data + this clone's product opportunities), not the Growth daily summary.
// The stock growth route would summarize traffic/reviews that a PM clone does not show, so answer 503 and let
// the client keep its deterministic PM opening.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  return Response.json({ error: 'modelUnavailable' }, { status: 503, headers: { 'Cache-Control': 'private, no-store' } });
}
