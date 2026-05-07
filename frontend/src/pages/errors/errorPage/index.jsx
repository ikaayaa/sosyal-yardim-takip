import { ArrowLeftOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import { useNavigate } from 'react-router-dom'

export default function ErrorPage({ title, description, illustration }) {
  const navigate = useNavigate()
  return (
    <div
      id="error-not-found"
      className="flex h-screen flex-col items-center justify-center space-y-4 text-center"
    >
      {typeof illustration === 'string' ? (
        <img src={illustration} alt={title} />
      ) : (
        illustration
      )}
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div>
        <Button
          type="primary"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)}
        >
          Geri git
        </Button>
      </div>
    </div>
  )
}
