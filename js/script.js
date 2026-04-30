// Your Personal Data - Update this section with your information
const userData = {
    // Skills (name, percentage)
    skills: [
        { name: "HTML5 & CSS", percent: 85 },
        { name: "JavaScript", percent: 70 },
        { name: "C Programming", percent: 75 },
        { name: "Python", percent: 65 },
        { name: "Video Editing", percent: 80 },
        { name: "Photography", percent: 75 },
        { name: "Creative Design", percent: 70 },
        { name: "UI/UX Basics", percent: 68 }
    ],
    
    // Achievements
    achievements: [
        { title: "Digital Portfolio", desc: "Successfully built a personal digital portfolio website project showcasing skills and achievements." },
        { title: "AI Learning", desc: "Participated in AI learning initiatives and completed multiple AI certification programs." },
        { title: "Design Thinking", desc: "Worked on a Design Thinking project with Agastya Foundation focusing on real-world problem solving." },
        { title: "Creative Content", desc: "Developed editing and photography skills through creative digital content projects." }
    ],
    
    // Certifications with PDF paths (update these paths with your actual certificate files)
    certifications: [
        { name: "AI For Everyone – IBM/Coursera", pdfPath: "assets/certificates/ai-certificate.pdf" },
        { name: "Video Editing Masterclass (Adobe Premiere Pro)", pdfPath: "assets/certificates/video-editing-cert.pdf" },
        { name: "Design Thinking Fundamentals", pdfPath: "assets/certificates/design-thinking.pdf" },
        { name: "Web Development Bootcamp (HTML/CSS/JS)", pdfPath: "assets/certificates/webdev-cert.pdf" },
        { name: "C Programming Certification", pdfPath: "assets/certificates/c-programming.pdf" }
    ],
    
    // Projects
    projects: [
        { title: "Student Digital Portfolio Website", desc: "Personal portfolio built with HTML, CSS, JavaScript to showcase achievements, certificates, skills, and projects." },
        { title: "Urban Road Maintenance Study", desc: "Research-based project exploring plastic road technology + water-permeable systems for sustainable infrastructure." },
        { title: "Design Thinking – Language Translation App", desc: "Prototype for real-time translation app to help rural students overcome language barriers. Developed with Agastya Foundation." }
    ]
};

// Render Skills with progress bars
function renderSkills() {
    const container = document.getElementById('skillsContainer');
    if (!container) return;
    container.innerHTML = '';
    userData.skills.forEach(skill => {
        const skillDiv = document.createElement('div');
        skillDiv.className = 'skill-item';
        skillDiv.innerHTML = `
            <div class="skill-header"><span>${skill.name}</span><span>${skill.percent}%</span></div>
            <div class="progress-bar"><div class="progress-fill" data-width="${skill.percent}"></div></div>
        `;
        container.appendChild(skillDiv);
    });
    setTimeout(() => {
        document.querySelectorAll('.progress-fill').forEach(fill => {
            const widthVal = fill.getAttribute('data-width');
            if (widthVal) fill.style.width = widthVal + '%';
        });
    }, 200);
}

// Render Achievements
function renderAchievements() {
    const container = document.getElementById('achievementsList');
    if (!container) return;
    container.innerHTML = '';
    userData.achievements.forEach(ach => {
        const card = document.createElement('div');
        card.className = 'glass-card achieve-card';
        card.innerHTML = `<h3><i class="fas fa-award" style="color:#8b5cf6;"></i> ${ach.title}</h3><p>${ach.desc}</p>`;
        container.appendChild(card);
    });
}

// Render Certifications with clickable PDF links
function renderCertifications() {
    const container = document.getElementById('certsList');
    if (!container) return;
    container.innerHTML = '';
    userData.certifications.forEach(cert => {
        const tag = document.createElement('div');
        tag.className = 'cert-tag';
        tag.innerHTML = `<i class="fas fa-certificate"></i> ${cert.name}`;
        tag.onclick = () => openPDFModal(cert.pdfPath);
        container.appendChild(tag);
    });
}

// PDF Modal functions
function openPDFModal(pdfUrl) {
    const modal = document.getElementById('pdfModal');
    const pdfFrame = document.getElementById('pdfFrame');
    pdfFrame.src = pdfUrl;
    modal.style.display = 'flex';
}

function closePDFModal() {
    const modal = document.getElementById('pdfModal');
    const pdfFrame = document.getElementById('pdfFrame');
    pdfFrame.src = '';
    modal.style.display = 'none';
}

// Render Projects
function renderProjects() {
    const container = document.getElementById('projectsGrid');
    if (!container) return;
    container.innerHTML = '';
    userData.projects.forEach(proj => {
        const card = document.createElement('div');
        card.className = 'glass-card project-card';
        card.innerHTML = `<h3><i class="fas fa-code-branch"></i> ${proj.title}</h3><p>${proj.desc}</p>`;
        container.appendChild(card);
    });
}

// Handle profile photo
function handleProfilePhoto() {
    const img = document.getElementById('profileImage');
    const placeholder = document.getElementById('photoPlaceholder');
    
    img.onerror = function() {
        img.style.display = 'none';
        placeholder.style.display = 'flex';
    };
    
    if (img.complete) {
        if (img.naturalWidth === 0) {
            img.style.display = 'none';
            placeholder.style.display = 'flex';
        }
    }
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', () => {
    renderSkills();
    renderAchievements();
    renderCertifications();
    renderProjects();
    handleProfilePhoto();
    
    // Smooth scroll for navigation
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElem = document.getElementById(targetId);
            if(targetElem) {
                targetElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
    
    // Close modal when clicking outside
    window.onclick = function(event) {
        const modal = document.getElementById('pdfModal');
        if (event.target === modal) {
            closePDFModal();
        }
    };
});