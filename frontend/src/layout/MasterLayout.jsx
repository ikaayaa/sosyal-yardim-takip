import { Outlet } from 'react-router-dom'
import Sidebar from '../components/sidebar/Sidebar'

export default function MasterLayout() {
  return (
    <div className="flex">
      <div className="layout-sidebar">
        <Sidebar />
      </div>
      <div className="layout-main">
        <Outlet />
      </div>
    </div>
  )
}
