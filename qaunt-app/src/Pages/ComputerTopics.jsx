import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import prepQuant from "../Components/Assets/PrepQuant.png";
import "./PracticeTopics.css";

const sections = [
  {
    key: "dsa",
    label: "Data Structures & Algorithms",
    icon: "🌳",
    topics: ["Arrays", "Linked List", "Stack", "Queue", "Trees", "Graphs", "Sorting", "Searching", "Hashing", "Dynamic Programming"],
  },
  {
    key: "networking",
    label: "Computer Networks",
    icon: "🌐",
    topics: ["OSI Model", "TCP/IP", "IP Addressing", "Subnetting", "DNS", "HTTP & HTTPS", "Routing Protocols", "Network Security", "Wireless Networks", "Firewalls"],
  },
  {
    key: "database",
    label: "Database Management",
    icon: "🗄️",
    topics: ["SQL Basics", "Normalization", "Joins", "Transactions", "Indexing", "ER Model", "NoSQL", "Stored Procedures", "Keys & Constraints", "ACID Properties"],
  },
  {
    key: "os",
    label: "Operating Systems",
    icon: "🖥️",
    topics: ["Process Management", "Threads", "CPU Scheduling", "Memory Management", "Virtual Memory", "File Systems", "Deadlocks", "Semaphores", "Paging", "Disk Scheduling"],
  },
  {
    key: "c",
    label: "C Programming",
    icon: "⚙️",
    topics: ["Basics", "Pointers", "Arrays & Strings", "Functions", "Structures", "File Handling", "Memory Allocation", "Preprocessors", "Recursion", "Bitwise Operators"],
  },
  {
    key: "java",
    label: "Java",
    icon: "☕",
    topics: ["OOP Concepts", "Classes & Objects", "Inheritance", "Polymorphism", "Interfaces", "Exception Handling", "Collections", "Multithreading", "Generics", "Java 8 Features"],
  },
  {
    key: "python",
    label: "Python",
    icon: "🐍",
    topics: ["Basics", "Lists & Tuples", "Dictionaries", "Functions", "OOP", "File Handling", "Modules", "Exception Handling", "Comprehensions", "Decorators"],
  },
];

function ComputerTopics() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [openSection, setOpenSection] = useState(null);

  const toggle = (key) => setOpenSection(openSection === key ? null : key);

  return (
    <div className="topics-page">
      <nav className="practice-nav">
        <div className="nav-logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
          <img src={prepQuant} alt="PrepQuant" />
        </div>
        <div className="practice-nav-title">💻 Computer Science</div>
        <div className="practice-buttons">
          <span className="user-greeting">👋 {user?.name}</span>
          <button onClick={() => navigate("/practice")}>← Back</button>
          <button className="logout-btn" onClick={() => { logout(); navigate("/login"); }}>Logout</button>
        </div>
      </nav>

      <div className="topics-hero">
        <h1>💻 Computer Science</h1>
        <p>Choose a section and topic to start practicing</p>
      </div>

      <div className="accordion-container">
        {sections.map((sec) => (
          <div key={sec.key} className="accordion-section">
            <div className="accordion-header" onClick={() => toggle(sec.key)}>
              <div className="accordion-left">
                <span className="acc-icon">{sec.icon}</span>
                <span className="acc-label">{sec.label}</span>
              </div>
              <span className="acc-arrow">{openSection === sec.key ? "▲" : "▼"}</span>
            </div>
            {openSection === sec.key && (
              <div className="topics-grid">
                {sec.topics.map((topic, i) => (
                  <div
                    key={i}
                    className="topic-item"
                    onClick={() => navigate(`/practice/computer/${sec.key}/${topic.toLowerCase().replaceAll(" ", "-")}`)}
                  >
                    <span className="folder-icon">📂</span>
                    <p>{topic}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ComputerTopics;
