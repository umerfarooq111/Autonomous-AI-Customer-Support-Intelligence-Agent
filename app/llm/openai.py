import os
from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langchain_google_genai import ChatGoogleGenerativeAI
load_dotenv()

def get_llm():
    openai_key = os.getenv("OPENAI_API_KEY")
    if openai_key:
        return ChatOpenAI(
            model="gpt-4o-mini",
            temperature=0.2,
            api_key=openai_key
        )
    else:
        return ChatGoogleGenerativeAI(  
            model="gemini-3.5-flash-lite", 
            temperature=0.1,
            api_key=os.getenv("GEMINI_API_KEY") 
        )