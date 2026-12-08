export interface InsuranceProvider {
  id: number
  name: string
  contact_name: string | null
  email: string | null
  phone: string | null
  address?: string | null
  notes?: string | null
  policies_count?: number
}
export interface InsuranceVehicle {
  id: number
  fleet: 'daily' | 'monthly'
  plate_no: string
  model_name: string | null
  car_type: string
}
export interface InsuranceDocument {
  id: number
  policy_id: number
  original_name: string
  mime_type: string
  size: number
  archived_at: string | null
  download_url: string
}
export interface InsuranceClaim {
  id: number
  policy_id: number
  policy?: {
    id: number
    policy_number: string | null
    status: string
    currency: string | null
    provider?: { id: number; name: string }
  }
  incident_date: string
  reference_number: string
  amount: string
  status: string
  notes: string | null
  events?: Array<{ status: string; amount: string; notes: string | null; created_at: string }>
}
export interface InsurancePolicy {
  id: number
  car_id: number | null
  car_type: string | null
  owner_book_name: string | null
  monthly_car_id: number | null
  vehicle: InsuranceVehicle
  provider_id: number
  provider?: InsuranceProvider
  policy_number: string | null
  insurance_type: string | null
  coverage_details: string | null
  start_date: string | null
  expiration_date: string | null
  days_until_expiry: number | null
  premium_amount: string | null
  currency: string | null
  coverage_amount: string | null
  windscreen_amount: string | null
  no_claim_bonus: string | null
  betterment_cover: boolean | null
  notes: string | null
  status: string
  renewal_parent_id: number | null
  renewal?: {
    id: number
    policy_number: string | null
    start_date: string | null
    expiration_date: string | null
  } | null
  claims?: InsuranceClaim[]
  documents?: InsuranceDocument[]
  cancelled_at: string | null
  archived_at: string | null
}
export interface InsuranceDashboard {
  total_policies: number
  active_policies: number
  expired_policies: number
  expiring_soon_policies: number
  scheduled_policies: number
  claims: { total: number; open: number; approved: number; paid: number }
  uninsured_vehicles: { daily: number; monthly: number }
  expiring_policies: InsurancePolicy[]
  expired_policies_alerts: InsurancePolicy[]
  recent_claims: InsuranceClaim[]
}
export interface InsurancePolicyInput {
  vehicle_plate_no: string
  provider_id: number
  policy_number?: string | null
  car_type: string
  owner_book_name: string
  insurance_type: string
  coverage_details: string
  start_date: string
  expiration_date: string
  premium_amount: string
  currency: 'MMK' | 'USD' | ''
  coverage_amount: string
  windscreen_amount: string
  no_claim_bonus: string
  betterment_cover: boolean | null
  notes: string
}
