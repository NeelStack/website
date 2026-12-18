/**
 * Form Validation & Anti-Spam Library for NeelStack Web Applications
 * Provides email syntax/typo/disposable checks, keyboard-mash detection,
 * phone normalization, and field-level error mapping.
 */

export const EMAIL_REGEX = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/
export const PHONE_REGEX = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,15}$/

const DOMAIN_TYPO_MAP: Record<string, string> = {
  'gmial.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmaill.com': 'gmail.com',
  'gimail.com': 'gmail.com',
  'gmail.con': 'gmail.com',
  'gmail.cm': 'gmail.com',
  'gmail.co': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'yhoo.com': 'yahoo.com',
  'yahoo.con': 'yahoo.com',
  'hotmal.com': 'hotmail.com',
  'hotmai.com': 'hotmail.com',
  'hotmial.com': 'hotmail.com',
  'hotmail.con': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'outllok.com': 'outlook.com',
  'outlook.con': 'outlook.com',
  'icloud.con': 'icloud.com',
  'iclod.com': 'icloud.com',
  'proton.con': 'proton.me',
  'protonmal.com': 'protonmail.com',
  'rediffmal.com': 'rediffmail.com',
}

const DISPOSABLE_EMAIL_DOMAINS = new Set([
  '10minutemail.com',
  'discard.email',
  'dispostable.com',
  'fakeinbox.com',
  'getnada.com',
  'guerrillamail.com',
  'guerrillamail.net',
  'maildrop.cc',
  'mailinator.com',
  'mailnesia.com',
  'mohmal.com',
  'sharklasers.com',
  'temp-mail.org',
  'tempail.com',
  'tempmail.com',
  'throwawaymail.com',
  'trashmail.com',
  'yopmail.com',
])

const RESERVED_INVALID_TLDS = new Set(['invalid', 'localhost', 'local'])

export function isLikelyKeyboardMashToken(rawToken: string): boolean {
  const letters = rawToken.replace(/[^a-zA-Z]/g, '')
  if (letters.length < 3) return false
  const lower = letters.toLowerCase()

  // Preserve intentional all-caps acronyms (e.g. HDFC, HSBC, DRDO)
  if (letters.length <= 6 && letters === letters.toUpperCase()) return false

  if (/(.)\1{3,}/.test(lower)) return true
  if (/^([a-z]{3,4})\1/.test(lower)) return true
  if (/(?:asdfg|qwerty|zxcvb|qazwsx|lkjhg)/.test(lower)) return true
  if (/[bcdfghjklmnpqrstvwxyz]{6,}/.test(lower)) return true
  if (letters.length >= 5 && !/[aeiouy]/.test(lower)) return true

  // Unpronounceable adjacent-column clusters such as zqa / zaazq / qazq / zaqzaqzqa
  if (/(?:zq|qz|qx|zx|xz)/.test(lower) && !lower.endsWith('izq')) {
    return true
  }

  return false
}

export function getEmailValidationError(email?: string | null): string | null {
  if (!email) return 'Email address is required.'
  const trimmed = email.trim()
  if (!trimmed || trimmed.length > 254 || !EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid email address (e.g. name@company.com).'
  }

  const atIndex = trimmed.indexOf('@')
  const local = trimmed.slice(0, atIndex)
  const domain = trimmed.slice(atIndex + 1).toLowerCase()

  if (!local || local.length > 64 || local.startsWith('.') || local.endsWith('.') || local.includes('..')) {
    return 'Please enter a valid email address (e.g. name@company.com).'
  }

  if (/(.)\1{3,}/.test(local.toLowerCase())) {
    return 'Please enter a real email address.'
  }

  const labels = domain.split('.')
  if (labels.length < 2 || labels.some((part) => !part || part.startsWith('-') || part.endsWith('-'))) {
    return 'Please enter a valid email domain.'
  }

  const tld = labels[labels.length - 1]
  if (!/^[a-z]{2,24}$/.test(tld) || RESERVED_INVALID_TLDS.has(tld)) {
    return 'Please enter a valid email domain.'
  }

  const suggestedDomain = DOMAIN_TYPO_MAP[domain]
  if (suggestedDomain) {
    return `Did you mean ${local}@${suggestedDomain}? Please double-check your email domain.`
  }

  if (DISPOSABLE_EMAIL_DOMAINS.has(domain)) {
    return 'Disposable email addresses are not accepted. Please use a permanent work or personal email.'
  }

  return null
}

export function isValidEmail(email?: string | null): boolean {
  return getEmailValidationError(email) === null
}

export function isValidPhone(phone?: string | null): boolean {
  if (!phone) return false
  const trimmed = phone.trim()
  if (!PHONE_REGEX.test(trimmed)) return false
  const digits = trimmed.replace(/\D/g, '')
  if (digits.length < 7 || digits.length > 15) return false
  if (/^(\d)\1+$/.test(digits)) return false
  return true
}

