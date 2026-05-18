import { useState, useEffect } from 'react';
import API from '../api';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { User, Briefcase, Award, Zap, ArrowLeft, BrainCircuit } from 'lucide-react';
import toast from 'react-hot-toast';

const EmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const { data } = await API.get(`/employees/${id}`);
        setEmployee(data);
      } catch (error) {
        toast.error('Failed to load employee details');
        navigate('/employees');
      } finally {
        setLoading(false);
      }
    };
    fetchEmployee();
  }, [id, navigate]);

  if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div></div>;
  if (!employee) return null;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-primary transition-colors">
          <ArrowLeft size={20} /> Back to List
        </button>
        <Link to={`/edit-employee/${employee._id}`} className="btn-outline py-1.5 px-4 text-sm">
          Edit Profile
        </Link>
      </div>

      <div className="glass-card p-8">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          <div className="w-full md:w-1/3 flex flex-col items-center text-center space-y-4">
            <div className="w-32 h-32 bg-indigo-100 rounded-full flex items-center justify-center text-primary border-4 border-white shadow-lg">
              <User size={64} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{employee.name}</h2>
              <p className="text-gray-500">{employee.email}</p>
            </div>
            <div className="w-full pt-4 border-t border-gray-100">
              <Link to={`/employees/${employee._id}/ai`} className="w-full btn-secondary flex items-center justify-center gap-2">
                <BrainCircuit size={18} />
                Generate AI Insights
              </Link>
            </div>
          </div>

          <div className="w-full md:w-2/3 space-y-6">
            <h3 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-2">Professional Information</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-indigo-50 rounded-lg text-primary"><Briefcase size={20} /></div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Department</p>
                  <p className="font-semibold text-gray-900">{employee.department}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-emerald-50 rounded-lg text-secondary"><Award size={20} /></div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Experience</p>
                  <p className="font-semibold text-gray-900">{employee.experience} Years</p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start gap-3 mb-2">
                <div className="p-2 bg-purple-50 rounded-lg text-purple-600"><Zap size={20} /></div>
                <div className="w-full">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm text-gray-500 font-medium">Performance Score</p>
                    <span className="font-bold text-gray-900">{employee.performanceScore}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full ${employee.performanceScore >= 80 ? 'bg-green-500' : employee.performanceScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                      style={{ width: `${employee.performanceScore}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-sm text-gray-500 font-medium mb-2">Technical Skills</p>
              <div className="flex flex-wrap gap-2">
                {employee.skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-gray-100 border border-gray-200 rounded-full text-sm font-medium text-gray-700">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {employee.lastAIEvaluation && (
              <div className="mt-6 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
                <h4 className="font-bold text-indigo-900 flex items-center gap-2 mb-2">
                  <BrainCircuit size={18} /> Previous AI Analysis
                </h4>
                <p className="text-sm text-indigo-800">
                  <span className="font-semibold">Rank:</span> {employee.lastAIEvaluation.employeeRanking}
                </p>
                <p className="text-xs text-indigo-500 mt-2">
                  Evaluated on: {new Date(employee.lastAIEvaluation.evaluatedAt).toLocaleDateString()}
                </p>
                <Link to={`/employees/${employee._id}/ai`} className="text-xs font-medium text-primary mt-2 inline-block hover:underline">
                  View full report &rarr;
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;
