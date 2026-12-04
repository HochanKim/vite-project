import './style/App.css'
import Header from './components/layout/Header'; // 헤더 추가
import MainPage from './pages/index'; // 메인 페이지
import { useEffect, useState } from 'react';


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
      <Header
        theme={theme}
        onToggleTheme={() =>
          setTheme(current => current === 'dark' ? 'light' : 'dark')
        }
      />
      <MainPage />
    </>
  )
}

export default App
