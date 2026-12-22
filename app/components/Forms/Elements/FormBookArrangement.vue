<script lang="ts" setup>
import { toTypedSchema } from '@vee-validate/zod'
import z from 'zod'

const props = defineProps<{
  title: string
}>()

const { t } = useI18n()

const validationSchema = toTypedSchema(
  z.object({
    name: z.string().min(1, { error: t('formErrorRequired') }).default(''),
    address: z.string().min(1, { error: t('formErrorRequired') }).default(''),
    zipcode: z.string().min(1, { error: t('formErrorRequired') }).default(''),
    city: z.string().min(1, { error: t('formErrorRequired') }).default(''),
    country: z.string().min(1, { error: t('formErrorRequired') }).default(''),
    phone: z.string().min(1, { error: t('formErrorRequired') }).default(''),
    email: z.email({ error: t('formErrorEmailIncorrect') }).default(''),
    totalRooms: z.number().min(1).default(1),
    totalAdults: z.number().min(1).default(1),
    totalChildren: z.number().min(1).default(1),
    ageChildren: z.string().default(''),
    dateArrival: z.string().min(1, { error: t('formErrorRequired') }).default(''),
    dateDeparture: z.string().min(1, { error: t('formErrorRequired') }).default(''),
    remarks: z.string().default(''),
    title: z.literal(props.title).default(props.title),
  }),
)

const id = useId()
</script>

<template>
  <app-form
    :validation-schema="validationSchema"
    :tooldescription="`Request a booking for the arrangement ${title}.`"
    :toolname="`arrangement-${id}`"
    name="arrangement"
    :btn-text="$t('request')"
  >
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
    <form-fieldset
      :title="$t('dates')"
      class="dates"
    >
      <form-input-text
        name="dateArrival"
        type="date"
        :title="$t('formDateArrival')"
        toolparamdescription="Date of arrival"
      />
      <form-input-text
        name="dateDeparture"
        type="date"
        :title="$t('formDateDeparture')"
        toolparamdescription="Date of departure"
      />
    </form-fieldset>
    <form-fieldset :title="$t('remarks')">
      <form-textarea
        name="remarks"
        :title="$t('formRemarks')"
        toolparamdescription="Remarks"
        rows="4"
      />
    </form-fieldset>
  </app-form>
</template>

<style lang="css" scoped>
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
