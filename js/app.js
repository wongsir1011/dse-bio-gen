/**
 * HKDSE Biology Question Generator - App Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // State
    const state = {
        lang: localStorage.getItem('bio_lang') || 'tc',
        theme: localStorage.getItem('bio_theme') || 'dark',
        paper: '1',
        questionType: 'mc',
        selectedTopics: [],
        apiKey: localStorage.getItem('bio_api_key') || '',
        isGenerating: false,
        currentQuestion: null
    };

    // DOM Elements
    const elements = {
        langToggle: document.getElementById('langToggle'),
        themeToggle: document.getElementById('themeToggle'),
        settingsBtn: document.getElementById('settingsBtn'),
        settingsModal: document.getElementById('settingsModal'),
        closeModal: document.querySelector('.close-modal'),
        saveSettings: document.getElementById('saveSettings'),
        apiKeyInput: document.getElementById('apiKeyInput'),
        
        topicList: document.getElementById('topicList'),
        generateBtn: document.getElementById('generateBtn'),
        paperButtons: document.querySelectorAll('.segmented-control button'),
        questionTypeSelect: document.getElementById('questionType'),
        
        welcomeMessage: document.getElementById('welcomeMessage'),
        questionWrapper: document.getElementById('questionWrapper'),
        questionContent: document.getElementById('questionContent'),
        activeTopicTag: document.getElementById('activeTopicTag'),
        
        toggleSolutionBtn: document.getElementById('toggleSolutionBtn'),
        toggleExplanationBtn: document.getElementById('toggleExplanationBtn'),
        solutionArea: document.getElementById('solutionArea'),
        explanationArea: document.getElementById('explanationArea'),
        markingScheme: document.getElementById('markingScheme'),
        pedagogicalExplanation: document.getElementById('pedagogicalExplanation'),
        
        copyBtn: document.getElementById('copyBtn'),
        printBtn: document.getElementById('printBtn'),
        
        toast: document.getElementById('toast')
    };

    // Initialization
    init();

    function init() {
        // Sanitize API Key on load
        if (state.apiKey.includes('file://') || state.apiKey.includes('C:\\')) {
            state.apiKey = '';
            localStorage.removeItem('bio_api_key');
        }

        updateUILanguage();
        updateTheme();
        populateTopics();
        setupEventListeners();
        
        elements.apiKeyInput.value = state.apiKey;
    }

    function setupEventListeners() {
        // Language Toggle
        elements.langToggle.addEventListener('click', () => {
            state.lang = state.lang === 'tc' ? 'en' : 'tc';
            localStorage.setItem('bio_lang', state.lang);
            updateUILanguage();
            populateTopics(); // Refresh topic display names
        });

        // Theme Toggle
        elements.themeToggle.addEventListener('click', () => {
            state.theme = state.theme === 'dark' ? 'light' : 'dark';
            localStorage.setItem('bio_theme', state.theme);
            updateTheme();
        });

        // Paper Selection
        elements.paperButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                elements.paperButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                state.paper = btn.dataset.value;
                populateTopics();
            });
        });

        // Question Type
        elements.questionTypeSelect.addEventListener('change', (e) => {
            state.questionType = e.target.value;
        });

        // Settings Modal
        elements.settingsBtn.addEventListener('click', () => elements.settingsModal.classList.remove('hidden'));
        elements.closeModal.addEventListener('click', () => elements.settingsModal.classList.add('hidden'));
        elements.saveSettings.addEventListener('click', saveApiKey);

        // Generation
        elements.generateBtn.addEventListener('click', generateQuestion);

        // Solution Toggles
        elements.toggleSolutionBtn.addEventListener('click', () => {
            elements.solutionArea.classList.toggle('hidden');
        });

        elements.toggleExplanationBtn.addEventListener('click', () => {
            elements.explanationArea.classList.toggle('hidden');
        });

        // Copy & Print
        elements.copyBtn.addEventListener('click', copyToClipboard);
        elements.printBtn.addEventListener('click', () => window.print());
    }

    // UI Functions
    function updateUILanguage() {
        const tcTexts = document.querySelectorAll('.TC');
        const enTexts = document.querySelectorAll('.EN');
        
        if (state.lang === 'tc') {
            tcTexts.forEach(el => el.classList.add('active'));
            enTexts.forEach(el => el.classList.remove('active'));
            document.documentElement.lang = 'zh-Hant';
        } else {
            tcTexts.forEach(el => el.classList.remove('active'));
            enTexts.forEach(el => el.classList.add('active'));
            document.documentElement.lang = 'en';
        }

        // Update all data-tc/data-en elements
        document.querySelectorAll('[data-tc]').forEach(el => {
            el.textContent = state.lang === 'tc' ? el.dataset.tc : el.dataset.en;
        });
    }

    function updateTheme() {
        const darkIcon = elements.themeToggle.querySelector('.theme-icon-dark');
        const lightIcon = elements.themeToggle.querySelector('.theme-icon-light');
        
        if (state.theme === 'light') {
            document.body.classList.add('light-theme');
            darkIcon.classList.add('hidden');
            lightIcon.classList.remove('hidden');
        } else {
            document.body.classList.remove('light-theme');
            darkIcon.classList.remove('hidden');
            lightIcon.classList.add('hidden');
        }
    }

    function populateTopics() {
        const paperKey = `paper${state.paper}`;
        const data = SYLLABUS[paperKey];
        elements.topicList.innerHTML = '';

        data.forEach(category => {
            const catHeader = document.createElement('div');
            catHeader.className = 'topic-category-label';
            catHeader.style.cssText = 'font-size: 0.75rem; font-weight: 700; color: var(--text-secondary); margin: 10px 0 5px 5px; text-transform: uppercase;';
            catHeader.textContent = state.lang === 'tc' ? category.tc : category.en;
            elements.topicList.appendChild(catHeader);

            category.topics.forEach(topic => {
                const item = document.createElement('div');
                item.className = 'topic-item';
                item.innerHTML = `
                    <i class="far fa-circle"></i>
                    <span>${state.lang === 'tc' ? topic.tc : topic.en}</span>
                `;
                
                item.addEventListener('click', () => toggleTopicSelection(topic, item));
                
                // Keep selected if already in state
                if (state.selectedTopics.some(t => t.en === topic.en)) {
                    item.classList.add('active');
                    item.querySelector('i').className = 'fas fa-check-circle';
                }
                
                elements.topicList.appendChild(item);
            });
        });
    }

    function toggleTopicSelection(topic, itemEl) {
        const index = state.selectedTopics.findIndex(t => t.en === topic.en);
        if (index > -1) {
            state.selectedTopics.splice(index, 1);
            itemEl.classList.remove('active');
            itemEl.querySelector('i').className = 'far fa-circle';
        } else {
            state.selectedTopics.push(topic);
            itemEl.classList.add('active');
            itemEl.querySelector('i').className = 'fas fa-check-circle';
        }
    }

    function saveApiKey() {
        const val = elements.apiKeyInput.value.trim();
        if (val.includes('file://') || val.includes('C:\\')) {
            showToast(state.lang === 'tc' ? '請輸入有效的 API Key，而非檔案路徑' : 'Please enter a valid API Key, not a file path', 'error');
            return;
        }
        if (val !== 'demo' && !val.startsWith('sk-or-v1-')) {
            showToast({
                tc: 'API Key 格式似乎不正確 (通常以 sk-or-v1- 開頭)',
                en: 'API Key format seems incorrect (usually starts with sk-or-v1-)'
            }, 'error');
            // We'll still let them save it
        }
        state.apiKey = val;
        localStorage.setItem('bio_api_key', state.apiKey);
        elements.settingsModal.classList.add('hidden');
        showToast({
            tc: '設定已儲存',
            en: 'Settings saved'
        });
    }

    async function generateQuestion() {
        if (!state.apiKey) {
            elements.settingsModal.classList.remove('hidden');
            showToast(state.lang === 'tc' ? '請先設定 API Key' : 'Please set API Key first', 'error');
            return;
        }

        if (state.selectedTopics.length === 0) {
            showToast(state.lang === 'tc' ? '請至少選擇一個課題' : 'Please select at least one topic', 'error');
            return;
        }

        if (state.isGenerating) return;

        try {
            state.isGenerating = true;
            elements.generateBtn.disabled = true;
            elements.generateBtn.innerHTML = `<div class="loading-spinner" style="margin: 0; width: 20px; height: 20px; border-width: 2px;"></div>`;
            
            // Call AI Service
            const result = await AIService.generateQuestion({
                apiKey: state.apiKey,
                lang: state.lang,
                paper: state.paper,
                type: state.questionType,
                topics: state.selectedTopics.map(t => t.en).join(', ')
            });

            renderQuestion(result);
            
        } catch (error) {
            console.error(error);
            const errorMsg = error.message || (state.lang === 'tc' ? '生成失敗' : 'Generation failed');
            showToast(`${errorMsg}`, 'error');
        } finally {
            state.isGenerating = false;
            elements.generateBtn.disabled = false;
            // Restore button content using the translatable pattern
            elements.generateBtn.innerHTML = `
                <i class="fas fa-wand-magic-sparkles"></i>
                <span data-tc="生成題目" data-en="Generate Question">
                    ${state.lang === 'tc' ? '生成題目' : 'Generate Question'}
                </span>
            `;
        }
    }

    function copyToClipboard() {
        if (!state.currentQuestion) return;
        
        const questionText = elements.questionContent.innerText;
        
        navigator.clipboard.writeText(questionText).then(() => {
            showToast({
                tc: '已複製到剪貼簿',
                en: 'Copied to clipboard'
            });
        }).catch(err => {
            console.error('Copy failed', err);
            showToast({
                tc: '複製失敗',
                en: 'Copy failed'
            }, 'error');
        });
    }

    function renderQuestion(data) {
        state.currentQuestion = data;
        elements.welcomeMessage.classList.add('hidden');
        elements.questionWrapper.classList.remove('hidden');
        
        elements.activeTopicTag.textContent = state.lang === 'tc' ? data.topic_tc : data.topic_en;
        
        // Inject content (could be HTML or text)
        elements.questionContent.innerHTML = data.question_html || data.question;
        
        // Populate solution areas
        elements.markingScheme.innerHTML = data.marking_scheme;
        elements.pedagogicalExplanation.innerHTML = data.explanation;
        
        // Hide solution/explanation by default
        elements.solutionArea.classList.add('hidden');
        elements.explanationArea.classList.add('hidden');
        
        // Scroll to top of question
        window.scrollTo({ top: elements.questionWrapper.offsetTop - 100, behavior: 'smooth' });
    }

    function showToast(message, type = 'success') {
        const text = (typeof message === 'object') ? (state.lang === 'tc' ? message.tc : message.en) : message;
        elements.toast.textContent = text;
        elements.toast.className = `toast ${type}`;
        elements.toast.classList.remove('hidden');
        
        // Auto hide
        if (state.toastTimer) clearTimeout(state.toastTimer);
        state.toastTimer = setTimeout(() => {
            elements.toast.classList.add('hidden');
        }, 3000);
    }
});
