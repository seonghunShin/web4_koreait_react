// 1. 3x3 배열 형태의 보드판에 1명씩 돌아가면서 돌(O, X)을 둔다.
// 2. 승리조건 한 종류의 돌이 가로, 세로, 대각 중 하나라도 한 줄이 놓아지면 승리한다.
// 3. 무승부 조건 9칸에 모든 돌을 다 놓았는데 위 승리조건이 채워지지 않으면 무승부라 한다.

// 어떻게 승리조건을 컴퓨터에 인식 시키는가?
// --> 승리를 어떻게 구현할 것인가.
// 무승부는 어떻게 구현할 것인가.

// 3x3 배열의 2차 배열을 만든다.
// O, X를 담당할 변수를 만든다.
// 한 종류의 돌이 같은 행에 있거나 같은 열에 있거나 [2][2]를 중심으로 [1][3]일때는 [3][1], [1][1]일때는 [3][3]이어야 승리
// 위 승리조건에 대하여 아무것도 해당이 되지 않는다면 무승부.
export const EMPTY_SQUARES = Array(9).fill(null);
const WINNING_LINES = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

// squares --> 상태관리 할건데 o, x가 놓아질 때마다 3x3 배열이 들어올거임.
// 
// []
export function calculateWinner(squares) {
    // squares 3x3
    // [O, X, O]
    // [X, X, X]
    for(const line of WINNING_LINES) {
        const [a, b, c] = line;
        if (squares[a] && squares[a] == squares[b] && squares[a] == squares[c]) {
            return {
                winner: squares[a],
                line
            }
        }
    }
    return null;
}

export const INITIAL_SCORES = {
    x: 0,
    O: 0,
    draw: 0
}

export function isBoardFull(squares) {
    return squares.every(Boolean)
}

export function getNextPlayer(currentPlayer) {
    return currentPlayer === "X" ? "O" : "X";
}