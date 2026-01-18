"""
Web Menu System
---------------

A Flask-based web application that renders a configurable menu
from a TOML file.
"""

import tomllib
from pathlib import Path
from flask import Flask, render_template

app = Flask(__name__)

MENU_CONFIG_FILE = "menu.toml"


def load_menu_config():
    """Load menu configuration from TOML file."""
    config_path = Path(MENU_CONFIG_FILE)

    if not config_path.exists():
        raise FileNotFoundError(f"Menu configuration file "
                                f"'{MENU_CONFIG_FILE}' not found.")

    with open(config_path, "rb") as config_file:
        config = tomllib.load(config_file)

    return config


def get_menu_data():
    """Get menu data from configuration."""
    try:
        config = load_menu_config()
        return config.get("menu", {})
    except FileNotFoundError as error:
        print(f"Error: {error}")
        return {"title": "Menu", "items": []}
    except tomllib.TOMLDecodeError as error:
        print(f"Error parsing TOML file: {error}")
        return {"title": "Menu", "items": []}


@app.route("/")
def index():
    """Render the menu page."""
    menu_data = get_menu_data()
    return render_template("base.html", menu=menu_data)


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
