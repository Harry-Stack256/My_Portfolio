const username = 'Harry-Stack256'; // Replace with yours!
const projectGrid = document.getElementById('project-grid');

async function fetchProjects() {
    try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated`);
        const repos = await response.json();

        // Clear the "Loading" text
        projectGrid.innerHTML = '';
        console.log(repos); // Log the repos to check their structure

        repos.forEach(repo => {
            // Create a "Card" for each repo
            if(repo.topics.includes("portfolio")) { // Only include repos with the "portfolio" topic
            const card = document.createElement('div');
            card.className = 'project-card';

            card.innerHTML = `
                <h3>${repo.name}</h3>
                <p>${repo.description || "No description provided."}</p>
                <p><strong>Language:</strong> ${repo.language || "N/A"}</p>
                <a href="${repo.html_url}" target="_blank">View on GitHub →</a>
            `;

            projectGrid.appendChild(card);
        } });
    } catch (error) {
        projectGrid.innerHTML = '<p>Error loading projects. Check your username!</p>';
    }
}

fetchProjects();