<script lang="ts" setup>
import { toTypedSchema } from '@vee-validate/zod'
import z from 'zod'

const { t } = useI18n()

const validationSchema = toTypedSchema(
  z.object({
    email: z.email({ error: t('errorEmailIncorrect') }).default(''),
    phone: z
      .string().default(''),
    message: z
      .string()
      .min(1, { error: t('errorRequired') }).default(''),
  }),
)
</script>

<template>
  <app-form
    :validation-schema="validationSchema"
    name="contact"
    toolname="contact"
    tooldescription="Submit a question"
  >
    <form-fieldset :title="$t('contact')">
      <form-input-text
        name="name"
        toolparamdescription="Name"
        :title="$t('name')"
        autocomplete="name"
      />

      <form-input-text
        name="email"
        :title="$t('email')"
        type="email"
        toolparamdescription="Email address"
        autocomplete="email"
      />
      <form-input-text
        name="phone"
        toolparamdescription="Phone number"
        :title="$t('phoneNumber')"
        type="tel"
        autocomplete="tel"
      />
      <form-textarea
        toolparamdescription="Message"
        name="message"
        :title="$t('message')"
        rows="4"
      />
    </form-fieldset>
  </app-form>
</template>
