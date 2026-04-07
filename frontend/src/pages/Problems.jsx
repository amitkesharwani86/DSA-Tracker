import { useState, useEffect } from 'react';
import ProblemCard from '../components/ProblemCard.jsx';
import { problemsAPI, progressAPI } from '../services/api.js';
import { useAuth } from '../contexts/AuthContext.jsx';

const Problems = () => {
  const [problems, setProblems] = useState([]);
  const [progress, setProgress] = useState({});
  const [loading, setLoading] = useState(true);
  const [topicFilter, setTopicFilter] = useState('all');
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [problemsRes, progressRes] = await Promise.all([
          problemsAPI.getAll(),
          isAuthenticated ? progressAPI.getMyProgress() : Promise.resolve({ data: [] })
        ]);

        setProblems(problemsRes.data);

        // Map progress
        const progressMap = {};
        progressRes.data.forEach(p => {
          progressMap[p.problem._id] = p;
        });
        setProgress(progressMap);

      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAuthenticated]);

  const filteredProblems = problems.filter(problem => 
    topicFilter === 'all' || problem.topic === topicFilter
  );

  const topics = ['all', 'Array', 'String', 'Linked List', 'Tree', 'Graph', 'DP'];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-white">Loading problems...</div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-4">
          DSA Problem Sheet
        </h1>
        <p className="text-xl text-white/90 max-w-2xl mx-auto">
          Track your progress through Data Structures & Algorithms problems
        </p>
      </div>

      <div className="flex flex-wrap gap-4 justify-center mb-8">
        {topics.map(topic => (
          <button
            key={topic}
            onClick={() => setTopicFilter(topic)}
            className={`px-6 py-2 rounded-xl font-medium transition-all ${
              topicFilter === topic
                ? 'bg-white text-indigo-600 shadow-lg'
                : 'bg-white/50 text-white/90 hover:bg-white/70'
            }`}
          >
            {topic}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProblems.map(problem => (
          <ProblemCard 
            key={problem._id} 
            problem={problem} 
            currentProgress={progress[problem._id]}
          />
        ))}
      </div>
    </div>
  );
};

export default Problems;
