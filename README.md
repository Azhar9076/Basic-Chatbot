📌 Project Description
This project is a basic chatbot application built with Flask (Python) as the backend framework and a simple HTML/CSS/JavaScript frontend. It integrates with the OpenAI API to provide intelligent conversational responses. The chatbot runs locally on a Flask server and can be accessed via a browser interface.

The goal of this project is to demonstrate how to:

Connect a Flask backend with a web-based frontend.

Use JavaScript for handling user input/output dynamically.

Apply minimal CSS for styling the chatbot interface.

Integrate the OpenAI API for generating chatbot responses.

⚙️ Tech Stack
Flask (Python backend)

HTML (frontend structure)

CSS (styling)

JavaScript (frontend logic)

OpenAI API (chatbot intelligence)

🚀 Features
Chatbot UI with simple input/output box.

Flask server to handle API requests.

OpenAI integration for generating responses.

Minimal CSS for clean design.

JavaScript for dynamic message handling.

📂 Project Structure
Code
├── static/
│   ├── style.css        # CSS for chatbot UI
│   └── script.js        # JavaScript for frontend logic
├── templates/
│   └── index.html       # Chatbot interface
├── app.py               # Flask backend
├── requirements.txt     # Python dependencies
└── README.md            # Project documentation
🛠️ Setup Instructions
Clone the repository

bash
git clone https://github.com/your-username/basic-chatbot.git
cd basic-chatbot
Install dependencies

bash
pip install -r requirements.txt
Set up OpenAI API key

Get your API key from OpenAI.

Add it to your environment variables:

bash
export OPENAI_API_KEY="your_api_key_here"
Run the Flask app

bash
python app.py
Open in browser

Visit http://127.0.0.1:5000/ to interact with the chatbot.
