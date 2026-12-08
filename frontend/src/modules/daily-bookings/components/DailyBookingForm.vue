<script setup lang="ts">
import BaseLoading from '@/components/common/BaseLoading.vue'
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { dailyBookingApi } from '../api'
import api from '@/services/api'
import type { DailyBooking, DailyBookingInput, DailyOptions } from '../types'
import { toast } from '@/services/toast'
import SearchableVehicleSelect from '@/components/common/SearchableVehicleSelect.vue'
const props = defineProps<{ bookingId?: number }>(),
  router = useRouter()
const options = ref<DailyOptions | null>(null),
  loading = ref(true),
  saving = ref(false),
  error = ref(''),
  errors = ref<Record<string, string[]>>({})
const form = reactive<DailyBookingInput>({
  guest_company_name: '',
  car_id: null,
  custom_car_name: '',
  secondary_car_id: null,
  driver_id: null,
  custom_driver_name: '',
  operator_id: 0,
  even_odd: 'Even',
  start_date: '',
  end_date: '',
  status: 'Confirm',
  remark: '',
})
const primaryVehicleOptions = computed(() =>
  (options.value?.cars || []).map((car) => ({
    value: car.id,
    label: car.plate_no,
    description: [car.model_name, car.availability_status].filter(Boolean).join(' · '),
    disabled: car.availability_status === 'Maintenance',
  })),
)
const secondaryVehicleOptions = computed(() =>
  (options.value?.cars || []).map((car) => ({
    value: car.id,
    label: car.plate_no,
    description: [car.model_name, car.availability_status].filter(Boolean).join(' · '),
    disabled: car.availability_status === 'Maintenance' || car.id === form.car_id,
  })),
)
function assign(b: DailyBooking) {
  if (
    b.operator_id &&
    options.value &&
    !options.value.operators.some((o) => o.id === b.operator_id)
  )
    options.value.operators.push({
      id: b.operator_id,
      full_name: b.operator?.full_name || b.operator_name,
    })
  Object.assign(form, {
    guest_company_name: b.guest_company_name,
    car_id: b.car_id,
    custom_car_name: b.custom_car_name || '',
    secondary_car_id: b.secondary_car_id,
    driver_id: b.driver_id,
    custom_driver_name: b.custom_driver_name || '',
    operator_id: b.operator_id || 0,
    even_odd: b.even_odd || 'Even',
    start_date: b.start_date,
    end_date: b.end_date,
    status: b.status,
    remark: b.remark || '',
  })
}
onMounted(async () => {
  loading.value = true
  try {
    options.value = await dailyBookingApi.options()
    if (props.bookingId) assign(await dailyBookingApi.get(props.bookingId))
  } catch (e: any) {
    error.value = e?.response?.data?.message || 'Unable to load booking form.'
    toast.error(error.value)
  } finally {
    loading.value = false
  }
})
async function submit() {
  if (loading.value || saving.value) return
  saving.value = true
  errors.value = {}
  error.value = ''
  try {
    const saved = await dailyBookingApi.save(form, props.bookingId)
    toast.success(props.bookingId ? 'Booking updated successfully.' : 'Booking created successfully.')
    await router.push(`/daily-bookings/${saved.id}`)
  } catch (e: any) {
    errors.value = e?.response?.data?.errors || {}
    error.value = e?.response?.data?.message || 'Unable to save booking.'
    toast.error(error.value)
  } finally {
    saving.value = false
  }
}
const loadingDrivers = ref(false)
let driverRequest = 0
watch(
  () => [form.start_date, form.end_date],
  async ([start, end]) => {
    const version = ++driverRequest
    loadingDrivers.value = Boolean(start && end && end >= start)
    if (!loadingDrivers.value) return
    try {
      const response = await api.get('/api/drivers/options', {
        params: { date_from: start, date_to: end, except_id: props.bookingId },
      })
      if (version === driverRequest && options.value)
        options.value.drivers = response.data.data.drivers
    } catch {
      /* Submission revalidates availability; retain existing options if lookup is unavailable. */
    } finally {
      if (version === driverRequest) loadingDrivers.value = false
    }
  },
)
</script>
<template>
  <div>
    <span v-if="loading" class="visually-hidden" role="status">Loading booking information…</span>
    <form
      class="card shadow-sm"
      :class="{ 'gss-form-skeleton': loading }"
      :inert="loading"
      :aria-hidden="loading || undefined"
      @submit.prevent="submit"
    >
      <div class="card-body">
        <div class="row g-3">
          <div class="col-md-6">
            <label for="booking-guest" class="form-label">Guest / company</label
            ><input
              id="booking-guest"
              v-model="form.guest_company_name"
              class="form-control"
              required
            />
            <div v-if="errors.guest_company_name" class="text-danger small">
              {{ errors.guest_company_name[0] }}
            </div>
          </div>
          <div class="col-md-6">
            <label for="booking-operator" class="form-label">Operator</label
            ><select
              id="booking-operator"
              v-model.number="form.operator_id"
              class="form-select"
              required
            >
              <option :value="0">Choose active operator</option>
              <option v-for="o in options?.operators || []" :key="o.id" :value="o.id">
                {{ o.full_name }}
              </option>
            </select>
            <div v-if="errors.operator_id" class="text-danger small">
              {{ errors.operator_id[0] }}
            </div>
          </div>
          <div class="col-md-6">
            <label for="booking-car" class="form-label">Primary vehicle</label>
            <SearchableVehicleSelect
              id="booking-car"
              v-model="form.car_id"
              :options="primaryVehicleOptions"
              placeholder="Search by plate number"
              empty-option-label="No registered vehicle"
              :invalid="!!errors.car_id"
            />
            <div v-if="errors.car_id" class="text-danger small">{{ errors.car_id[0] }}</div>
          </div>
          <div class="col-md-6">
            <label for="booking-car-custom" class="form-label">Other vehicle description</label
            ><input id="booking-car-custom" v-model="form.custom_car_name" class="form-control" />
          </div>
          <div class="col-md-6">
            <label for="booking-car-second" class="form-label">Second vehicle</label>
            <SearchableVehicleSelect
              id="booking-car-second"
              v-model="form.secondary_car_id"
              :options="secondaryVehicleOptions"
              placeholder="Search by plate number"
              empty-option-label="None"
              :invalid="!!errors.secondary_car_id"
            />
            <div v-if="errors.secondary_car_id" class="text-danger small">
              {{ errors.secondary_car_id[0] }}
            </div>
          </div>
          <div class="col-md-6">
            <label for="booking-driver" class="form-label">Driver</label
            ><select
              id="booking-driver"
              v-model="form.driver_id"
              :disabled="loadingDrivers"
              class="form-select"
            >
              <option :value="null">No registered driver</option>
              <option
                v-for="d in options?.drivers || []"
                :key="d.id"
                :value="d.id"
                :disabled="
                  d.id !== form.driver_id &&
                  ((form.status === 'Confirm' && d.available === false) ||
                    ['Assigned', 'On Trip', 'Leave', 'Inactive'].includes(d.driver_status))
                "
              >
                {{ d.full_name }} ({{ d.driver_status
                }}{{ d.available === false ? ' · Unavailable for selected dates' : '' }})
              </option>
            </select>
            <BaseLoading v-if="loadingDrivers" label="Checking driver availability…" />
            <div v-if="errors.driver_id" class="text-danger small">{{ errors.driver_id[0] }}</div>
          </div>
          <div class="col-md-6">
            <label for="booking-driver-custom" class="form-label">Other driver description</label
            ><input
              id="booking-driver-custom"
              v-model="form.custom_driver_name"
              class="form-control"
            />
          </div>
          <div class="col-md-3">
            <label for="booking-evenodd" class="form-label">Even / odd</label
            ><select id="booking-evenodd" v-model="form.even_odd" class="form-select" required>
              <option>Even</option>
              <option>Odd</option>
            </select>
          </div>
          <div class="col-md-3">
            <label for="booking-status" class="form-label">Status</label
            ><select id="booking-status" v-model="form.status" class="form-select">
              <option
                v-for="s in options?.statuses || ['Pending', 'Confirm', 'Completed', 'Cancelled']"
                :key="s"
              >
                {{ s }}
              </option>
            </select>
            <div v-if="errors.status" class="text-danger small">{{ errors.status[0] }}</div>
          </div>
          <div class="col-md-3">
            <label for="booking-start" class="form-label">Start date</label
            ><input
              id="booking-start"
              v-model="form.start_date"
              type="date"
              class="form-control"
              required
            />
            <div v-if="errors.start_date" class="text-danger small">{{ errors.start_date[0] }}</div>
          </div>
          <div class="col-md-3">
            <label for="booking-end" class="form-label">End date</label
            ><input
              id="booking-end"
              v-model="form.end_date"
              type="date"
              class="form-control"
              required
            />
            <div v-if="errors.end_date" class="text-danger small">{{ errors.end_date[0] }}</div>
          </div>
          <div class="col-12">
            <label for="booking-remark" class="form-label">Remark</label
            ><textarea id="booking-remark" v-model="form.remark" class="form-control" rows="3" />
          </div>
        </div>
      </div>
      <div class="card-footer bg-white d-flex justify-content-end gap-2">
        <RouterLink to="/daily-bookings" class="btn btn-outline-secondary">Cancel</RouterLink
        ><button class="btn btn-primary" :disabled="saving">
          <BaseLoading v-if="saving" label="Saving…" /><template v-else>Save booking</template>
        </button>
      </div>
    </form>
  </div>
</template>
