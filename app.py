
from flask import Flask, request, jsonify
from flask_cors import CORS
from openai import OpenAI
import os

app = Flask(__name__)
CORS(app)

# Add your OpenAI API key here
client = OpenAI(
    api_key="YOUR_OPENAI_API_KEY"
)

@app.route('/generate', methods=['POST'])
def generate():

    data = request.json

    description = data.get("description")
    scope = data.get("scope")
    analyses = data.get("analyses")

    analyses_text = ", ".join(analyses)

    prompt = f"""

You are a senior management consulting AI called Zulu AI.

Generate a professional consulting report for:

Business Description:
{description}

Scope:
{scope}

Requested Analyses:
{analyses_text}

Instructions:
- Use professional consulting language
- Use clear headings
- Generate practical insights
- Include matrices where possible
- Keep the report concise but valuable
- Include recommendations

"""

    response = client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    report = response.choices[0].message.content

    return jsonify({
        "report": report
    })

if __name__ == '__main__':
    app.run(debug=True)
