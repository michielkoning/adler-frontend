<template>
  <nuxt-link
    :to="`https://wa.me/436805558039?text=${encodeURIComponent($t('whatsapp.message'))}`"
    target="_blank"
    :external="true"
  >
    <app-icon icon="adler:whatsapp" />
    {{ $t('whatsapp.label') }}
  </nuxt-link>
</template>

<style lang="css" scoped>
a {
  @mixin btn;
  @mixin btn-small;

  display: inline-flex;
  gap: var(--spacing-1);
  align-items: center;
  padding: var(--spacing-1) var(--spacing-2);
  color: var(--color-white);
  background: #25d366;

  &.active,
  &:hover,
  &:focus-visible {
    background: #1ebe5b;
  }
}

svg {
  flex: 0 0 auto;
  inline-size: 1em;
  block-size: 1em;
  fill: currentcolor;
  translate: 0 -0.05em;
}
</style>
