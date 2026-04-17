import { NextResponse } from 'next/server'
import { readData, writeData } from '@/lib/data'

export async function GET() {
  const data = readData('settings.json')
  return NextResponse.json(data)
}

export async function POST(req: Request) {
  const data = await req.json()
  await writeData('settings.json', data)
  return NextResponse.json({ success: true })
}
