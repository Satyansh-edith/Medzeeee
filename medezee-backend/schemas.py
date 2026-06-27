from pydantic import BaseModel


class Users(BaseModel):
    username: str
    password: str
    user_id: str

class test_model(BaseModel):
    user:str
    pwd:str

class Token(BaseModel):
    access_token: str
    token_type: str

class Profile(BaseModel):
    username: str