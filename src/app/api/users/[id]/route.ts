import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const searchParams = req.nextUrl.searchParams;
  const queryParams = searchParams.get('populate');

  return NextResponse.json({
    message: `GET ${id}, Query Param ${queryParams}`,
  });
}