export function isSpamSubmission(honeypot?: string | null, mountedAt?: number, minElapsedMs = 2500): boolean {
  if (honeypot && honeypot.trim().length > 0) return true
  if (typeof mountedAt === 'number' && mountedAt > 0 && Date.now() - mountedAt < minElapsedMs) {
    return true
  }
  return false
}

function getPersonNameError(raw: string | undefined, label: string): string | null {
  const value = raw?.trim() || ''
  if (!value) return `${label} is required.`
  if (value.length < 2 || !/\p{L}/u.test(value)) {
    return `Please enter a valid ${label.toLowerCase()}.`
  }
  const tokens = value.split(/\s+/).filter(Boolean)
  if (tokens.some((token) => isLikelyKeyboardMashToken(token))) {
    return `Please enter your real ${label.toLowerCase()}.`
  }
  return null
}

function getOrganizationNameError(raw: string | undefined, label: string, required: boolean): string | null {
  const value = raw?.trim() || ''
  if (!value) return required ? `${label} is required.` : null
  if (value.length < 2 || !/\p{L}/u.test(value)) {
    return `Please enter a valid ${label.toLowerCase()}.`
  }
  const tokens = value.split(/\s+/).filter(Boolean)
  if (tokens.some((token) => isLikelyKeyboardMashToken(token))) {
    return `Please enter a real ${label.toLowerCase()}.`
  }
  return null
}

function getDetailsTextError(raw: string | undefined, emptyMessage: string): string | null {
  const value = raw?.trim() || ''
  if (!value) return emptyMessage
  if (value.length < 15) {
    return 'Please share at least 15 characters describing your requirements.'
  }
  const words = value.split(/\s+/).filter((token) => /\p{L}{2,}/u.test(token))
  if (words.length < 3) {
    return 'Please include a short sentence (at least 3 words) describing your requirements.'
  }
  const mashCount = words.filter((token) => isLikelyKeyboardMashToken(token)).length
  if (mashCount > 0 && mashCount / words.length >= 0.4) {
    return 'Please describe your genuine project or inquiry details clearly.'
  }
  return null
}

export interface ContactValidationInput {
  mode: 'general' | 'dhruvaos'
  name?: string
  email?: string
  phone?: string
  company?: string
  need?: string
  message?: string
  institutionName?: string
  role?: string
  institutionType?: string
  city?: string
}

