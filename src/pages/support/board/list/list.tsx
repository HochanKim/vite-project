// 게시판 목록 영역
import {Link} from 'react-router-dom'
import { useEffect, useState } from 'react';
import axios from 'axios';
import type { BoardType } from '../../../../interface/boardTypes';
import Button from '../../../../components/common/Button'
import '../../../../style/App.css'

function BoardList() {
  const [boardList, setBoardList] = useState<BoardType[]>([]);

  useEffect(() => {
    // 게시판 목록 데이터를 가져오는 API 호출
    axios.get<BoardType[]>('http://localhost:3001/boards')
      .then(response => {
        setBoardList(response.data);
      })
      .catch((error) => {
        console.error('게시판 목록 데이터를 가져오는 중 오류 발생:', error);
      });
    }, []);
  return (
    <div className="board-list section-layout">
      <h1>행사 신청자 목록</h1>
      <table className="w-full border border-gray-300">
        <colgroup>
          <col style={{ width: '15%' }} />
          <col style={{ width: '50%' }} />
          <col style={{ width: '20%' }} />
          <col style={{ width: '15%' }} />
        </colgroup>
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 p-2">이름</th>
            <th className="border border-gray-300 p-2">이메일</th>
            <th className="border border-gray-300 p-2">전화번호</th>
            <th className="border border-gray-300 p-2">신청일</th>
          </tr>
        </thead>
        <tbody>
          {boardList.map((board) => (
            <tr key={board.id}>
              <td className="border border-gray-300 p-2">{board.name}</td>
              <td className="border border-gray-300 p-2">{board.email}</td>
              <td className="border border-gray-300 p-2">{board.phone}</td>
              <td className="border border-gray-300 p-2">{board.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Link to="/support/boards/create">
        <Button variant="long_button" className="mt-4">신청하기</Button>
      </Link>
    </div>
  )
}       

export default BoardList
