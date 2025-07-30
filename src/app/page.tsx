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
    <div className="relative bg-gray-50 dark:bg-background text-gray-800 dark:text-foreground min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* SVG Background Patterns */}
      {/* Light mode gradients */}
      <svg className="hidden dark:inline absolute inset-0 w-full h-full opacity-20 pointer-events-none select-none z-0" width="100%" height="100%" viewBox="0 0 1000 1000" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <pattern id="dotted-grid" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.5" fill="#444" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dotted-grid)" />
      </svg>
      <svg className="dark:hidden absolute left-0 top-0 w-96 h-96 opacity-30 pointer-events-none select-none" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="200" cy="200" r="180" fill="url(#paint0_radial)" />
        <defs>
          <radialGradient id="paint0_radial" cx="0" cy="0" r="1" gradientTransform="translate(200 200) scale(180)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#a5b4fc" />
            <stop offset="1" stopColor="#c4c5f5ff" stopOpacity="0.002" />
          </radialGradient>
        </defs>
      </svg>
      <svg className="dark:hidden absolute right-0 bottom-0 w-96 h-96 opacity-20 pointer-events-none select-none" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="50" y="50" width="300" height="300" rx="80" fill="url(#paint1_radial)" />
        <defs>
          <radialGradient id="paint1_radial" cx="0" cy="0" r="1" gradientTransform="translate(200 200) scale(150)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f472b6" />
            <stop offset="1" stopColor="#f472b6" stopOpacity="0.1" />
          </radialGradient>
        </defs>
      </svg>

      <main className="flex-grow flex flex-col items-center justify-center py-12 sm:py-20 px-4 sm:px-6 text-center container mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold leading-tight">{t("landing_hero_title")}</h2>
        <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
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

      <section className="py-12 sm:py-20 px-4 sm:px-6 text-gray-800 dark:text-gray-200">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-center">{t("features_title")}</h3>
          <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="p-6 rounded-lg shadow-md backdrop-blur-sm bg-white/10 dark:bg-gray-800/80">
              <h4 className="text-xl font-semibold">{t("problem_tracking_title")}</h4>
              <p className="mt-2 text-gray-600 dark:text-gray-300">{t("problem_tracking_description")}</p>
            </div>
            <div className="p-6 rounded-lg shadow-md backdrop-blur-sm bg-white/10 dark:bg-gray-800/80">
              <h4 className="text-xl font-semibold">{t("progress_visualization_title")}</h4>
              <p className="mt-2 text-gray-600 dark:text-gray-300">{t("progress_visualization_description")}</p>
            </div>
            <div className="p-6 rounded-lg shadow-md backdrop-blur-sm bg-white/10 dark:bg-gray-800/80">
              <h4 className="text-xl font-semibold">{t("stay_motivated_title")}</h4>
              <p className="mt-2 text-gray-600 dark:text-gray-300">{t("stay_motivated_description")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-2xl sm:text-3xl font-bold">{t("what_users_say_title")}</h3>
          <div className="mt-8">
            <Avatar className="mx-auto w-16 h-16">
              <AvatarImage src="https://media.licdn.com/dms/image/v2/D4D03AQGBPE5g3c-qkw/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1688022126382?e=1756944000&v=beta&t=L4bUcQuVqrDdkfnwxzooNFdth1OXRw74LRnsdKW-nM0" alt="Landing page avatar" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-300">{t("user_quote")}</p>
            <p className="mt-2 font-semibold">{t("happy_user")}</p>
          </div>
        </div>
      </section>

      <footer className="py-6 px-4 sm:px-6 border-t mt-auto">
        <p className="text-center text-gray-500 dark:text-gray-400 text-sm">&copy; 2025 LeetCode Tracker. {t("all_rights_reserved")}</p>
      </footer>
    </div>
  )
}