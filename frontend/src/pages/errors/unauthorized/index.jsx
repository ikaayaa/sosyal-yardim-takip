import IllusUnauthorized from '@/assets/illustrations/unauthorized_area.svg?react'
import ErrorPage from '../errorPage'

export default function UnauthorizedPage() {
  return (
    <ErrorPage
      title="Yetkisiz Erişim"
      description="Bu alana erisim sinirlandirildi"
      illustration={<IllusUnauthorized />}
    />
  )
}
