import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css'
import Signup from './signup';
import Login from './login';
import Counter from './counter';
function NavBar() {
  const location = useLocation();
  if (location.pathname === '/register') {
    return null;
  }
  if (location.pathname === '/login') {
    return null;
  }
  if (location.pathname === '/counter') {
    return null;
  }

  return (
    <ul>
      <Link to='/register'><li>Signup</li></Link>
      <Link to='/login'><li>Login</li></Link>
      <Link to='/counter'><li>Counter</li></Link>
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
          <Route path='/counter' element={<Counter />} />
        </Routes>
      </Router>
    </div>
  )
}
export default App;