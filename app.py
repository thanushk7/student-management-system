from flask import Flask, jsonify,render_template,request
from db import get_connection

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/students", methods=["GET"])
def get_students():
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    query = "SELECT * FROM students"
    cursor.execute(query)

    students = cursor.fetchall()

    cursor.close()
    connection.close()

    return jsonify(students)

@app.route("/students", methods=["POST"])
def add_student():

    data = request.get_json()

    name = data["name"]
    age = data["age"]
    department = data["department"]
    email = data["email"]

    connection = get_connection()
    cursor = connection.cursor()

    query = """
    INSERT INTO students(name, age, department, email)
    VALUES(%s, %s, %s, %s)
    """

    cursor.execute(query, (name, age, department, email))

    connection.commit()

    cursor.close()
    connection.close()

    return jsonify({"message": "Student Added Successfully"})

@app.route("/students/<int:id>", methods=["DELETE"])
def delete_student(id):

    connection = get_connection()
    cursor = connection.cursor()

    query = "DELETE FROM students WHERE id = %s"

    cursor.execute(query, (id,))
    connection.commit()

    cursor.close()
    connection.close()

    return jsonify({"message": "Student Deleted Successfully"})

@app.route("/students/<int:id>", methods=["PUT"])
def update_student(id):

    data = request.get_json()

    connection = get_connection()
    cursor = connection.cursor()

    query = """
    UPDATE students
    SET name=%s,
        age=%s,
        department=%s,
        email=%s
    WHERE id=%s
    """

    cursor.execute(query, (
        data["name"],
        data["age"],
        data["department"],
        data["email"],
        id
    ))

    connection.commit()

    cursor.close()
    connection.close()

    return jsonify({"message":"Student Updated Successfully"})

if __name__ == "__main__":
    app.run(debug=True)

