from flask import Flask, render_template, request, jsonify
from openai import OpenAI

app = Flask(__name__)

# Enter your API
client = OpenAI(
    api_key=""
)    

@app.route('/')
def home():
    return render_template("index.html")

@app.route('/chat', methods=['POST'])
def chat():

    data = request.get_json()

    user_message = data.get("message")

    try:

        response = client.responses.create(
            model="gpt-5",
            input=user_message
        )

        return jsonify({
            "reply": response.output_text
        })

    except Exception as e:

        return jsonify({
            "reply": f"Error: {str(e)}"
        })

if __name__ == "__main__":
    app.run(debug=True)