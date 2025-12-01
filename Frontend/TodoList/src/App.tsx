import './App.css'
import { Routes, Route, BrowserRouter } from 'react-router'
// import TaskDetail from './components/TaskDetailPage';
// import TaskList from './components/TaskListPage';
import HomePage from './components/home';
import MainLayout from './layout';
import NewTaskPage from './components/newTaskPage';

export const API_URL = "http://localhost:8080";

function App() {


  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<MainLayout /> } >
      {/* <Route path="/" /> */}
      <Route index element={<HomePage />} />
      <Route path="new" element={<NewTaskPage />} />
      {/* <Route path="/todos" element={<TaskList />} /> */}
      {/* <Route path="/todos/:taskId" element={<TaskDetail />} /> */}
      </Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
