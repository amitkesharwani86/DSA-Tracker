import { useState, useEffect } from 'react';
import { progressAPI } from '../services/api.js';
import { useAuth } from '../contexts/AuthContext.jsx';

const Dashboard = () => {
  const [stats, setStats] = useState({});
  const [recentProgress, setRecentProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      if (!isAuthenticated) {
        setLoading(false);
        return;
      }
      try {
        const [statsRes, progressRes] = await Promise.all([
          progressAPI.getStats(),
          progressAPI.getMyProgress()
        ]);

        setStats(statsRes.data);
        setRecentProgress(progressRes.data.slice(0, 5));
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Welcome to DSA Tracker</h1>
          <p className="text-xl text-white/90 mb-8 max-w-md mx-auto">
            Log in to see your progress and start tracking your DSA journey
          </p>
          <a href="/login" className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all">
            Get Started →
          </a>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-white">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-4">
          Your Progress
        </h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-xl text-center">
          <div className="text-4xl font-bold text-indigo-600 mb-2">{stats.totalSolved || 0}</div>
          <div className="text-2xl font-bold text-gray-800">Problems Solved</div>
        </div>

        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-xl text-center">
          <div className="text-4xl font-bold text-green-600 mb-2">
            {stats.progressPercentage || 0}%
          </div>
          <div className="text-2xl font-bold text-gray-800">Overall Progress</div>
        </div>

        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-xl text-center">
          <div className="text-4xl font-bold text-purple-600 mb-2">
            {stats.topicStats?.length || 0}
          </div>
          <div className="text-2xl font-bold text-gray-800">Topics Covered</div>
        </div>
      </div>

      {/* Topic Progress */}
      {stats.topicStats && (
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Topic-wise Progress</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stats.topicStats.map(topic => (
              <div key={topic._id} className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-xl">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{topic._id}</h3>
                  <span className="text-2xl font-bold text-indigo-600">
                    {Math.round((topic.solved / topic.count) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div 
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 h-4 rounded-full transition-all"
                    style={{ width: `${(topic.solved / topic.count) * 100}%` }}
                  ></div>
                </div>
                <div className="text-sm text-gray-600 mt-2">
                  {topic.solved}/{topic.count} problems
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div>
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Recent Activity</h2>
        {recentProgress.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-white/70">No progress yet. Start solving problems!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentProgress.map((item, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    item.status === 'completed' ? 'bg-green-500' : 
                    item.status === 'revision' ? 'bg-yellow-500' : 'bg-gray-500'
                  }`}></div>
                  <div>
                    <h4 className="font-bold text-gray-900">{item.problem.title}</h4>
                    <p className="text-sm text-gray-600">{item.problem.topic} • {item.status.toUpperCase()}</p>
                  </div>
                </div>
                {item.notes && (
                  <p className="text-gray-700 mt-3 italic text-sm bg-gray-100 p-3 rounded-lg">
                    "{item.notes.substring(0, 100)}..."
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="text-center mt-16">
        <a 
          href="/problems"
          className="inline-block bg-white text-indigo-600 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all"
        >
          Continue Solving →
        </a>
      </div>
    </div>
  );
};

export default Dashboard;
