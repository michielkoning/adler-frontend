import vueI18n from '@intlify/eslint-plugin-vue-i18n'
import eslintPluginVue from 'eslint-plugin-vue'
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt([
  ...eslintPluginVue.configs['flat/recommended'],
  {
    files: ['app/**/*.{ts,vue}'],
    plugins: { '@intlify/vue-i18n': vueI18n },
    settings: {
      'vue-i18n': {
        localeDir: './i18n/locales/*.json',
        messageSyntaxVersion: '^11.0.0',
      },
    },
    rules: {
      '@intlify/vue-i18n/no-missing-keys': 'error',
    },
  },
  {
    files: ['app/layouts/*.vue', 'app/pages/**/*.vue', 'app/error.vue'],
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  },
  {
    files: ['app/**/*.vue'],
    rules: {
      'vue/no-multiple-template-root': 0,
      'vue/no-v-html': 0,
      'vue/no-v-text-v-html-on-component': 0,
      'vue/component-name-in-template-casing': [
        'error',
        'kebab-case',
        {
          registeredComponentsOnly: false,
        },
      ],
    },
  },
  {
    files: ['app/layouts/default.vue'],
    rules: {
      'vue/component-name-in-template-casing': 'off',
    },
  },
])
