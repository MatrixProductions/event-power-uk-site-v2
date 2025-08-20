export async function POST(req: Request) {
  const data = await req.json();
  console.log("Contact request:", data);
  return Response.json({ ok: true });
}
