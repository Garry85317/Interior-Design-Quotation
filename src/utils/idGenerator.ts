import dayjs from 'dayjs'

export const generateId = (): string =>
  `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`

export const generateQuotationNumber = (counter: number): string => {
  const year = dayjs().format('YYYY')
  const month = dayjs().format('MM')
  const seq = String(counter).padStart(4, '0')
  return `QT-${year}${month}-${seq}`
}
