/**
 * AI Service for HKDSE Biology Question Generation
 */

const AIService = (() => {
    
    /**
     * Main generation function
     */
    async function generateQuestion({ apiKey, lang, paper, type, topics }) {
        const prompt = `
            You are an expert HKDSE Biology teacher and examiner.
            Generate a high-quality ${type} question for HKDSE Biology based on the following topics: ${topics}.
            The question belongs to Paper ${paper}.

            ### ADHERE TO THESE STRICTURE STANDARDS:
            1. **Examination Standard**: Match the difficulty and style of HKEAA DSE Biology papers.
            2. **Bilingual Visibility (CRITICAL)**: You MUST return both Traditional Chinese and English content. 
               However, you MUST wrap them in specific CSS classes so the UI can toggle them:
               - Wrap all Chinese content in \`<div class="lang-tc">...</div>\`.
               - Wrap all English content in \`<div class="lang-en">...</div>\`.
               - This applies to EVERYTHING inside "question_html", "marking_scheme", and "explanation".
            3. **Diagrams**: If the question would benefit from a diagram, generate a clean, modern SVG code block. Embed the SVG directly in the question HTML. SVG diagrams should usually be outside the language divs if they are identical for both languages.
            4. **Marking Scheme**: Provide a detailed marking scheme with specific keywords that would earn marks. **Bold** the keywords.
            5. **Pedagogical Explanation**: Provide a "Teaching Explanation" for this question.

            ### OUTPUT FORMAT (JSON):
            Return ONLY a valid JSON object with this structure:
            {
                "topic_tc": "課題名稱",
                "topic_en": "Topic Name",
                "question": "Just the question text in English (no options)...",
                "question_tc": "純題目內容（不含選項）...",
                "question_html": "<div class='lang-tc'>繁體中文題目與選項...</div><div class='lang-en'>English question and options...</div> (SVG included here)",
                "marking_scheme": "<div class='lang-tc'>繁體中文評分標準...</div><div class='lang-en'>English marking scheme...</div>",
                "explanation": "<div class='lang-tc'>繁體中文解釋...</div><div class='lang-en'>English explanation...</div>"
            }
        `;

        if (apiKey.toLowerCase() === 'demo') {
            return getMockResponse(type, lang);
        }

        try {
            const response = await fetch(`https://openrouter.ai/api/v1/chat/completions`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`,
                    'HTTP-Referer': 'https://biogen-dse.com', // Optional, for OpenRouter analytics
                    'X-Title': 'DSE Bio Generator'          // Optional
                },
                body: JSON.stringify({
                    model: "google/gemini-3-flash-preview", // Using Gemini 3 Flash Preview as requested
                    messages: [
                        { role: "user", content: prompt }
                    ],
                    response_format: { type: "json_object" }
                })
            });

            if (!response.ok) {
                const err = await response.json();
                const msg = err.error?.message || err.message || JSON.stringify(err);
                throw new Error(msg);
            }

            const data = await response.json();
            if (!data.choices || !data.choices[0]) {
                throw new Error('No content returned by OpenRouter');
            }
            let textResponse = data.choices[0].message.content;
            
            // Clean up potentially wrapped JSON response
            textResponse = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();
            
            return JSON.parse(textResponse);
            
        } catch (error) {
            console.error("AI Generation Error:", error);
            throw error;
        }
    }

    function getMockResponse(type, lang) {
        return {
            "topic_tc": "細胞結構",
            "topic_en": "Cellular Organization",
            "question": "Which of the following organelles is responsible for the production of ATP in a eukaryotic cell?",
            "question_tc": "下列哪一種細胞器負責真核細胞中 ATP 的產生？",
            "question_html": `
                <div class="lang-tc">
                    <p>1. 下列哪一種細胞器負責真核細胞中 ATP 的產生？</p>
                    <div class="mc-options">
                        <div class="option"><span class="label">A.</span> 核糖體</div>
                        <div class="option"><span class="label">B.</span> 線粒體</div>
                        <div class="option"><span class="label">C.</span> 高爾基體</div>
                        <div class="option"><span class="label">D.</span> 細胞核</div>
                    </div>
                <div class="lang-en">
                    <p>1. Which of the following organelles is responsible for the production of ATP in a eukaryotic cell?</p>
                    <div class="mc-options">
                        <div class="option"><span class="label">A.</span> Ribosome</div>
                        <div class="option"><span class="label">B.</span> Mitochondrion</div>
                        <div class="option"><span class="label">C.</span> Golgi apparatus</div>
                        <div class="option"><span class="label">D.</span> Nucleus</div>
                    </div>
                </div>
                <div class="diagram-container">
                    <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
                        <ellipse cx="100" cy="60" rx="80" ry="50" fill="none" stroke="#38bdf8" stroke-width="2"/>
                        <path d="M40,60 Q70,20 100,60 T160,60" fill="none" stroke="#8b5cf6" stroke-width="2"/>
                        <text x="100" y="105" text-anchor="middle" fill="#94a3b8" font-size="10">Mitochondrion Structure</text>
                    </svg>
                </div>
            `,
            "marking_scheme": `
                <div class="lang-tc">
                    <p><strong>答案：B</strong></p>
                    <p><strong>說明：</strong>線粒體是進行<b>有氧呼吸</b>的地方，在該處能量以 <b>ATP</b> 的形式釋放。</p>
                </div>
                <div class="lang-en">
                    <p><strong>Answer: B</strong></p>
                    <p><strong>Explanation:</strong> The <b>mitochondrion</b> are the site of <b>aerobic respiration</b>, where energy is released in the form of <b>ATP</b>.</p>
                </div>
            `,
            "explanation": `
                <div class="lang-tc">
                    <p>線粒體通常被稱為細胞的「動力工廠」。必須將其與葉綠體（光合作用）和核糖體（合成蛋白質）區分開來。</p>
                </div>
                <div class="lang-en">
                    <p>The mitochondrion is the "powerhouse" of the cell. Differentiate it from the chloroplast (photosynthesis) and fixed ribosome (protein synthesis).</p>
                </div>
            `
        };
    }

    return { generateQuestion };
})();
