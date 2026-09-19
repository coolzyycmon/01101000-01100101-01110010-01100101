/**
 * YALISTHENIXS - Application State & Interactive Logic
 */

const STORAGE_KEYS = {
    COMPLETED_MODULES: 'yalisthenixs_completed_modules',
    SKILLS_DATA: 'yalisthenixs_skills_data',
    QUIZ_SCORES: 'yalisthenixs_quiz_scores'
};

class YalisthenixsApp {
    constructor() {
        this.completedModules = new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPLETED_MODULES) || '[]'));
        this.skillsData = JSON.parse(localStorage.getItem(STORAGE_KEYS.SKILLS_DATA)) || INITIAL_SKILLS;
        this.quizScores = JSON.parse(localStorage.getItem(STORAGE_KEYS.QUIZ_SCORES) || '{}');

        this.activeModuleIndex = -1; // -1 means Overview Mode
        this.activeTab = 'course'; // 'course' or 'skills'

        this.initDOM();
        this.bindEvents();
        this.renderAll();
    }

    initDOM() {
        this.elements = {
            globalProgressPercent: document.getElementById('global-progress-percent'),
            globalProgressFill: document.getElementById('global-progress-fill'),
            modulesCompletedCount: document.getElementById('modules-completed-count'),
            completedLessonsStat: document.getElementById('completed-lessons-stat'),

            sidebar: document.getElementById('sidebar'),
            sidebarOverlay: document.getElementById('sidebar-overlay'),
            mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
            modulesList: document.getElementById('modules-list'),
            resetProgressBtn: document.getElementById('reset-progress-btn'),

            navTabCourse: document.getElementById('nav-tab-course'),
            navTabSkills: document.getElementById('nav-tab-skills'),
            courseView: document.getElementById('course-view'),
            skillsView: document.getElementById('skills-view'),

            overviewGridSection: document.getElementById('overview-grid-section'),
            modulesGrid: document.getElementById('modules-grid'),

            moduleViewer: document.getElementById('module-viewer'),
            backToOverviewBtn: document.getElementById('back-to-overview-btn'),
            prevModuleBtn: document.getElementById('prev-module-btn'),
            nextModuleBtn: document.getElementById('next-module-btn'),
            currentModuleBadge: document.getElementById('current-module-badge'),
            moduleContent: document.getElementById('module-content'),
            quizContainer: document.getElementById('quiz-container'),
            toggleCompleteBtn: document.getElementById('toggle-complete-btn'),

            skillsGrid: document.getElementById('skills-grid'),

            searchTriggerBtn: document.getElementById('search-trigger-btn'),
            searchModal: document.getElementById('search-modal'),
            searchBackdrop: document.getElementById('search-backdrop'),
            searchInput: document.getElementById('search-input'),
            searchResults: document.getElementById('search-results'),
            closeSearchBtn: document.getElementById('close-search-btn'),

            printCourseBtn: document.getElementById('print-course-btn'),
            toastContainer: document.getElementById('toast-container')
        };
    }

    bindEvents() {
        // Mobile Sidebar Toggle
        this.elements.mobileMenuToggle.addEventListener('click', () => this.toggleMobileSidebar(true));
        this.elements.sidebarOverlay.addEventListener('click', () => this.toggleMobileSidebar(false));

        // Navigation Tabs
        this.elements.navTabCourse.addEventListener('click', () => this.switchTab('course'));
        this.elements.navTabSkills.addEventListener('click', () => this.switchTab('skills'));

        // Overview / Module Reader Controls
        this.elements.backToOverviewBtn.addEventListener('click', () => this.openOverview());
        this.elements.prevModuleBtn.addEventListener('click', () => this.navigateModule(-1));
        this.elements.nextModuleBtn.addEventListener('click', () => this.navigateModule(1));
        this.elements.toggleCompleteBtn.addEventListener('click', () => this.toggleCurrentModuleCompletion());

        // Reset Progress
        this.elements.resetProgressBtn.addEventListener('click', () => this.confirmResetProgress());

        // Search Engine
        this.elements.searchTriggerBtn.addEventListener('click', () => this.openSearch());
        this.elements.closeSearchBtn.addEventListener('click', () => this.closeSearch());
        this.elements.searchBackdrop.addEventListener('click', () => this.closeSearch());
        this.elements.searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));

        // Keyboard Shortcuts
        document.addEventListener('keydown', (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                this.openSearch();
            } else if (e.key === 'Escape') {
                this.closeSearch();
                this.toggleMobileSidebar(false);
            }
        });

        // Print / Save as PDF
        this.elements.printCourseBtn.addEventListener('click', () => {
            window.print();
        });
    }

    /* Core State & Persistence */
    saveState() {
        localStorage.setItem(STORAGE_KEYS.COMPLETED_MODULES, JSON.stringify(Array.from(this.completedModules)));
        localStorage.setItem(STORAGE_KEYS.SKILLS_DATA, JSON.stringify(this.skillsData));
        localStorage.setItem(STORAGE_KEYS.QUIZ_SCORES, JSON.stringify(this.quizScores));
        this.updateProgressIndicators();
    }

    updateProgressIndicators() {
        const total = MODULES_DATA.length;
        const completed = this.completedModules.size;
        const percentage = Math.round((completed / total) * 100);

        this.elements.globalProgressPercent.textContent = `${percentage}%`;
        this.elements.globalProgressFill.style.width = `${percentage}%`;
        this.elements.modulesCompletedCount.textContent = `${completed} / ${total} Done`;
        this.elements.completedLessonsStat.textContent = `${completed}`;
    }

    /* View & Navigation Management */
    switchTab(tab) {
        this.activeTab = tab;
        if (tab === 'course') {
            this.elements.navTabCourse.classList.add('active');
            this.elements.navTabSkills.classList.remove('active');
            this.elements.courseView.classList.remove('hidden');
            this.elements.skillsView.classList.add('hidden');
        } else {
            this.elements.navTabSkills.classList.add('active');
            this.elements.navTabCourse.classList.remove('active');
            this.elements.skillsView.classList.remove('hidden');
            this.elements.courseView.classList.add('hidden');
            this.renderSkillsGrid();
        }
        this.toggleMobileSidebar(false);
    }

    toggleMobileSidebar(open) {
        if (open) {
            this.elements.sidebar.classList.add('open');
            this.elements.sidebarOverlay.classList.add('active');
        } else {
            this.elements.sidebar.classList.remove('open');
            this.elements.sidebarOverlay.classList.remove('active');
        }
    }

    /* Sidebar & Module List Rendering */
    renderSidebarList() {
        this.elements.modulesList.innerHTML = '';

        MODULES_DATA.forEach((mod, index) => {
            const isDone = this.completedModules.has(mod.id);
            const isActive = this.activeModuleIndex === index;

            const item = document.createElement('a');
            item.className = `module-nav-item ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`;
            item.href = '#';
            item.innerHTML = `
                <div class="module-nav-info">
                    <span class="module-nav-num">MODULE ${mod.number}</span>
                    <span class="module-nav-title">${mod.title}</span>
                </div>
                <div class="status-icon">
                    ${isDone ? '✓' : ''}
                </div>
            `;

            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.openModule(index);
                this.toggleMobileSidebar(false);
            });

            this.elements.modulesList.appendChild(item);
        });
    }

    /* Overview Grid Rendering */
    renderOverviewGrid() {
        this.elements.modulesGrid.innerHTML = '';

        MODULES_DATA.forEach((mod, index) => {
            const isDone = this.completedModules.has(mod.id);

            const card = document.createElement('div');
            card.className = `module-card ${isDone ? 'completed' : ''}`;
            card.innerHTML = `
                <div>
                    <div class="module-card-header">
                        <span class="module-card-num">MODULE ${mod.number}</span>
                        ${isDone ? '<span class="badge completed">Completed</span>' : `<span class="badge">${mod.category}</span>`}
                    </div>
                    <h3 class="module-card-title">${mod.title}</h3>
                    <p class="module-card-desc">${mod.description}</p>
                </div>
                <div class="module-card-footer">
                    <span>${mod.quiz ? '1 Quiz Included' : 'Reading Material'}</span>
                    <span style="color: var(--primary-neon); font-weight: 600;">Start Module →</span>
                </div>
            `;

            card.addEventListener('click', () => this.openModule(index));
            this.elements.modulesGrid.appendChild(card);
        });
    }

    /* Module Reader & Navigation */
    openModule(index) {
        if (index < 0 || index >= MODULES_DATA.length) return;

        this.switchTab('course');
        this.activeModuleIndex = index;
        const mod = MODULES_DATA[index];

        this.elements.overviewGridSection.classList.add('hidden');
        this.elements.moduleViewer.classList.remove('hidden');

        // Update Pager Navigation
        this.elements.currentModuleBadge.textContent = `Module ${mod.number} of ${MODULES_DATA.length}`;
        this.elements.prevModuleBtn.disabled = index === 0;
        this.elements.nextModuleBtn.disabled = index === MODULES_DATA.length - 1;

        // Render Lesson HTML
        this.elements.moduleContent.innerHTML = mod.content;

        // Render Quiz if available
        this.renderQuiz(mod);

        // Update Toggle Completion Button
        this.updateCompletionButtonState();

        // Refresh Sidebar active state
        this.renderSidebarList();

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    openOverview() {
        this.activeModuleIndex = -1;
        this.elements.moduleViewer.classList.add('hidden');
        this.elements.overviewGridSection.classList.remove('hidden');
        this.renderSidebarList();
        this.renderOverviewGrid();
    }

    navigateModule(direction) {
        const newIndex = this.activeModuleIndex + direction;
        if (newIndex >= 0 && newIndex < MODULES_DATA.length) {
            this.openModule(newIndex);
        }
    }

    toggleCurrentModuleCompletion() {
        if (this.activeModuleIndex === -1) return;
        const mod = MODULES_DATA[this.activeModuleIndex];

        if (this.completedModules.has(mod.id)) {
            this.completedModules.delete(mod.id);
            this.showToast(`Module ${mod.number} marked as incomplete.`);
        } else {
            this.completedModules.add(mod.id);
            this.showToast(`🎉 Module ${mod.number} completed!`);
        }

        this.saveState();
        this.renderSidebarList();
        this.updateCompletionButtonState();
    }

    updateCompletionButtonState() {
        if (this.activeModuleIndex === -1) return;
        const mod = MODULES_DATA[this.activeModuleIndex];
        const isDone = this.completedModules.has(mod.id);

        if (isDone) {
            this.elements.toggleCompleteBtn.className = 'btn btn-secondary btn-lg';
            this.elements.toggleCompleteBtn.querySelector('span').textContent = 'Completed (Click to Reset)';
        } else {
            this.elements.toggleCompleteBtn.className = 'btn btn-primary btn-lg';
            this.elements.toggleCompleteBtn.querySelector('span').textContent = 'Mark Module Complete';
        }
    }

    /* Interactive Quiz Engine */
    renderQuiz(mod) {
        this.elements.quizContainer.innerHTML = '';
        if (!mod.quiz) return;

        const quiz = mod.quiz;
        const savedScore = this.quizScores[mod.id];

        const quizBox = document.createElement('div');
        quizBox.className = 'quiz-box';

        let optionsHTML = '';
        quiz.options.forEach((opt, idx) => {
            let extraClass = '';
            if (savedScore !== undefined) {
                if (idx === quiz.correctIndex) extraClass = 'correct';
                else if (idx === savedScore) extraClass = 'wrong';
            }

            optionsHTML += `
                <div class="quiz-option ${extraClass}" data-index="${idx}">
                    <span class="step-num" style="width: 22px; height: 22px; font-size: 0.75rem;">${String.fromCharCode(65 + idx)}</span>
                    <span>${opt}</span>
                </div>
            `;
        });

        let feedbackHTML = '';
        if (savedScore !== undefined) {
            const isCorrect = savedScore === quiz.correctIndex;
            feedbackHTML = `
                <div class="quiz-feedback ${isCorrect ? 'success' : 'error'}">
                    <strong>${isCorrect ? '✓ Correct Answer!' : '✕ Incorrect Answer'}</strong>
                    <p style="margin-top: 0.4rem; font-size: 0.85rem;">${quiz.explanation}</p>
                </div>
            `;
        }

        quizBox.innerHTML = `
            <div class="quiz-header">
                <h3>🧠 Concept Verification Quiz</h3>
                ${savedScore !== undefined ? '<span class="badge completed">Passed</span>' : '<span class="badge">1 Question</span>'}
            </div>
            <p class="quiz-question">${quiz.question}</p>
            <div class="quiz-options">
                ${optionsHTML}
            </div>
            ${feedbackHTML}
        `;

        // Attach click handlers to options if not already answered
        const optionsEls = quizBox.querySelectorAll('.quiz-option');
        optionsEls.forEach(el => {
            el.addEventListener('click', () => {
                const selectedIndex = parseInt(el.getAttribute('data-index'), 10);
                this.submitQuizAnswer(mod.id, selectedIndex);
            });
        });

        this.elements.quizContainer.appendChild(quizBox);
    }

    submitQuizAnswer(modId, selectedIndex) {
        this.quizScores[modId] = selectedIndex;
        const mod = MODULES_DATA.find(m => m.id === modId);

        if (mod && mod.quiz && selectedIndex === mod.quiz.correctIndex) {
            this.completedModules.add(modId);
            this.showToast('🎯 Correct! Module completed.');
        } else {
            this.showToast('Review the explanation and try again.');
        }

        this.saveState();
        this.renderQuiz(mod);
        this.renderSidebarList();
        this.updateCompletionButtonState();
    }

    /* Skill Tracker View */
    renderSkillsGrid() {
        this.elements.skillsGrid.innerHTML = '';

        this.skillsData.forEach((skill, index) => {
            const card = document.createElement('div');
            card.className = 'skill-card';

            let optionsHTML = skill.levels.map((lvl, lIdx) =>
                `<option value="${lIdx}" ${lIdx === skill.currentLevel ? 'selected' : ''}>Lvl ${lIdx + 1}: ${lvl}</option>`
            ).join('');

            card.innerHTML = `
                <div class="skill-card-header">
                    <div>
                        <h3 class="skill-title">${skill.name}</h3>
                        <span class="skill-category">${skill.category}</span>
                    </div>
                    <span class="badge">Level ${skill.currentLevel + 1}/${skill.levels.length}</span>
                </div>

                <div class="skill-input-group">
                    <label>Current Progression Stage</label>
                    <select class="skill-level-select" data-skill-index="${index}">
                        ${optionsHTML}
                    </select>
                </div>

                <div class="skill-stats-row">
                    <div class="skill-input-group">
                        <label>Max Reps</label>
                        <input type="number" class="skill-input skill-reps" data-skill-index="${index}" value="${skill.maxReps || 0}" min="0">
                    </div>
                    <div class="skill-input-group">
                        <label>Hold Time (s)</label>
                        <input type="number" class="skill-input skill-hold" data-skill-index="${index}" value="${skill.holdSeconds || 0}" min="0">
                    </div>
                </div>

                <div class="skill-input-group">
                    <label>Personal Cues / Notes</label>
                    <input type="text" class="skill-input skill-notes" data-skill-index="${index}" value="${skill.notes || ''}" placeholder="e.g., Focus on lockouts">
                </div>
            `;

            this.elements.skillsGrid.appendChild(card);
        });

        // Event Listeners for skill edits
        this.elements.skillsGrid.querySelectorAll('.skill-level-select').forEach(sel => {
            sel.addEventListener('change', (e) => {
                const idx = parseInt(e.target.getAttribute('data-skill-index'), 10);
                this.skillsData[idx].currentLevel = parseInt(e.target.value, 10);
                this.saveState();
                this.renderSkillsGrid();
                this.showToast('Skill level updated!');
            });
        });

        this.elements.skillsGrid.querySelectorAll('.skill-reps').forEach(inp => {
            inp.addEventListener('change', (e) => {
                const idx = parseInt(e.target.getAttribute('data-skill-index'), 10);
                this.skillsData[idx].maxReps = parseInt(e.target.value, 10) || 0;
                this.saveState();
            });
        });

        this.elements.skillsGrid.querySelectorAll('.skill-hold').forEach(inp => {
            inp.addEventListener('change', (e) => {
                const idx = parseInt(e.target.getAttribute('data-skill-index'), 10);
                this.skillsData[idx].holdSeconds = parseInt(e.target.value, 10) || 0;
                this.saveState();
            });
        });

        this.elements.skillsGrid.querySelectorAll('.skill-notes').forEach(inp => {
            inp.addEventListener('change', (e) => {
                const idx = parseInt(e.target.getAttribute('data-skill-index'), 10);
                this.skillsData[idx].notes = e.target.value;
                this.saveState();
            });
        });
    }

    /* Search System */
    openSearch() {
        this.elements.searchModal.classList.remove('hidden');
        this.elements.searchInput.value = '';
        this.elements.searchInput.focus();
        this.handleSearch('');
    }

    closeSearch() {
        this.elements.searchModal.classList.add('hidden');
    }

    handleSearch(query) {
        const q = query.trim().toLowerCase();
        this.elements.searchResults.innerHTML = '';

        if (!q) {
            this.elements.searchResults.innerHTML = '<div class="search-placeholder">Type to search across all 17 modules and exercises...</div>';
            return;
        }

        const matches = [];

        MODULES_DATA.forEach((mod, index) => {
            const titleMatch = mod.title.toLowerCase().includes(q);
            const descMatch = mod.description.toLowerCase().includes(q);
            const contentMatch = mod.content.toLowerCase().includes(q);

            if (titleMatch || descMatch || contentMatch) {
                matches.push({ mod, index });
            }
        });

        if (matches.length === 0) {
            this.elements.searchResults.innerHTML = '<div class="search-placeholder">No matching lessons found.</div>';
            return;
        }

        matches.forEach(({ mod, index }) => {
            const item = document.createElement('div');
            item.className = 'search-result-item';
            item.innerHTML = `
                <h4>Module ${mod.number}: ${mod.title}</h4>
                <p>${mod.description}</p>
            `;
            item.addEventListener('click', () => {
                this.closeSearch();
                this.openModule(index);
            });
            this.elements.searchResults.appendChild(item);
        });
    }

    /* Toast Notification Helper */
    showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        this.elements.toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    /* Reset All Progress */
    confirmResetProgress() {
        if (confirm("Are you sure you want to reset all course progress and skill logs?")) {
            localStorage.clear();
            this.completedModules = new Set();
            this.skillsData = INITIAL_SKILLS;
            this.quizScores = {};
            this.saveState();
            this.openOverview();
            this.showToast('Progress reset successfully.');
        }
    }

    renderAll() {
        this.renderSidebarList();
        this.renderOverviewGrid();
        this.updateProgressIndicators();
    }
}

// Instantiate on DOM load
document.addEventListener('DOMContentLoaded', () => {
    window.app = new YalisthenixsApp();
});
