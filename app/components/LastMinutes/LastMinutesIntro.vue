<script lang="ts" setup>
defineProps<LastMinute>()
</script>

<template>
  <dl>
    <dt>
      <app-icon
        icon="fa6-solid:calendar"
        class="icon"
      />
      <span class="sr-only">{{ $t("date") }}</span>
    </dt>
    <dd>
      {{ $d(new Date(dates.from), "short") }}
      &dash;
      {{ $d(new Date(dates.until), "short") }}
    </dd>
    <dt>
      <app-icon
        icon="fa6-solid:bed"
        class="icon"
      />
      <span class="sr-only">{{ $t("room") }}</span>
    </dt>

    <dd>
      <nuxt-link-locale
        :to="{
          name: 'rooms-details',
          params: {
            slug: room.slug,
          },
        }"
      >
        {{ room.content.title }}
      </nuxt-link-locale>
    </dd>
  </dl>
</template>

<style lang="css" scoped>
dl {
  display: grid;
  grid-template-columns: 1.75em auto;
  gap: 0.25em;
}
</style>
