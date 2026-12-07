import { useContext } from 'react'
import Header from '../components/Header'
import Button from '../components/Button'
import Editor from '../components/Editor'
import { useNavigate } from 'react-router-dom'
import { DiaryDispatchContext } from '../App'
import useTitle from '../hooks/useTitle'

const New = () => {
  const nav = useNavigate()
  const { onCreate } = useContext(DiaryDispatchContext);

  useTitle('오늘의 컨디션 작성하기')

  const onSubmit = (input) => {
    onCreate(
      new Date(input.createdDate).getTime(),
      input.emotionId,
      input.content
    )
    nav('/', { replace: true })
  }
  return (
    <div>
      <Header title={"작성하기"}
        leftChild={<Button text={"< 뒤로가기"}
          onClick={() => nav(-1)} />}
      />
      <Editor onSubmit={onSubmit} />
    </div>
  )
}

export default New
