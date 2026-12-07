import React, { useState } from 'react'
import Button from './Button'
import DiaryItem from './DiaryItem'
import './DiaryList.css'
import { useNavigate } from 'react-router-dom'
import { emotionList } from '../util/content'

const DiaryList = ({ data }) => {
  const nav = useNavigate()
  const [sortType, setSortType] = useState('latest')
  const [emotionFilter, setEmotionFilter] = useState('all') // 컨디션 필터 상태 추가
  const [search, setSearch] = useState('')

  const onChangeSearch = (e) => {
    setSearch(e.target.value)
  }

  const onChangeEmotionFilter = (e) => {
    setEmotionFilter(e.target.value)
  }

  const getFilteredData = () => {
    // 1. 컨디션 드롭다운 필터링
    const byEmotion = emotionFilter === 'all'
      ? data
      : data.filter((item) => String(item.emotionId) === String(emotionFilter))

    // 2. 검색어 필터링 (본문 내용 + 컨디션 이름 모두 검색)
    const keyword = search.trim().toLowerCase()
    if (keyword === '') {
      return byEmotion
    }

    return byEmotion.filter((item) => {
      const contentMatch = item.content.toLowerCase().includes(keyword)
      const emotionObj = emotionList.find(
        (e) => String(e.emotionId) === String(item.emotionId)
      )
      const emotionMatch = emotionObj
        ? emotionObj.emotionName.toLowerCase().includes(keyword)
        : false

      return contentMatch || emotionMatch
    })
  }

  const onChangeSortType = (e) => {
    setSortType(e.target.value)
  }

  const getSortedData = () => {
    return getFilteredData().toSorted((a, b) => {
      if (sortType === 'oldest') {
        return Number(a.createdDate) - Number(b.createdDate)
      } else {
        return Number(b.createdDate) - Number(a.createdDate)
      }
    })
  }

  const sortData = getSortedData()

  return (
    <div className='DiaryList'>
      <div className="menu-bar">
        <select value={sortType} onChange={onChangeSortType}>
          <option value="latest">최신순</option>
          <option value="oldest">오래된순</option>
        </select>

        {/* 컨디션 필터 드롭다운 */}
        <select value={emotionFilter} onChange={onChangeEmotionFilter}>
          <option value="all">전체 컨디션</option>
          {emotionList.map((item) => (
            <option key={item.emotionId} value={item.emotionId}>
              {item.emotionName}
            </option>
          ))}
        </select>

        <Button text="오늘 컨디션 기록" type="POSITIVE" onClick={() => nav('/new')} />
      </div>

      <input
        type="text"
        className='search'
        placeholder='내용이나 컨디션으로 검색'
        value={search}
        onChange={onChangeSearch}
      />

      <div className="list-wrapper">
        {sortData.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#888' }}>
            일치하는 컨디션 기록이 없습니다.
          </div>
        ) : (
          sortData.map((item) => (
            <DiaryItem key={item.id} {...item} />
          ))
        )}
      </div>
    </div>
  )
}

export default DiaryList