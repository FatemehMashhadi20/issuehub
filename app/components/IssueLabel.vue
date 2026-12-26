<script setup lang="ts">
import type { IssueLabel } from '~/composables/useIssueHub'
defineProps<{ label: IssueLabel | string }>()
const styles: Record<string, string> = {
  bug: 'label-red',
  feature: 'label-purple',
  documentation: 'label-blue',
  enhancement: 'label-green',
  question: 'label-yellow'
}
</script>

<template>
  <span class="issue-label" :class="styles[label] || 'label-gray'">
    <span class="label-dot"></span>{{ label }}
  </span>
</template>
