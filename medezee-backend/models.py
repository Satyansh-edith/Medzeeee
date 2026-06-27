from database import Base
from sqlalchemy import (Integer,String,Column,Boolean,Date)
import uuid

class users(Base):
    __tablename__ = 'Users'
    
    username = Column(String,nullable=False)
    password = Column(String,nullable=False)
    user_id = Column(String,primary_key=True,unique=True,nullable=False)
    phone_no = Column(String,)
    email = Column(String)
    address = Column(String)
    age = Column(Integer)
    date_of_birth = Column(Date)
    current_location = Column(String)
    