export function validateContactForm(data: ContactValidationInput): {
  isValid: boolean
  errors: Record<string, string>
} {
  const errors: Record<string, string> = {}

  const nameError = getPersonNameError(data.name, 'Full name')
  if (nameError) errors.name = nameError

  const emailError = getEmailValidationError(data.email)
  if (emailError) {
    errors.email = data.email?.trim()
      ? emailError
      : 'Official email address is required.'
  }

  const companyError = getOrganizationNameError(data.company, 'Company or organization name', false)
  if (companyError) errors.company = companyError

  const messageError = getDetailsTextError(
    data.message,
    data.mode === 'dhruvaos'
      ? 'Please provide campus requirements, current software, or migration questions.'
      : 'Please describe your project, timeline, or inquiries.'
  )
  if (messageError) errors.message = messageError

  if (data.mode === 'dhruvaos') {
    const instError = getOrganizationNameError(
      data.institutionName,
      'School / College / Institution name',
      true
    )
    if (instError) errors.institutionName = instError

    const city = data.city?.trim()
    const phone = data.phone?.trim()

    if (!city) {
      errors.city = 'Campus City & State / Location is required.'
    } else if (city.split(/\s+/).some((token) => isLikelyKeyboardMashToken(token))) {
      errors.city = 'Please enter a valid campus city or location.'
    }

    if (!phone) {
      errors.phone = 'Phone / WhatsApp number is required for institutional coordination.'
    } else if (!isValidPhone(phone)) {
      errors.phone = 'Please enter a valid phone number with area/country code.'
    }
  } else {
    if (data.phone?.trim() && !isValidPhone(data.phone)) {
      errors.phone = 'Please enter a valid phone number (7–15 digits).'
    }
    const need = data.need?.trim()
    if (!need) {
      errors.need = 'Please select the service or product you are looking for.'
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export interface ConsultationValidationInput {
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  topic?: string
}

export function validateConsultationForm(data: ConsultationValidationInput): {
  isValid: boolean
  errors: Record<string, string>
} {
  const errors: Record<string, string> = {}

  const firstNameError = getPersonNameError(data.firstName, 'First name')
  if (firstNameError) errors.firstName = firstNameError

  const lastNameError = getPersonNameError(data.lastName, 'Last name')
  if (lastNameError) errors.lastName = lastNameError

  const emailError = getEmailValidationError(data.email)
  if (emailError) errors.email = emailError

  if (data.phone?.trim() && !isValidPhone(data.phone)) {
    errors.phone = 'Please enter a valid phone number (7–15 digits).'
  }

  const topicError = getDetailsTextError(data.topic, 'Please provide details on what you want to discuss.')
  if (topicError) errors.topic = topicError

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export interface QuoteValidationInput {
  firstName?: string
  lastName?: string
  email?: string
  company?: string
  phone?: string
  projectType?: string
  budget?: string
  timeline?: string
  description?: string
}

export function validateQuoteForm(data: QuoteValidationInput): {
  isValid: boolean
  errors: Record<string, string>
} {
  const errors: Record<string, string> = {}

  const firstNameError = getPersonNameError(data.firstName, 'First name')
  if (firstNameError) errors.firstName = firstNameError

  const lastNameError = getPersonNameError(data.lastName, 'Last name')
  if (lastNameError) errors.lastName = lastNameError

  const emailError = getEmailValidationError(data.email)
  if (emailError) errors.email = emailError

  const companyError = getOrganizationNameError(data.company, 'Company or organization name', false)
  if (companyError) errors.company = companyError

  if (data.phone?.trim() && !isValidPhone(data.phone)) {
    errors.phone = 'Please enter a valid phone number (7–15 digits).'
  }

  if (!data.projectType?.trim()) {
    errors.projectType = 'Please select a primary project type.'
  }

  const descError = getDetailsTextError(
    data.description,
    'Please provide an overview of your project requirements.'
  )
  if (descError) errors.description = descError

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

const VALID_LEAD_TYPES = new Set(['general', 'dhruvaos', 'quote', 'consultation', 'newsletter'])
const OPTIONAL_SENTINELS = new Set(['not provided', 'not specified'])

function normalizeOptionalString(value: unknown): string {
  const str = typeof value === 'string' ? value.trim() : ''
  return OPTIONAL_SENTINELS.has(str.toLowerCase()) ? '' : str
}

/**
 * Validates normalized lead-form JSON payloads sent to backend endpoints.
 * Reuses the exact client validation rules so bots cannot bypass UI checks.
 */
export function validateLeadSubmissionPayload(raw: Record<string, unknown>): {
  isValid: boolean
  error?: string
} {
  const type = typeof raw.type === 'string' ? raw.type.trim() : ''
  if (!VALID_LEAD_TYPES.has(type)) {
    return { isValid: false, error: 'Unsupported inquiry type specified.' }
  }

  const email = typeof raw.email === 'string' ? raw.email.trim() : ''
  const emailError = getEmailValidationError(email)
  if (emailError) {
    return { isValid: false, error: emailError }
  }

  if (type === 'newsletter') {
    return { isValid: true }
  }

  const name = typeof raw.name === 'string' ? raw.name.trim() : ''
  const nameError = getPersonNameError(name, 'Full name')
  if (nameError) {
    return { isValid: false, error: nameError }
  }

  const company = normalizeOptionalString(raw.company)
  const companyError = getOrganizationNameError(company, 'Company or organization name', false)
  if (companyError) {
    return { isValid: false, error: companyError }
  }

  const phone = normalizeOptionalString(raw.phone)
  if (phone && !isValidPhone(phone)) {
    return { isValid: false, error: 'Please enter a valid phone number.' }
  }

  if (type === 'general') {
    const service = typeof raw.service === 'string' ? raw.service.trim() : ''
    if (!service || service.length > 200) {
      return { isValid: false, error: 'Please select a valid service or requirement.' }
    }
    const msgError = getDetailsTextError(
      typeof raw.message === 'string' ? raw.message : '',
      'Please describe your project, timeline, or inquiries.'
    )
    if (msgError) return { isValid: false, error: msgError }
  } else if (type === 'dhruvaos') {
    const instError = getOrganizationNameError(
      typeof raw.institutionName === 'string' ? raw.institutionName : '',
      'School / College / Institution name',
      true
    )
    if (instError) return { isValid: false, error: instError }

    const city = normalizeOptionalString(raw.city)
    if (!city || city.split(/\s+/).some((token) => isLikelyKeyboardMashToken(token))) {
      return { isValid: false, error: 'Please enter a valid campus city or location.' }
    }

    if (!phone) {
      return { isValid: false, error: 'Phone / WhatsApp number is required for institutional coordination.' }
    }

    const msgError = getDetailsTextError(
      typeof raw.message === 'string' ? raw.message : '',
      'Please provide campus requirements, current software, or migration questions.'
    )
    if (msgError) return { isValid: false, error: msgError }
  } else if (type === 'quote') {
    const projectType = typeof raw.projectType === 'string' ? raw.projectType.trim() : ''
    if (!projectType || projectType.length > 200) {
      return { isValid: false, error: 'Please select a primary project type.' }
    }
    const descError = getDetailsTextError(
      typeof raw.description === 'string' ? raw.description : '',
      'Please provide an overview of your project requirements.'
    )
    if (descError) return { isValid: false, error: descError }
  } else if (type === 'consultation') {
    const topicError = getDetailsTextError(
      typeof raw.topic === 'string' ? raw.topic : '',
      'Please provide details on what you want to discuss.'
    )
    if (topicError) return { isValid: false, error: topicError }
  }

  return { isValid: true }
}
