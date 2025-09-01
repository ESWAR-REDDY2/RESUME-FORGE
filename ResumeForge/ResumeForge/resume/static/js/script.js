// resume/static/js/script.js

// Function to add a new skill input field
function addSkill() {
    const container = document.getElementById('skills-container');
    const skillCount = container.querySelectorAll('.input-group').length + 1;
    if (skillCount <= 5) {
        const newInputGroup = document.createElement('div');
        newInputGroup.className = 'input-group';
        newInputGroup.innerHTML = `
            <input type="text" name="skill${skillCount}" placeholder="Skill ${skillCount}">
        `;
        container.appendChild(newInputGroup);
    }
}

// Function to add a new language input field
function addLanguage() {
    const container = document.getElementById('languages-container');
    const langCount = container.querySelectorAll('.input-group').length + 1;
    if (langCount <= 3) {
        const newInputGroup = document.createElement('div');
        newInputGroup.className = 'input-group';
        newInputGroup.innerHTML = `
            <input type="text" name="lang${langCount}" placeholder="Language ${langCount}">
        `;
        container.appendChild(newInputGroup);
    }
}

// Function to add a new education input field
function addEducation() {
    const container = document.getElementById('education-container');
    const eduCount = container.querySelectorAll('.edu-group').length + 1;
    if (eduCount <= 3) {
        const newEduGroup = document.createElement('div');
        newEduGroup.className = 'edu-group';
        newEduGroup.innerHTML = `
            <hr>
            <h4>Education ${eduCount}</h4>
            <div class="input-group">
                <input type="text" name="degree${eduCount}" placeholder="Degree/Course">
            </div>
            <div class="input-group">
                <input type="text" name="college${eduCount}" placeholder="College/School">
            </div>
            <div class="input-group">
                <input type="text" name="year${eduCount}" placeholder="Year">
            </div>
        `;
        container.appendChild(newEduGroup);
    }
}

// Function to add a new project input field
function addProject() {
    const container = document.getElementById('projects-container');
    const projCount = container.querySelectorAll('.proj-group').length + 1;
    if (projCount <= 2) {
        const newProjGroup = document.createElement('div');
        newProjGroup.className = 'proj-group';
        newProjGroup.innerHTML = `
            <hr>
            <h4>Project ${projCount}</h4>
            <div class="input-group">
                <input type="text" name="project${projCount}" placeholder="Project Title">
            </div>
            <div class="input-group">
                <input type="text" name="durat${projCount}" placeholder="Duration (e.g., Jan 2024 - Mar 2024)">
            </div>
            <div class="input-group textarea-group">
                <textarea name="desc${projCount}" rows="3" placeholder="Project Description"></textarea>
            </div>
        `;
        container.appendChild(newProjGroup);
    }
}

// Function to add a new experience input field
function addExperience() {
    const container = document.getElementById('experience-container');
    const expCount = container.querySelectorAll('.exp-group').length + 1;
    if (expCount <= 3) {
        const newExpGroup = document.createElement('div');
        newExpGroup.className = 'exp-group';
        newExpGroup.innerHTML = `
            <hr>
            <h4>Experience ${expCount}</h4>
            <div class="input-group">
                <input type="text" name="company${expCount}" placeholder="Company Name">
            </div>
            <div class="input-group">
                <input type="text" name="post${expCount}" placeholder="Your Post/Title">
            </div>
            <div class="input-group">
                <input type="text" name="duration${expCount}" placeholder="Duration (e.g., Jun 2023 - Present)">
            </div>
            <div class="input-group textarea-group">
                <textarea name="lin${expCount}" rows="3" placeholder="Key Responsibilities and Achievements"></textarea>
            </div>
        `;
        container.appendChild(newExpGroup);
    }
}

// Function to add a new achievement input field
function addAchievement() {
    const container = document.getElementById('achievements-container');
    const achieveCount = container.querySelectorAll('.input-group').length + 1;
    if (achieveCount <= 3) {
        const newInputGroup = document.createElement('div');
        newInputGroup.className = 'input-group';
        newInputGroup.innerHTML = `
            <input type="text" name="achieve${achieveCount}" placeholder="Achievement ${achieveCount}">
        `;
        container.appendChild(newInputGroup);
    }
}