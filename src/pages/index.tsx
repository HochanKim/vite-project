import companyLogo from '../assets/companyLogo.png'
import { Link } from 'react-router-dom'
import MyBanner from '../components/mainPage/MyBanner'
import MonthlyEvent from '../components/mainPage/MonthlyEvent'
import IminProgram from '../components/mainPage/IminProgram'
import menuData from '../data/menuData'
import {
  actionButton, cardGrid, contentWidth, itemTitle, listRow, logoImage, logoLink,
  pageFont, sectionLabel, sectionSpacing, sectionTitle, splitLayout,
} from '../style/homeClasses'

// 시안에서 가져온 예시 사진 불러오기
import advice_img from '../assets/main/imin_advice.png'

// 각 행은 [순번, 제목, 설명]입니다. 아래 map에서 구조 분해로 세 값을 꺼냅니다.
const benefits = [
  ['Ⅰ', '이민 상담 경험', '40년 넘게 쌓은 경험을 바탕으로 안내합니다.'],
  ['Ⅱ', '1:1 맞춤 상담', '가족의 목표와 예산에 맞춰 이주 방법을 비교합니다.'],
  ['Ⅲ', '서류 검토', '신청에 필요한 자료와 준비 순서를 확인합니다.'],
  ['Ⅳ', '정착 준비', '교육과 생활 환경까지 함께 살펴봅니다.'],
]

const footerRow = 'flex items-center gap-5 py-11 mobile:flex-wrap mobile:py-[30px] mobile:text-sm'

export default function MainPage() {
  return (
    <main className={`${pageFont} text-ink`}>
      <MyBanner />
      {/* 헤더와 퀵메뉴의 #링크가 각 section의 id를 찾아 이동합니다. */}
      <section id="about" className={`${contentWidth} ${sectionSpacing} text-center`}>
        <small className={`${sectionLabel} text-bronze`}>WHY CLUB IMMIGRATION</small>
        <h2 className={sectionTitle}>클럽이민이 특별한 이유</h2>
        <div className={cardGrid}>
          {benefits.map(([number, title, text]) => (
            <div key={title} className="border-l border-rule first:border-0 compact:nth-3:border-0">
              <span className="font-georgia text-2xl text-bronze">{number}</span>
              <h3 className={`${itemTitle} mt-4 mb-3`}>{title}</h3>
              <p className="m-auto max-w-[220px] leading-[1.7] text-muted mobile:px-2 mobile:text-[13px]">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <IminProgram />
      <section id="stories" className={`${sectionSpacing} bg-paper`}>
        <div className={`${contentWidth} ${splitLayout}`}>
          <div>
            <small className={`${sectionLabel} text-bronze`}>SUCCESS STORIES</small>
            <h2 className={sectionTitle}>분야별 성공사례</h2>
          </div>
          <div>
            {/* 헤더의 성공 사례 메뉴(id 4)를 재사용합니다. find 결과가 없으면 ?.에서 평가를 멈춥니다. */}
            {menuData.find(item => item.id === 4)?.subMenus.map(item => (
              <Link key={item.link} to={item.link}
                className={`${listRow} text-xl font-semibold underline-offset-[5px] hover:underline`}>
                {item.title} <span className="text-bronze">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section id="experts" className="grid scroll-mt-[82px] grid-cols-[46%_54%] items-center bg-navy text-white
        compact:flex compact:flex-col-reverse compact:items-start">
        {/* 최대 본문 폭을 기준으로 왼쪽 여백을 맞춥니다. */}
        <div className="py-[clamp(60px,5.4vw,92px)] pr-6 pl-[max(6.5vw,calc((100vw-1252px)/2))]">
          <small className={`${sectionLabel} text-gold`}>OUR TEAM</small>
          <h2 className={sectionTitle}>이민 전문가를 만나보세요</h2>
          <p className="mt-[22px] leading-[1.8]">이주할 국가와 관심 분야에 맞는 전문가를 찾아보세요.</p>
          <Link className="mt-[38px] inline-block text-gold" to="/company/expert">전문가 소개 보기 →</Link>
        </div>
        <div className="flex self-stretch">
          {/* 화면 아래쪽 사진은 loading="lazy"로 뷰포트에 가까워질 때 불러옵니다. */}
          <img className="w-[68%] object-cover object-center compact:aspect-square"
            src={advice_img} alt="전문가 이미지" loading="lazy" />
        </div>
      </section>
      <MonthlyEvent />
      {/* 헤더와 푸터에서 같은 회사 로고 파일을 사용합니다. */}
      <footer className="bg-navy text-white">
        <div className={contentWidth}>
          <div className={footerRow}>
            <h2 className={`${sectionTitle} mr-auto`}>
              이민 상담을 예약하세요
            </h2>
            <a className={`${actionButton} bg-gold text-navy`} href="tel:025495993">
              1:1 상담 예약하기 ↗
            </a>
          </div>
          <div className={`${footerRow} border-t border-[#ffffff30]`}>
            <a className={`${logoLink} mr-auto`} href="#">
              <img className={logoImage} src={companyLogo} alt="클럽이민(주)" />
            </a>
            <a href="tel:025495993">02-549-5993</a>
            <Link to="/company/location">오시는 길</Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
