import { Link } from 'react-router-dom'
import monthEvent from '../../data/monthEvent'

export default function MonthlyEvent() {
  return (
    <section id="events" className="club-paper">
      <div className="club-width club-pad club-split">
        <div><small>SEMINARS</small><h2>이달의 행사</h2>
          <Link to="/support/event">전체 일정 보기 ↗</Link>
        </div>
        <div>
          {/* 특정 행사 ID로 필터링하던 방식에서 전체 목록으로 변경했습니다. 배열 순서가 화면 순서입니다. */}
          {monthEvent.map(event => {
            // "07/18(토) 오후 2시"를 날짜와 나머지 정보로 나눠 "07.18"과 "토요일 오후 2시"로 표시합니다.
            const [date, info] = event.yymmddtt.split('(')
            return (
              <article key={event.id} className="club-event">
                <span>{date.replace('/', '.')}</span>
                {/* 행사 제목은 새 탭에서 포스터를 열고, 신청 링크는 앱 내부의 행사 경로로 이동합니다. */}
                <a href={event.src} target="_blank" rel="noreferrer" title="포스터 열기">
                  <h3>{event.title01} {event.title02}</h3>
                  <p>{info?.replace(')', '요일')} · {event.site}</p>
                </a>
                <Link to="/support/event">신청하기 ↗</Link>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
