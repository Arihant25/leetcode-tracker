import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import dbConnect from '@/lib/dbConnect'
import Problem from '@/models/Problem'

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  await dbConnect()

  const { id } = await params

  try {
    const problem = await Problem.findOneAndDelete({ _id: id, userId: session.user.id })

    if (!problem) {
      return NextResponse.json({ message: 'Problem not found or you do not have permission to delete it.' }, { status: 404 })
    }

    return NextResponse.json({ message: 'Problem deleted successfully!' }, { status: 200 })
  } catch (error) {
    console.error('Error deleting problem:', error)
    return NextResponse.json({ message: 'Error deleting problem.' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  await dbConnect()

  const { id } = await params
  const { dateSolved } = await req.json()

  try {
    const problem = await Problem.findOneAndUpdate(
      { _id: id, userId: session.user.id },
      { dateSolved: new Date(dateSolved) },
      { new: true }
    )

    if (!problem) {
      return NextResponse.json({ message: 'Problem not found or you do not have permission to update it.' }, { status: 404 })
    }

    return NextResponse.json(problem, { status: 200 })
  } catch (error) {
    console.error('Error updating problem:', error)
    return NextResponse.json({ message: 'Error updating problem.' }, { status: 500 })
  }
}