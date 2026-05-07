import { Pie } from '@ant-design/plots'

export default function PieChart() {
  const config = {
    data: [
      { type: 'Deneme1', value: 27 },
      { type: 'Deneme2', value: 25 },
      { type: 'Deneme3', value: 18 },
      { type: 'Deneme4', value: 15 },
      { type: 'Deneme5', value: 10 },
      { type: 'Deneme6', value: 5 }
    ],
    angleField: 'value',
    colorField: 'type',
    paddingRight: 80,
    innerRadius: 0.6,
    label: {
      text: 'value',
      style: {
        fontWeight: 'bold'
      }
    },
    legend: {
      color: {
        title: false,
        position: 'right',
        rowPadding: 5
      }
    },
    annotations: [
      {
        type: 'text',
        style: {
          text: 'Yardım\nTürleri',
          x: '50%',
          y: '50%',
          textAlign: 'center',
          fontSize: 40,
          fontStyle: 'bold'
        }
      }
    ]
  }
  return <Pie {...config} />
}
