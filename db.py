import mysql.connector

def get_connection():
    connection = mysql.connector.connect(
        host="localhost",
        user="root",
        password="Ga7@Ma0#",
        database="student_management"
    )
    return connection