<script setup lang="ts">
import type { Issue, Repository } from '~/composables/useIssueHub'
defineProps<{ issue: Issue; repository: Repository }>()
const emit = defineEmits<{ open: [issue: Issue] }>()
function relativeDate(date: string) {
  const days = Math.floor((Date.now() - new Date(date).getTime()) / 86400000)
  if (days <= 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 7) return `${days} days ago`
  return new Date(date).toLocaleDateString('en', { month: 'short', day: 'numeric' })
}
</script>

<template>
  <button class="issue-row" @click="emit('open', issue)">
    <span class="issue-state" :class="issue.state">
      <svg v-if="issue.state === 'open'" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.5" /></svg>
      <svg v-else viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.2 6.5 11 13 4.8" /></svg>
    </span>
    <span class="issue-main">
      <span class="issue-title">{{ issue.title }}</span>
      <span class="issue-meta">
        <span class="issue-number">{{ repository.name }} #{{ issue.number }}</span>
        <IssueLabel v-for="label in issue.labels.slice(0, 2)" :key="label" :label="label" />
      </span>
    </span>
    <span class="issue-assignees">
      <span v-for="(assignee, index) in issue.assignees.slice(0, 2)" :key="assignee"
        class="mini-avatar" :class="`avatar-${index}`">{{ assignee.slice(0, 2).toUpperCase() }}</span>
      <span v-if="!issue.assignees.length" class="unassigned">Unassigned</span>
    </span>
    <span class="issue-comments">▤ {{ issue.comments }}</span>
    <span class="issue-date">{{ relativeDate(issue.updatedAt) }}</span>
    <span class="row-chevron">›</span>
  </button>
</template>
