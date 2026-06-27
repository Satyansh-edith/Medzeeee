from jose import jwt
from typing import Annotated,List
from fastapi import Depends,HTTPException
from fastapi.security import OAuth2PasswordBearer
from passlib.context import CryptContext
from pwdlib import PasswordHash
from datetime import datetime,timedelta
from jose import jwt,JWTError
from fastapi.security import OAuth2PasswordRequestForm,OAuth2PasswordBearer
from typing_extensions import Annotated
from datetime import datetime,timedelta
from database import Base,engine,SessionLocal

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

SECRET_KEY = "9051b57f68e79d1fd2df4717750446aa318fcc856f52fa74369bff06c8e6b4ef"
ALGORITHM = "HS256"

oauth = OAuth2PasswordBearer(tokenUrl="token")
pwd_context = PasswordHash.recommended()

def hashed_pwd(pwd:str):
    return pwd_context.hash(pwd)

def verify_pwd(plain_pwd:str,hashed_pwd:str):
    return pwd_context.verify(plain_pwd,hashed_pwd)


def create_access_token(username:str,user_id:str,expires_delta:timedelta):
    encode = {'sub':username,'id':str(user_id)}
    expires = datetime.utcnow() + expires_delta
    encode.update({'exp':expires})
    return jwt.encode(encode,SECRET_KEY,algorithm=ALGORITHM)

def decodeToken(token):
    token_decoded = jwt.decode(token,SECRET_KEY)
    return token_decoded

def verifyJWT(token:str):
    exception = HTTPException(status_code=401,detail="Token Expired.")
    token = decodeToken(token)
    if token:
        user = token.get('sub')
        userinfo = db.query(models.users).filter(models.users.username==user).first()
        if user:
            return userinfo
        else:
            raise exception



# def verify_token(token:str):
#     try:
#         payload = jwt.decode(token,SECRET_KEY,algorithms=[ALGORITHM])
#         email:str = payload.get('sub')
#         if email is None:
#             raise HTTPException(
#                 status_code=401,
#                 detail="Unauthorised."
#             )
#     except:

