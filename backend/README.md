mkdir backend
cd backend
python -m venv venv
venv\Scripts\activate

pip install fastapi
pip install uvicorn
pip install sqlalchemy
pip install psycopg2-binary
pip install python-dotenv
pip install pydantic[email]
pip freeze > requirements.txt

uvicorn app.main:app --reload