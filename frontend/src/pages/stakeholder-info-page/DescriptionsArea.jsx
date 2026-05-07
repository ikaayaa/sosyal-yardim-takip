import { Descriptions } from 'antd'
import './index.css'

export default function DescriptionsArea() {
  const items = [
    {
      key: '1',
      label: 'Ürün',
      span: {
        xs: 1,
        sm: 1,
        md: 1,
        lg: 1,
        xl: 1,
        xxl: 1
      },
      children: 'Ali Kırcı',
      labelStyle: { display: 'none' }, // Burada label'ı gizliyoruz
      contentStyle: { gridColumn: 'span 2' } // İçeriği genişletmek için gridColumn kullanın
    },
    {
      key: '2',
      label: 'Ödeme',
      children: 'Peşin'
    },
    {
      key: '3',
      label: 'Zaman',
      children: '18:00:00'
    },
    {
      key: '4',
      label: 'Ücret',
      children: '$80.00'
    },
    {
      key: '5',
      label: 'İndirim',
      span: {
        xl: 2,
        xxl: 2
      },
      children: '$20.00'
    },
    {
      key: '6',
      label: 'Official',
      span: {
        xl: 2,
        xxl: 2
      },
      children: '$60.00'
    },
    {
      key: '7',
      label: 'Config Info',
      span: {
        xs: 1,
        sm: 2,
        md: 3,
        lg: 3,
        xl: 2,
        xxl: 2
      },
      children: (
        <>
          Data disk type: MongoDB
          <br />
          Database version: 3.4
          <br />
          Package: dds.mongo.mid
        </>
      )
    },
    {
      key: '8',
      label: 'Hardware Info',
      span: {
        xs: 1,
        sm: 2,
        md: 3,
        lg: 3,
        xl: 2,
        xxl: 2
      },
      children: (
        <>
          CPU: 6 Core 3.5 GHz
          <br />
          Storage space: 10 GB
          <br />
          Replication factor: 3
          <br />
          Region: East China 1
        </>
      )
    }
  ]
  const column = {
    xs: 1,
    sm: 2,
    md: 3,
    lg: 3,
    xl: 4,
    xxl: 4
  }
  return (
    <div>
      <Descriptions
        title="Paydaş Bilgi Ekranı"
        bordered={false}
        layout="vertical"
        column={column}
        items={items}
      />
    </div>
  )
}
