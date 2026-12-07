import React, { useContext, useState } from 'react'
import Header from '../components/Header'
import Button from '../components/Button'
import DiaryList from '../components/DiaryList'
import { DiaryStateContext } from '../App'
import useTitle from '../hooks/useTitle'

const Home = () => {
  const [pivotDate, setPivotDate] = useState(new Date())
  const data = useContext(DiaryStateContext)

  useTitle('감정일기장')

  const onIncrementMonth = () => {
    setPivotDate(
      new Date(pivotDate.getFullYear(), pivotDate.getMonth() + 1)
    )
  }

  const onDecrementMonth = () => {
    setPivotDate(
      new Date(pivotDate.getFullYear(), pivotDate.getMonth() - 1)
    )
  }

  const getMonthlyData = (pivotDate, data) => {
    const beginTime = new Date(
      pivotDate.getFullYear(),
      pivotDate.getMonth(),
      1, 0, 0, 0
    )
    const endTime = new Date(
      pivotDate.getFullYear(),
      pivotDate.getMonth() + 1,
      0, 23, 59, 59
    )

    return data.filter((item) => {
      const itemTime = new Date(item.createdDate).getTime(); // 문자열이어도 숫자로 변환됨
      return beginTime <= itemTime && itemTime <= endTime;
    });
  }

  const monthlyData = getMonthlyData(pivotDate, data);

  return (
    <div>
      <Header
        leftChild={<Button text={'<'} onClick={onDecrementMonth} />}
        title={`${pivotDate.getFullYear()}년 ${pivotDate.getMonth() + 1}월`}
        rightChild={<Button text={'>'} onClick={onIncrementMonth} />}
      />
      <DiaryList data={monthlyData} />
    </div>
  )
}

export default Home
