import IllusNotFound from '@/assets/illustrations/not_found.svg?react'

import ErrorPage from '../errorPage'

export default function NotFoundPage() {
  return (
    <ErrorPage
      title="Sayfa Bulunamadı"
      description="Bu sayfa mevcut değil"
      illustration={<IllusNotFound />}
    />
  )
}
