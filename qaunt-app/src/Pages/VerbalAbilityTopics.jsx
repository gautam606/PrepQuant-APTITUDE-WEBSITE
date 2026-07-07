import { useNavigate } from "react-router-dom";
import "./PracticeTopics.css";

function VerbalAbilityTopics() {
  const navigate = useNavigate();

  const verbalTopics = [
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
      <h1 className="topics-title">Verbal Ability</h1>

      <div className="topics-card">
        <div className="topics-header">
          <div className="topic-main-icon">📝</div>

          <div>
            <h2>Verbal Ability</h2>
            <p>Choose a topic to practice</p>
          </div>
        </div>

        <div className="topics-grid">
          {verbalTopics.map((topic, index) => (
            <div
              key={index}
              className="topic-item"
              onClick={() =>
                navigate(
                  `/practice/logical/verbal-ability/${topic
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

export default VerbalAbilityTopics;