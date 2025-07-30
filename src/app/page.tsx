'use client'

import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useTranslation } from 'react-i18next'
import { useSession } from 'next-auth/react';


export default function LandingPage() {
  const router = useRouter()
  const { t } = useTranslation()
  const { status } = useSession()

  return (
    <div className="bg-white text-gray-800 min-h-screen flex flex-col">

      <main className="flex-grow py-12 sm:py-20 px-4 sm:px-6 text-center container mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold leading-tight">{t("landing_hero_title")}</h2>
        <p className="mt-4 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
          {t("landing_hero_description")}
        </p>
        <Button
          size="lg"
          className="mt-8"
          onClick={() => router.push(status === 'authenticated' ? '/dashboard' : '/signup')}
        >
          {t("get_started_for_free")}
        </Button>
      </main>

      <section className="py-12 sm:py-20 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-center">{t("features_title")}</h3>
          <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h4 className="text-xl font-semibold">{t("problem_tracking_title")}</h4>
              <p className="mt-2 text-gray-600">{t("problem_tracking_description")}</p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h4 className="text-xl font-semibold">{t("progress_visualization_title")}</h4>
              <p className="mt-2 text-gray-600">{t("progress_visualization_description")}</p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md">
              <h4 className="text-xl font-semibold">{t("stay_motivated_title")}</h4>
              <p className="mt-2 text-gray-600">{t("stay_motivated_description")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-2xl sm:text-3xl font-bold">{t("what_users_say_title")}</h3>
          <div className="mt-8">
            <Avatar className="mx-auto w-16 h-16">
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <p className="mt-4 text-base sm:text-lg text-gray-600">{t("user_quote")}</p>
            <p className="mt-2 font-semibold">{t("happy_user")}</p>
          </div>
        </div>
      </section>

      <footer className="py-6 px-4 sm:px-6 border-t mt-auto">
        <p className="text-center text-gray-500 text-sm">&copy; 2025 LeetCode Tracker. {t("all_rights_reserved")}</p>
      </footer>
    </div>
  )
}