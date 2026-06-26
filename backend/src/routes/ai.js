const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { auth } = require('../middleware/auth');

const callAI = async (prompt, systemPrompt) => {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 1000,
      system: systemPrompt || 'You are TalentFlow AI, a helpful assistant for a global talent marketplace.',
      messages: [{ role: 'user', content: prompt }]
    })
  });
  const data = await response.json();
  return data.content?.[0]?.text || '';
};

// AI Talent Matching
router.post('/match', auth, async (req, res) => {
  try {
    const { description, budget, skills, timeline } = req.body;
    const professionals = db.professionals.slice(0, 20);

    const prompt = `Given this job/project description: "${description}"
Budget: ${budget || 'flexible'}, Skills needed: ${skills || 'not specified'}, Timeline: ${timeline || 'flexible'}

Here are available professionals:
${professionals.map(p => `- ${p.name} (${p.role}, ${p.country}): Skills: ${p.skills.join(', ')}, Rate: $${p.hourlyRate}/hr, Rating: ${p.rating}/5, Projects: ${p.completedProjects}`).join('\n')}

Return a JSON array of the top 5 matches with this structure (no markdown, just JSON):
[{"professionalId": "id", "matchScore": 95, "reason": "brief reason", "highlight": "key strength"}]
Use the exact professional names to identify them.`;

    const aiResponse = await callAI(prompt, 'You are a talent matching AI. Return only valid JSON arrays, no markdown.');
    
    let matches = [];
    try {
      const clean = aiResponse.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(clean);
      matches = parsed.map(m => {
        const prof = professionals.find(p => p.name === m.professionalId || p.id === m.professionalId);
        return prof ? { ...prof, matchScore: m.matchScore, matchReason: m.reason, matchHighlight: m.highlight } : null;
      }).filter(Boolean);
    } catch {
      matches = professionals.slice(0, 5).map((p, i) => ({
        ...p, matchScore: 95 - i * 5,
        matchReason: `Strong ${p.role} background matches your requirements`,
        matchHighlight: p.skills[0]
      }));
    }

    res.json({ matches, query: description });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// AI Chat Assistant
router.post('/chat', auth, async (req, res) => {
  try {
    const { message, context } = req.body;
    const response = await callAI(
      message,
      `You are TalentFlow AI assistant. Help users find professionals, navigate the platform, and answer questions about hiring, freelancing, and global talent. Context: ${context || 'general'}. Be concise and helpful.`
    );
    res.json({ response, timestamp: new Date().toISOString() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// AI Translation
router.post('/translate', auth, async (req, res) => {
  try {
    const { text, targetLanguage } = req.body;
    const response = await callAI(
      `Translate this text to ${targetLanguage}: "${text}"\nReturn only the translation, nothing else.`,
      'You are a translation AI. Return only the translated text.'
    );
    res.json({ translation: response, targetLanguage });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// AI Profile Summary Generator
router.post('/generate-summary', auth, async (req, res) => {
  try {
    const { name, role, skills, experience, country, rating } = req.body;
    const summary = await callAI(
      `Generate a compelling 2-sentence professional summary for: ${name}, ${role} from ${country}. Skills: ${skills?.join(', ')}. ${experience ? `Experience: ${experience}` : ''} Rating: ${rating}/5. Make it professional and engaging.`,
      'You are a professional bio writer. Write concise, compelling summaries.'
    );
    res.json({ summary });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// AI Suggested Replies
router.post('/suggest-replies', auth, async (req, res) => {
  try {
    const { message, context } = req.body;
    const response = await callAI(
      `Generate 3 brief, professional reply suggestions for this message: "${message}". Context: ${context || 'business communication on talent marketplace'}. Return as JSON array of strings (no markdown): ["reply1", "reply2", "reply3"]`,
      'You are a communication AI. Return only a JSON array of 3 short reply suggestions.'
    );
    let replies = [];
    try {
      const clean = response.replace(/```json|```/g, '').trim();
      replies = JSON.parse(clean);
    } catch {
      replies = ['Thank you for reaching out!', 'I\'d be happy to discuss this further.', 'Let me review the details and get back to you.'];
    }
    res.json({ replies });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// AI Fraud Detection
router.post('/fraud-check', auth, async (req, res) => {
  try {
    const { userId, activity } = req.body;
    const response = await callAI(
      `Analyze this user activity for potential fraud on a freelance platform: ${JSON.stringify(activity)}. Return JSON: {"riskScore": 0-100, "flags": [], "recommendation": "approve|review|block"}`,
      'You are a fraud detection AI. Return only valid JSON.'
    );
    let result = { riskScore: 0, flags: [], recommendation: 'approve' };
    try {
      const clean = response.replace(/```json|```/g, '').trim();
      result = JSON.parse(clean);
    } catch {}
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
