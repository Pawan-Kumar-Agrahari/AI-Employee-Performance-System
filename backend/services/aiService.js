const axios = require('axios');
const Employee = require('../models/Employee');

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || '';
// Use the exact model requested by user, or a robust default fallback for parsing
const AI_MODEL = 'openai/gpt-5.2';

const generateMockResponse = (employee) => {
  // Graceful fallback if no API key or network error occurs
  let rank = 'Competent';
  let promo = 'Medium';
  if (employee.performanceScore > 85) { rank = 'Top-tier'; promo = 'High'; }
  else if (employee.performanceScore < 60) { rank = 'Standard'; promo = 'Low'; }

  return {
    promotionRecommendation: `${promo} - based on performance score of ${employee.performanceScore}.`,
    trainingSuggestions: [`Advanced ${employee.department} Training`, 'Leadership Workshop'],
    employeeRanking: `${rank} - consistent performance in ${employee.department}.`,
    feedback: `The employee demonstrates strong skills in ${employee.skills.join(', ')} but should focus on expanding their technical breadth.`
  };
};

const getAIRecommendations = async (employeeId) => {
  try {
    const employee = await Employee.findById(employeeId);
    if (!employee) {
      throw new Error('Employee not found');
    }

    if (!OPENROUTER_API_KEY || OPENROUTER_API_KEY === 'your_openrouter_api_key_here') {
      console.warn("Missing OpenRouter API Key. Using Mock AI Response.");
      return generateMockResponse(employee);
    }

    const prompt = `
      You are an expert HR AI Analyst. Analyze the following employee profile and provide a recommendation.
      
      Employee Profile:
      - Name: ${employee.name}
      - Department: ${employee.department}
      - Skills: ${employee.skills.join(', ')}
      - Performance Score: ${employee.performanceScore}/100
      - Years of Experience: ${employee.experience}

      Provide your analysis strictly as a JSON object matching this structure EXACTLY. Do not use markdown backticks around the JSON.
      {
        "promotionRecommendation": "High / Medium / Low - reason...",
        "trainingSuggestions": ["Skill A to learn", "Certification B"],
        "employeeRanking": "Top-tier / Competent / Standard - reason...",
        "feedback": "AI-generated feedback highlighting strengths and development areas."
      }
    `;

    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: AI_MODEL,
        messages: [{ role: 'user', content: prompt }]
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:5000', // Required by OpenRouter
          'X-Title': 'Employee Performance Analytics System'
        }
      }
    );

    const resultText = response.data.choices[0].message.content;
    
    // Parse the output robustly
    let jsonMatch = resultText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const aiAnalysis = JSON.parse(jsonMatch[0]);
      
      // Update employee's last AI evaluation
      employee.lastAIEvaluation = {
        ...aiAnalysis,
        evaluatedAt: new Date()
      };
      await employee.save();
      
      return aiAnalysis;
    } else {
      throw new Error('AI returned non-JSON format');
    }
  } catch (error) {
    console.error('AI Service Error:', error.response ? error.response.data : error.message);
    
    // Fallback if API fails (quota limits, bad model name, etc)
    const employee = await Employee.findById(employeeId);
    return generateMockResponse(employee);
  }
};

module.exports = {
  getAIRecommendations
};
