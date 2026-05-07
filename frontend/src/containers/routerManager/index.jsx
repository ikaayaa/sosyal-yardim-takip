import { Navigate } from 'react-router-dom'

import routes from '@/utils/routes'

export default function RouterManager({ children, isPrivate }) {
  const appUser = localStorage.getItem('appUser')

  if (isPrivate) return appUser ? children : <Navigate to={routes.login.path} />

  if (appUser && !isPrivate) {
    return <Navigate to={routes.dashboard.path} replace />
  }

  return children
}
