import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, A11y } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import slideBanners from '../../data/slideBanners'
import skyline from '../../assets/main/manhattan.png'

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
    <section className="club-hero" aria-label="이민 컨설팅 안내">
      {/* 기본 전환 간격은 8초입니다. 슬라이드를 바꿀 때 playing을 초기화해 이전 영상을 멈춥니다. */}
      <Swiper modules={[Pagination, Autoplay, A11y]} loop
        pagination={{ clickable: true }} speed={reduceMotion ? 0 : 750}
        autoplay={reduceMotion ? false : { delay: 8000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        onSlideChange={() => setPlaying(false)}>
        {slideBanners.map(banner => (
          <SwiperSlide key={banner.id}>
            {/* 영상 배너는 뉴욕 사진으로 시작하고, 영상 보기 버튼을 눌렀을 때만 video를 렌더링합니다. => '영상 보기' 버튼 제거 */}
            {banner.type === 'video' && playing
              ? <video className="club-media" src={banner.src} autoPlay muted loop playsInline />
              : <img className="club-media" src={banner.type === 'video' ? skyline : banner.src} alt="" />}
            <div className="club-width club-copy">
              {/* 배너마다 문구 필드가 달라서 ??로 왼쪽부터 null이나 undefined가 아닌 첫 값을 선택합니다. */}
              <h1>
                <small>{banner.id1_title01 ?? banner.id2_title01 ?? banner.id3_title01}</small>
                <em>{banner.id1_highlight ?? banner.id2_highlight01}</em>{' '}
                {banner.id1_title02 ?? banner.id2_title02 ?? banner.id3_title02} {banner.id2_highlight02}
              </h1>
              <p>{banner.id1_text01 ?? banner.id2_text01 ?? banner.id3_text01}<br />
                {banner.id1_text02 ?? banner.id2_text02 ?? banner.id3_text02}</p>
              <div className="club-actions">
                <a className="club-button" href="tel:025495993">상담 예약하기 →</a>
                <a className="club-button outline" href="#stories">성공사례 보기 →</a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      {/* 퀵메뉴와 요약 정보는 Swiper 밖에 두어 배경과 함께 넘어가지 않도록 합니다. */}
      <aside className="club-rail">
        <a href="tel:025495993"><span>↗</span>상담 예약</a>
        <a href="#events"><span>◷</span>설명회</a>
        <a href="#programs"><span>◎</span>프로그램</a>
      </aside>
      {/* dl은 설명 목록입니다. dt에 항목 이름을, dd에 값을 넣고 표시 순서는 CSS에서 바꿉니다. */}
      <dl className="club-width club-facts">
        {facts.map(([value, label]) => 
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>)}
      </dl>
    </section>
  )
}
