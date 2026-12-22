<script lang="ts" setup>
const { address, title } = useAppConfig()
const { googleMaps } = useRuntimeConfig().public.scripts
const showMap = ref(false)
const center = { lat: address.latitude, lng: address.longitude }
</script>

<template>
  <div v-if="googleMaps?.apiKey">
    <app-button
      v-if="!showMap"
      :title="$t('showGoogleMaps')"
      @click="showMap = true"
    />
    <lazy-script-google-maps
      v-else
      trigger="immediate"
      :map-options="{ zoom: 15, center }"
    >
      <script-google-maps-marker
        :position="center"
        :options="{ title }"
      />
    </lazy-script-google-maps>
  </div>
</template>
