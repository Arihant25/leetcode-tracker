import { NextRequest, NextResponse } from 'next/server'
import User from '@/models/User'
import Problem from '@/models/Problem'
import dbConnect from '@/lib/dbConnect'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import bcrypt from 'bcrypt'

export async function PUT(req: NextRequest) {
  await dbConnect()

  const session = await getServerSession(authOptions)

  if (!session || !session.user) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  const { newUsername, currentPassword, newPassword } = await req.json()

  // Handle username change
  if (newUsername && !currentPassword && !newPassword) {
    if (!newUsername) {
      return NextResponse.json({ message: 'New username is required' }, { status: 400 })
    }

    const existingUser = await User.findOne({ username: newUsername })

    if (existingUser && existingUser._id.toString() !== session.user.id) {
      return NextResponse.json({ message: 'Username already taken' }, { status: 409 })
    }

    try {
      const user = await User.findById(session.user.id)

      if (!user) {
        return NextResponse.json({ message: 'User not found' }, { status: 404 })
      }

      user.username = newUsername
      await user.save()

      return NextResponse.json({ message: 'Username updated successfully' }, { status: 200 })
    } catch (error) {
      console.error('Error updating username:', error)
      return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
    }
  }

  // Handle password change
  if (currentPassword && newPassword) {
    if (!currentPassword || !newPassword) {
      return NextResponse.json({ message: 'Current password and new password are required' }, { status: 400 })
    }

    try {
      const user = await User.findById(session.user.id)

      if (!user) {
        return NextResponse.json({ message: 'User not found' }, { status: 404 })
      }

      // Verify current password
      const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password)
      if (!isCurrentPasswordValid) {
        return NextResponse.json({ message: 'Current password is incorrect' }, { status: 400 })
      }

      // Hash new password
      const hashedNewPassword = await bcrypt.hash(newPassword, 10)
      user.password = hashedNewPassword
      await user.save()

      return NextResponse.json({ message: 'Password updated successfully' }, { status: 200 })
    } catch (error) {
      console.error('Error updating password:', error)
      return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
    }
  }

  return NextResponse.json({ message: 'Invalid request' }, { status: 400 })
}

export async function DELETE() {
  await dbConnect()

  const session = await getServerSession(authOptions)

  if (!session || !session.user) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  try {
    await Problem.deleteMany({ userId: session.user.id })
    await User.findByIdAndDelete(session.user.id)
    return NextResponse.json({ message: 'Profile deleted successfully' }, { status: 200 })
  } catch (error) {
    console.error('Error deleting profile:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}
