<script setup lang="ts">
import type { IssueLabel, Repository } from '~/composables/useIssueHub'
const props = defineProps<{ open: boolean; repositories: Repository[]; initialRepository?: string }>()
const emit = defineEmits<{ close: []; create: [input: { title: string; body: string; repositoryId: string; labels: IssueLabel[]; assignees: string[] }] }>()
const title = ref('')
const body = ref('')
const repositoryId = ref(props.initialRepository || props.repositories[0]?.id || '')
const selectedLabels = ref<IssueLabel[]>(['bug'])
const assignee = ref('')
const availableLabels: IssueLabel[] = ['bug', 'feature', 'documentation', 'enhancement', 'question']

watch(() => props.open, (open) => {
  if (open) {
    title.value = ''
    body.value = ''
    repositoryId.value = props.initialRepository || props.repositories[0]?.id || ''
    selectedLabels.value = ['bug']
    assignee.value = ''
  }
})

function toggleLabel(label: IssueLabel) {
  selectedLabels.value = selectedLabels.value.includes(label)
    ? selectedLabels.value.filter(item => item !== label)
    : [...selectedLabels.value, label]
}

function submit() {
  if (!title.value.trim() || !repositoryId.value) return
  emit('create', {
    title: title.value,
    body: body.value,
    repositoryId: repositoryId.value,
    labels: selectedLabels.value,
    assignees: assignee.value.trim() ? [assignee.value.trim().replace(/^@/, '')] : []
  })
}
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="modal-backdrop" @click.self="emit('close')" @keydown.esc="emit('close')">
      <section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="create-title">
        <header class="modal-header">
          <div><div class="eyebrow">NEW WORK ITEM</div><h2 id="create-title">Create an issue</h2></div>
          <button class="icon-button" aria-label="Close" @click="emit('close')">×</button>
        </header>
        <form @submit.prevent="submit">
          <label class="field-label" for="issue-title">Title</label>
          <input id="issue-title" v-model="title" class="form-control title-input"
            placeholder="What needs to be done?" maxlength="180" required autofocus />

          <label class="field-label" for="issue-body">Description <span class="optional">Optional</span></label>
          <textarea id="issue-body" v-model="body" class="form-control description-input"
            placeholder="Add more context, steps to reproduce, or expected behaviour..." rows="5"></textarea>

          <div class="form-grid">
            <div>
              <label class="field-label" for="issue-repo">Repository</label>
              <select id="issue-repo" v-model="repositoryId" class="form-control">
                <option v-for="repo in repositories" :key="repo.id" :value="repo.id">{{ repo.fullName }}</option>
              </select>
            </div>
            <div>
              <label class="field-label" for="issue-assignee">Assignee</label>
              <input id="issue-assignee" v-model="assignee" class="form-control" placeholder="@username" />
            </div>
          </div>

          <div class="field-label">Labels</div>
          <div class="label-picker">
            <button v-for="label in availableLabels" :key="label" type="button"
              class="label-choice" :class="{ chosen: selectedLabels.includes(label) }"
              @click="toggleLabel(label)">
              <span v-if="selectedLabels.includes(label)">✓</span>{{ label }}
            </button>
          </div>

          <div class="modal-footer">
            <span class="form-hint">Creates a local demo issue in Phase 1.</span>
            <div class="footer-actions">
              <button type="button" class="button button-ghost" @click="emit('close')">Cancel</button>
              <button type="submit" class="button button-primary" :disabled="!title.trim()">Create issue <span>↗</span></button>
            </div>
          </div>
        </form>
      </section>
    </div>
  </Teleport>
</template>
