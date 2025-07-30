'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Toaster, toast } from 'sonner'
import { Card, CardContent } from '@/components/ui/card'
import LanguagePieChart from '@/components/LanguagePieChart'
import CustomBarChart from '@/components/CustomBarChart'
import TimeLineChart from '@/components/TimeLineChart'
import { useTranslation } from 'react-i18next'
import { IProblem } from '@/types/problem'
import { AnalysisSkeleton } from '@/components/AnalysisSkeleton'

export default function AnalysisPage() {
  const router = useRouter()
  const { t } = useTranslation()
  const { data: session, status } = useSession()
  const [problemStats, setProblemStats] = useState({
    totalProblems: 0,
    languageDistribution: {},
    difficultyDistribution: {},
    tagsDistribution: {},
    dailyProblemCounts: {},
    dayWiseProblemCounts: {},
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    }
  }, [status, router])

  useEffect(() => {
    const fetchProblemStats = async () => {
      if (!session?.user?.id) return

      setIsLoading(true)
      try {
        const res = await fetch(`/api/problems?userId=${session.user.id}`)
        if (res.ok) {
          const problems = await res.json()

          const totalProblems = problems.length
          const languageDistribution = problems.reduce((acc: { [key: string]: number }, problem: IProblem) => {
            acc[problem.language] = (acc[problem.language] || 0) + 1
            return acc
          }, {})
          const difficultyDistribution = problems.reduce((acc: { [key: string]: number }, problem: IProblem) => {
            acc[problem.difficulty] = (acc[problem.difficulty] || 0) + 1
            return acc
          }, {})
          const tagsDistribution = problems.reduce((acc: { [key: string]: number }, problem: IProblem) => {
            problem.tags.forEach((tag: string) => {
              acc[tag] = (acc[tag] || 0) + 1
            })
            return acc
          }, {})

          const dailyProblemCounts = problems.reduce((acc: { [key: string]: number }, problem: IProblem) => {
            const date = new Date(problem.dateSolved).toISOString().split('T')[0] // YYYY-MM-DD
            acc[date] = (acc[date] || 0) + 1
            return acc
          }, {})

          const dayWiseProblemCounts = problems.reduce((acc: { [key: string]: number }, problem: IProblem) => {
            const day = new Date(problem.dateSolved).getDay();
            const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            const dayName = days[day];
            acc[dayName] = (acc[dayName] || 0) + 1;
            return acc;
          }, {});

          setProblemStats({
            totalProblems,
            languageDistribution,
            difficultyDistribution,
            tagsDistribution,
            dailyProblemCounts,
            dayWiseProblemCounts,
          })
        } else {
          toast.error('Failed to fetch problem statistics.')
        }
      } catch (error) {
        console.error('Error fetching problem statistics:', error)
        toast.error('An unexpected error occurred while fetching problem statistics.')
      } finally {
        setIsLoading(false)
      }
    }

    fetchProblemStats()
  }, [session])

  if (status === 'loading' || isLoading) {
    return <AnalysisSkeleton />
  }

  return (
    <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <Toaster />
      <h1 className="text-3xl font-bold mb-6">{t("analysis_page_title")}</h1>

      <Card className="mb-6">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-2">{t("profile_questions_over_time")}</h3>
          {Object.entries(problemStats.dailyProblemCounts).length > 0 ? (
            <TimeLineChart data={problemStats.dailyProblemCounts} dataKey="count" />
          ) : (
            <p>{t("profile_no_daily_data")}</p>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-2">{t("profile_language_distribution")}</h3>
            {Object.entries(problemStats.languageDistribution).length > 0 ? (
              <LanguagePieChart data={problemStats.languageDistribution} />
            ) : (
              <p>{t("profile_no_language_data")}</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-2">{t("profile_difficulty_distribution")}</h3>
            {Object.entries(problemStats.difficultyDistribution).length > 0 ? (
              <CustomBarChart data={problemStats.difficultyDistribution} dataKey="count" />
            ) : (
              <p>{t("profile_no_difficulty_data")}</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-2">{t("profile_tags_distribution")}</h3>
            {Object.entries(problemStats.tagsDistribution).length > 0 ? (
              <CustomBarChart data={problemStats.tagsDistribution} dataKey="count" showTooltip={true} />
            ) : (
              <p>{t("profile_no_tags_data")}</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-2">{t("profile_day_wise_distribution")}</h3>
            {Object.entries(problemStats.dayWiseProblemCounts).length > 0 ? (
              <CustomBarChart data={problemStats.dayWiseProblemCounts} dataKey="count" />
            ) : (
              <p>{t("profile_no_day_wise_data")}</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}