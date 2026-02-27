from fastapi import FastAPI, File, UploadFile, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
import tensorflow as tf
import numpy as np
from PIL import Image
import io, random, sqlite3, os, bcrypt, time
from database import get_connection
from pydantic import BaseModel
from email.message import EmailMessage
import smtplib
from dotenv import load_dotenv
from jose import jwt, JWTError
from datetime import datetime, timedelta



load_dotenv()

EMAIL = os.getenv("EMAIL")
EMAIL_PASSWORD = os.getenv("EMAIL_PASSWORD")

SECRET_KEY = "supersecretkey123"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = tf.keras.models.load_model("rice_model.h5")

classes = [
    "bacterial_leaf_blight","brown_spot","healthy",
    "leaf_blast","leaf_scald","narrow_brown_spot"
]

def send_otp(email, otp):
    msg = EmailMessage()
    msg.set_content(f"""
🌿 Welcome to Rice Leaf Disease Detection

Your OTP is:

🔐 {otp}

⏳ Expires in 3 minutes.

Ignore if not requested.
""")
    msg["Subject"] = "Rice Leaf Verification"
    msg["From"] = EMAIL
    msg["To"] = email

    server = smtplib.SMTP_SSL("smtp.gmail.com", 465)
    server.login(EMAIL, EMAIL_PASSWORD)
    server.send_message(msg)
    server.quit()

def create_access_token(data: dict):
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    data.update({"exp": expire})
    return jwt.encode(data, SECRET_KEY, algorithm=ALGORITHM)

def get_current_user(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email = payload.get("sub")
        if not email:
            raise HTTPException(status_code=401)
        return email
    except JWTError:
        raise HTTPException(status_code=401)

class User(BaseModel):
    email: str
    password: str

class Verify(BaseModel):
    email: str
    otp: str

class EmailOnly(BaseModel):
    email: str

class ResetPassword(BaseModel):
    email: str
    otp: str
    new_password: str

class Feedback(BaseModel):
    message: str

@app.get("/")
def root():
    return {"message": "Backend running"}

@app.post("/register")
def register(user: User):
    otp=str(random.randint(100000,999999))
    otp_time=int(time.time())
    hashed=bcrypt.hashpw(user.password.encode(), bcrypt.gensalt())

    conn=get_connection()
    cur=conn.cursor()

    try:
        cur.execute("INSERT INTO users(email,password,otp,otp_created_at,verified) VALUES(?,?,?,?,0)",
        (user.email,hashed,otp,otp_time))
        conn.commit()
        send_otp(user.email,otp)
        return {"message":"OTP sent"}
    except:
        raise HTTPException(400,"Email exists")
    finally:
        conn.close()

@app.post("/verify")
def verify(v:Verify):
    conn=get_connection()
    cur=conn.cursor()

    cur.execute("SELECT otp,otp_created_at FROM users WHERE email=?", (v.email,))
    row=cur.fetchone()

    if not row or int(time.time())-row[1]>180 or row[0]!=v.otp:
        raise HTTPException(400,"Invalid or expired OTP")

    cur.execute("UPDATE users SET verified=1 WHERE email=?", (v.email,))
    conn.commit()
    conn.close()
    return {"message":"Verified"}

@app.post("/login")
def login(user:User):
    conn=get_connection()
    cur=conn.cursor()

    cur.execute("SELECT password,verified FROM users WHERE email=?", (user.email,))
    row=cur.fetchone()
    conn.close()

    if not row or not bcrypt.checkpw(user.password.encode(), row[0]):
        raise HTTPException(400,"Invalid credentials")

    if row[1]!=1:
        raise HTTPException(400,"Verify email")

    token=create_access_token({"sub":user.email})
    return {"access_token":token,"token_type":"bearer"}

@app.post("/forgot-password")
def forgot(e:EmailOnly):

    conn=get_connection()
    cur=conn.cursor()

    cur.execute("SELECT id FROM users WHERE email=?", (e.email,))
    if not cur.fetchone():
        conn.close()
        raise HTTPException(404,"Email not registered")

    otp=str(random.randint(100000,999999))
    otp_time=int(time.time())

    cur.execute("UPDATE users SET otp=?,otp_created_at=? WHERE email=?", (otp,otp_time,e.email))
    conn.commit()
    conn.close()

    send_otp(e.email,otp)
    return {"message":"OTP sent"}

@app.post("/reset-password")
def reset(r:ResetPassword):
    conn=get_connection()
    cur=conn.cursor()

    cur.execute("SELECT otp,otp_created_at FROM users WHERE email=?", (r.email,))
    row=cur.fetchone()

    if not row or int(time.time())-row[1]>180 or row[0]!=r.otp:
        raise HTTPException(400,"Invalid or expired OTP")

    hashed=bcrypt.hashpw(r.new_password.encode(), bcrypt.gensalt())
    cur.execute("UPDATE users SET password=?,otp=NULL WHERE email=?", (hashed,r.email))
    conn.commit()
    conn.close()
    return {"message":"Password updated"}

@app.get("/profile")
def profile(user=Depends(get_current_user)):
    return {"email":user}

@app.post("/feedback")
def feedback(data:Feedback,user=Depends(get_current_user)):
    conn=get_connection()
    cur=conn.cursor()
    cur.execute("INSERT INTO feedback(email,message) VALUES(?,?)",(user,data.message))
    conn.commit()
    conn.close()
    return {"message":"Saved"}

treatments = {
    "bacterial_leaf_blight": {
        "fertilizer": "Balanced NPK (avoid excess nitrogen)",
        "chemical_control": ["Copper oxychloride", "Streptomycin"],
        "biological_control": ["Bacillus subtilis"],
        "cultural_practices": [
            "Use resistant varieties",
            "Maintain proper drainage",
            "Avoid early flooding"
        ]
    },
    "brown_spot": {
        "fertilizer": "Nitrogen + Potassium balance",
        "chemical_control": ["Mancozeb", "Propiconazole"],
        "cultural_practices": [
            "Use disease-free seeds",
            "Improve soil fertility",
            "Avoid drought stress"
        ]
    },
    "leaf_blast": {
        "fertilizer": "Potassium-rich fertilizer",
        "chemical_control": ["Tricyclazole", "Isoprothiolane"],
        "cultural_practices": [
            "Avoid excess nitrogen",
            "Proper plant spacing",
            "Seed treatment with fungicide"
        ]
    },
    "leaf_scald": {
        "fertilizer": "Organic compost + balanced nutrients",
        "chemical_control": ["Carbendazim", "Mancozeb"],
        "cultural_practices": [
            "Crop rotation",
            "Remove infected debris"
        ]
    },
    "narrow_brown_spot": {
        "fertilizer": "Zinc + Potassium supplementation",
        "chemical_control": ["Propiconazole", "Hexaconazole"],
        "cultural_practices": [
            "Field sanitation",
            "Improve air circulation"
        ]
    }
}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    contents=await file.read()
    img=Image.open(io.BytesIO(contents)).resize((224,224))
    arr=np.expand_dims(np.array(img)/255.0,0)

    pred=model.predict(arr)
    idx=int(np.argmax(pred))
    conf=float(np.max(pred))
    disease=classes[idx]

    if disease=="healthy":
        return {"status":"Healthy","confidence":round(conf,4)}

    return {"status":"Defective","disease":disease,"confidence":round(conf,4),**treatments[disease]}