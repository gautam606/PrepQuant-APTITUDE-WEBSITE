import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./Pages/Home";
import LoginPage from "./Pages/Loginpage";
import Signup from "./Pages/Signup";
import Practice from "./Pages/Practice";
import PracticeTopics from "./Pages/PracticeTopics";
import LogicalTopics from "./Pages/LogicalTopics";
import EnglishTopics from "./Pages/EnglishTopics";
import ComputerTopics from "./Pages/ComputerTopics";
import QuizPage from "./Pages/QuizPage";
import { useAuth } from "./Context/AuthContext";
import "./App.css";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

const P = ({ children }) => <ProtectedRoute>{children}</ProtectedRoute>;

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/sign" element={<Signup />} />

      <Route path="/practice" element={<P><Practice /></P>} />
      <Route path="/practice/arithmetic" element={<P><PracticeTopics /></P>} />
      <Route path="/practice/logical" element={<P><LogicalTopics /></P>} />
      <Route path="/practice/english" element={<P><EnglishTopics /></P>} />
      <Route path="/practice/computer" element={<P><ComputerTopics /></P>} />

      {/* Quiz routes */}
      <Route path="/practice/arithmetic/:topic" element={<P><QuizPage /></P>} />
      <Route path="/practice/logical/:section/:topic" element={<P><QuizPage /></P>} />
      <Route path="/practice/logical/:topic" element={<P><QuizPage /></P>} />
      <Route path="/practice/english/:topic" element={<P><QuizPage /></P>} />
      <Route path="/practice/computer/:section/:topic" element={<P><QuizPage /></P>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
