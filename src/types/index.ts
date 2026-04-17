export interface Project {
  id: number; code: string; title: string; description: string
  sector: 'adaptation' | 'mitigation' | 'cross_cutting'
  phase: 'concept_note' | 'funding_proposal' | 'approved' | 'in_progress' | 'closed'
  status: 'draft' | 'active' | 'on_hold' | 'closed'
  budget_total: number; disbursed_amount: number; execution_rate: number
  manager_id: number; manager?: { id: number; name: string }
  start_date: string; end_date: string; country: string
  gcf_reference?: string; implementing_entity?: string
  financings?: Financing[]; indicators?: ClimateIndicator[]
  created_at: string; updated_at: string
}
export interface Financing {
  id: number; project_id: number; source: string; type: string
  currency: string; amount_committed: number; amount_disbursed: number
  balance: number; disbursement_rate: number
  grant_date: string; end_date?: string; reference?: string; notes?: string
  transactions?: Transaction[]
}
export interface Transaction {
  id: number; financing_id: number; type: string; amount: number
  currency: string; transaction_date: string; reference?: string; description?: string
}
export interface ClimateIndicator {
  id: number; project_id: number; name: string; category: string; unit: string
  baseline_value: number; target_value: number; current_value: number
  progress_rate: number; measurement_date?: string; evidence?: string
  project?: { id: number; title: string; code: string }
}
export interface User {
  id: number; name: string; email: string; role: string; role_label: string
  is_active: boolean; last_login_at?: string; two_factor_enabled: boolean
}
export interface Document {
  id: number; project_id: number; name: string; category: string
  file_name: string; file_size: number; mime_type: string; version: string
  is_archived: boolean; uploaded_by: number; uploader?: { id: number; name: string }
  project?: { id: number; title: string; code: string }; created_at: string
}
export interface Faq { id: number; category: string; question: string; answer: string }
export type ApiResponse<T> = { data: T; message?: string }
export type PaginatedResponse<T> = { data: T[]; current_page: number; last_page: number; total: number; per_page: number }
