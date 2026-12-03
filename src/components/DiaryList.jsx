import React from 'react'
import Button from './Button'
import DiaryItem from './DiaryItem'
import './DiaryList.css'

const DiaryList = () => {
  return (
    <div className='DiaryList'>
      <div className="menu-bar">
        <select>
          <option value="">최신순</option>
          <option value="">오래된순</option>
        </select>
        <Button text={"새 일기 쓰기"} type={"POSITIVE"} />
      </div>
      <div className="list-wrapper">
        <DiaryItem/>
        <DiaryItem/>
        <DiaryItem/>
      </div>
    </div>
  )
}

export default DiaryList
