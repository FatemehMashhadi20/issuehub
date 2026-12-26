import { computed, onMounted, ref, watch } from 'vue'

export type IssueStatus = 'open' | 'closed'
export type IssueLabel = 'bug' | 'feature' | 'documentation' | 'enhancement' | 'question'

export interface Repository {
  id: string
  name: string
  fullName: string
  description: string
  color: string
  isPrivate: boolean
}

export interface Issue {
  id: number
  number: number
  title: string
  body: string
  state: IssueStatus
  repositoryId: string
  author: string
  assignees: string[]
  labels: IssueLabel[]
  createdAt: string
  updatedAt: string
  comments: number
}

const STORAGE_KEY = 'issuehub-phase1-v1'

const seedRepositories: Repository[] = [
  { id: 'frontend', name: 'frontend', fullName: 'acme/frontend', description: 'Web application and user interface', color: '#8b5cf6', isPrivate: true },
  { id: 'backend', name: 'backend', fullName: 'acme/backend', description: 'Core API and business logic', color: '#0ea5e9', isPrivate: true },
  { id: 'mobile', name: 'mobile-app', fullName: 'acme/mobile-app', description: 'iOS and Android applications', color: '#f59e0b', isPrivate: true }
]

const seedIssues: Issue[] = [
  { id: 101, number: 128, title: 'Fix session expiration after refreshing the page', body: 'Users are redirected to the sign-in page after refreshing a page, even when their session is still valid.', state: 'open', repositoryId: 'frontend', author: 'sarahchen', assignees: ['alexm'], labels: ['bug'], createdAt: '2026-12-22T14:20:00Z', updatedAt: '2026-12-24T10:15:00Z', comments: 6 },
  { id: 102, number: 127, title: 'Add keyboard navigation to command menu', body: 'Support arrow keys, Enter, and Escape in the command menu.', state: 'open', repositoryId: 'frontend', author: 'alexm', assignees: ['alexm', 'jordan'], labels: ['enhancement'], createdAt: '2026-12-21T09:00:00Z', updatedAt: '2026-12-23T16:40:00Z', comments: 3 },
  { id: 103, number: 126, title: 'Document the new onboarding flow', body: 'Update the contributor documentation with the latest onboarding steps.', state: 'closed', repositoryId: 'frontend', author: 'jordan', assignees: ['jordan'], labels: ['documentation'], createdAt: '2026-12-18T12:00:00Z', updatedAt: '2026-12-20T12:00:00Z', comments: 2 },
  { id: 104, number: 84, title: 'Return consistent validation errors from API', body: 'Standardize validation response format across endpoints.', state: 'open', repositoryId: 'backend', author: 'mika', assignees: ['mika'], labels: ['enhancement'], createdAt: '2026-12-23T08:30:00Z', updatedAt: '2026-12-24T08:10:00Z', comments: 4 },
  { id: 105, number: 83, title: 'Prevent duplicate webhook processing', body: 'Add idempotency protection for webhook events that are delivered more than once.', state: 'open', repositoryId: 'backend', author: 'sarahchen', assignees: ['alexm'], labels: ['bug'], createdAt: '2026-12-19T11:45:00Z', updatedAt: '2026-12-24T11:00:00Z', comments: 8 },
  { id: 106, number: 82, title: 'Add API pagination examples', body: 'Provide request and response examples for cursor-based pagination.', state: 'closed', repositoryId: 'backend', author: 'jordan', assignees: [], labels: ['documentation'], createdAt: '2026-12-16T13:00:00Z', updatedAt: '2026-12-18T15:30:00Z', comments: 1 },
  { id: 107, number: 42, title: 'Improve offline error messaging', body: 'Show a helpful message and retry action when the device loses connectivity.', state: 'open', repositoryId: 'mobile', author: 'alexm', assignees: ['mika'], labels: ['bug', 'enhancement'], createdAt: '2026-12-24T09:10:00Z', updatedAt: '2026-12-24T09:10:00Z', comments: 0 },
  { id: 108, number: 41, title: 'Explore biometric sign-in', body: 'Investigate Face ID and fingerprint sign-in support.', state: 'open', repositoryId: 'mobile', author: 'mika', assignees: ['sarahchen'], labels: ['feature'], createdAt: '2026-12-17T10:00:00Z', updatedAt: '2026-12-22T14:00:00Z', comments: 5 },
  { id: 109, number: 40, title: 'Clarify permission prompt copy', body: 'Review notification permission text for clarity.', state: 'closed', repositoryId: 'mobile', author: 'sarahchen', assignees: [], labels: ['question'], createdAt: '2026-12-12T08:00:00Z', updatedAt: '2026-12-15T08:00:00Z', comments: 2 }
]

export function useIssueHub() {
  // Nuxt useState keeps demo state request-scoped during SSR and shared across components.
  const repositories = useState<Repository[]>('issuehub-repositories', () => seedRepositories)
  const issues = useState<Issue[]>('issuehub-issues', () => seedIssues.map(issue => ({ ...issue })))
  const hydrated = useState<boolean>('issuehub-hydrated', () => false)

  const openCount = computed(() => issues.value.filter(issue => issue.state === 'open').length)
  const closedCount = computed(() => issues.value.filter(issue => issue.state === 'closed').length)
  const bugCount = computed(() => issues.value.filter(issue => issue.state === 'open' && issue.labels.includes('bug')).length)

  onMounted(() => {
    if (hydrated.value) return
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed.issues)) issues.value = parsed.issues
      }
    } catch {
      // If stored data is invalid, keep the sample data.
    }
    hydrated.value = true
  })

  watch(issues, (value) => {
    if (import.meta.client && hydrated.value) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ issues: value }))
    }
  }, { deep: true })

  function createIssue(input: {
    title: string
    body: string
    repositoryId: string
    labels: IssueLabel[]
    assignees: string[]
  }) {
    const repositoryIssues = issues.value.filter(issue => issue.repositoryId === input.repositoryId)
    const nextNumber = Math.max(0, ...repositoryIssues.map(issue => issue.number)) + 1
    const now = new Date().toISOString()
    const issue: Issue = {
      id: Date.now(),
      number: nextNumber,
      title: input.title.trim(),
      body: input.body.trim(),
      state: 'open',
      repositoryId: input.repositoryId,
      author: 'you',
      assignees: input.assignees,
      labels: input.labels,
      createdAt: now,
      updatedAt: now,
      comments: 0
    }
    issues.value = [issue, ...issues.value]
    return issue
  }

  function updateIssueState(id: number, state: IssueStatus) {
    issues.value = issues.value.map(issue =>
      issue.id === id ? { ...issue, state, updatedAt: new Date().toISOString() } : issue
    )
  }

  function resetDemoData() {
    issues.value = seedIssues.map(issue => ({ ...issue }))
    if (import.meta.client) localStorage.removeItem(STORAGE_KEY)
  }

  return { repositories, issues, openCount, closedCount, bugCount, createIssue, updateIssueState, resetDemoData }
}
