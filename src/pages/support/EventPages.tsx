import { Route, Routes } from 'react-router-dom';

// 게시판 관련 컴포넌트
import BoardCreate from '../../pages/support/board/create/create';
import BoardDetail from '../../pages/support/board/detail/detail';
import BoardList from '../../pages/support/board/list/list';
import BoardModify from '../../pages/support/board/modify/modify';

function EventPages() {
  return (
  <>
    <main className="pt-24 section-layout">
      <h1>행사 신청</h1>
      <p>참석을 원하는 행사에 신청할 수 있습니다.</p>
      <BoardList />
    </main>

    {/* 게시판 컴포넌트 */}
    <Routes>
      <Route path="/boards/create" element={<BoardCreate />} />
      <Route path="/boards/:pw" element={<BoardDetail />} />
      <Route path="/boards" element={<BoardList />} />
      <Route path="/boards/:pw/modify" element={<BoardModify />} />
    </Routes>
  </>
  )
}

export default EventPages