import sqlite3
from datetime import datetime
import os

DB_PATH = "chat_history.db"

def init_db():
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_question TEXT,
            ai_answer TEXT,
            timestamp DATETIME
        )
    ''')
    conn.commit()
    conn.close()

def save_message(user_question, ai_answer):
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute('''
        INSERT INTO messages (user_question, ai_answer, timestamp)
        VALUES (?, ?, ?)
    ''', (user_question, ai_answer, datetime.now()))
    conn.commit()
    conn.close()

if __name__ == "__main__":
    init_db()
    print("Database initialized.")
