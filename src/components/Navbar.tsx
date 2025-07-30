'use client'

import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useSession, signOut } from 'next-auth/react'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'

export default function Navbar() {
  const router = useRouter()
  const { t, i18n } = useTranslation()
  const { status } = useSession()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="py-4 px-4 sm:px-6 flex justify-between items-center border-b relative">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => router.push('/')}>
        <Image
          src="/logo.png"
          alt="LeetCode Tracker"
          width={24}
          height={24}
          className="w-6 h-6"
        />
        <h1 className="text-xl sm:text-2xl font-bold">LeetCode Tracker</h1>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-2">
        <Select value={i18n.language} onValueChange={(value) => i18n.changeLanguage(value)}>
          <SelectTrigger className="w-[120px]">
            <SelectValue placeholder={t("profile_language_selector")} />
          </SelectTrigger>
          <SelectContent className="z-50">
            <SelectItem value="en">{t("english")}</SelectItem>
            <SelectItem value="fr">{t("french")}</SelectItem>
            <SelectItem value="ja">{t("japanese")}</SelectItem>
            <SelectItem value="zh">{t("chinese")}</SelectItem>
            <SelectItem value="hi">{t("hindi")}</SelectItem>
          </SelectContent>
        </Select>
        {status === "authenticated" ? (
          <>
            <Button variant="ghost" onClick={() => router.push('/dashboard')}>{t("dashboard_title")}</Button>
            <Button variant="ghost" onClick={() => router.push('/analysis')}>{t("analysis_button")}</Button>
            <Button variant="ghost" onClick={() => router.push('/profile')}>{t("profile_button")}</Button>
            <Button variant="ghost" onClick={() => signOut({ callbackUrl: '/', redirect: true })}>{t("sign_out_button")}</Button>
          </>
        ) : (
          <>
            <Button variant="ghost" onClick={() => router.push('/login')}>{t("login_button")}</Button>
            <Button onClick={() => router.push('/signup')} className="ml-2">{t("signup_button")}</Button>
          </>
        )}
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden flex items-center gap-2">
        <Select value={i18n.language} onValueChange={(value) => i18n.changeLanguage(value)}>
          <SelectTrigger className="w-[100px]">
            <SelectValue placeholder="Lang" />
          </SelectTrigger>
          <SelectContent className="z-50">
            <SelectItem value="en">{t("english")}</SelectItem>
            <SelectItem value="fr">{t("french")}</SelectItem>
            <SelectItem value="ja">{t("japanese")}</SelectItem>
            <SelectItem value="zh">{t("chinese")}</SelectItem>
            <SelectItem value="hi">{t("hindi")}</SelectItem>
          </SelectContent>
        </Select>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`absolute top-full left-0 right-0 bg-white border-b border-gray-200 md:hidden transition-all duration-300 ease-in-out overflow-hidden z-50 ${isMobileMenuOpen
          ? 'max-h-96 opacity-100'
          : 'max-h-0 opacity-0'
          }`}
      >
        <div className="px-4 py-2 space-y-2">
          {status === "authenticated" ? (
            <>
              <Button
                variant="ghost"
                onClick={() => {
                  router.push('/dashboard')
                  setIsMobileMenuOpen(false)
                }}
                className="w-full justify-start"
              >
                {t("dashboard_title")}
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  router.push('/profile')
                  setIsMobileMenuOpen(false)
                }}
                className="w-full justify-start"
              >
                {t("analysis_button")}
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  router.push('/profile')
                  setIsMobileMenuOpen(false)
                }}
                className="w-full justify-start"
              >
                {t("profile_button")}
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  signOut({ callbackUrl: '/', redirect: true })
                  setIsMobileMenuOpen(false)
                }}
                className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                {t("sign_out_button")}
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                onClick={() => {
                  router.push('/login')
                  setIsMobileMenuOpen(false)
                }}
                className="w-full justify-start"
              >
                {t("login_button")}
              </Button>
              <Button
                onClick={() => {
                  router.push('/signup')
                  setIsMobileMenuOpen(false)
                }}
                className="w-full"
              >
                {t("signup_button")}
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}