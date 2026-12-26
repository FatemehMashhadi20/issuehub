<script setup lang="ts">
import type { Issue } from '~/composables/useIssueHub'
const { repositories, issues, openCount, closedCount, bugCount, createIssue, updateIssueState } = useIssueHub()
const selectedRepository = ref('all')
const search = ref('')
const createOpen = ref(false)
const selectedIssue = ref<Issue | null>(null)

const filteredIssues = computed(() => {
  const query = search.value.trim().toLowerCase()
  return issues.value.filter(issue => {
    const repoMatches = selectedRepository.value === 'all' || issue.repositoryId === selectedRepository.value
    const repo = repositories.value.find(item => item.id === issue.repositoryId)
    const searchMatches = !query || [issue.title, issue.body, issue.author, repo?.fullName || ''].join(' ').toLowerCase().includes(query)
    return repoMatches && searchMatches
  }).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
})

const recentIssues = computed(() => filteredIssues.value.slice(0, 6))
const activeRepoName = computed(() => selectedRepository.value === 'all'
  ? 'All repositories'
  : repositories.value.find(repo => repo.id === selectedRepository.value)?.fullName || 'Repository')

function repoFor(issue: Issue) {
  return repositories.value.find(repo => repo.id === issue.repositoryId)!
}

function handleCreate(input: Parameters<typeof createIssue>[0]) {
  const issue = createIssue(input)
  selectedRepository.value = 'all'
  createOpen.value = false
  selectedIssue.value = issue
}

function handleStateChange(id: number, state: 'open' | 'closed') {
  updateIssueState(id, state)
  selectedIssue.value = null
}

function selectRepo(id: string) {
  selectedRepository.value = selectedRepository.value === id ? 'all' : id
}

const repositoryIssueCount = (id: string) => issues.value.filter(issue => issue.repositoryId === id).length
</script>

<template>
  <div class="app-shell">
    <AppSidebar :selected-repository="selectedRepository" @select-repository="selectRepo" />
    <main class="main-area">
      <header class="topbar">
        <div class="breadcrumbs"><span>Workspace</span><span class="crumb-slash">/</span><strong>Overview</strong></div>
        <div class="topbar-right">
          <span class="sync-indicator"><span></span> Demo data</span>
          <button class="avatar avatar-purple top-avatar" aria-label="User profile">FM</button>
        </div>
      </header>

      <div class="page-content">
        <section class="welcome-row">
          <div>
            <div class="eyebrow">THURSDAY, DECEMBER 25, 2026</div>
            <h1>Good evening, Fatemeh <span class="wave">✳</span></h1>
            <p class="page-subtitle">Here's what's happening across your repositories.</p>
          </div>
          <button class="button button-primary new-issue-button" @click="createOpen = true">
            <span class="plus">＋</span> New issue
          </button>
        </section>

        <section class="stats-grid" aria-label="Issue statistics">
          <article class="stat-card">
            <div class="stat-top"><span>Total issues</span><span class="stat-icon icon-gray">☷</span></div>
            <div class="stat-number">{{ issues.length }}</div>
            <div class="stat-foot">Across {{ repositories.length }} repositories</div>
          </article>
          <article class="stat-card">
            <div class="stat-top"><span>Open issues</span><span class="stat-icon icon-green">◉</span></div>
            <div class="stat-number">{{ openCount }}</div>
            <div class="stat-foot"><span class="tiny-green">●</span> Need attention</div>
          </article>
          <article class="stat-card">
            <div class="stat-top"><span>Closed issues</span><span class="stat-icon icon-purple">✓</span></div>
            <div class="stat-number">{{ closedCount }}</div>
            <div class="stat-foot">Successfully resolved</div>
          </article>
          <article class="stat-card">
            <div class="stat-top"><span>Open bugs</span><span class="stat-icon icon-red">⌁</span></div>
            <div class="stat-number">{{ bugCount }}</div>
            <div class="stat-foot">Across all repositories</div>
          </article>
        </section>

        <section class="repository-section">
          <div class="section-heading">
            <div><h2>Repositories</h2><p>Issues grouped by your connected repositories</p></div>
            <span class="subtle-link">{{ repositories.length }} connected</span>
          </div>
          <div class="repository-grid">
            <button v-for="repo in repositories" :key="repo.id"
              class="repository-card" :class="{ 'repo-card-active': selectedRepository === repo.id }"
              @click="selectRepo(repo.id)">
              <div class="repo-card-top">
                <span class="repo-symbol" :style="{ color: repo.color }">◈</span>
                <span class="private-label">⌑ Private</span>
                <span class="repo-open-arrow">↗</span>
              </div>
              <strong>{{ repo.fullName }}</strong>
              <p>{{ repo.description }}</p>
              <div class="repo-card-bottom">
                <span><i class="repo-dot" :style="{ background: repo.color }"></i>{{ repositoryIssueCount(repo.id) }} issues</span>
                <span>{{ issues.filter(i => i.repositoryId === repo.id && i.state === 'open').length }} open</span>
              </div>
            </button>
          </div>
        </section>

        <section class="issues-section">
          <div class="section-heading issue-heading">
            <div><h2>Recent issues</h2><p>Stay on top of the latest updates</p></div>
            <NuxtLink to="/issues" class="subtle-link">View all issues <span>→</span></NuxtLink>
          </div>
          <div class="issue-toolbar">
            <div class="issue-filter-tabs">
              <button class="filter-tab" :class="{ active: selectedRepository === 'all' }" @click="selectedRepository = 'all'">All repositories</button>
              <button v-for="repo in repositories" :key="repo.id" class="filter-tab"
                :class="{ active: selectedRepository === repo.id }" @click="selectedRepository = repo.id">
                {{ repo.name }}
              </button>
            </div>
            <label class="search-box"><span>⌕</span><input v-model="search" placeholder="Search issues..." /><kbd>⌘ K</kbd></label>
          </div>
          <div class="issue-list">
            <IssueRow v-for="issue in recentIssues" :key="issue.id" :issue="issue"
              :repository="repoFor(issue)" @open="selectedIssue = $event" />
            <div v-if="!recentIssues.length" class="empty-state">
              <span class="empty-icon">⌕</span><strong>No issues found</strong>
              <p>Try changing your search or repository filter.</p>
            </div>
          </div>
          <div class="list-footer"><span>Showing {{ recentIssues.length }} of {{ filteredIssues.length }} issues</span><span>Sorted by last updated</span></div>
        </section>

        <footer class="app-footer">
          <span>IssueHub <span class="footer-dot">·</span> Phase 1 prototype</span>
          <span>Built for teams who ship together.</span>
        </footer>
      </div>
    </main>

    <CreateIssueModal :open="createOpen" :repositories="repositories"
      :initial-repository="selectedRepository === 'all' ? undefined : selectedRepository"
      @close="createOpen = false" @create="handleCreate" />
    <IssueDetailModal :issue="selectedIssue"
      :repository="selectedIssue ? repoFor(selectedIssue) : undefined"
      @close="selectedIssue = null" @toggle-state="handleStateChange" />
  </div>
</template>
