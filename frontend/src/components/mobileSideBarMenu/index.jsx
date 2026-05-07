import { CloseOutlined } from '@ant-design/icons'
import { Button, Drawer, Menu } from 'antd'
import logo from '@/assets/logos/omega-destek.svg'

export default function MobileSidebarMenu({
  isMenuOpen,
  toggleMenu,
  selectedMenuItem,
  menuItems
}) {
  return (
    <Drawer
      open={isMenuOpen}
      onClose={toggleMenu}
      placement="left"
      // headerStyle={{
      //   display: 'none'
      // }}
      // bodyStyle={{
      //   padding: 0
      // }}
      // contentWrapperStyle={{
      //   width: '100%'
      // }}
    >
      <div className="flex items-center justify-end bg-ant-dark p-3">
        <Button
          icon={<CloseOutlined className="text-white" />}
          size="large"
          type="text"
          onClick={toggleMenu}
        />
      </div>
      <div className="flex items-center justify-center bg-ant-dark py-10">
        <img src={logo} alt="omega-destek-logo" className="h-[150px]" />
      </div>
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[selectedMenuItem]}
        items={menuItems}
        className="h-full border-r-0"
      />
    </Drawer>
  )
}
