<script setup lang="ts">
import type { Issue, IssueLabel } from '~/composables/useIssueHub'
const { repositories, issues, openCount, closedCount, createIssue, updateIssueState } = useIssueHub()
const search = ref('')
const stateFilter = ref('all')
const repoFilter = ref('all')
const labelFilter = ref('all')
const createOpen = ref(false)
const selectedIssue = ref<Issue | null>(null)

const labels: IssueLabel[] = ['bug', 'feature', 'documentation', 'enhancement', 'question']
const filteredIssues = computed(() => issues.value.filter(issue => {
  const q = search.value.toLowerCase().trim()
  const repo = repositories.value.find(r => r.id === issue.repositoryId)
  return (!q || `${issue.title} ${issue.body} ${issue.author} ${repo?.fullName}`.toLowerCase().includes(q))
    && (stateFilter.value === 'all' || issue.state === stateFilter.value)
    && (repoFilter.value === 'all' || issue.repositoryId === repoFilter.value)
    && (labelFilter.value === 'all' || issue.labels.includes(labelFilter.value as IssueLabel))
}).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()))

function repoFor(issue: Issue) { return repositories.value.find(repo => repo.id === issue.repositoryId)! }
function handleCreate(input: Parameters<typeof createIssue>[0]) {
  const issue = createIssue(input)
  createOpen.value = false
  selectedIssue.value = issue
}
function handleStateChange(id: number, state: 'open' | 'closed') {
  updateIssueState(id, state)
  selectedIssue.value = null
}
</script>

<template>
  <div class="app-shell">
    <AppSidebar />
    <main class="main-area">
      <header class="topbar">
        <div class="breadcrumbs"><NuxtLink to="/">Workspace</NuxtLink><span class="crumb-slash">/</span><strong>All issues</strong></div>
        <div class="topbar-right"><span class="sync-indicator"><span></span> Demo data</span><span class="avatar avatar-purple top-avatar">FM</span></div>
      </header>
      <div class="page-content">
        <section class="welcome-row">
          <div><div class="eyebrow">WORKSPACE / ISSUES</div><h1>All issues</h1><p class="page-subtitle">A unified view of issues across your repositories.</p></div>
          <button class="button button-primary" @click="createOpen = true"><span class="plus">＋</span> New issue</button>
        </section>

        <div class="issue-summary-line">
          <span><b>{{ issues.length }}</b> total</span><span class="summary-separator">·</span>
          <span class="summary-open">◉ {{ openCount }} open</span><span class="summary-separator">·</span>
          <span class="summary-closed">✓ {{ closedCount }} closed</span>
        </div>

        <section class="all-issues-panel">
          <div class="all-issues-toolbar">
            <label class="search-box large-search"><span>⌕</span><input v-model="search" placeholder="Search by title, description, or author..." /></label>
            <select v-model="repoFilter" class="filter-select"><option value="all">All repositories</option><option v-for="repo in repositories" :key="repo.id" :value="repo.id">{{ repo.fullName }}</option></select>
            <select v-model="stateFilter" class="filter-select"><option value="all">All statuses</option><option value="open">Open</option><option value="closed">Closed</option></select>
            <select v-model="labelFilter" class="filter-select"><option value="all">All labels</option><option v-for="label in labels" :key="label" :value="label">{{ label }}</option></select>
          </div>
          <div class="all-issue-header"><span>ISSUE</span><span>ASSIGNEE</span><span>UPDATED</span><span>STATUS</span></div>
          <div class="issue-list">
            <IssueRow v-for="issue in filteredIssues" :key="issue.id" :issue="issue" :repository="repoFor(issue)" @open="selectedIssue = $event" />
            <div v-if="!filteredIssues.length" class="empty-state"><span class="empty-icon">⌕</span><strong>No matching issues</strong><p>Try adjusting the filters.</p></div>
          </div>
          <div class="list-footer"><span>{{ filteredIssues.length }} issues</span><button class="text-button" @click="search = ''; stateFilter = 'all'; repoFilter = 'all'; labelFilter = 'all'">Clear filters</button></div>
        </section>
        <footer class="app-footer"><span>IssueHub <span class="footer-dot">·</span> Phase 1 prototype</span><span>Built for teams who ship together.</span></footer>
      </div>
    </main>
    <CreateIssueModal :open="createOpen" :repositories="repositories" @close="createOpen = false" @create="handleCreate" />
    <IssueDetailModal :issue="selectedIssue" :repository="selectedIssue ? repoFor(selectedIssue) : undefined"
      @close="selectedIssue = null" @toggle-state="handleStateChange" />
  </div>
</template>
