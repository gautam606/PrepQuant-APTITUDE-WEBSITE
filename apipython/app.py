from flask import Flask, jsonify

app = Flask(__name__)

questions = [
    {"question": "What is 12 + 15?", "answer": 27},
    {"question": "What is 45 - 18?", "answer": 27},
    {"question": "What is 9 × 7?", "answer": 63},
    {"question": "What is 81 ÷ 9?", "answer": 9},
    {"question": "What is 25 + 37?", "answer": 62},
    {"question": "What is 100 - 56?", "answer": 44},
    {"question": "What is 6 × 8?", "answer": 48},
    {"question": "What is 144 ÷ 12?", "answer": 12},
    {"question": "What is 15% of 200?", "answer": 30},
    {"question": "What is square of 12?", "answer": 144}
]

@app.route('/api')
def get_questions():
    return jsonify(questions)   # 👈 returns ALL questions

if __name__ == '__main__':
    app.run(debug=True)