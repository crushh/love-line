import { NextResponse } from "next/server";
export async function GET() {
  try {
    const res = await fetch("https://api.uomg.com/api/rand.qinghua?format=json");
    
    const data = await res.json();
    return new Response(JSON.stringify({ ok: true, line: data.content }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
    // NextResponse和Response的区别
    // NextResponse是Next.js的响应对象，Response是Node.js的响应对象
    // NextResponse是Next.js的响应对象，Response是Node.js的响应对象ß
    
  } catch (error) {
    console.log('error---->',error);
    return new NextResponse("Error fetching lines", { status: 500 });
  }
}