import Layout, { Content, Footer } from 'antd/es/layout/layout'
import { Outlet } from 'react-router-dom'
import FooterSide from '@/components/footer'

export default function MainLayout() {
  return (
    <Layout className="h-screen bg-ant-dark">
      <Content className="flex flex-col items-center justify-center">
        <Outlet />
      </Content>
      <Footer className="flex items-center justify-center">
        <div className="flex w-full items-center justify-between">
          <FooterSide />
        </div>
      </Footer>
    </Layout>
  )
}
