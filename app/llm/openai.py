import os
from dotenv import load_dotenv

from langchain_openai import ChatOpenAI
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_groq import ChatGroq

load_dotenv()


def get_llm():
    # OpenAI
    if os.getenv("OPENAI_API_KEY"):
        return ChatOpenAI(
            model="gpt-4o-mini",
            temperature=0.2,
        )

    # Groq
    if os.getenv("GROQ_API_KEY"):
        return ChatGroq(
            model="llama-3.3-70b-versatile",
            temperature=0.2,
            api_key=os.getenv("GROQ_API_KEY"),
        )

    # Gemini
    if os.getenv("GEMINI_API_KEY"):
        return ChatGoogleGenerativeAI(
            model="gemini-2.5-flash",
            temperature=0.2,
            api_key=os.getenv("GEMINI_API_KEY"),
        )

    raise ValueError(
        "No API key found. Set OPENAI_API_KEY, GROQ_API_KEY, or GEMINI_API_KEY."
    )