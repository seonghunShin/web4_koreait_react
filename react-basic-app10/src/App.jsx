import { Route, Routes } from 'react-router-dom';
import './App.css'
import HomePage from './pages/HomePage';
import PostListPage from './pages/PostListPage';
import PostCreatePage from './pages/PostCreatePage';
import PostDetailPage from './pages/PostDetailPage';
import PostEditPage from './pages/PostEditPage';
import NotFoundPage from './pages/NotFoundPage';
import RootLayout from './layouts/RootLayout';

function App() {

  // 라우팅 설정을 App.jsx에서 하기
  // 6일차 강의자료와
  // 와이어프레임에 정답이 다 있음.

  return (
    <div>
      <Routes>
        <Route path='/' element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path='posts' element={<PostListPage />} />
          <Route path='posts/new' element={<PostCreatePage />} />
          <Route path='posts/:postId' element={<PostDetailPage />} />
          <Route path='posts/:postId/edit' element={<PostEditPage />} />
          <Route path='*' element={<NotFoundPage />} />
        </Route>
        
      </Routes>
    </div>
  );
}

export default App;