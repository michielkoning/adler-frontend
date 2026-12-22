<template>
  <div>
    <h2>{{ $t("usefulLinks") }}</h2>

    <ul class="list">
      <li class="list-item">
        <nuxt-link-locale :to="{ name: 'index' }">
          {{ $t(`pagesHome`) }}
        </nuxt-link-locale>
      </li>

      <li class="list-item">
        <nuxt-link-locale :to="'/kinderhotel-bregenzerwald'">
          {{ $t(`pagesHotel`) }}
        </nuxt-link-locale>
      </li>
      <li class="list-item">
        <nuxt-link-locale :to="{ name: 'arrangements-list' }">
          {{ $t(`pagesArrangements`) }}
        </nuxt-link-locale>
      </li>
      <li class="list-item">
        <nuxt-link-locale :to="{ name: 'rooms-list' }">
          {{ $t(`pagesRooms`) }}
        </nuxt-link-locale>
      </li>
      <li class="list-item">
        <nuxt-link-locale :to="{ name: 'posts-list' }">
          {{ $t(`pagesPosts`) }}
        </nuxt-link-locale>
      </li>
      <li class="list-item">
        <nuxt-link-locale :to="{ name: 'contact' }">
          {{ $t(`pagesContact`) }}
        </nuxt-link-locale>
      </li>
      <li class="list-item">
        <nuxt-link-locale :to="{ name: 'privacy' }">
          {{ $t(`pagesPrivacy`) }}
        </nuxt-link-locale>
      </li>
    </ul>
  </div>
</template>

<style lang="css" scoped>
.list {
  @mixin list-reset;

  & > .list-item {
    margin-block-end: var(--spacing-1);
  }
}
</style>
