document.addEventListener('DOMContentLoaded', function() {
    const scoresContainer = document.getElementById('scores-container');
    const searchBox = document.getElementById('search-box');
    const tournamentFilter = document.getElementById('tournament-filter');
    let allScores = [];
    let tournaments = new Set();

    function renderScores(scoresToRender) {
        let content = '';
        scoresToRender.forEach(score => {
            const statusClass = `status-${score.status.toLowerCase()}`;
            content += `
                <div class="score-card" data-id="${score.link}">
                    <div class="status-badge ${statusClass}">${score.status}</div>
                    <div class="score-title">${score.title}</div>
                    <div class="score-summary">${score.summary}</div>
                    <a href="${score.link}" target="_blank" class="match-link">View Match</a>
                </div>
            `;
        });
        scoresContainer.innerHTML = content;
    }

    function applyFilters() {
        const searchTerm = searchBox.value.toLowerCase();
        const selectedTournament = tournamentFilter.value;

        let filteredScores = allScores.filter(score => {
            const titleMatch = score.title.toLowerCase().includes(searchTerm);
            const tournamentMatch = !selectedTournament || score.title.includes(selectedTournament);
            return titleMatch && tournamentMatch;
        });

        renderScores(filteredScores);
    }

    function fetchScores() {
        fetch('/scores')
            .then(response => response.json())
            .then(data => {
                allScores = data;
                tournaments = new Set();

                data.forEach(score => {
                    const parts = score.title.split(',');
                    if (parts.length > 1) {
                        tournaments.add(parts[1].trim());
                    }
                });

                const currentFilterValue = tournamentFilter.value;
                tournamentFilter.innerHTML = '<option value="">All Tournaments</option>';
                tournaments.forEach(t => {
                    const option = document.createElement('option');
                    option.value = t;
                    option.textContent = t;
                    tournamentFilter.appendChild(option);
                });
                tournamentFilter.value = currentFilterValue;

                applyFilters();
            })
            .catch(error => console.error('Error fetching scores:', error));
    }

    searchBox.addEventListener('input', applyFilters);
    tournamentFilter.addEventListener('change', applyFilters);

    fetchScores();
    setInterval(fetchScores, 30000); // Refresh every 30 seconds
});
