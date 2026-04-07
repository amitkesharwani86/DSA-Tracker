import { useState } from 'react';
import { progressAPI } from '../services/api.js';
import { useAuth } from '../../contexts/AuthContext.jsx';

const ProblemCard = ({ problem, currentProgress }) => {
const [status, setStatus] = useState(currentProgress?.status || 'pending');
const [notes, setNotes] = useState(currentProgress?.notes || '');
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  const updateStatus = async (newStatus) => {
    if (!isAuthenticated) return;

    setLoading(true);
    const result = await progressAPI.updateProgress(problem._id, { status: newStatus, notes });
    if (result) {
      setStatus(result.data.status);
    }
    setLoading(false);
  };

  const statusColor = {
    pending: 'bg-gray-100 text-gray-800',
    completed: 'bg-green-100 text-green-800',
    revision: 'bg-yellow-100 text-yellow-800'
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/50 hover:shadow-2xl transition-all hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">{problem.title}</h3>
          <div className="flex flex-wrap gap-2 mb-2">
            <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-sm font-medium rounded-full">
              {problem.topic}
            </span>
            <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
              problem.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
              problem.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {problem.difficulty}
            </span>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <a 
          href={problem.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all font-medium"
        >
          Solve →
        </a>
      </div>

      {isAuthenticated && (
        <>
          <div className="flex flex-wrap gap-2 mb-4">
            <button
              onClick={() => updateStatus('pending')}
              disabled={loading}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${status === 'pending' ? 'bg-gray-200 text-gray-800 shadow-md' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'}`}
            >
              Pending
            </button>
            <button
              onClick={() => updateStatus('completed')}
              disabled={loading}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${status === 'completed' ? 'bg-green-200 text-green-800 shadow-md' : 'bg-green-100 hover:bg-green-200 text-green-800'}`}
            >
              Solved
            </button>
            <button
              onClick={() => updateStatus('revision')}
              disabled={loading}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${status === 'revision' ? 'bg-yellow-200 text-yellow-800 shadow-md' : 'bg-yellow-100 hover:bg-yellow-200 text-yellow-800'}`}
            >
              Revision
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-vertical transition-all"
              placeholder="Add your notes or approach..."
            />
          </div>
        </>
      )}

      {!isAuthenticated && (
        <p className="text-center text-gray-500 py-4">Login to track progress</p>
      )}
    </div>
  );
};

export default ProblemCard;
