import { NextResponse } from 'next/server'
import { readData, writeData } from '@/lib/data'
import type { Review } from '@/types'

export async function GET() {
  const data = readData<Review[]>('reviews.json')
  return NextResponse.json(data)
}

export async function POST(req: Request) {
  const data = await req.json()
  await writeData('reviews.json', data)
  return NextResponse.json({ success: true })
}
