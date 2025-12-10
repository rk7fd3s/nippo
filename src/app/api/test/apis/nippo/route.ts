import { NextRequest, NextResponse } from 'next/server';
import { mockNippoData } from './data';

export async function GET(request: NextRequest) {
  return NextResponse.json(mockNippoData);
}

export async function POST(req: Request, res: Response) {
  const item = await req.json();

  // contentが"数字+error"の場合、その数字のステータスコードでエラーを返す
  if (item.content) {
    const errorMatch = item.content.match(/^(\d+)error$/);
    if (errorMatch) {
      const statusCode = parseInt(errorMatch[1], 10);
      return NextResponse.json({ error: 'Error response' }, { status: statusCode });
    }
  }

  // データ追加処理は行わず、成功レスポンスのみ返す
  return NextResponse.json({ success: true }, { status: 201 });
}
