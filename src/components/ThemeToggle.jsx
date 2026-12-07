import React, { useContext } from 'react'
import { ThemeContext } from '../App'
import Button from './Button';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <div>
      <Button
        text={theme === 'dark' ? '☀️ 라이트 모드' : '🌙 다크 모드'}
        onClick={toggleTheme}
      />
    </div>
  )
}

export default ThemeToggle
