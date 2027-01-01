import { Link } from 'react-router-dom'
import iminPrograms from '../../data/iminPrograms'
import { cardGrid, contentWidth, itemTitle, sectionSpacing, sectionTitle } from '../../style/homeClasses'

export default function IminProgram() {
  return (
    <section id="programs" className={`${sectionSpacing} bg-navy text-white`}>
      <div className={contentWidth}>
        <h2 className={sectionTitle}>대표 이민 프로그램</h2>
        {/* 같은 카드 목록을 화면 너비에 따라 CSS Grid가 4열 또는 2열로 배치합니다. */}
        <div className={cardGrid}>
          {iminPrograms.map(program => (
            // 카드 전체를 하나의 링크로 감싸 사진이나 설명을 눌러도 해당 지역 경로로 이동합니다.
            <Link key={program.id} to={program.link} className="group flex flex-col bg-surface text-ink">
              <img className="aspect-[1.68] w-full object-cover mobile:aspect-[1.25]" src={program.src} alt={program.alt} />
              <h3 className={`${itemTitle} mx-5 mt-[22px] mb-2.5 group-hover:underline underline-offset-[5px] mobile:mx-3`}>
                {program.title}
              </h3>
              <p className="mx-5 mb-8 leading-[1.6] text-muted mobile:mx-3 mobile:text-[13px]">{program.script}</p>
              {/* 설명 길이가 달라도 링크를 카드 아래에 맞춥니다. */}
              <strong className="mx-5 mt-auto mb-6 text-[15px] text-bronze mobile:mx-3 mobile:text-[13px]">
                {program.move} →
              </strong>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
