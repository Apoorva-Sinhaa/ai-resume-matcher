
import os
import re
import json
from openai import OpenAI
from dotenv import load_dotenv


load_dotenv(override=True)

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY", "sk-or-v1-YOUR_KEY_HERE")
print(os.getenv("OPENROUTER_API_KEY"))



MODEL = "nvidia/nemotron-3-nano-30b-a3b:free"  


client = OpenAI(
    api_key=OPENROUTER_API_KEY,
    base_url="https://openrouter.ai/api/v1",
    default_headers={
        "HTTP-Referer": "http://localhost:3000",   
        "X-Title": "AI Resume Matcher",            
    }
)



def _clean_json(raw: str) -> str:
    """Strip markdown fences that some models wrap around JSON output."""
    cleaned = re.sub(r"```(?:json)?", "", raw).replace("```", "").strip()
    # Extract first {...} block in case of extra text
    match = re.search(r'\{.*\}', cleaned, re.DOTALL)
    return match.group() if match else cleaned


def _chat(messages: list[dict], temperature: float = 0.2) -> str:
    try:
        response = client.chat.completions.create(
            model=MODEL,
            messages=messages,
            temperature=temperature,
            max_tokens=1000,
        )

        content = response.choices[0].message.content

        if content is None:
            print("⚠️ Empty response from model")
            return ""

        return content.strip()

    except Exception as e:
        print("❌ LLM ERROR:", str(e))
        return ""



def extract_skills_from_resume(resume_text: str) -> list[str]:
    """
    Sends resume text to Gemini and extracts a list of skills.
    Returns a list of skill strings.
    """
    prompt = f"""
You are an expert resume parser.

Extract ALL technical skills, programming languages, frameworks, tools, and technologies.

STRICT RULES:
- Output ONLY valid JSON
- No explanation
- No text before or after JSON
- No markdown

Return format:
{{ "skills": ["Java", "Python", "React"] }}

Resume:
{resume_text[:4000]}
"""
    import re
    raw = _chat(
    [{"role": "user", "content": prompt}],
    temperature=0.1
)

    

   


    match = re.search(r'\{.*\}', raw, re.DOTALL)

    if match:
      try:
        data = json.loads(match.group())
        return data.get("skills", [])
      except:
          pass



    keywords = [
    "Python", "Java", "JavaScript", "C++", "React", "Django",
    "SQL", "HTML", "CSS", "Tailwind", "Bootstrap", "Git",
    "GitHub", "Postman", "Next.js", "TypeScript"
]

    found = []
    for k in keywords:
      if k.lower() in resume_text.lower():
        found.append(k)

    return found



def analyze_job_match(resume_text: str, job_description: str, resume_skills: list) -> dict:
    import json
    import re

    prompt = f"""
You are a strict JSON API.

Return ONLY valid JSON. No explanation. No markdown. No text outside JSON.

If you fail to return JSON, the system will break.

Format EXACTLY:
{{
  "match_percentage": number (0-100),
  "missing_skills": ["skill1", "skill2"],
  "suggestions": ["suggestion1", "suggestion2"]
}}

Rules:
- Compare resume skills with job description
- If most skills match → score 70-90
- If partial → 40-70
- If weak → 0-40

Resume Skills:
{resume_skills}

Job Description:
{job_description[:2000]}
"""

    raw = _chat(
        [
            {"role": "system", "content": "You are a strict JSON generator. Output ONLY JSON."},
            {"role": "user", "content": prompt}
        ],
        temperature=0.2
    )

    print("ANALYSIS OUTPUT:", raw)

  
    match = re.search(r'\{.*\}', raw or "", re.DOTALL)

    if match:
        try:
            data = json.loads(match.group())
            return {
                "match_percentage": float(data.get("match_percentage", 0)),
                "missing_skills": data.get("missing_skills", []),
                "suggestions": data.get("suggestions", [])
            }
        except Exception as e:
            print("JSON parse error:", e)

    # 🔥 SMART FALLBACK (THIS FIXES YOUR 0% ISSUE)

    print("⚠️ Using fallback scoring")

    jd_lower = job_description.lower()
    matched = [skill for skill in resume_skills if skill.lower() in jd_lower]

    if len(resume_skills) == 0:
        score = 0
    else:
        score = int((len(matched) / len(resume_skills)) * 100)

    missing = []
    common_skills = [
        "python", "react", "sql", "django", "fastapi",
        "aws", "docker", "git", "javascript"
    ]

    for s in common_skills:
        if s in jd_lower and s not in [x.lower() for x in resume_skills]:
            missing.append(s)

    return {
        "match_percentage": score,
        "missing_skills": missing[:5],
        "suggestions": [
            "Align your resume skills with job requirements",
            "Add missing technologies mentioned in the JD",
            "Highlight relevant projects using required stack"
        ]
    }



def chat_with_context(resume_text: str, job_description: str, messages: list[dict]) -> str:
    """
    Multi-turn chat grounded in resume + job description context (RAG).
    messages: list of {"role": "user"|"assistant", "content": "..."}

    OpenRouter/OpenAI uses "assistant" role natively — no remapping needed.
    System message carries the full resume + JD context on every turn.
    """
    system_message = {
        "role": "system",
        "content": f"""
You are a helpful career coach.

Answer briefly (3–5 lines max).
Be specific and relevant.

Resume:
{resume_text[:1500]}

Job:
{job_description[:1000]}
"""
    }


    full_messages = [system_message] + [
        {"role": msg["role"], "content": msg["content"]}
        for msg in messages
    ]

    return _chat(full_messages, temperature=0.7)