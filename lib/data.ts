import fs from 'fs'
import path from 'path'

export function readData<T>(filename: string): T {
  const filePath = path.join(process.cwd(), 'data', filename)
  const raw = fs.readFileSync(filePath, 'utf-8')
  return JSON.parse(raw) as T
}

export async function writeData(filename: string, data: unknown): Promise<void> {
  const filePath = path.join(process.cwd(), 'data', filename)
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8')
}
