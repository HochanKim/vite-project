import companyLogo from '../assets/companyLogo.png'
import { Link } from 'react-router-dom'
import MyBanner from '../components/mainPage/MyBanner'
import MonthlyEvent from '../components/mainPage/MonthlyEvent'
import IminProgram from '../components/mainPage/IminProgram'
import menuData from '../data/menuData'
// 시안에서 가져온 예시 사진입니다. 실제 전문가 사진으로 교체할 때 이 세 import를 수정합니다.
import advisor1 from '../assets/main/advisor1.webp'
import advisor2 from '../assets/main/advisor2.webp'
import advisor3 from '../assets/main/advisor3.webp'

// 각 행은 [순번, 제목, 설명]입니다. 아래 map에서 구조 분해로 세 값을 꺼냅니다.
const benefits = [
  ['Ⅰ', '이민 상담 경험', '40년 넘게 쌓은 경험을 바탕으로 안내합니다.'],
  ['Ⅱ', '1:1 맞춤 상담', '가족의 목표와 예산에 맞춰 이주 방법을 비교합니다.'],
  ['Ⅲ', '서류 검토', '신청에 필요한 자료와 준비 순서를 확인합니다.'],
  ['Ⅳ', '정착 준비', '교육과 생활 환경까지 함께 살펴봅니다.'],
]

export default function MainPage() {
  return (
    <main className="club-home">
      <MyBanner />
      {/* 헤더와 퀵메뉴의 #링크가 각 section의 id를 찾아 이동합니다. */}
      <section id="about" className="club-width club-pad">
        <small>WHY CLUB IMMIGRATION</small>
        <h2>클럽이민이 특별한 이유</h2>
        <div className="club-grid">
          {benefits.map(([number, title, text]) => (
            <div key={title}>
              <span>{number}</span><h3>{title}</h3><p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <IminProgram />
      <section id="stories" className="club-paper">
        <div className="club-width club-pad club-split">
          <div><small>SUCCESS STORIES</small><h2>분야별 성공사례</h2></div>
          <div>
            {/* 헤더의 성공 사례 메뉴(id 4)를 재사용합니다. find 결과가 없으면 ?.에서 평가를 멈춥니다. */}
            {menuData.find(item => item.id === 4)?.subMenus.map(item => (
              <Link key={item.link} to={item.link}>{item.title} <span>↗</span></Link>
            ))}
          </div>
        </div>
      </section>
      <section id="experts" className="club-dark">
        <div className="club-pad">
          <small>OUR TEAM</small><h2>이민 전문가를 만나보세요</h2>
          <p>이주할 국가와 관심 분야에 맞는 전문가를 찾아보세요.</p>
          <Link to="/company/expert">전문가 소개 보기 →</Link>
        </div>
        <div className="club-team">
          {/* 화면 아래쪽 사진은 loading="lazy"로 뷰포트에 가까워질 때 불러옵니다. */}
          {[advisor1, advisor2, advisor3].map(src => <img key={src} src={src} alt="" loading="lazy" />)}
        </div>
      </section>
      <MonthlyEvent />
      {/* 헤더와 푸터에서 같은 회사 로고 파일을 사용합니다. */}
      <footer className="club-dark">
        <div className="club-width">
          <div><h2>이민 상담을 예약하세요</h2><a className="club-button" href="tel:025495993">1:1 상담 예약하기 ↗</a></div>
          <div><a className="club-brand" href="#"><img src={companyLogo} alt="클럽이민(주)" /></a>
            <a href="tel:025495993">02-549-5993</a><Link to="/company/location">오시는 길</Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
