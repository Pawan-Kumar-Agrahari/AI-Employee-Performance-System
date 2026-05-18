# PDF Report Documentation Structure

When generating your final PDF project report, format it using the structure below. Add screenshots of your local running application where indicated.

---

## 1. Cover Page
- Project Title: AI-Based Employee Performance Analytics & Recommendation System
- Submitted By: [Your Name]
- Course/Module Name
- Date

## 2. Introduction
- Brief overview of the HR software landscape.
- Introduction to integrating generative AI to streamline HR evaluations.

## 3. Problem Statement
- Traditional performance reviews are subjective and time-consuming.
- Difficulty in identifying precise skill gaps across departments manually.

## 4. Objectives
- Develop a scalable MERN full-stack platform.
- Integrate OpenRouter API for unbiased, data-driven AI evaluations.
- Create a responsive, glassmorphic UI using React and Tailwind CSS.
- Secure the platform using JSON Web Tokens (JWT).

## 5. Technologies Used
- Frontend: React.js, Vite, Tailwind CSS, Recharts, Axios
- Backend: Node.js, Express.js, JWT, bcryptjs
- Database: MongoDB Atlas, Mongoose
- External APIs: OpenRouter AI (gpt-5.2 / gemini models)
- Deployment: Render, GitHub

## 6. System Architecture
- MVC pattern description.
- Flow diagram explanation: User -> React Client -> Express API -> (MongoDB & OpenRouter) -> Response back to User.

## 7. Database Design
- **User Schema**: name, email, hashed password, role.
- **Employee Schema**: name, email, department, skills array, performanceScore, experience, lastAIEvaluation.

## 8. Backend APIs
- Discuss the separation of concerns: `authRoutes`, `employeeRoutes`, `aiRoutes`.
- Explain how the `aiService.js` injects strict prompts to OpenRouter ensuring JSON structures.

## 9. Frontend Screenshots
*(Insert Screenshots here)*
1. **Login & Signup Page** (Showing Glassmorphism styling)
2. **Dashboard Overview** (Showing total counters and department graphs)
3. **Analytics Page** (Showing Recharts Pie/Bar graphs)
4. **Add/Edit Employee Form**
5. **AI Recommendation Report** (Showing AI generated text and structured training suggestions)

## 10. Postman Screenshots
*(Insert Screenshots here)*
1. JWT Token returned upon Login.
2. GET /api/employees list response.
3. POST /api/ai/recommend payload and JSON response.

## 11. MongoDB Atlas Screenshots
*(Insert Screenshots here)*
1. Atlas Cluster Overview showing activity.
2. Collections view showing Users and Employees documents.

## 12. Render Deployment Screenshots
*(Insert Screenshots here)*
1. Successful build logs for Backend Web Service.
2. Successful build logs for Frontend Static Site.
3. Environment variables configuration screen.

## 13. GitHub Repository Screenshots
*(Insert Screenshots here)*
1. Root directory view containing `frontend` and `backend` folders.
2. Recent commit history.

## 14. Conclusion
- Summary of how the integration of AI transforms the traditional employee management system into a smart, decision-assisting tool.

## 15. Future Scope
- Integration of automated email alerts for performance drops.
- Chatbot interface for employees to ask HR policies.
- Bulk CSV import/export for employee records.
