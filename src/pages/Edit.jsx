import React, { useContext } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Button from '../components/Button';
import { DiaryDispatchContext } from '../App';
import Editor from '../components/Editor';
import useDiary from '../hooks/useDiary';
import useTitle from '../hooks/useTitle';
import { getStringDate } from '../util/getStringDate'; // 누락되었던 import 추가

const Edit = () => {
  const { id } = useParams();
  const { onDelete, onUpdate } = useContext(DiaryDispatchContext);
  const nav = useNavigate();

  const curDiaryItem = useDiary(id);

  useTitle(
    curDiaryItem
      ? `${getStringDate(new Date(curDiaryItem.createdDate))} 컨디션 수정`
      : '오늘의 컨디션'
  );

  const onClickDelete = () => {
    if (window.confirm('이 컨디션 기록을 정말 삭제할까요?')) {
      onDelete(id);
      nav('/', { replace: true });
    }
  };

  const onSubmit = (input) => {
    if (window.confirm('컨디션 기록을 수정할까요?')) {
      onUpdate(
        id,
        new Date(input.createdDate).getTime(),
        input.emotionId,
        input.content
      );
      nav('/', { replace: true });
    }
  };

  return (
    <div>
      <Header
        title={"수정하기"}
        leftChild={<Button onClick={() => nav(-1)} text={"< 뒤로가기"} />}
        rightChild={<Button onClick={onClickDelete} text={"삭제하기"} type={"NEGATIVE"} />}
      />
      <Editor initData={curDiaryItem} onSubmit={onSubmit} />
    </div>
  );
};

export default Edit;