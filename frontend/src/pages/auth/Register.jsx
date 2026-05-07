import { Button, Form, Input, message } from 'antd'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Register() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const onFinish = async (values) => {
    setLoading(true)
    try {
      const res = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(values),
        headers: { 'Content-type': 'application/json; charset=UTF-8' }
      })
      if (res.status === 200) {
        message.success('Kayıt işlemi başarılı')
        navigate('/login')
        setLoading(false)
      }
    } catch (error) {
      message.error('Birşeyler yanlış gitti.')
      console.log(error)
    }
  }
  return (
    <div className="m-auto flex w-2/6 flex-col items-center gap-y-10">
      <h1 className="text-center text-5xl font-bold">Sosyal Destek</h1>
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
          label="E-Mail"
          name={'email'}
          rules={[
            {
              required: true,
              message: 'E-Mail Alanı Boş Bırakılamaz.'
            }
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Adı"
          name={'name'}
          rules={[
            {
              required: true,
              message: 'Adı Alanı Boş Bırakılamaz.'
            }
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Soyadı"
          name={'surname'}
          rules={[
            {
              required: true,
              message: 'Soyadı Alanı Boş Bırakılamaz.'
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
        <Form.Item
          label="Parola Tekrar"
          name={'passwordAgain'}
          rules={[
            {
              required: true,
              message: 'Şifre Tekrar Alanı Boş Bırakılamaz.'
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
            Kaydol
          </Button>
        </Form.Item>
      </Form>
      <span>
        Bir hesabınız var mı? &nbsp;
        <Link to="/login" className="text-blue-600">
          Şimdi giriş yap
        </Link>
      </span>
    </div>
  )
}
