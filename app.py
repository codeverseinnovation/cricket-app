from flask import Flask, render_template, jsonify
import feedparser

app = Flask(__name__)

def get_match_status(title):
    """Extracts a simplified match status from the title."""
    if 'live' in title.lower():
        return 'Live'
    return 'Upcoming'

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/scores')
def get_scores():
    rss_url = 'https://static.cricinfo.com/rss/livescores.xml'
    feed = feedparser.parse(rss_url)
    scores = []
    for entry in feed.entries:
        scores.append({
            'title': entry.title,
            'summary': entry.summary,
            'link': entry.link,
            'status': get_match_status(entry.title)
        })
    return jsonify(scores)

if __name__ == '__main__':
    app.run(debug=True)
