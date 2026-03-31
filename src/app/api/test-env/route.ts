export async function GET() {
  return Response.json({
    secret: process.env.PAYLOAD_SECRET,
    db: process.env.DATABASE_URI,
  });
}