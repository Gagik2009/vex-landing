export interface Lead {
  name: string
  email: string
  company: string
  topic: string
  message: string
}

const WEBAPP_URL = import.meta.env.VITE_SHEETS_WEBAPP_URL as string | undefined

/**
 * Отправляет заявку в Google Sheets через веб-приложение Apps Script.
 *
 * Content-Type намеренно text/plain: с ним браузер считает запрос "простым"
 * и не шлёт preflight OPTIONS, который Apps Script не обрабатывает.
 */
export async function submitLead(lead: Lead): Promise<void> {
  if (!WEBAPP_URL) {
    throw new Error(
      'Не настроен адрес таблицы. Добавьте VITE_SHEETS_WEBAPP_URL в файл .env и перезапустите dev-сервер.',
    )
  }

  const response = await fetch(WEBAPP_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      ...lead,
      page: window.location.href,
      sentAt: new Date().toISOString(),
    }),
    redirect: 'follow',
  })

  if (!response.ok) {
    throw new Error(`Сервер ответил кодом ${response.status}`)
  }

  const result = (await response.json().catch(() => null)) as
    | { ok: boolean; error?: string }
    | null

  if (result && result.ok === false) {
    throw new Error(result.error || 'Не удалось сохранить заявку')
  }
}
