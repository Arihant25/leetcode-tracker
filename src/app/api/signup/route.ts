import { NextRequest, NextResponse } from 'next/server'
import User from '@/models/User'
import bcrypt from 'bcrypt'
import dbConnect from '@/lib/dbConnect'

export async function POST(req: NextRequest) {
  await dbConnect()

  const { username, password } = await req.json()

  if (!username || !password) {
    return NextResponse.json({ message: 'Username and password are required' }, { status: 400 })
  }

  const existingUser = await User.findOne({ username })

  if (existingUser) {
    return NextResponse.json({ message: 'User already exists' }, { status: 400 })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const user = new User({
    username,
    password: hashedPassword,
  })

  await user.save()

  return NextResponse.json({ message: 'User created successfully' }, { status: 201 })
}
