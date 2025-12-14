document.addEventListener('DOMContentLoaded', function() {
    const projectsUrl = 'https://raw.githubusercontent.com/Apacalpa/Web-Multitool/main/projects.json';
    
    fetch(projectsUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(projects => {
            const projectsList = document.getElementById('projects-list');
            projectsList.innerHTML = '';
            
            if (!Array.isArray(projects) || projects.length === 0) {
                projectsList.innerHTML = '<p style="color: var(--text-secondary);">No projects available yet.</p>';
                return;
            }
            
            projects.forEach(project => {
                const card = document.createElement('div');
                card.className = 'project-card';
                
                const statusClass = project.status === 'active' ? 'active' : 'coming-soon';
                const statusText = project.status === 'active' ? 'Active' : 'Coming Soon';
                
                card.innerHTML = `
                    <div class="project-title">${project.name}</div>
                    <div class="project-description">${project.description}</div>
                    <span class="project-status ${statusClass}">${statusText}</span>
                    <a href="${project.url}" target="_blank" class="project-link">View Project</a>
                `;
                
                projectsList.appendChild(card);
            });
        })
        .catch(error => {
            console.error('Error loading projects:', error);
            const projectsList = document.getElementById('projects-list');
            projectsList.innerHTML = '<p style="color: var(--text-secondary);">Unable to load projects.</p>';
        });
});


