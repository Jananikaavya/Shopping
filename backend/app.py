from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from routes.auth_routes import auth_bp
from routes.protected_routes import protected_bp

app = Flask(__name__)
app.config["JWT_SECRET_KEY"] = "supersecretjwtkey"
CORS(app)
JWTManager(app)

# Register Blueprints
app.register_blueprint(auth_bp)
app.register_blueprint(protected_bp)

if __name__ == "__main__":
    app.run(debug=True, port=5000)
