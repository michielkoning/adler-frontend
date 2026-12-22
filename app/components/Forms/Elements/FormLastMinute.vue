<script lang="ts" setup>
import { toTypedSchema } from '@vee-validate/zod'
import z from 'zod'

const props = defineProps<LastMinute>()

const { t } = useI18n()

const lastMinutesPrice = props.prices.map(price => price.price).join(' - ')
const lastMinutesAdults = props.prices.map(price => `${price.kids} Kinder ${price.adults} Erwachsene`).join(' - ')

const validationSchema = toTypedSchema(
  z.object({
    name: z
      .string()
      .min(1, { error: t('formErrorRequired') })
      .default(''),
    address: z
      .string()
      .min(1, { error: t('formErrorRequired') })
      .default(''),
    zipcode: z
      .string()
      .min(1, { error: t('formErrorRequired') })
      .default(''),
    city: z
      .string()
      .min(1, { error: t('formErrorRequired') })
      .default(''),
    country: z
      .string()
      .min(1, { error: t('formErrorRequired') })
      .default(''),
    phone: z
      .string()
      .min(1, { error: t('formErrorRequired') })
      .default(''),
    email: z.email({ error: t('formErrorEmailIncorrect') }).default(''),
    totalRooms: z.number().min(1).default(1),
    totalAdults: z.number().min(1).default(1),
    totalChildren: z.number().min(1).default(1),
    ageChildren: z.string().default(''),
    remarks: z.string().default(''),
    lastMinutesTitle: z.literal(props.title).default(props.title),
    lastMinutesRoom: z
      .literal(props.room.content.title)
      .default(props.room.content.title),
    lastMinutesDateFrom: z.literal(props.dates.from).default(props.dates.from),
    lastMinutesDateUntil: z.literal(props.dates.until).default(props.dates.until),
    lastMinutesPrice: z.literal(lastMinutesPrice).default(lastMinutesPrice),
    lastMinutesAdults: z.literal(lastMinutesAdults).default(lastMinutesAdults),
  }),
)
const id = useId()
</script>

<template>
  <app-form
    :validation-schema="validationSchema"
    name="lastMinutes"
    :toolname="`lastMinutes-${id}`"
    :tooldescription="`Request a last minute booking for ${title}.`"
    :btn-text="$t('request')"
  >
    <last-minutes-intro
      v-bind="props"
      class="meta-wrapper"
    />
    <form-fieldset
      :title="$t('formContact')"
      class="personal"
    >
      <form-input-text
        name="name"
        class="name"
        autocomplete="name"
        :title="$t('formName')"
        toolparamdescription="Name"
      />
      <form-input-text
        name="address"
        class="address"
        autocomplete="street-address"
        :title="$t('formAddress')"
        toolparamdescription="Address"
      />

      <form-input-text
        name="zipcode"
        class="zipcode"
        autocomplete="postal-code"
        :title="$t('formZipcode')"
        toolparamdescription="Zipcode"
      />

      <form-input-text
        name="city"
        class="city"
        autocomplete="address-level2"
        :title="$t('formCity')"
        toolparamdescription="City"
      />

      <form-input-text
        name="country"
        class="country"
        autocomplete="country"
        :title="$t('formCountry')"
        toolparamdescription="Country"
      />

      <form-input-text
        type="tel"
        name="phone"
        class="phone-number"
        autocomplete="tel"
        :title="$t('formPhoneNumber')"
        toolparamdescription="Phone number"
      />

      <form-input-text
        name="email"
        type="email"
        class="email"
        autocomplete="email"
        :title="$t('formEmail')"
        toolparamdescription="Email address"
      />
    </form-fieldset>

    <form-fieldset
      :title="$t('familyData')"
      class="totals"
    >
      <form-input-text
        type="number"
        name="totalRooms"
        class="date"
        :title="$t('formTotalRooms')"
        toolparamdescription="Number of rooms"
      />

      <form-input-text
        type="number"
        name="totalAdults"
        class="date"
        :title="$t('formTotalAdults')"
        toolparamdescription="Number of adults"
      />

      <form-input-text
        type="number"
        name="totalChildren"
        :title="$t('formTotalChildren')"
        toolparamdescription="Number of kids"
      />

      <form-input-text
        name="ageChildren"
        :title="$t('formAgeChildren')"
        toolparamdescription="Age of kids"
      />
    </form-fieldset>

    <form-fieldset :title="$t('remarks')">
      <form-textarea
        name="remarks"
        :title="$t('formRemarks')"
        toolparamdescription="Remarkt"
        rows="4"
      />
    </form-fieldset>
  </app-form>
</template>

<style lang="css" scoped>
.meta-wrapper {
  margin-block-end: var(--spacing-4);
}

@media (--xs) {
  .dates {
    --columns: 2;
  }

  .personal {
    --columns: 4;
  }

  .totals {
    --columns: 4;
  }
}

.email,
.zipcode,
.address,
.phone-number,
.city,
.country,
.name {
  grid-column: span 4;
}

@media (--xs) {
  .address,
  .zipcode,
  .email,
  .phone-number,
  .city,
  .country {
    grid-column: span 2;
  }
}
</style>
