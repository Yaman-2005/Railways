import { useNavigate } from 'react-router-dom';

function DashboardPassenger({ user }) {
  const navigate = useNavigate();

  const cards = [
    {
      icon: '🔍',
      title: 'Find Trains',
      description: 'Search and view available train schedules for your journey.',
      action: () => navigate('/trains'),
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: '🎫',
      title: 'Make Reservation',
      description: 'Reserve tickets for your preferred train and date.',
      action: () => navigate('/make-reservation'),
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: '📋',
      title: 'My Reservations',
      description: 'View all your current reservations and booking details.',
      action: () => navigate('/reservations'),
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: '💰',
      title: 'Balance & Payments',
      description: 'Check your account balance and payment history.',
      action: () => navigate('/balance'),
      color: 'from-orange-500 to-yellow-500',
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
          <p className="text-gray-600 dark:text-gray-400">Manage your train reservations with ease</p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

        {/* Quick Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Account Balance</p>
                <p className="text-3xl font-bold text-primary-500">₹50,000</p>
              </div>
              <span className="text-4xl">💳</span>
            </div>
          </div>

          <div className="card p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Active Reservations</p>
                <p className="text-3xl font-bold text-purple-500">2</p>
              </div>
              <span className="text-4xl">📌</span>
            </div>
          </div>

          <div className="card p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Total Trips</p>
                <p className="text-3xl font-bold text-green-500">12</p>
              </div>
              <span className="text-4xl">🚂</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPassenger;
