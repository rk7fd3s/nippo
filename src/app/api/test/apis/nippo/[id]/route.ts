import { NextRequest, NextResponse } from 'next/server';
import { mockNippoData } from '../data';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // data.tsからidが一致する日報データを取得
  const nippo = mockNippoData.find((item) => item.id.toString() === id);
  if (nippo) {
    return NextResponse.json(nippo, {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } else {
    return NextResponse.json({ message: 'Not Found' }, {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

