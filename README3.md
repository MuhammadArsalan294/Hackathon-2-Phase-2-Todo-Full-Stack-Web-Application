##############################################################################################
HUGGING FACE
##############################################################################################

Hugginface search on google (https://huggingface.co/)
Create a account             Arsalan0294@ Password
Profile icon on click
New Space on click
Space name (todo-full-stack-web-app)
Docker select 
Public on click
Create Space on click

------------------------------------

Start by cloning this repo by using:

git clone https://huggingface.co/spaces/Muhammad-Arsalan/todo-full-stack-web-app   (Ye copy kia )
Create a folder on desktop (Hackathon-2-Todo-Full-Stack-Web-App-Backend)
cmd
git clone https://huggingface.co/spaces/Muhammad-Arsalan/todo-full-stack-web-app   (Ye paste kia )

cd todo-full-stack-web-app

# Make sure the hf CLI is installed
powershell -ExecutionPolicy ByPass -c "irm https://hf.co/cli/install.ps1 | iex"    (Ye install ki cmd mein e)

------------------------------------

Hackathon-2-Phase-2-Todo-Full-Stack-Web-Application (main project py click krna hai)
backend        (main project py backend ky folder py click karna hai .pytest_cache or .venv file ky elawa sab file ko copy karna hai)


Hackathon-2-Phase-2-Todo-App-Backend (Hackathon-2-Phase-2-Todo-App-Backend folder py click kia)
todo-full-stack-web-app              (todo-full-stack-web-app folder py click kia or main project sy backend ki file jo copy ki thi
                                     wo paste ki or skip this file py click kia then
                                     delete file lock, uv, pyproject, .python-version, .env file ye delete krni hai)
cmd
code .
requirement ki file ssy version/number remove kr dene hai
Create a Dockerfile (Dockerfile create krni hai backend ky vs code mein or nechy wala code paste kar dena hai os mein)

Paste this code on Dockerfile:

FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 7860
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "7860"]

------------------------------------
 
Then commit and push: (Jaha git clone wala kam kia hai ye bhi os cmd mein he run karni hain)

git add .
git commit -m "Adding"
git push (Ye jab paste krein gay first time tw Username likhna hai jaha sy huggingface open hai waha or password mein access token aye ga. Start by cloning this repo by using: es ky samney likha hoga access token tw access token py click krna hoga then Create new token on click then write on click then token name todo-app then create token on click and copy token or paste git push py jaha mnga tha)

Username = Muhammad-Arsalan
password = 

------------------------------------

Spaces                (Jaha Spaces open hai waha )
Settings on click
New secret on click
Name                  (.env ki file main jo neon data base ky variable ka name tha wo aye ga jasey NEON_DATABASE_URL)
Value                 (Yaha .env ki file main jo neon data base ka url hai wo aye ga jasey postgresql+asyncpg://   
                      neondb_owner:npg_6QrC0nugmDHc@ep-long-rain-ahu2hj7j-pooler.c-3.us-east-1.aws.neon.tech/neondb )
Save on click 

NEON_DATABASE_URL=postgresql+asyncpg://neondb_owner:npg_6QrC0nugmDHc@ep-long-rain-ahu2hj7j-pooler.c-3.us-east-1.aws.neon.tech/neondb
BETTER_AUTH_SECRET=RUsCCUetloa99hxgGomI36Gk9fy8Ubaf

------------------------------------

Hugginface main setting ky sath 3 dot hon gay os py click karna then Restart Space on click. 
Again 3 dot on click then Embed this Space on click yaha Hugginging face py backend jo deploy hua hai os ka url hai ye copy krna hai. 
( https://muhammad-arsalan-todo-full-stack-web-app.hf.space )

Ab jo original website hai jaha frontend or backend hai os ko open kia waha frontend ky andr ja kar .env ki file ki main 
https://127.0.0.1:8000 es ko remove kar kar yha backend ka url paste kar dein gay



##############################################################################################
FRONTEND AND BACKEND DEPLOY ON VERCEL 
##############################################################################################

i want to deploy my frontend on vercel via vercell cli, tell me step by step (Ye claude/gemini ko bola )

                                                                                          
npm install -g vercel
cd frontend
vercel --prod
yes
enter
no
hackathon-2-phase-2-todo-full-stack-web-application
./   enter
no
no





