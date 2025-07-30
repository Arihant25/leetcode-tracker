'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Toaster, toast } from 'sonner'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Calendar } from '@/components/ui/calendar'
import { format, isToday } from 'date-fns'
import { Trash2, ChevronUp, ChevronDown, Plus, Calendar as CalendarIcon } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { DashboardSkeleton } from '@/components/DashboardSkeleton'
import { IProblem } from '@/types/problem'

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

export default function DashboardPage() {
  const { status } = useSession()
  const router = useRouter()
  const { t } = useTranslation()
  const [problems, setProblems] = useState<IProblem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    }
  }, [status, router])
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [language, setLanguage] = useState('')
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false)
  const [isAddProblemDialogOpen, setIsAddProblemDialogOpen] = useState(false)
  const [duplicateProblem, setDuplicateProblem] = useState<IProblem | null>(null)
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([])
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>([])
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [sortColumn, setSortColumn] = useState<string | null>(null)
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null)
  const [languageSuggestions, setLanguageSuggestions] = useState<string[]>([])

  // Add problem form state
  const [problemLink, setProblemLink] = useState('')
  const [problemDate, setProblemDate] = useState<Date | undefined>(new Date())
  const [problemLanguage, setProblemLanguage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const fetchProblems = useCallback(async () => {
    setIsLoading(true)
    const queryParams = new URLSearchParams()
    selectedLanguages.forEach(lang => queryParams.append('language', lang))
    selectedDifficulties.forEach(diff => queryParams.append('difficulty', diff))
    selectedTags.forEach(tag => queryParams.append('tag', tag))

    const res = await fetch(`/api/problems?${queryParams.toString()}`)
    const data = await res.json()
    console.log("Problems fetched from API:", data)
    setProblems(data)
    setIsLoading(false)
  }, [selectedLanguages, selectedDifficulties, selectedTags])

  useEffect(() => {
    const savedLanguage = localStorage.getItem('defaultLanguage')
    if (savedLanguage) {
      setLanguage(savedLanguage)
      setProblemLanguage(savedLanguage)
    }
  }, [])

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    } else if (status === 'authenticated') {
      fetchProblems()
    }
  }, [status, router, selectedLanguages, selectedDifficulties, selectedTags, fetchProblems])

  const handleUpdateProblemDate = async () => {
    if (!duplicateProblem || !date) return

    const res = await fetch(`/api/problems/${duplicateProblem._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dateSolved: date.toISOString(), language }),
    })

    if (res.ok) {
      setDate(new Date())
      setLanguage('')
      fetchProblems()
      setIsConfirmDialogOpen(false)
      setDuplicateProblem(null)
      toast.success('Problem date updated successfully!')
    } else {
      const { message } = await res.json()
      toast.error(message || 'Failed to update problem date.')
    }
  }

  const handleAddProblem = async () => {
    if (!problemLink || !problemDate || !problemLanguage) {
      toast.error('Please fill in all fields.')
      return
    }

    setIsSubmitting(true)

    try {
      const res = await fetch('/api/problems', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          link: problemLink,
          dateSolved: problemDate.toISOString(),
          language: problemLanguage,
        }),
      })

      const data = await res.json()

      if (res.ok) {
        toast.success(t('problem_added_success'))
        resetAddProblemForm()
        setIsAddProblemDialogOpen(false)
        fetchProblems()
      } else if (res.status === 409) {
        // Problem already exists, show confirmation dialog
        setDuplicateProblem(data.existingProblem)
        setDate(problemDate)
        setLanguage(problemLanguage)
        setIsAddProblemDialogOpen(false)
        setIsConfirmDialogOpen(true)
      } else {
        toast.error(data.message || t('failed_to_add_problem'))
      }
    } catch (error) {
      console.error('Error adding problem:', error)
      toast.error(t('failed_to_add_problem'))
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetAddProblemForm = () => {
    setProblemLink('')
    setProblemDate(new Date())
    const savedLanguage = localStorage.getItem('defaultLanguage')
    setProblemLanguage(savedLanguage || '')
    setLanguageSuggestions([])
  }

  const handleLanguageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setProblemLanguage(value)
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
    setProblemLanguage(lang)
    setLanguageSuggestions([])
  }

  const handleDeleteProblem = async (id: string) => {
    const res = await fetch(`/api/problems/${id}`, {
      method: 'DELETE',
    })

    if (res.ok) {
      fetchProblems()
      toast.success('Problem deleted successfully!')
    } else {
      const { message } = await res.json()
      toast.error(message || 'Failed to delete problem.')
    }
  }

  const daysSince = (dateString: string) => {
    const today = new Date()
    const solvedDate = new Date(dateString)
    const diffTime = Math.abs(today.getTime() - solvedDate.getTime())
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }

  const filteredProblems = problems.filter((problem) => {
    const matchesLanguage = selectedLanguages.length === 0 || selectedLanguages.includes(problem.language)
    const matchesDifficulty = selectedDifficulties.length === 0 || selectedDifficulties.includes(problem.difficulty)
    const matchesTags = selectedTags.length === 0 || selectedTags.some(tag => problem.tags.includes(tag))
    return matchesLanguage && matchesDifficulty && matchesTags
  })

  const sortedProblems = [...filteredProblems].sort((a, b) => {
    if (!sortColumn) {
      // Default sort by dateSolved (most recent first)
      return new Date(b.dateSolved).getTime() - new Date(a.dateSolved).getTime()
    }

    let valA: string | number
    let valB: string | number

    switch (sortColumn) {
      case 'title':
        valA = a.title.toLowerCase()
        valB = b.title.toLowerCase()
        break
      case 'difficulty':
        const difficultyOrder: { [key: string]: number } = { 'Easy': 1, 'Medium': 2, 'Hard': 3 }
        valA = difficultyOrder[a.difficulty]
        valB = difficultyOrder[b.difficulty]
        break
      case 'language':
        valA = a.language.toLowerCase()
        valB = b.language.toLowerCase()
        break
      case 'daysSinceSolved':
        valA = daysSince(a.dateSolved)
        valB = daysSince(b.dateSolved)
        break
      default:
        return 0
    }

    if (valA < valB) {
      return sortOrder === 'asc' ? -1 : 1
    }
    if (valA > valB) {
      return sortOrder === 'asc' ? 1 : -1
    }
    return 0
  })

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      if (sortOrder === 'asc') {
        setSortOrder('desc')
      } else if (sortOrder === 'desc') {
        setSortColumn(null) // Reset to default (dateSolved)
        setSortOrder(null)
      }
    } else {
      setSortColumn(column)
      setSortOrder('asc')
    }
  }

  if (status === 'loading' || isLoading) {
    return <DashboardSkeleton />
  }

  return (
    <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <Toaster />
      <h1 className="text-2xl font-bold mb-6">{t("dashboard_title")}</h1>

      <div className="flex flex-col sm:flex-row justify-between space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
        <Button onClick={() => setIsAddProblemDialogOpen(true)} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          {t("add_problem_button")}
        </Button>

        <div className="flex flex-col sm:flex-row justify-end space-y-4 sm:space-y-0 sm:space-x-4">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">{t("languages_filter")}{selectedLanguages.length > 0 ? ` (${selectedLanguages.length})` : ''}</Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0">
              <div className="flex flex-col p-4">
                {[...new Set(problems.map(p => p.language))].sort().map((lang) => (
                  <div key={lang} className="flex items-center space-x-2">
                    <Checkbox
                      id={lang}
                      checked={selectedLanguages.includes(lang)}
                      onCheckedChange={(checked) => {
                        setSelectedLanguages((prev) =>
                          checked
                            ? [...prev, lang]
                            : prev.filter((item) => item !== lang)
                        )
                      }}
                    />
                    <label htmlFor={lang} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      {lang}
                    </label>
                  </div>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">{t("difficulty_filter")}{selectedDifficulties.length > 0 ? ` (${selectedDifficulties.length})` : ''}</Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0">
              <div className="flex flex-col p-4">
                {[...new Set(problems.map(p => p.difficulty))].sort((a, b) => {
                  const order = { 'Easy': 1, 'Medium': 2, 'Hard': 3 }
                  return order[a as keyof typeof order] - order[b as keyof typeof order]
                }).map((diff) => (
                  <div key={diff} className="flex items-center space-x-2">
                    <Checkbox
                      id={diff}
                      checked={selectedDifficulties.includes(diff)}
                      onCheckedChange={(checked) => {
                        setSelectedDifficulties((prev) =>
                          checked
                            ? [...prev, diff]
                            : prev.filter((item) => item !== diff)
                        )
                      }}
                    />
                    <label htmlFor={diff} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      {diff}
                    </label>
                  </div>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">{t("tags_filter")}{selectedTags.length > 0 ? ` (${selectedTags.length})` : ''}</Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0">
              <div className="flex flex-col p-4">
                {[...new Set(problems.flatMap(p => p.tags))].sort().map((tag) => (
                  <div key={tag} className="flex items-center space-x-2">
                    <Checkbox
                      id={tag}
                      checked={selectedTags.includes(tag)}
                      onCheckedChange={(checked) => {
                        setSelectedTags((prev) =>
                          checked
                            ? [...prev, tag]
                            : prev.filter((item) => item !== tag)
                        )
                      }}
                    />
                    <label htmlFor={tag} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      {tag}
                    </label>
                  </div>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <Dialog open={isConfirmDialogOpen} onOpenChange={setIsConfirmDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("problem_already_exists_title")}</DialogTitle>
            <DialogDescription>
              {t("problem_already_exists_description", {
                date: duplicateProblem && format(new Date(duplicateProblem.dateSolved), 'PPP'),
                language: duplicateProblem?.language,
                newDate: date && (isToday(date) ? t("today") : format(date, 'PPP'))
              })}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsConfirmDialogOpen(false)}>{t("cancel_button")}</Button>
            <Button onClick={handleUpdateProblemDate}>{t("update_date_button")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isAddProblemDialogOpen} onOpenChange={(open) => {
        setIsAddProblemDialogOpen(open)
        if (!open) {
          resetAddProblemForm()
        }
      }}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{t("add_problem_dialog_title")}</DialogTitle>
            <DialogDescription>
              {t("add_problem_dialog_description")}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="link">{t("link_label")}</Label>
              <Input
                id="link"
                placeholder="https://leetcode.com/problems/two-sum/"
                value={problemLink}
                onChange={(e) => setProblemLink(e.target.value)}
                disabled={isSubmitting}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="date">{t("date_solved_label")}</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="justify-start text-left font-normal"
                    disabled={isSubmitting}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {problemDate ? format(problemDate, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={problemDate}
                    onSelect={setProblemDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="language">{t("language_label")}</Label>
              <div className="relative">
                <Input
                  id="language"
                  value={problemLanguage}
                  onChange={handleLanguageChange}
                  placeholder="Select a language"
                  disabled={isSubmitting}
                />
                {languageSuggestions.length > 0 && (
                  <ul className="absolute top-full left-0 right-0 border rounded-md mt-1 max-h-40 overflow-y-auto bg-white dark:bg-gray-800 z-10">
                    {languageSuggestions.map((lang) => (
                      <li
                        key={lang}
                        className="px-3 py-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
                        onClick={() => handleSelectLanguage(lang)}
                      >
                        {lang}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddProblemDialogOpen(false)} disabled={isSubmitting}>
              {t("cancel_button")}
            </Button>
            <Button onClick={handleAddProblem} disabled={isSubmitting}>
              {isSubmitting ? t("loading") : t("add_problem_button_dialog")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead onClick={() => handleSort('title')} className="cursor-pointer">
                {t("title_table_head")} {sortColumn === 'title' && (sortOrder === 'asc' ? <ChevronUp className="inline-block h-4 w-4" /> : <ChevronDown className="inline-block h-4 w-4" />)}
              </TableHead>
              <TableHead onClick={() => handleSort('difficulty')} className="cursor-pointer">
                {t("difficulty_table_head")} {sortColumn === 'difficulty' && (sortOrder === 'asc' ? <ChevronUp className="inline-block h-4 w-4" /> : <ChevronDown className="inline-block h-4 w-4" />)}
              </TableHead>
              <TableHead onClick={() => handleSort('language')} className="cursor-pointer">
                {t("language_table_head")} {sortColumn === 'language' && (sortOrder === 'asc' ? <ChevronUp className="inline-block h-4 w-4" /> : <ChevronDown className="inline-block h-4 w-4" />)}
              </TableHead>
              <TableHead>{t("tags_table_head")}</TableHead>
              <TableHead onClick={() => handleSort('daysSinceSolved')} className="cursor-pointer">
                {t("days_since_solved_table_head")} {sortColumn === 'daysSinceSolved' && (sortOrder === 'asc' ? <ChevronUp className="inline-block h-4 w-4" /> : <ChevronDown className="inline-block h-4 w-4" />)}
              </TableHead>
              <TableHead>{t("actions_table_head")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedProblems.map((problem) => (
              <TableRow key={problem._id}>
                <TableCell>{problem.title}</TableCell>
                <TableCell>
                  <Badge variant={problem.difficulty === 'Easy' ? 'default' : problem.difficulty === 'Medium' ? 'secondary' : 'destructive'}>
                    {problem.difficulty}
                  </Badge>
                </TableCell>
                <TableCell>{problem.language}</TableCell>
                <TableCell className="flex gap-1 flex-wrap">
                  {problem.tags.map((tag) => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
                  ))}
                </TableCell>
                <TableCell>{daysSince(problem.dateSolved)}</TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteProblem(problem._id)}
                    className="text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}