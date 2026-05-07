import { useCallback, useMemo } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Button, Layout, Menu } from 'antd'
import MobileSidebarMenu from '@/components/mobileSideBarMenu'
import logo from '@/assets/logos/omega-destek-light.svg'
import {
  AiOutlineUser,
  AiOutlineSetting,
  AiOutlineUserAdd,
  AiOutlineDashboard,
  AiOutlineMenuUnfold,
  AiOutlineMenuFold,
  AiOutlineMenu,
  AiOutlinePoweroff
} from 'react-icons/ai'
import routes from '@/utils/routes'
import useWindowResize from '@/hooks/useWindowResize'
import useToggle from '@/hooks/useToggle'
import classNames from 'classnames'
import { Footer } from 'antd/es/layout/layout'
import './index.css'
import FooterSide from '@/components/footer'

const { Header, Content, Sider } = Layout

export default function DashboardLayout() {
  const [isMenuOpen, toggleMenu] = useToggle(false)
  const navigate = useNavigate()
  const windowSize = useWindowResize()
  const location = useLocation()

  const menuSelectedPath = useMemo(() => {
    const name = location.pathname.split('/').filter((path) => path)[0] || '/'

    if (name === routes.dashboard.path) {
      return name
    }

    return routes[name].path
  }, [location])

  const SidebarIcons = useMemo(
    () => ({
      Dashboard: <AiOutlineDashboard />,
      Paydaşlar: <AiOutlineUser />,
      'Paydaş Ekleme': <AiOutlineUserAdd />,
      'Genel Ayarlar': <AiOutlineSetting />,
      'Kullanıcı Ayarları': <AiOutlineUser />,
      'Kullanıcı Rol Ayarları': <AiOutlineUser />
    }),
    []
  )

  const menuItemFilterRule = useCallback(
    (value) => value.isPrivate && !value.path.includes(':'),
    []
  )

  const leftNavbarMenu = useMemo(
    () =>
      Object.entries(routes)
        .filter(([, value]) => menuItemFilterRule(value))
        .map(([, value]) => {
          return {
            key: value.path,
            label: (
              <Link
                to={value.path}
                onClick={() => windowSize.width < 1024 && toggleMenu()}
              >
                {value.name}
              </Link>
            ),
            icon: SidebarIcons[value.name]
          }
        }),
    [SidebarIcons, menuItemFilterRule, toggleMenu, windowSize]
  )

  return (
    <Layout>
      {windowSize.width > 1024 ? (
        <Sider
          trigger={null}
          collapsible
          collapsed={isMenuOpen}
          className="fixed bottom-0 left-0 top-0 h-screen overflow-y-auto"
        >
          <div className="flex flex-col items-center justify-center py-10">
            <img
              src={logo}
              alt="logo"
              className={classNames('logo-dashboard', {
                'h-[50px]': isMenuOpen
              })}
            />
          </div>
          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[menuSelectedPath]}
            items={leftNavbarMenu}
            className="h-full border-r-0"
          />
        </Sider>
      ) : (
        <MobileSidebarMenu
          toggleMenu={toggleMenu}
          isMenuOpen={isMenuOpen}
          menuItems={leftNavbarMenu}
          selectedMenuItem={menuSelectedPath}
        />
      )}

      <Layout className="h-full max-h-screen min-h-max overflow-y-hidden">
        <Header className="h-20 border-0 border-b border-solid border-b-gray-200 bg-white px-2">
          <div className="flex items-center justify-between p-2">
            {windowSize.width > 1024 ? (
              <Button
                icon={
                  isMenuOpen ? <AiOutlineMenuUnfold /> : <AiOutlineMenuFold />
                }
                onClick={toggleMenu}
              />
            ) : (
              <Button icon={<AiOutlineMenu />} onClick={toggleMenu} />
            )}
            <div>
              <Button
                icon={<AiOutlinePoweroff />}
                danger
                onClick={() => {
                  localStorage.clear()
                  navigate(routes.login.path)
                }}
              >
                Çıkış Yap
              </Button>
            </div>
          </div>
        </Header>
        <Layout className="m-0 h-full max-h-screen min-h-max overflow-y-auto p-4">
          <Content className="flex h-full max-h-screen min-h-screen flex-col justify-between">
            <div>
              <Outlet />
            </div>
            <Footer className="flex w-full items-center justify-between text-center">
              <FooterSide />
            </Footer>
          </Content>
        </Layout>
      </Layout>
    </Layout>
  )
}
