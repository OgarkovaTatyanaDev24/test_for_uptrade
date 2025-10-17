import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UsersListPage } from './pages/UsersListPage';
import { UserDetailsPage } from './pages/UserDetailsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UsersListPage />} />
        <Route path="/users/:id" element={<UserDetailsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
