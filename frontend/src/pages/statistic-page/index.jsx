// import PieChart from './PieChart'
import StatisticCard from './StatisticCard'
import userLogo from '@/assets/statistics/user.png'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import {
  selectStakeholderStatus,
  getStakeholder
} from '@/redux/stakeholders/stakeholdersSelectors'
import { getStakeholders } from '@/redux/stakeholders/stakeholderSlice'
export default function StatisticPage() {
  const dispatch = useDispatch()
  const stakeholderStatus = useSelector(selectStakeholderStatus)
  const stakeholderItems = useSelector(getStakeholder)
  //* get-all stakeholders
  useEffect(() => {
    if (stakeholderStatus === 'idle') {
      dispatch(getStakeholders())
    }
  }, [stakeholderStatus, dispatch])

  return (
    <div className="page-side">
      <h1 className="underline underline-offset-8 text-2xl">
        Raporlama Sayfası
      </h1>
      <div className="statistic-cards grid xl:grid-cols-4 md:grid-cols-2 my-10 md:gap-10 gap-4">
        <StatisticCard
          img={userLogo}
          amount={`Kayıtlı Paydaş Sayısı: ${stakeholderItems.length}`}
          title="Paydaş Sayısı"
        />
        <StatisticCard
          amount={`Nakdi Yardım Alan Sayısı: `}
          title="Yardım Sayıları"
        />
        <StatisticCard
          amount={`Ayni Yardım Alan Sayısı: `}
          title="Yardım Sayıları"
        />
      </div>
      {/* <div className="grid">
        <PieChart />
      </div> */}
    </div>
  )
}
