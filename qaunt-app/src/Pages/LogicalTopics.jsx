import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PracticeTopics.css";

function LogicalTopics() {
  const navigate = useNavigate();

  // Controls expand/collapse
  const [showVerbal, setShowVerbal] = useState(false);
  const [showLogical, setShowLogical] = useState(false);
  const [showVerbalReasoning, setShowVerbalReasoning] = useState(false);
  const [showNonVerbal, setShowNonVerbal] = useState(false);

  // ================= VERBAL ABILITY =================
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

  // ================= LOGICAL REASONING =================
  const logicalTopics = [
    "Analogies",
    "Artificial Language",
    "Blood Relations",
    "Calendars",
    "Cause and Effect",
    "Clocks",
    "Coding-Decoding",
    "Cubes and Dice",
    "Data Sufficiency",
    "Decision Making",
    "Direction Sense Test",
    "Input Output",
    "Logical Sequence of Words",
    "Number Series",
    "Ordering Ranking",
    "Puzzle",
    "Seating Arrangement",
    "Statement and Assumption",
    "Statement and Conclusion",
    "Statement and Course of Action",
    "Syllogism",
    "Venn Diagrams",
  ];

  // ================= VERBAL REASONING =================
  const verbalReasoningTopics = [
    "Assertion and Reason",
    "Cause and Effect",
    "Course of Action",
    "Statement and Assumption",
    "Statement and Argument",
    "Statement and Conclusion",
    "Statement and Inference",
    "Logical Problems",
    "Theme Detection",
    "Logical Deduction",
  ];

  // ================= NON VERBAL REASONING =================
  const nonVerbalTopics = [
    "Mirror Images",
    "Water Images",
    "Paper Folding",
    "Paper Cutting",
    "Embedded Figures",
    "Figure Matrix",
    "Figure Completion",
    "Pattern Completion",
    "Series",
    "Analogy",
    "Classification",
    "Cube and Dice",
  ];

  return (
    <div className="topics-page">
      <h1 className="topics-title">Logical Reasoning</h1>

      <div className="topics-card">
        <div className="topics-header">
          <div className="topic-main-icon">🧠</div>

          <div>
            <h2>Logical Reasoning</h2>
            <p>Choose a topic to practice</p>
          </div>
        </div>

        <div className="logical-container">

          {/* ================= VERBAL ABILITY ================= */}

          <div
            className="logical-item"
            onClick={() => setShowVerbal(!showVerbal)}
          >
            <span>{showVerbal ? "⌄" : "›"}</span>
            <p>Verbal Ability</p>
          </div>

          {showVerbal && (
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
          )}

          {/* ================= LOGICAL REASONING ================= */}

          <div
            className="logical-item"
            onClick={() => setShowLogical(!showLogical)}
          >
            <span>{showLogical ? "⌄" : "›"}</span>
            <p>Logical Reasoning</p>
          </div>

          {showLogical && (
            <div className="topics-grid">
              {logicalTopics.map((topic, index) => (
                <div
                  key={index}
                  className="topic-item"
                  onClick={() =>
                    navigate(
                      `/practice/logical/logical-reasoning/${topic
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
          )}

          {/* ================= VERBAL REASONING ================= */}

          <div
            className="logical-item"
            onClick={() =>
              setShowVerbalReasoning(!showVerbalReasoning)
            }
          >
            <span>{showVerbalReasoning ? "⌄" : "›"}</span>
            <p>Verbal Reasoning</p>
          </div>

          {showVerbalReasoning && (
            <div className="topics-grid">
              {verbalReasoningTopics.map((topic, index) => (
                <div
                  key={index}
                  className="topic-item"
                  onClick={() =>
                    navigate(
                      `/practice/logical/verbal-reasoning/${topic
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
          )}

          {/* ================= NON VERBAL REASONING ================= */}

          <div
            className="logical-item"
            onClick={() => setShowNonVerbal(!showNonVerbal)}
          >
            <span>{showNonVerbal ? "⌄" : "›"}</span>
            <p>Non Verbal Reasoning</p>
          </div>

          {showNonVerbal && (
            <div className="topics-grid">
              {nonVerbalTopics.map((topic, index) => (
                <div
                  key={index}
                  className="topic-item"
                  onClick={() =>
                    navigate(
                      `/practice/logical/non-verbal-reasoning/${topic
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
          )}

        </div>
      </div>
    </div>
  );
}

export default LogicalTopics;