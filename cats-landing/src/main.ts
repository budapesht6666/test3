import './style.css'

const scrollToHash = (hash: string): void => {
  const id = hash.replace('#', '')
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// Smooth scroll for internal links
document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement
  if (target && target.closest('a[href^="#"]')) {
    const a = target.closest('a') as HTMLAnchorElement
    if (a && a.hash) {
      e.preventDefault()
      scrollToHash(a.hash)
    }
  }
})

// Show back-to-top button
const toTopButton = document.getElementById('to-top') as HTMLButtonElement | null
const toggleToTop = (): void => {
  if (!toTopButton) return
  const show = window.scrollY > 400
  toTopButton.classList.toggle('show', show)
}
window.addEventListener('scroll', toggleToTop)
toggleToTop()
toTopButton?.addEventListener('click', () => scrollToHash('#hero'))

// Modal helpers
const modal = document.getElementById('modal') as HTMLDivElement | null
const openModal = (): void => { modal?.classList.add('show'); modal?.setAttribute('aria-hidden', 'false') }
const closeModal = (): void => { modal?.classList.remove('show'); modal?.setAttribute('aria-hidden', 'true') }
modal?.addEventListener('click', (e) => {
  const el = e.target as HTMLElement
  if (el.matches('[data-close]') || el.classList.contains('modal-backdrop')) closeModal()
})

// Form validation
type FormFields = {
  name: string
  phone?: string
  email?: string
  color?: string
  message?: string
}

const form = document.getElementById('contact-form') as HTMLFormElement | null

const setError = (input: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement, message: string): void => {
  let error = input.parentElement?.querySelector('.error') as HTMLDivElement | null
  if (!error) {
    error = document.createElement('div')
    error.className = 'error'
    input.parentElement?.appendChild(error)
  }
  error.textContent = message
}

const clearError = (input: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement): void => {
  const error = input.parentElement?.querySelector('.error') as HTMLDivElement | null
  if (error) error.textContent = ''
}

const validate = (data: FormFields): { valid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {}
  if (!data.name || data.name.trim().length < 2) errors.name = 'Пожалуйста, укажите имя'
  const hasPhone = !!data.phone && data.phone.replace(/\D/g, '').length >= 10
  const hasEmail = !!data.email && /.+@.+\..+/.test(data.email)
  if (!hasPhone && !hasEmail) errors.contact = 'Укажите телефон или email'
  return { valid: Object.keys(errors).length === 0, errors }
}

form?.addEventListener('submit', async (e) => {
  e.preventDefault()
  const formData = new FormData(form)
  const payload: FormFields = {
    name: String(formData.get('name') || ''),
    phone: String(formData.get('phone') || ''),
    email: String(formData.get('email') || ''),
    color: String(formData.get('color') || ''),
    message: String(formData.get('message') || ''),
  }
  ;['name','phone','email','color','message'].forEach((k) => {
    const input = form.querySelector(`[name="${k}"]`) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null
    if (input) clearError(input)
  })

  const { valid, errors } = validate(payload)
  if (!valid) {
    if (errors.name) setError(form.querySelector('[name="name"]') as HTMLInputElement, errors.name)
    if (errors.contact) setError((form.querySelector('[name="phone"]') as HTMLInputElement), errors.contact)
    return
  }

  try {
    // Fake API delay
    await new Promise((r) => setTimeout(r, 600))
    form.reset()
    openModal()
  } catch {
    const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement | null
    if (submitBtn) submitBtn.textContent = 'Ошибка. Попробуйте ещё раз'
  }
})
