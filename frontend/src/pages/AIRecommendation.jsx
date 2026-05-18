import { useState, useEffect } from 'react';
import API from '../api';
import { useParams, Link } from 'react-router-dom';
import { BrainCircuit, ArrowLeft, TrendingUp, BookOpen, MessageSquare, Award } from 'lucide-react';
import toast from 'react-hot-toast';

const AIRecommendation = () => {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchEmployee();
  }, [id]);

  const fetchEmployee = async () => {
    try {
      const { data } = await API.get(`/employees/${id}`);
      setEmployee(data);
      if (data.lastAIEvaluation) {
        setAnalysis(data.lastAIEvaluation);
      }
    } catch (error) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const generateNewAnalysis = async () => {
    try {
      setGenerating(true);
      const { data } = await API.post('/ai/recommend', { employeeId: id });
      setAnalysis(data);
      toast.success('AI Analysis Generated!');
    } catch (error) {
      toast.error('Failed to generate AI analysis');
    } finally {
      setGenerating(false);
    }
  };

  if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div></div>;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <Link to={`/employees/${id}`} className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors">
          <ArrowLeft size={20} /> Back to Profile
        </Link>
      </div>

      <div className="bg-gradient-to-r from-indigo-900 to-purple-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
          <BrainCircuit size={200} className="transform translate-x-10 -translate-y-10" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <BrainCircuit className="text-indigo-300" size={32} />
            <h1 className="text-3xl font-bold">AI Performance Analysis</h1>
          </div>
          <p className="text-indigo-100 max-w-2xl text-lg">
            Generating intelligent insights for <span className="font-bold text-white">{employee.name}</span> in the {employee.department} department.
          </p>
          <div className="mt-6">
            <button 
              onClick={generateNewAnalysis} 
              disabled={generating}
              className="bg-white text-indigo-900 hover:bg-indigo-50 font-bold py-2.5 px-6 rounded-lg transition-all flex items-center gap-2 shadow-lg disabled:opacity-70"
            >
              {generating ? (
                <><div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-indigo-900"></div> Generating...</>
              ) : (
                <><BrainCircuit size={20} /> {analysis ? 'Regenerate Analysis' : 'Generate Analysis'}</>
              )}
            </button>
          </div>
        </div>
      </div>

      {analysis && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 animate-[fadeIn_0.5s_ease-out]">
          
          <div className="glass-card p-6 border-t-4 border-t-purple-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-100 text-purple-600 rounded-lg"><Award size={24} /></div>
              <h3 className="text-xl font-bold text-gray-900">Employee Ranking</h3>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg font-medium">{analysis.employeeRanking}</p>
          </div>

          <div className="glass-card p-6 border-t-4 border-t-emerald-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg"><TrendingUp size={24} /></div>
              <h3 className="text-xl font-bold text-gray-900">Promotion Recommendation</h3>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg font-medium">{analysis.promotionRecommendation}</p>
          </div>

          <div className="glass-card p-6 md:col-span-2 border-t-4 border-t-blue-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><BookOpen size={24} /></div>
              <h3 className="text-xl font-bold text-gray-900">Training Suggestions</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {analysis.trainingSuggestions.map((training, i) => (
                <span key={i} className="px-4 py-2 bg-blue-50 border border-blue-100 text-blue-800 rounded-lg font-medium shadow-sm">
                  {training}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 md:col-span-2 border-t-4 border-t-orange-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-orange-100 text-orange-600 rounded-lg"><MessageSquare size={24} /></div>
              <h3 className="text-xl font-bold text-gray-900">AI Feedback</h3>
            </div>
            <p className="text-gray-700 leading-relaxed italic border-l-4 border-orange-200 pl-4 py-2 bg-orange-50/50 rounded-r-lg">
              "{analysis.feedback}"
            </p>
          </div>

        </div>
      )}
      
      {!analysis && !generating && (
        <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-300">
          <BrainCircuit size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-xl font-medium text-gray-500">No AI Analysis found</h3>
          <p className="text-gray-400 mt-2">Click the generate button above to start the OpenRouter AI evaluation.</p>
        </div>
      )}
    </div>
  );
};

export default AIRecommendation;
