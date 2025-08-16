from flask import Flask, request,jsonify
from flask_cors import CORS
from nba_api.stats.endpoints import ShotChartDetail as sc
from nba_api.stats.static.players import find_players_by_full_name as fp
import requests
app = Flask(__name__)
CORS(app)

data = sc(player_id=201939,season_nullable='2023-24',team_id=0,context_measure_simple="FGA").get_data_frames()[0]

def to_nba_season_str(value: str) -> str:
    try:
        if value and value.isdigit():
            year = int(value)
            next_two = str((year + 1) % 100).zfill(2)
            return f"{year}-{next_two}"
    except Exception:
        pass
    return value
@app.route('/api/submit-data', methods=['POST'])
def submit_data():
    data = request.get_json(silent=True) or {}
    name = data.get('name')
    season = data.get('season')

    print(f"Received: name={name}, season={season}")
    try:
        # Pass the season received from React directly into the NBA API request
        # Ensure the season is in the format 'YYYY-YY' (e.g., '2023-24')
        playerdata = fp(name)
        playerid = playerdata[0]["id"]
        season_str = to_nba_season_str(season) if season else None
        shot_df = sc(player_id=playerid, season_nullable=season_str, team_id=0,context_filter_nullable="FGA").get_data_frames()[0]
        # Log a small preview in the Flask console
        try:
            print(shot_df.head(3).to_string(index=False))
        except Exception:
            pass
        return jsonify({
            "message": "Received and fetched data!",
            "name": name,
            "season": season_str,
            "result": {
                "numRows": len(shot_df)
            }
        }), 200
    except Exception as e:
        return jsonify({
            "message": "Failed to fetch data",
            "name": name,
            "season": season,
            "error": str(e)
        }), 400

@app.route('/api/shot-data', methods=['GET'])
def shot_data():
    season = request.args.get('season')
    name = request.args.get("name")
    playerdata = fp(name)
    if not playerdata:
        return jsonify({"message": "Player not found", "name": name}), 404
    playerid = playerdata[0]["id"] 
    id = playerid if playerid else 201939
    season_str = to_nba_season_str(season) if season else '2023-24'
    df = sc(player_id=id, season_nullable=season_str, team_id=0).get_data_frames()[0]
    return jsonify({
        "playerid": id,
        "season": season_str,
        "rows": df.to_dict(orient='records')
    })

@app.route('/')
def hello_world():
    return jsonify(data.to_dict(orient='records'))

if __name__ == '__main__':
    app.run(debug=True)