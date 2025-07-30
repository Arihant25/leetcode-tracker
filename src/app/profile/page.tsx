'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Toaster, toast } from 'sonner'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'


import { useTranslation } from 'react-i18next'
import { ProfileSkeleton } from '@/components/ProfileSkeleton'



const leetcodeLanguages = [
  'C++',
  'Java',
  'Python',
  'C',
  'C#',
  'JavaScript',
  'TypeScript',
  'PHP',
  'Swift',
  'Kotlin',
  'Dart',
  'Go',
  'Ruby',
  'Scala',
  'Rust',
  'Racket',
  'Erlang',
  'Elixir',
  'Bash',
  'SQL',
  'MySQL',
  'MS SQL Server',
  'Oracle',
]

export default function ProfilePage() {
  const router = useRouter()
  const { t, i18n } = useTranslation()
  const [defaultLanguage, setDefaultLanguage] = useState('')
  const [languageSuggestions, setLanguageSuggestions] = useState<string[]>([])
  const [newUsername, setNewUsername] = useState('')
  const [currentUsername, setCurrentUsername] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const { theme, setTheme } = useTheme()
  const [color, setColor] = useState('default');
  const { data: session, status, update } = useSession()
  const [totalProblems, setTotalProblems] = useState(0)

  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false)

  // Function to get avatar background color class
  const getAvatarBgColor = () => {
    if (color === 'default') {
      return 'bg-gray-500' // Grey for both light and dark mode when default is selected
    }
    return `bg-${color}-500` // Use the selected color
  }


  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    }
  }, [status, router])

  useEffect(() => {
    const savedLanguage = localStorage.getItem('defaultLanguage')
    if (savedLanguage) {
      setDefaultLanguage(savedLanguage)
    }
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      setTheme(savedTheme as string)
    }
    const savedColor = localStorage.getItem('color')
    if (savedColor) {
      setColor(savedColor)
      document.documentElement.setAttribute('data-color', savedColor)
    }

  }, [setTheme])

  useEffect(() => {
    if (session?.user?.name) {
      setCurrentUsername(session.user.name)
      setNewUsername(session.user.name)
    }
  }, [session])

  useEffect(() => {
    const fetchProblemsCount = async () => {
      if (!session?.user?.id) return

      try {
        const res = await fetch('/api/problems')
        if (res.ok) {
          const problems = await res.json()
          setTotalProblems(problems.length)
        }
      } catch (error) {
        console.error('Error fetching problems count:', error)
      }
    }

    if (status === 'authenticated') {
      fetchProblemsCount()
    }
  }, [session, status])



  const handleLanguageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setDefaultLanguage(value)
    localStorage.setItem('defaultLanguage', value)
    if (value) {
      setLanguageSuggestions(
        leetcodeLanguages.filter((lang) =>
          lang.toLowerCase().includes(value.toLowerCase())
        )
      )
    } else {
      setLanguageSuggestions([])
    }
  }

  const handleSelectLanguage = (lang: string) => {
    setDefaultLanguage(lang)
    localStorage.setItem('defaultLanguage', lang)
    setLanguageSuggestions([])
  }

  const handleChangeUsername = async () => {
    if (!newUsername) {
      toast.error('Please enter a new username.')
      return
    }

    try {
      const res = await fetch('/api/user', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newUsername }),
      })

      if (res.ok) {
        toast.success('Username updated successfully!')
        setCurrentUsername(newUsername)
        update({ name: newUsername }) // Update session with new username
      } else {
        const { message } = await res.json()
        toast.error(message || 'Failed to update username.')
      }
    } catch (error) {
      console.error('Error updating username:', error)
      toast.error('An unexpected error occurred.')
    }
  }

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('Please fill in all password fields.')
      return
    }

    if (newPassword !== confirmPassword) {
      toast.error('New password and confirm password do not match.')
      return
    }

    if (newPassword.length < 6) {
      toast.error('New password must be at least 6 characters long.')
      return
    }

    try {
      const res = await fetch('/api/user', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      })

      if (res.ok) {
        toast.success('Password updated successfully!')
        setCurrentPassword('')
        setNewPassword('')
        setConfirmPassword('')
      } else {
        const { message } = await res.json()
        toast.error(message || 'Failed to update password.')
      }
    } catch (error) {
      console.error('Error updating password:', error)
      toast.error('An unexpected error occurred.')
    }
  }

  const handleResetProfile = async () => {
    // No longer need browser confirm, using Dialog instead
    // if (!confirm("Are you sure you want to reset your profile? This action cannot be undone.")) {
    //   return
    // }

    try {
      const res = await fetch("/api/user", {
        method: "DELETE",
      })

      const data = await res.json()

      if (res.ok) {
        toast.success(data.message)
        await signOut({ callbackUrl: "/login" })
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.error("Error resetting profile:", error)
      toast.error("An unexpected error occurred.")
    }
  }



  if (status === 'loading') {
    return <ProfileSkeleton />
  }

  return (
    <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <Toaster />
      <Card className="mb-6">
        <CardContent className="flex flex-col sm:flex-row items-center p-6">
          <Avatar className="h-16 w-16 mb-4 sm:mb-0 sm:mr-4">
            <AvatarFallback className={`${getAvatarBgColor()} text-white`}>{currentUsername ? currentUsername.charAt(0).toUpperCase() : 'U'}</AvatarFallback>
          </Avatar>
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-semibold">{currentUsername}</h2>
            <p className="text-gray-500">{t("profile_total_problems", { count: totalProblems })}</p>
          </div>
        </CardContent>
      </Card>



      <Card className="mb-6">
        <CardHeader>
          <CardTitle>{t("profile_general_settings_title")}</CardTitle>
          <CardDescription>{t("profile_general_settings_description")}</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="default-language" className="block text-sm font-medium text-gray-700">
              {t("profile_default_language_label")}
            </label>
            <div className="mt-1">
              <Input
                id="default-language"
                value={defaultLanguage}
                onChange={handleLanguageChange}
                placeholder={t("select_language_placeholder")}
              />
              {languageSuggestions.length > 0 && (
                <ul className="border rounded-md mt-1 max-h-40 overflow-y-auto bg-white z-10 relative">
                  {languageSuggestions.map((lang) => (
                    <li
                      key={lang}
                      className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                      onClick={() => handleSelectLanguage(lang)}
                    >
                      {lang}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <div>
            <label htmlFor="theme" className="block text-sm font-medium text-gray-700">
              {t("profile_theme_label")}
            </label>
            <div className="mt-1">
              <Select value={theme} onValueChange={(value) => {
                setTheme(value)
                localStorage.setItem('theme', value)
              }}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder={t("select_a_theme")} />
                </SelectTrigger>
                <SelectContent className="z-50">
                  <SelectItem value="system">{t("system_theme")}</SelectItem>
                  <SelectItem value="light">{t("light_theme")}</SelectItem>
                  <SelectItem value="dark">{t("dark_theme")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <label htmlFor="color" className="block text-sm font-medium text-gray-700">
              {t("profile_color_label")}
            </label>
            <div className="mt-1">
              <Select value={color} onValueChange={(value) => {
                setColor(value)
                localStorage.setItem('color', value)
                document.documentElement.setAttribute('data-color', value)
              }}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder={t("select_a_color")} />
                </SelectTrigger>
                <SelectContent className="z-50">
                  <SelectItem value="default">{t("default_color")}</SelectItem>
                  <SelectItem value="red">{t("red_color")}</SelectItem>
                  <SelectItem value="green">{t("green_color")}</SelectItem>
                  <SelectItem value="yellow">{t("yellow_color")}</SelectItem>
                  <SelectItem value="blue">{t("blue_color")}</SelectItem>
                  <SelectItem value="orange">{t("orange_color")}</SelectItem>
                  <SelectItem value="pink">{t("pink_color")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <label htmlFor="language-selector" className="block text-sm font-medium text-gray-700">
              {t("profile_language_selector")}
            </label>
            <div className="mt-1">
              <Select value={i18n.language} onValueChange={(value) => i18n.changeLanguage(value)}>
                <SelectTrigger className="w-[180px]">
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
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>{t("profile_account_settings_title")}</CardTitle>
          <CardDescription>{t("profile_account_settings_description")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700">
              {t("profile_username_label")}
            </label>
            <div className="mt-1 flex space-x-2 items-end">
              <Input
                id="username"
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                placeholder={t("enter_new_username_placeholder")}
                className="flex-grow"
              />
              <Button onClick={handleChangeUsername}>{t("profile_change_username_button")}</Button>
            </div>
          </div>

          <div className="pt-4 border-t">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Change Password</h4>
            <div className="space-y-3">
              <div>
                <label htmlFor="current-password" className="block text-sm font-medium text-gray-700">
                  Current Password
                </label>
                <Input
                  id="current-password"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="mt-1"
                />
              </div>
              <div>
                <label htmlFor="new-password" className="block text-sm font-medium text-gray-700">
                  New Password
                </label>
                <Input
                  id="new-password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="mt-1"
                />
              </div>
              <div>
                <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700">
                  Confirm New Password
                </label>
                <div className="mt-1 flex space-x-2 items-end">
                  <Input
                    id="confirm-password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    className="flex-grow"
                  />
                  <Button onClick={handleChangePassword}>Change Password</Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button variant="destructive" onClick={() => setIsConfirmDialogOpen(true)}>
            {t("profile_delete_account_button")}
          </Button>
        </CardFooter>
      </Card>

      <Dialog open={isConfirmDialogOpen} onOpenChange={setIsConfirmDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("profile_delete_account_dialog_title")}</DialogTitle>
            <DialogDescription>
              {t("profile_delete_account_dialog_description")}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsConfirmDialogOpen(false)}>
              {t("cancel_button")}
            </Button>
            <Button variant="destructive" onClick={handleResetProfile}>
              {t("profile_delete_account_button")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
