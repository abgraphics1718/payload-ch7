let requestCount = 0;

export async function GET() {
  requestCount++;

  if (requestCount > 5) {
    return Response.json({
      error: 'Too many requests 🚫',
    });
  }

  return Response.json({
    message: 'Request successful ✅',
    count: requestCount,
  });
}