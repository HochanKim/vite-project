import { Link } from 'react-router-dom'
import iminPrograms from '../../data/iminPrograms'

export default function IminProgram() {
  return (
    <section id="programs" className="club-dark">
      <div className="club-width club-pad">
        <h2>대표 이민 프로그램</h2>
        {/* 같은 카드 목록을 화면 너비에 따라 CSS Grid가 4열 또는 2열로 배치합니다. */}
        <div className="club-grid">
          {iminPrograms.map(program => (
            // 카드 전체를 하나의 링크로 감싸 사진이나 설명을 눌러도 해당 지역 경로로 이동합니다.
            <Link key={program.id} to={program.link} className="club-card">
              <img src={program.src} alt={program.alt} />
              <h3>{program.title}</h3>
              <p>{program.script}</p>
              <strong>{program.move} →</strong>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
