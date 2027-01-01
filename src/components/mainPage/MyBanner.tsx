import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, A11y } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import slideBanners from '../../data/slideBanners'
import skyline from '../../assets/main/manhattan.png'
import { actionButton, contentWidth } from '../../style/homeClasses'

// Swiper가 제공하는 CSS 변수로 페이지 표시 버튼의 위치와 모양을 설정합니다.
const paginationClasses = `
  [--swiper-pagination-bottom:164px] mobile:[--swiper-pagination-bottom:205px]
  [--swiper-pagination-bullet-height:3px] [--swiper-pagination-bullet-width:24px]
  [--swiper-pagination-bullet-border-radius:0] [--swiper-pagination-bullet-inactive-color:white]
  [--swiper-pagination-bullet-inactive-opacity:0.55] [--swiper-pagination-color:var(--color-gold)]
  [--swiper-pagination-bullet-opacity:1]
`

// 사진 위에 가로와 세로 그라데이션을 겹쳐 문구의 가독성을 유지합니다.
const slideClasses = `
  flex! items-center h-[clamp(770px,90svh,980px)]! bg-[#03152d] pt-[90px] pb-[154px]
  mobile:h-[max(735px,94svh)]! mobile:pt-[76px] mobile:pb-[217px]
  after:absolute after:inset-0 after:content-['']
  after:bg-[linear-gradient(90deg,#03152dfc_0%,#03152dfa_27%,#03152d99_48%,transparent_85%),linear-gradient(180deg,#03152d70,transparent_44%,#03152de8)]
  mobile:after:bg-[linear-gradient(90deg,#03152dd9,#03152d55),linear-gradient(transparent_38%,#03152def_80%)]
`
const mediaClasses = 'absolute inset-y-0 right-0 h-full object-cover'
const skylineClasses = 'w-[73%] object-[center_20%] mobile:w-full mobile:object-[75%_center]'
const bannerButton = `${actionButton} min-h-[60px] min-w-[196px]
  mobile:min-h-[49px] mobile:min-w-0 mobile:flex-[1_0_45%] mobile:px-1 mobile:text-sm`
const railLink = 'mx-3 block py-3.5 hover:text-gold [&+a]:border-t [&+a]:border-[#ffffff24]'

// 배너 아래에 표시할 [수치, 설명] 쌍입니다. 슬라이드가 바뀌어도 같은 내용을 보여줍니다.
const facts = [
  ['1984', '설립 연도'], 
  ['40+', '년간의 수속 경험'],
  ['1:1', '맞춤 상담'], 
  ['4', '개 지역 프로그램'],
]

export default function MyBanner() {
  const [playing, setPlaying] = useState(false)
  // 기기에서 동작 줄이기를 켰다면 Swiper의 자동 넘김과 전환 애니메이션을 끕니다.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches


  return (
    <section className="relative isolate scroll-mt-[82px] bg-navy text-white" aria-label="이민 컨설팅 안내">
      {/* 기본 전환 간격은 8초입니다. 슬라이드를 바꿀 때 playing을 초기화해 이전 영상을 멈춥니다. */}
      <Swiper className={paginationClasses} modules={[Pagination, Autoplay, A11y]} loop
        pagination={{ clickable: true }} speed={reduceMotion ? 0 : 750}
        autoplay={reduceMotion ? false : { delay: 8000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        onSlideChange={() => setPlaying(false)}>
        {slideBanners.map(banner => (
          <SwiperSlide className={slideClasses} key={banner.id}>
            {/* 배너의 이미지 or 영상 영역 */}
            {banner.type === 'video' && playing
              ? <video className={`${mediaClasses} w-full`} src={banner.src} autoPlay muted loop playsInline />
              : <img
                  className={banner.type === 'video' || banner.src === skyline
                    ? `${mediaClasses} ${skylineClasses}`
                    : `${mediaClasses} w-full`}
                  src={banner.type === 'video' ? skyline : banner.src} alt=""
                />}
            <div className={`${contentWidth} relative z-1`}>
              {/* 배너마다 문구 필드가 달라서 ??로 왼쪽부터 null이나 undefined가 아닌 첫 값을 선택합니다. */}
              <h1 className="font-club-title text-[clamp(40px,4.55vw,74px)] font-bold leading-[1.32] tracking-[-0.055em]
                mobile:text-[clamp(27px,8.4vw,40px)]">
                <small className="mb-[15px] block text-[0.6em] mobile:text-[0.67em]">
                  {banner.id1_title01 ?? banner.id2_title01 ?? banner.id3_title01}
                </small>
                <em className="text-gold not-italic">
                  {banner.id1_highlight ?? banner.id2_highlight01}
                </em>{' '}
                {banner.id1_title02 ?? banner.id2_title02 ?? banner.id3_title02} {banner.id2_highlight02}
              </h1>
              <p className="mt-9 mb-11 text-xl leading-[1.8] mobile:my-[30px] mobile:text-[clamp(13px,3.65vw,17px)]">
                {banner.id1_text01 ?? banner.id2_text01 ?? banner.id3_text01}<br />
                {banner.id1_text02 ?? banner.id2_text02 ?? banner.id3_text02}</p>
              <div className="flex items-center gap-5 mobile:flex-wrap mobile:gap-3">
                <a className={`${bannerButton} bg-gold text-navy`} href="tel:025495993">상담 예약하기 →</a>
                <a className={`${bannerButton} text-white outline outline-[#ffffffb0] -outline-offset-1`}
                  href="#stories">성공사례 보기 →</a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      {/* 퀵메뉴와 요약 정보는 Swiper 밖에 두어 배경과 함께 넘어가지 않도록 합니다. */}
      <aside className="absolute top-[31%] right-0 z-3 w-[92px] bg-[#071b33f5] text-center text-[13px]
        [&_span]:block [&_span]:text-2xl [&_span]:text-gold compact:hidden">
        <a className={railLink} href="tel:025495993">
          <span>↗</span>상담 예약
        </a>
        <a className={railLink} href="#events">
          <span>◷</span>설명회
        </a>
        <a className={railLink} href="#programs">
          <span>◎</span>프로그램
        </a>
      </aside>
      {/* dl은 설명 목록입니다. dt에 항목 이름을, dd에 값을 넣고 표시 순서는 CSS에서 바꿉니다. */}
      <dl className={`${contentWidth} absolute inset-x-0 bottom-0 z-2 grid grid-cols-4 bg-[#071b33f5] py-[30px]
        text-center mobile:grid-cols-2 mobile:gap-y-[18px] mobile:py-[18px] mobile:text-[13px]`}>
        {facts.map(([value, label]) => 
          <div key={label} className="flex flex-col-reverse gap-[7px] border-l border-[#ffffff26]
            first:border-0 mobile:nth-3:border-0">
            <dt>{label}</dt>
            <dd className="font-georgia text-[48px] leading-[1.15] text-gold mobile:text-[31px]">{value}</dd>
          </div>)}
      </dl>
    </section>
  )
}
