import { Route, Routes } from 'react-router-dom';
import './App.css'
import Header from './components/header';
import RootLayout from './layouts/RootLayout';
import Homepage from './pages/Homepage';
import AboutPage from './pages/AboutPage';
import StudyPage from './pages/StudyPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {

  return (
    // AboutPage를 about이라는 url에 라우팅 되도록 설정 path = "about"
    // NotFoundPagbe 없는 주소로 라우팅 했을 때 뜨는 페이지 path = '*'
    <Routes>
      <Route path='/' element={<RootLayout />}>
        <Route index element = {<Homepage />}></Route>
        <Route path='about' element={<AboutPage />} />
        <Route path='study' element={<StudyPage />} />
        <Route path='profile' element={<ProfilePage />} />
        <Route path='settings' element={<SettingsPage />} />
        <Route path='*' element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App;
