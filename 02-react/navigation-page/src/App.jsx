import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css'
import Signup from './signup';
import Login from './login';
function NavBar() {
  const location = useLocation();
  if (location.pathname === '/register') {
    return null;
  }
  if (location.pathname === '/login') {
    return null;
  }
  return (
    <ul>
      <Link to='/register'><li>Signup</li></Link>
      <Link to='/login'><li>Login</li></Link>
    </ul>
  )
}

function App() {
  return (
    <div className='parent'>
      <Router>
        <NavBar />
        <Routes>
          <Route path='/register' element={<Signup />} />
          <Route path='/login' element={<Login />} />
        </Routes>
      </Router>
    </div>
  )
}
export default App;