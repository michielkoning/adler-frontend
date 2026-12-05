<script lang="ts" setup>
definePageMeta({
  i18n: {
    paths: {
      de: '/last-minutes',
      en: '/last-minutes',
      nl: '/last-minutes',
    },
  },
})

const { pageIds } = useAppConfig()

const { data, error } = await useFetch('/api/pageById', {
  query: {
    id: getPageId(pageIds.lastMinutePageId),
  },
})

if (error.value) {
  throw createError(error.value)
}

useSeo(data.value?.seo)
</script>

<template>
  <article v-if="data && data.content.text">
    <center-wrapper>
      <h1
        id="content"
        tabindex="-1"
        v-html="data.content.title"
      />
      <div v-html="data.content.text" />
    </center-wrapper>
  </article>
  <last-minutes-section />
</template>

<style lang="css" scoped>
  article {
    padding-block: var(--spacing-4);
  }
</style>
