from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)

# ✅ CONNECT TO DATABASE (ONLY ONCE)
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="root",
    database="ayursutra"
)

# 🔐 LOGIN
@app.route('/login', methods=['POST'])
def login():
    cursor = db.cursor()
    data = request.json

    username = data['username']
    password = data['password']

    query = "SELECT * FROM users WHERE username=%s AND password=%s"
    cursor.execute(query, (username, password))
    user = cursor.fetchone()

    if user:
        return jsonify({"status": "success"})
    else:
        return jsonify({"status": "fail"})


# 🆕 SIGNUP
@app.route('/signup', methods=['POST'])
def signup():
    cursor = db.cursor()
    data = request.json

    username = data['username']
    password = data['password']

    cursor.execute("SELECT * FROM users WHERE username=%s", (username,))
    if cursor.fetchone():
        return jsonify({"status": "exists"})

    cursor.execute(
        "INSERT INTO users (username, password) VALUES (%s, %s)",
        (username, password)
    )
    db.commit()

    return jsonify({"status": "success"})


# 🧠 GET ALL PATIENTS (MAIN API)
@app.route('/patients', methods=['GET'])
def get_patients():
    cursor = db.cursor(dictionary=True)

    query = """
    SELECT 
        p.id,
        p.name,
        p.disease,
        p.description,
        p.status,
        p.avatar,
        h.herb_name,
        s.step_number,
        s.instruction,
        s.allowed_action
    FROM patients p
    LEFT JOIN patient_herbs h ON p.id = h.patient_id
    LEFT JOIN patient_steps s ON p.id = s.patient_id
    ORDER BY p.id, s.step_number;
    """

    cursor.execute(query)
    rows = cursor.fetchall()

    patients = {}

    for row in rows:
        pid = row['id']

        if pid not in patients:
            patients[pid] = {
                "id": pid,
                "name": row['name'],
                "disease": row['disease'],
                "description": row['description'],
                "status": row['status'],
                "avatar": row['avatar'],
                "herbs": [],
                "steps": []
            }

        # ✅ Add herbs (no duplicates)
        if row['herb_name'] and row['herb_name'] not in patients[pid]["herbs"]:
            patients[pid]["herbs"].append(row['herb_name'])

        # ✅ Add steps (no duplicates)
        if row['step_number']:
            step = {
                "step": row['step_number'],
                "instruction": row['instruction'],
                "allowedAction": row['allowed_action']
            }

            if step not in patients[pid]["steps"]:
                patients[pid]["steps"].append(step)

    return jsonify(list(patients.values()))


# ▶️ RUN SERVER
if __name__ == '__main__':
    @app.route('/save-selection', methods=['POST'])
    def save_selection():
        data = request.json
    
        herbs = data.get('herbs')
        patient = data.get('patient')
    
        print("Selected Herbs:", herbs)
        print("Patient:", patient)
    
        return jsonify({"status": "saved"})
    app.run(debug=True)


print(app.url_map)


@app.route('/save-selection', methods=['POST'])
def save_selection():
    data = request.json

    herbs = data.get('herbs')
    patient = data.get('patient')

    print("Selected Herbs:", herbs)
    print("Patient:", patient)

    return jsonify({"status": "saved"})