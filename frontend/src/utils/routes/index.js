import { DashboardLayout, MainLayout } from '@/containers'

const routes = {
  dashboard: {
    name: 'Dashboard',
    path: '/',
    description: 'Dashboard',
    isPrivate: true,
    layout: DashboardLayout
  },
  stakeholders: {
    name: 'Paydaşlar',
    path: '/stakeholders',
    description: 'Paydaşlar',
    isPrivate: true,
    layout: DashboardLayout
  },
  stakeholder: {
    name: 'Paydaş',
    path: '/stakeholders/:id',
    description: 'Paydaş Detay',
    isPrivate: true,
    layout: DashboardLayout
  },
  definitions: {
    name: 'Genel Ayarlar',
    path: '/definitions',
    description: 'Genel Ayarlar',
    isPrivate: true,
    layout: DashboardLayout
  },
  users: {
    name: 'Kullanıcı Ayarları',
    path: '/users',
    description: 'Kullanıcı Ayarları',
    isPrivate: true,
    layout: DashboardLayout
  },
  roles: {
    name: 'Kullanıcı Rol Ayarları',
    path: '/roles',
    description: 'Kullanıcı Rol Ayarları',
    isPrivate: true,
    layout: DashboardLayout
  },
  login: {
    name: 'login',
    path: '/login',
    isPrivate: false,
    layout: MainLayout
  },
  register: {
    name: 'register',
    path: '/register',
    isPrivate: false,
    layout: MainLayout
  },
  unauthorized: {
    name: 'unauthorized',
    path: '/unauthorized',
    isPrivate: false
  }
}

export default routes
