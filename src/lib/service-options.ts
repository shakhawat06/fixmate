export const SERVICE_CATEGORIES = [
  "Smartphone",
  "Laptop & PC",
  "AC",
  "Refrigerator",
  "TV",
  "Washing Machine",
  "Electrical",
] as const

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number]

export const SERVICE_MODES = ["Home Visit", "Shop Drop-off"] as const

export type ServiceMode = (typeof SERVICE_MODES)[number]

export const APPROVAL_STATUSES = ["pending", "approved", "rejected"] as const

export type ApprovalStatus = (typeof APPROVAL_STATUSES)[number]

export type ServiceDocument = {
  title: string
  category: ServiceCategory
  description: string
  image: string
  basePrice: number
  estimatedDuration: string
  serviceMode: ServiceMode
  serviceArea: string
  technicianName: string
  technicianEmail: string
  approvalStatus: ApprovalStatus
  isAvailable: boolean
  createdAt: Date
}

export type ServiceField =
  | "title"
  | "category"
  | "description"
  | "image"
  | "basePrice"
  | "estimatedDuration"
  | "serviceMode"
  | "serviceArea"

export type ServiceFormState = {
  status: "idle" | "success" | "error"
  message?: string
  errors?: Partial<Record<ServiceField, string>>
}

export const INITIAL_SERVICE_FORM_STATE: ServiceFormState = {
  status: "idle",
}
