import { useNavigate } from "react-router-dom";
import "./PracticeTopics.css";

function EnglishTopics() {
  const navigate = useNavigate();

  const englishTopics = [
    "Spotting Errors",
    "Antonyms",
    "Spellings",
    "Ordering of Words",
    "Sentence Improvement",
    "Ordering of Sentences",
    "Cloze Test",
    "One Word Substitutes",
    "Change of Voice",
    "Verbal Analogies",
    "Synonyms",
    "Selecting Words",
    "Sentence Formation",
    "Sentence Correction",
    "Completing Statements",
    "Paragraph Formation",
    "Comprehension",
    "Idioms and Phrases",
    "Change of Speech",
  ];

  return (
    <div className="topics-page">
      <h1 className="topics-title">English</h1>

      <div className="topics-card">
        <div className="topics-header">
          <div className="topic-main-icon">📝</div>

          <div>
            <h2>English</h2>
            <p>Choose a topic to practice</p>
          </div>
        </div>

        <div className="topics-grid">
          {englishTopics.map((topic, index) => (
            <div
              key={index}
              className="topic-item"
              onClick={() =>
                navigate(
                  `/practice/english/${topic
                    .toLowerCase()
                    .replaceAll(" ", "-")}`
                )
              }
            >
              <span className="folder-icon">📂</span>
              <p>{topic}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default EnglishTopics;