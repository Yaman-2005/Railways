import { useNavigate } from 'react-router-dom';

function DashboardOfficial({ user }) {
  const navigate = useNavigate();

  const cards = [
    {
      icon: '🚂',
      title: 'Manage Trains',
      description: 'Add new trains, update schedules, or remove existing train routes.',
      action: () => navigate('/manage-trains'),
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: '📊',
      title: 'Reports & Analytics',
      description: 'View detailed reports on reservations, occupancy, and revenue.',
      action: () => navigate('/reports'),
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back, {user?.username}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Manage trains and view system analytics</p>
          <div className="mt-4 inline-block bg-gradient-to-r from-primary-500 to-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-semibold">
            {user?.role === 'crm_official' ? '💼 CRM Official' : '🚂 Train Official'}
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {cards.map((card, idx) => (
            <div key={idx} className="card p-6 card-hover cursor-pointer group" onClick={card.action}>
              <div className={`bg-gradient-to-br ${card.color} w-16 h-16 rounded-xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{card.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{card.description}</p>
              <button className="btn-primary text-sm w-full">
                Get Started →
              </button>
            </div>
          ))}
        </div>

        {/* Role-specific info */}
        {user?.role === 'crm_official' && (
          <div className="card p-6 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border border-yellow-200 dark:border-yellow-700">
            <div className="flex gap-4">
              <span className="text-3xl">💼</span>
              <div>
                <h3 className="font-bold text-lg text-yellow-900 dark:text-yellow-300 mb-2">CRM Official Privileges</h3>
                <p className="text-yellow-800 dark:text-yellow-200">As a CRM Official, you have access to advanced revenue reports and system-wide analytics in addition to standard train management functions.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardOfficial;
