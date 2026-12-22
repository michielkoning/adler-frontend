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
      .min(1, { error: t('errorRequired') })
      .default(''),
    address: z
      .string()
      .min(1, { error: t('errorRequired') })
      .default(''),
    zipcode: z
      .string()
      .min(1, { error: t('errorRequired') })
      .default(''),
    city: z
      .string()
      .min(1, { error: t('errorRequired') })
      .default(''),
    country: z
      .string()
      .min(1, { error: t('errorRequired') })
      .default(''),
    phone: z
      .string()
      .min(1, { error: t('errorRequired') })
      .default(''),
    email: z.email({ error: t('errorEmailIncorrect') }).default(''),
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
      :title="$t('contact')"
      class="personal"
    >
      <form-input-text
        name="name"
        class="name"
        autocomplete="name"
        :title="$t('name')"
        toolparamdescription="Name"
      />
      <form-input-text
        name="address"
        class="address"
        autocomplete="street-address"
        :title="$t('address')"
        toolparamdescription="Address"
      />

      <form-input-text
        name="zipcode"
        class="zipcode"
        autocomplete="postal-code"
        :title="$t('zipcode')"
        toolparamdescription="Zipcode"
      />

      <form-input-text
        name="city"
        class="city"
        autocomplete="address-level2"
        :title="$t('city')"
        toolparamdescription="City"
      />

      <form-input-text
        name="country"
        class="country"
        autocomplete="country"
        :title="$t('country')"
        toolparamdescription="Country"
      />

      <form-input-text
        type="tel"
        name="phone"
        class="phone-number"
        autocomplete="tel"
        :title="$t('phoneNumber')"
        toolparamdescription="Phone number"
      />

      <form-input-text
        name="email"
        type="email"
        class="email"
        autocomplete="email"
        :title="$t('email')"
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
        :title="$t('totalRooms')"
        toolparamdescription="Number of rooms"
      />

      <form-input-text
        type="number"
        name="totalAdults"
        class="date"
        :title="$t('totalAdults')"
        toolparamdescription="Number of adults"
      />

      <form-input-text
        type="number"
        name="totalChildren"
        :title="$t('totalChildren')"
        toolparamdescription="Number of kids"
      />

      <form-input-text
        name="ageChildren"
        :title="$t('ageChildren')"
        toolparamdescription="Age of kids"
      />
    </form-fieldset>

    <form-fieldset :title="$t('remarks')">
      <form-textarea
        name="remarks"
        :title="$t('remarksLabel')"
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
