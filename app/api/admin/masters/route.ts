import { NextResponse } from 'next/server'
import { readData, writeData } from '@/lib/data'
import type { Master } from '@/types'

export async function GET() {
  const data = readData<Master[]>('masters.json')
  return NextResponse.json(data)
}

export async function POST(req: Request) {
  const data = await req.json()
  await writeData('masters.json', data)
  return NextResponse.json({ success: true })
}
