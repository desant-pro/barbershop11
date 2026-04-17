import { NextResponse } from 'next/server'
import { readData, writeData } from '@/lib/data'
import type { Booking } from '@/types'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const bookings = readData<Booking[]>('bookings.json')

    const newBooking: Booking = {
      id: Date.now().toString(),
      ...body,
      status: 'new',
      createdAt: new Date().toISOString(),
    }

    bookings.push(newBooking)
    await writeData('bookings.json', bookings)

    return NextResponse.json({ success: true, id: newBooking.id })
  } catch {
    return NextResponse.json({ success: false }, { status: 500 })
  }
}

export async function GET() {
  try {
    const bookings = readData<Booking[]>('bookings.json')
    return NextResponse.json(bookings)
  } catch {
    return NextResponse.json([], { status: 200 })
  }
}
