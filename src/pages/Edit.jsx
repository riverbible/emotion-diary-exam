import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Button from '../components/Button';
import { DiaryStateContext, DiaryDispatchContext } from '../App';
import Editor from '../components/Editor';
import UseDiary from '../hooks/useDiary';
import useTitle from '../hooks/useTitle';

const Edit = () => {
  const { id } = useParams();
  const { onDelete, onUpdate } = useContext(DiaryDispatchContext);
  const nav = useNavigate();

  const curDiaryItem = UseDiary(id)
  useTitle(`${id}번의 감정일기 수정하기`)

  const onClickDelete = () => {
    if (window.confirm('일기를 정말 삭제할까요?')) {
      onDelete(id)
      nav('/', { replace: true })
    }
  }

  const onSubmit = (input) => {
    if (window.confirm('일기를 정말 수정할까요?')) {
      onUpdate(
        id,
        input.createdDate,
        input.emotionId,
        input.content
      )
      nav('/', { replace: true })
    }
  }

  return (
    <div>
      <Header title={"수정하기"}
        leftChild={<Button
          onClick={() => nav(-1)}
          text={"뒤로가기"} />}
        rightChild={<Button
          onClick={onClickDelete}
          text={"삭제하기"} type={"NEGATIVE"} />} />
      <Editor initData={curDiaryItem} onSubmit={onSubmit} />
    </div>
  )
}

export default Edit
