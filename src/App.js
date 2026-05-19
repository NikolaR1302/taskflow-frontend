import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import ProjectList from './components/Projects/ProjectList';

function PrivateRoute({children}) {
  const {user} = useAuth();
  return user ? children : <Navigate to = "/login" />
}

function App(){
  return(
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route
            path="/projects"
            element = {
              <PrivateRoute>
                <ProjectList />
              </PrivateRoute>
            }
          />
          <Route path = "/" element={<Navigate to="/projects"/>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;