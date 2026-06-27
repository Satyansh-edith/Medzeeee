import requests,json
from google import genai

# The client gets the API key from the environment variable `GEMINI_API_KEY`.
def get_generic_medicine(drug_name):

    # Step 1: Get RxCUI (unique ID for medicine)

    url = f"https://rxnav.nlm.nih.gov/REST/rxcui.json?name={drug_name}"
    data = requests.get(url).json()

    rxcui = data["idGroup"]["rxnormId"][0]

    url2 = f"https://rxnav.nlm.nih.gov/REST/rxcui/{rxcui}/related.json?tty=IN"
    data2 = requests.get(url2).json()

    ingredient = data2["relatedGroup"]["conceptGroup"][0]["conceptProperties"][0]["name"]

    return {
        "brand_medicine": drug_name,
        "generic_medicine": ingredient
    }


# Example
print(get_generic_medicine("Crocin"))

def health_risk(aqi: int, symptom: str):

    prompt = f"""
    AQI is {aqi}.
    User symptom: {symptom}.

    Predict possible health risks and suggest doctor type.
    """

    response = model.generate_content(prompt)

    return {"analysis": response.text}
def hazard_detection():
    response = requests.get(f'https://api.waqi.info/feed/kolkata/?token=89769864a5ece6dbeee7ba83749664f7ee865e0c')
    data = response.json()
    aqi = data["data"]["aqi"]
    print("AQI:", aqi)

hazard_detection()