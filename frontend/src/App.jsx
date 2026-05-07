import { BrowserRouter, Route, Routes } from 'react-router-dom'
import StakeholderPage from './pages/stakeholder-page'
import GeneralDefinition from '../src/pages/general-definition-page'
import StatisticPage from './pages//statistic-page/index'
import StakeholderInfoPage from './pages/stakeholder-info-page'
import Login from './pages/auth/Login'
import { RouterManager } from './containers'
import MainLayout from './containers/mainLayout'
import routes from './utils/routes'
import DashboardLayout from './containers/dashboardLayout'
import NotFoundPage from './pages/errors/notFound'
import UnauthorizedPage from './pages/errors/unauthorized'
import Register from './pages/auth/Register'
import UserSettingsPage from './pages/user-setting-page'
import RoleSettingsPage from './pages/roleSettingsPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Pages */}
        <Route
          path={routes.login.path}
          element={
            <RouterManager>
              <MainLayout />
            </RouterManager>
          }
        >
          <Route index element={<Login />} />
          <Route element={<Register />} />
        </Route>

        {/* Private Pages */}
        <Route
          path={routes.dashboard.path}
          element={
            <RouterManager isPrivate>
              <DashboardLayout />
            </RouterManager>
          }
        >
          <Route index element={<StatisticPage />} />
          <Route
            path={routes.stakeholders.path}
            element={<StakeholderPage />}
          />
          <Route
            path={routes.stakeholder.path}
            element={<StakeholderInfoPage />}
          />
          <Route
            path={routes.definitions.path}
            element={<GeneralDefinition />}
          />
          <Route path={routes.users.path} element={<UserSettingsPage />} />
          <Route path={routes.roles.path} element={<RoleSettingsPage />} />
        </Route>

        {/* Errors  */}
        <Route path={routes.unauthorized.path} element={<UnauthorizedPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
