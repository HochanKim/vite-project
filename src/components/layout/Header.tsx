import companyLogo from '../../assets/companyLogo.png'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import menuData from '../../data/menuData'
import { actionButton, logoImage, logoLink, pageFont } from '../../style/homeClasses'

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

  // data-solid가 true이거나 메뉴에 마우스를 올리면 헤더 배경을 채웁니다.
  return (
    <header
      className={`${pageFont} fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-5 px-[3.7%] py-5 text-white
        bg-[linear-gradient(#03152daa,transparent)] transition-colors duration-[250ms]
        compact:gap-3.5 compact:bg-[#071b3390] compact:px-[5%] compact:py-3.5 mobile:gap-[9px]
        data-[solid=true]:bg-navy has-[nav:hover]:bg-navy`}
      data-solid={scrolled || open || pathname !== '/'}
      onKeyDown={event => {
        if (event.key === 'Escape') setOpen(false)
      }}>
      <a className={`${logoLink} compact:mr-auto`} href={import.meta.env.BASE_URL}>
        <img className={logoImage} src={companyLogo} alt="클럽이민(주)" />
      </a>
      {/* 모바일에서는 open 값으로 메뉴를 펼칩니다. 링크 안쪽을 눌러도 closest로 링크를 찾아 메뉴를 닫습니다. */}
      <nav id="club-menu" aria-label="주 메뉴" data-open={open}
        className="flex items-center gap-[clamp(22px,2.5vw,54px)] font-semibold [&_a:hover]:text-gold
          compact:absolute compact:inset-x-0 compact:top-full compact:hidden compact:max-h-[75svh]
          compact:overflow-auto compact:bg-navy compact:px-[6%] compact:py-[22px] compact:data-[open=true]:block"
        onClick={event => { if ((event.target as Element).closest('a')) setOpen(false) }}>
        {menuData.map((menu, index) => (
          <div className="group relative w-[140px] py-[13px] text-center" key={menu.id}>
            {/* BASE_URL은 Vite의 배포 경로입니다. 상위 메뉴는 #id로 스크롤하고 하위 메뉴는 Link로 경로를 바꿉니다. */}
            <a href={import.meta.env.BASE_URL + '#' + sections[index]}>{menu.title}</a>
            {/* 마우스와 키보드로 메뉴를 열고, 접힌 메뉴에서는 하위 링크를 항상 표시합니다. */}
            <div className="absolute top-full left-1/2 hidden min-w-full -translate-x-1/2 border-t-2 border-gold
              bg-navy px-5 py-3 font-normal transition-opacity duration-200
              group-hover:block group-focus-within:block
              compact:static compact:flex compact:translate-x-0 compact:flex-wrap compact:gap-x-4
              compact:border-0 compact:px-0 compact:py-1.5 compact:text-sm compact:text-[#ccd5df]
              compact:group-hover:flex compact:group-focus-within:flex">
              {menu.subMenus.map(item => (
                <Link className="block py-[9px]" key={item.link} to={item.link}>{item.title}</Link>
              ))}
            </div>
          </div>
        ))}
        <a href={import.meta.env.BASE_URL + '#experts'}>전문가 소개</a>
      </nav>
      {onToggleTheme && (
        <button className="cursor-pointer" onClick={onToggleTheme} aria-label="테마 전환">
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      )}

      <Link className={`${actionButton} bg-gold text-navy mobile:min-h-9 mobile:px-2.5 mobile:text-xs`}
        to="/support/counsel">상담 예약하기 ↗</Link>
      <button className="hidden cursor-pointer text-[25px] compact:block" aria-label="메뉴 열기 및 닫기" aria-controls="club-menu"
        aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? '×' : '☰'}
      </button>
    </header>
  )
}
