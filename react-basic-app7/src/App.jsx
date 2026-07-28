import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { EMPTY_SQUARES, INITIAL_SCORES, calculateWinner, getNextPlayer, isBoardFull } from './utils/games'
import Board from './components/Board'

function App() {

  // 틱택토 게임에서 상태 관리가 되어야함 값을 생각
  // useState로 상태관리를 선언 해봅시다.\
  
  // 값이 변하는 것들 다 해당..
  // 제일 먼저 변하는 값, 변화 이후 파생되어 변해지는 값을 구분해보자...
  // useState에서 무엇을 관리할지 눈에 잘 보일 것.
  
  // 점수 변화, 게임 재시작, 유저등록, 초기화, 칸 클릭, 난이도 선택, 유저 차례 전환, 게임 결과

  const [squares, setSquares] = useState(EMPTY_SQUARES);
  const [scores, setScores] = useState(INITIAL_SCORES);
  const [currentPlayer, setCurrentPlayer] = useState("X");

  const winnerInfo = calculateWinner(squares);
  const isDraw = !winnerInfo && isBoardFull(squares);
  const isGameOver = Boolean(winnerInfo) || isDraw;

  const handleSelectScore = (index) => {
    // 여기서 무엇을 해야할까?
    // 한 칸이 눌렸을 때 동작할 함수..
    // 여기서 무엇을 해야할지 고민해보는 시간!
    // 특정 칸을 클릭했을 때..
    // 해당 칸에 o나 x가 들어가야함.
    // 승자도 판단되어야 함.
    // 무승부도 판단 되어야함.
    // o랑 x를 서로 반전시켜야됨.
    if (squares[index] || isGameOver) {
      return;
    }

    // 틱택토 보드 채우고 승자, 무승부 여부 판단
    const newSquares = squares.map((value, squareIndex) => {
      squareIndex === index ? currentPlayer : value
    })

    const WinnerInfo = calculateWinner(newSquares);
    const DrawInfo = !WinnerInfo && isBoardFull(newSquares);

    setSquares(newSquares);
    setCurrentPlayer((prevPlayer) => getNextPlayer(prevPlayer));
  }

  console.log(squares);

  return (
    <main>
      <Board 
        squares = {squares}
        isGameOver = {isGameOver}
        onSelectSquare = {handleSelectScore}
      />
    </main>
  );
}

export default App
