import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    //await Promise.reject('Not at all...');
    const data = await request.json();
    return NextResponse.json({ message: data }, { status: 201 });
  } catch (e: any) {
    return NextResponse.json(
      {
        message: e.message || 'Something Went Wrong...',
      },
      { status: 500 },
    );
  }
}
