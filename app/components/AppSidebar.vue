<script setup lang="ts">
const route = useRoute()
const { repositories, openCount } = useIssueHub()
const props = defineProps<{ selectedRepository?: string }>()
const emit = defineEmits<{ selectRepository: [id: string] }>()
const mainLinks = [
  { label: 'Overview', to: '/', icon: '◫' },
  { label: 'All issues', to: '/issues', icon: '☷' }
]
</script>

<template>
  <aside class="sidebar">
    <NuxtLink to="/" class="brand">
      <span class="brand-mark">i</span>
      <span>issuehub</span>
      <span class="workspace-pill">ACME</span>
    </NuxtLink>

    <div class="workspace-label">WORKSPACE</div>
    <nav class="side-nav">
      <NuxtLink v-for="link in mainLinks" :key="link.to" :to="link.to"
        class="nav-link" :class="{ active: route.path === link.to }">
        <span class="nav-icon">{{ link.icon }}</span>
        <span>{{ link.label }}</span>
        <span v-if="link.label === 'All issues'" class="nav-count">{{ openCount }}</span>
      </NuxtLink>
    </nav>

    <div class="repo-heading">
      <span class="workspace-label">YOUR REPOSITORIES</span>
      <span class="repo-total">{{ repositories.length }}</span>
    </div>
    <div class="repo-list">
      <button v-for="repo in repositories" :key="repo.id"
        class="repo-link" :class="{ selected: props.selectedRepository === repo.id }"
        @click="emit('selectRepository', repo.id)">
        <span class="repo-dot" :style="{ background: repo.color }"></span>
        <span class="repo-name">{{ repo.name }}</span>
        <span class="repo-private">⌑</span>
      </button>
    </div>

    <div class="sidebar-bottom">
      <div class="demo-note"><span class="demo-dot"></span> Demo workspace</div>
      <div class="profile">
        <div class="avatar avatar-purple">FM</div>
        <div class="profile-copy"><strong>Fatemeh</strong><span>Workspace admin</span></div>
        <span class="more">···</span>
      </div>
    </div>
  </aside>
</template>
