import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./Pages/Home";
import LoginPage from "./Pages/Loginpage";
import Signup from "./Pages/Signup";
import Practice from "./Pages/Practice";
import PracticeTopics from "./Pages/PracticeTopics";
import LogicalTopics from "./Pages/LogicalTopics";
import QuizPage from "./Pages/QuizPage";
import { useAuth } from "./Context/AuthContext";
import "./App.css";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/sign" element={<Signup />} />

      <Route
        path="/practice"
        element={
          <ProtectedRoute>
            <Practice />
          </ProtectedRoute>
        }
      />

      <Route
        path="/practice/arithmetic"
        element={
          <ProtectedRoute>
            <PracticeTopics />
          </ProtectedRoute>
        }
      />

      <Route
        path="/practice/logical"
        element={
          <ProtectedRoute>
            <LogicalTopics />
          </ProtectedRoute>
        }
      />

      <Route
        path="/practice/arithmetic/:topic"
        element={
          <ProtectedRoute>
            <QuizPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/practice/logical/:topic"
        element={
          <ProtectedRoute>
            <QuizPage />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;