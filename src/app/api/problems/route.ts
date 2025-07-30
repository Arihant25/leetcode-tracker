import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import dbConnect from '@/lib/dbConnect'
import Problem from '@/models/Problem'
import axios from 'axios'

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  await dbConnect()

  const { searchParams } = new URL(req.url)
  const languages = searchParams.getAll('language')
  const difficulties = searchParams.getAll('difficulty')
  const tags = searchParams.getAll('tag')

  type ProblemFilter = {
    userId: string;
    language?: { $in: string[] };
    difficulty?: { $in: string[] };
    tags?: { $in: string[] };
  };

  const filter: ProblemFilter = { userId: session.user.id }

  if (languages.length > 0) {
    filter.language = { $in: languages }
  }
  if (difficulties.length > 0) {
    filter.difficulty = { $in: difficulties }
  }
  if (tags.length > 0) {
    filter.tags = { $in: tags }
  }

  const problems = await Problem.find(filter)

  return NextResponse.json(problems)
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  const { link, dateSolved, language } = await req.json()

  try {
    const url = new URL(link)
    const pathSegments = url.pathname.split('/').filter(segment => segment !== '')

    if (pathSegments[0] !== 'problems' || pathSegments.length < 2) {
      return NextResponse.json({ message: 'Invalid LeetCode problem link.' }, { status: 400 })
    }

    const titleSlug = pathSegments[1]

    const graphqlQuery = {
      query: `
        query questionData($titleSlug: String!) {
          question(titleSlug: $titleSlug) {
            questionId
            questionFrontendId
            title
            difficulty
            topicTags {
              name
            }
          }
        }
      `,
      variables: {
        titleSlug: titleSlug,
      },
    }

    const { data: graphqlResponse } = await axios.post('https://leetcode.com/graphql', graphqlQuery, {
      headers: {
        'Content-Type': 'application/json',
      },
    })

    const question = graphqlResponse.data.question

    if (!question) {
      return NextResponse.json({ message: 'Problem not found on LeetCode.' }, { status: 404 })
    }

    const title = question.title
    const difficulty = question.difficulty
    const tags = question.topicTags.map((tag: { name: string }) => tag.name)

    if (!title || !difficulty || tags.length === 0) {
      return NextResponse.json({ message: 'Could not retrieve all problem details from LeetCode.' }, { status: 400 })
    }

    await dbConnect()

    const existingProblem = await Problem.findOne({ userId: session.user.id, title, language })

    if (existingProblem) {
      return NextResponse.json(
        {
          message: 'Problem already exists.',
          existingProblem: {
            _id: existingProblem._id,
            dateSolved: existingProblem.dateSolved,
          },
        },
        { status: 409 }
      )
    }

    const problem = new Problem({
      userId: session.user.id,
      title,
      difficulty,
      tags,
      dateSolved: new Date(dateSolved),
      language,
    })

    await problem.save()

    return NextResponse.json(problem, { status: 201 })
  } catch (error) {
    console.error('Error fetching LeetCode problem details:', error)
    return NextResponse.json({ message: 'Error processing LeetCode link. Please ensure it is a valid problem URL.' }, { status: 500 })
  }
}