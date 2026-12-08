export interface ContractCustomer {
  id: number
  company_name: string | null
  guest_name: string | null
  contact_person: string | null
  contact_phone: string | null
  contact_email: string | null
  customer_address: string | null
  off_day: string | null
  service_hour: string | null
  customer_status: string
}
export interface ContractVehicle {
  id: number
  plate_no: string
  model_name: string | null
  availability_status: string | null
}
export interface ContractDriver {
  id: number
  full_name: string
  driver_status: string
  available?: boolean
}
export interface ContractOperator {
  id: number
  full_name: string
  operator_status: string
}
export interface MonthlyContract {
  id: number
  contract_no: string
  customer_id: number | null
  customer?: ContractCustomer | null
  customer_name: string
  guest_name: string | null
  contact_person: string | null
  customer_phone: string | null
  customer_email: string | null
  customer_address: string | null
  assignment_type: string
  car_id: number | null
  car?: ContractVehicle | null
  driver_id: number | null
  driver?: ContractDriver | null
  operator_id: number | null
  operator_name: string | null
  operator?: ContractOperator | null
  even_odd: string | null
  operation_sheet: string | null
  start_date: string
  end_date: string
  monthly_rate: string
  rental_currency: 'MMK' | 'USD'
  rental_status: string
  status: 'Draft' | 'Active' | 'Expired' | 'Renewed' | 'Cancelled'
  renewal_parent_id: number | null
  renewals?: MonthlyContract[]
  renewal_parent?: MonthlyContract | null
  note: string | null
  prepared_by: string | null
  invoice_sender: string | null
  checked_by: string | null
  off_day: string | null
  service_hour: string | null
  insurance_price: string
  insurance_company: string | null
  terms_conditions: string | null
}
export interface ContractInput {
  customer_id: number | null
  customer_name: string
  guest_name: string
  contact_person: string
  customer_phone: string
  customer_email: string
  customer_address: string
  assignment_type: 'Driver Only' | 'Vehicle Only' | 'Vehicle and Driver'
  car_id: number | null
  driver_id: number | null
  operator_id: number | null
  operator_name: string
  even_odd: 'Even' | 'Odd' | ''
  operation_sheet: string
  start_date: string
  end_date: string
  monthly_rate: string
  rental_currency: 'MMK' | 'USD'
  rental_status: string
  status: MonthlyContract['status']
  note: string
  prepared_by: string
  invoice_sender: string
  checked_by: string
  off_day: string
  service_hour: string
  insurance_price: string
  insurance_company: string
  terms_conditions: string
}
export interface ContractOptions {
  customers: ContractCustomer[]
  cars: ContractVehicle[]
  drivers: ContractDriver[]
  operators: ContractOperator[]
  statuses: MonthlyContract['status'][]
}
export interface ContractPage {
  data: MonthlyContract[]
  current_page: number
  last_page: number
  total: number
}
export interface ContractSummary {
  total: number
  statuses: Record<string, number>
}
