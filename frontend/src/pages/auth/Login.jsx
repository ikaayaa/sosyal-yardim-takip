import { Button, Form, Input, message } from 'antd'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '@/assets/logos/omega-destek-light.svg'

export default function Login() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const onFinish = async (values) => {
    setLoading(true)
    try {
      const baseServerUrl = (
        import.meta.env.VITE_APP_SERVER_URL || 'http://localhost:3000/'
      ).replace(/\/?$/, '/')
      const res = await fetch(`${baseServerUrl}api/auth/login`, {
        method: 'POST',
        body: JSON.stringify(values),
        headers: { 'Content-type': 'application/json; charset=UTF-8' }
      })
      const user = await res.json()
      if (res.status === 200) {
        localStorage.setItem(
          'appUser',
          JSON.stringify({
            username: user.username,
            email: user.email
          })
        )
        message.success('Giriş işlemi başarılı.')
        navigate('/')
      } else if (res.status === 404) {
        message.error('Kullanıcı bulunamadı!')
      } else if (res.status === 403) {
        message.error('Parola yanlış!')
      }
      setLoading(false)
    } catch (error) {
      message.error('Birşeyler yanlış gitti')
      console.log(error)
      setLoading(false)
    }
  }
  return (
    <div className="m-auto flex w-2/6 flex-col items-center gap-y-10">
      <img src={logo} alt="" className="h-24 w-24" />
      <h1 className="text-center text-5xl font-bold">Omega</h1>
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item
          label="Kullanıcı Adı"
          name={'username'}
          rules={[
            {
              required: true,
              message: 'Kullanıcı Adı Alanı Boş Bırakılamaz.'
            }
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Parola"
          name={'password'}
          rules={[
            {
              required: true,
              message: 'Parola Alanı Boş Bırakılamaz.'
            }
          ]}
        >
          <Input.Password />
        </Form.Item>
        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            className="w-full"
            size="large"
            loading={loading}
          >
            Giriş Yap
          </Button>
        </Form.Item>
      </Form>
      {/* <span>
        Bir hesabınız yok mu? &nbsp;
        <Link to="/register" className="text-blue-600">
          Şimdi kaydol!
        </Link>
      </span> */}
    </div>
  )
}
