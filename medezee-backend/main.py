
from fastapi import FastAPI,Depends,HTTPException
from fastapi.middleware.cors import CORSMiddleware
from database import Base,engine,SessionLocal
import models,auth
from schemas import (Users,test_model,Token,Profile)
import uuid
from fastapi.security import OAuth2PasswordRequestForm,OAuth2PasswordBearer
from typing_extensions import Annotated
from datetime import datetime,timedelta
from sqlalchemy.orm import Session
from jose import jwt
import requests,json

from google import genai
# import google.generativeai as genai


SECRET_KEY = "9051b57f68e79d1fd2df4717750446aa318fcc856f52fa74369bff06c8e6b4ef"
ALGORITHM = "HS256"
TOKEN = '89769864a5ece6dbeee7ba83749664f7ee865e0c'

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def decodeToken(token):
    token_decoded = jwt.decode(token,SECRET_KEY)
    return token_decoded

def verifyJWT(token: str, db: Session):
    exception = HTTPException(status_code=401, detail="Token Expired.")

    token = decodeToken(token)

    if token:
        user = token.get("sub")

        userinfo = db.query(models.users).filter(
            models.users.username == user
        ).first()

        if userinfo:
            return userinfo
        else:
            raise exception

def authenticateUser(username:str,password:str,db:Session = Depends(get_db)):
    user = db.query(models.users).filter(models.users.username==username).first()
    if not user:
        return False
    if not auth.verify_pwd(password,user.password):
        return False
    return user

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/test/{pwd}')
async def testPage(pwd:str):
    return {"message":auth.hashed_pwd(pwd)}

@app.post('/create/user')
async def createUser(req: Users,db: Session = Depends(get_db)):
    try:
        new_user = models.users(
            username = req.username,
            password = auth.hashed_pwd(str(req.password)),
            user_id = str(uuid.uuid4())
        )
        db.add(new_user)
        db.commit()
        db.refresh(new_user)
        return {"User Created."}
    except:
        raise HTTPException(status_code=400,detail="Invalid parameters")
    
@app.post('/token',response_model=Token)
async def login_for_access_token(
    form:Annotated[OAuth2PasswordRequestForm,Depends()],
    db:Session = Depends(get_db)
):
    user = authenticateUser(form.username,form.password,db)
    if not user:
        return HTTPException(status_code=401)
    Token = auth.create_access_token(user.username,user.user_id,timedelta(minutes=20))
    return {"access_token":Token,"token_type":"bearer"}

@app.get('/userInfo/{token}',response_model=Profile)
async def getProfile(token:str,db: Session = Depends(get_db)):
    exception = HTTPException(status_code=401,detail="Invalid Token.")
    user = verifyJWT(token,db)
    return Profile(
        username=user.username,
    )

def hazard_detection(city:str):
    try:
        response = requests.get(f'https://api.waqi.info/feed/{city}/?token=89769864a5ece6dbeee7ba83749664f7ee865e0c')
        data = response.json()
        aqi = data["data"]["aqi"]
        return aqi
    except:
        raise HTTPException(status_code=401,detail="Bad Request")

def genai_response(aqi:int,city:str):
    

  
    client = genai.Client(api_key='AIzaSyDW0NpWd3V5_i7c6-XYY5ld41GG5Gfucc4')       #  Divyanshu : 3dartlearning0306@gmail.com

    response = client.models.generate_content(
        model="gemini-3-flash-preview", contents= f"""AQI is {aqi}.Predict possible preventions in short and also report 
        any possible cases of water contamination in {city}.return the response in very brief in plain text and also 
        seperate the air and water hazards.please don't include \n and **"""
    )
    return response.text

@app.get('/hazard/{city}')
async def hazardDetection(city:str):
    try:
        aqi = hazard_detection(city)
        response = genai_response(aqi,city)
        clean_text = response.replace("\n", "")
        return {"response":clean_text}
    except:
        return {"response":'Feature not avialable.'}

@app.get('/genericMedicines/{med}')
async def get_generic_medicine(med:str):


    # Step 1: Get RxCUI for the brand medicine
    url = f"https://rxnav.nlm.nih.gov/REST/rxcui.json?name={med}"

    response = requests.get(url)
    data = response.json()

    rxcui_list = data["idGroup"].get("rxnormId")

    if not rxcui_list:
        return "Medicine not found"

    rxcui = rxcui_list[0]

    # Step 2: Get generic ingredient using RxCUI
    url2 = f"https://rxnav.nlm.nih.gov/REST/rxcui/{rxcui}/related.json?tty=IN"

    response2 = requests.get(url2)
    data2 = response2.json()

    try:
        ingredient = data2["relatedGroup"]["conceptGroup"][0]["conceptProperties"][0]["name"]
    except:
        return "Generic medicine not found"
    return {
        'generic':ingredient
    }

def suggest_doctors(city:str,symptoms:str):
   
    client = genai.Client(api_key='AIzaSyDW0NpWd3V5_i7c6-XYY5ld41GG5Gfucc4')       #  Divyanshu : 3dartlearning0306@gmail.com
            
        

    response = client.models.generate_content(
        model="gemini-3-flash-preview", contents= f"""My body is showing symptoms:{symptoms}.suggest me a specialist doctor and also
        some good doctors nearby in {city} along with it's location in.response should be in brief.please don't include \n and **"""
    )
    return response.text

@app.get('/chat/{city}&{symptoms}')
async def chatbot(city:str,symptoms:str):
    try:
        response = suggest_doctors(city,symptoms)
        clean_text = response.replace("\n", "")
        return {"response":clean_text}
    except:
        return {"response":'Feature not avialable.'}
