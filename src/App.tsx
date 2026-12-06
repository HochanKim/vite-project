import './style/App.css'
import Header from './components/layout/Header'; // 헤더 추가
import MainPage from './pages/index'; // 메인 페이지
import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import EventPages from './pages/support/EventPages'; // 행사 신청 페이지

function App() {
  // light/dark 모드 상태 관리
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? JSON.parse(savedTheme) : 'light';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', JSON.stringify(theme));
  }, [theme]);

  return (
    <>
      {/* 헤더 컴포넌트 추가 */}
      <Header
        theme={theme}
        onToggleTheme={() =>
          setTheme(current => current === 'dark' ? 'light' : 'dark')
        }
      />
      {/* 주소 라우팅 설정 */}
      <Routes>
        {/* 메인 페이지 */}
        <Route path="/" element={<MainPage />} />
        {/* 행사 신청 페이지 */}
        <Route path="/support/event" element={<EventPages />} />
      </Routes>
    </>
  )
}

export default App
