<script setup lang="ts">
import type { Issue, Repository } from '~/composables/useIssueHub'
const props = defineProps<{ issue: Issue | null; repository?: Repository }>()
const emit = defineEmits<{ close: []; toggleState: [id: number, state: 'open' | 'closed'] }>()
</script>

<template>
  <Teleport to="body">
    <div v-if="issue" class="modal-backdrop" @click.self="emit('close')">
      <section class="modal-card detail-card" role="dialog" aria-modal="true">
        <header class="modal-header">
          <div class="eyebrow">{{ repository?.fullName }} / #{{ issue.number }}</div>
          <button class="icon-button" aria-label="Close" @click="emit('close')">×</button>
        </header>
        <h2 class="detail-title">{{ issue.title }}</h2>
        <div class="detail-byline">
          <span class="issue-state" :class="issue.state">{{ issue.state === 'open' ? '○' : '✓' }}</span>
          <strong>{{ issue.author }}</strong> opened this issue
          <span>· {{ new Date(issue.createdAt).toLocaleDateString() }}</span>
        </div>
        <div class="detail-body">{{ issue.body || 'No description provided.' }}</div>
        <div class="detail-section">
          <div class="field-label">Labels</div>
          <div class="label-picker">
            <IssueLabel v-for="label in issue.labels" :key="label" :label="label" />
            <span v-if="!issue.labels.length" class="muted">No labels</span>
          </div>
        </div>
        <div class="detail-section">
          <div class="field-label">Assignees</div>
          <span v-if="issue.assignees.length">{{ issue.assignees.map(a => '@' + a).join(', ') }}</span>
          <span v-else class="muted">No one assigned</span>
        </div>
        <footer class="modal-footer">
          <span class="form-hint">Demo data · GitHub sync coming in Phase 2</span>
          <button class="button" :class="issue.state === 'open' ? 'button-primary' : 'button-ghost'"
            @click="emit('toggleState', issue.id, issue.state === 'open' ? 'closed' : 'open')">
            {{ issue.state === 'open' ? 'Close issue' : 'Reopen issue' }}
          </button>
        </footer>
      </section>
    </div>
  </Teleport>
</template>
