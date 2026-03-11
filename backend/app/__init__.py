from flask import Flask
from flask_cors import CORS

from app.config import config_by_name


def create_app(config_name="development"):
    app = Flask(__name__)
    app.config.from_object(config_by_name[config_name])

    CORS(app)

    from app.routes.health import health_bp
    app.register_blueprint(health_bp)

    return app
