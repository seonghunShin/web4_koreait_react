import "./App.css";
import ConceptCard from "./components/ConceptCard";
import ConceptSection from "./components/ConceptSection";
import GoalItem from "./components/GoalItem";
import GoalList from "./components/GoalList";
import Header from "./components/Header";
import NextStep from "./components/NextStep";

function App() {

  // html 태그는 명확히 쓸 것.
  return (
    <main className="app">
      <Header sub1="hello1" sub2="heead2">sdfsdf</Header>
      <GoalList></GoalList>
      <ConceptSection></ConceptSection>
      <NextStep hello="123123" id="123" class="hello">
        <p>
          다음 시간에는 useState, useRef, useEffect를 사용해 화면의 상태와
          생명주기 흐름을 다룹니다.
        </p>
      </NextStep>
    </main>
  );
}

export default App;