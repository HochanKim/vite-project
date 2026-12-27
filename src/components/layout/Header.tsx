import companyLogo from '../../assets/companyLogo.png'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import menuData from '../../data/menuData'
import '../../style/home.css'

// ?가 붙은 props는 생략할 수 있습니다. 부모가 onToggleTheme을 전달할 때만 테마 버튼을 표시합니다.
type HeaderProps = {
  theme?: 'dark' | 'light'
  onToggleTheme?: () => void
}

// menuData의 순서에 맞춘 메인 화면의 section id입니다. 투자이민과 국가별 안내는 같은 프로그램 영역을 가리킵니다.
const sections = ['about', 'programs', 'programs', 'stories', 'events']

export default function Header({ theme, onToggleTheme }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  // 처음 열 때도 스크롤 위치를 확인합니다. 컴포넌트가 사라질 때 같은 함수를 등록 해제해 중복 실행을 막습니다.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32)
    update()
    window.addEventListener('scroll', update)
    return () => window.removeEventListener('scroll', update)
  }, [])

  // 스크롤이 32px을 넘거나 메뉴가 열리거나 다른 경로에 있으면 CSS의 data-solid 규칙으로 헤더 배경을 채웁니다.
  return (
    <header className="club-header" data-solid={scrolled || open || pathname !== '/'}
      onKeyDown={event => { if (event.key === 'Escape') setOpen(false) }}>
      <a className="club-brand" href={import.meta.env.BASE_URL}>
        <img src={companyLogo} alt="클럽이민(주)" />
      </a>
      {/* 모바일에서는 open 값으로 메뉴를 펼칩니다. 링크 안쪽을 눌러도 closest로 링크를 찾아 메뉴를 닫습니다. */}
      <nav id="club-menu" aria-label="주 메뉴" data-open={open}
        onClick={event => { if ((event.target as Element).closest('a')) setOpen(false) }}>
        {menuData.map((menu, index) => (
          <div className="club-menu-item" key={menu.id}>
            {/* BASE_URL은 Vite의 배포 경로입니다. 상위 메뉴는 #id로 스크롤하고 하위 메뉴는 Link로 경로를 바꿉니다. */}
            <a href={import.meta.env.BASE_URL + '#' + sections[index]}>{menu.title}</a>
            <div className="club-submenu">
              {menu.subMenus.map(item => <Link key={item.link} to={item.link}>{item.title}</Link>)}
            </div>
          </div>
        ))}
        <a href={import.meta.env.BASE_URL + '#experts'}>전문가 소개</a>
      </nav>
      {onToggleTheme && 
      <button onClick={onToggleTheme} aria-label="테마 전환">
        {theme === 'dark' ? '☀' : '☾'}
      </button>}
      
      {/* tel: 링크는 기기의 전화 앱에서 기존 대표번호로 연결합니다. */}
      <a className="club-button" href="tel:025495993">상담 예약하기 ↗</a>
      <button className="club-toggle" aria-label="메뉴 열기 및 닫기" aria-controls="club-menu"
        aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? '×' : '☰'}
      </button>
    </header>
  )
}
