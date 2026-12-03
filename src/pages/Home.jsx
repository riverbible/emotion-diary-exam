import React, { useContext, useState } from 'react'
import Header from '../components/Header'
import Button from '../components/Button'
import DiaryList from '../components/DiaryList'
import { DiaryStateContext } from '../App'

const Home = () => {
  const [pivotDate, setPivotDate] = useState(new Date())
  const data = useContext(DiaryStateContext)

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
    return data.filter(
      (item) => beginTime <= item.createdDate && endTime >= item.createdDate
    )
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
