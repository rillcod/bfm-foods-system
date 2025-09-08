import React, { useState } from 'react';
import { 
  DollarSign, 
  Users, 
  TrendingUp, 
  Copy, 
  Eye, 
  CheckCircle,
  Star,
  Gift
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

const AffiliateProgram = () => {
  const { user, login, logout, isLoggedIn } = useAuth();
  const { affiliateData, products } = useData();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'links' | 'earnings' | 'signup'>('signup');
  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  const [isLoginMode, setIsLoginMode] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd make an API call here
    login({
      id: Date.now().toString(),
      name: signupData.name,
      email: signupData.email,
      phone: signupData.phone,
      joinDate: new Date().toISOString(),
      isActive: true
    });
    setActiveTab('dashboard');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd validate credentials
    login({
      id: '1',
      name: 'Demo Affiliate',
      email: loginData.email,
      phone: '08012345678',
      joinDate: '2024-01-01',
      isActive: true
    });
    setActiveTab('dashboard');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Link copied to clipboard!');
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">A</span>
                </div>
                <div className="ml-3">
                  <h1 className="text-xl font-bold text-gray-900">BFM Affiliate Program</h1>
                  <p className="text-xs text-gray-600">Earn with Every Referral</p>
                </div>
              </div>
              <a 
                href="https://bfmfoods.com" 
                className="text-green-600 hover:text-green-700 font-medium"
              >
                ← Back to BFM Foods
              </a>
            </div>
          </div>
        </header>

        <div className="flex items-center justify-center py-20">
          <div className="max-w-md w-full mx-4">
            {/* Hero Section */}
            {!isLoginMode && (
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Join BFM Affiliate Program
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Earn up to 15% commission on every successful referral!
                </p>
                
                {/* Enhanced Benefits */}
                <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-6 shadow-lg mb-8 border border-green-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">🎯 Why Join Our Program?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center bg-white p-3 rounded-lg shadow-sm">
                      <div className="bg-green-100 p-2 rounded-full mr-3">
                        <Star className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Up to 15% Commission</div>
                        <div className="text-sm text-gray-600">Earn more with every sale</div>
                      </div>
                    </div>
                    <div className="flex items-center bg-white p-3 rounded-lg shadow-sm">
                      <div className="bg-purple-100 p-2 rounded-full mr-3">
                        <Gift className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Monthly Bonuses</div>
                        <div className="text-sm text-gray-600">Extra rewards for top performers</div>
                      </div>
                    </div>
                    <div className="flex items-center bg-white p-3 rounded-lg shadow-sm">
                      <div className="bg-blue-100 p-2 rounded-full mr-3">
                        <TrendingUp className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Real-time Tracking</div>
                        <div className="text-sm text-gray-600">Monitor your progress live</div>
                      </div>
                    </div>
                    <div className="flex items-center bg-white p-3 rounded-lg shadow-sm">
                      <div className="bg-orange-100 p-2 rounded-full mr-3">
                        <CheckCircle className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Weekly Payouts</div>
                        <div className="text-sm text-gray-600">Get paid every week</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 text-center">
                    <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-4 rounded-lg">
                      <div className="text-2xl font-bold">₦125,000+</div>
                      <div className="text-sm opacity-90">Average monthly earnings for active affiliates</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Auth Form */}
            <div className="bg-white rounded-lg shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                {isLoginMode ? 'Login to Your Account' : 'Create Your Account'}
              </h3>

              <form onSubmit={isLoginMode ? handleLogin : handleSignup} className="space-y-4">
                {!isLoginMode && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={signupData.name}
                        onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={signupData.phone}
                        onChange={(e) => setSignupData({ ...signupData, phone: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="08012345678"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={isLoginMode ? loginData.email : signupData.email}
                    onChange={(e) => {
                      if (isLoginMode) {
                        setLoginData({ ...loginData, email: e.target.value });
                      } else {
                        setSignupData({ ...signupData, email: e.target.value });
                      }
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={isLoginMode ? loginData.password : signupData.password}
                    onChange={(e) => {
                      if (isLoginMode) {
                        setLoginData({ ...loginData, password: e.target.value });
                      } else {
                        setSignupData({ ...signupData, password: e.target.value });
                      }
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Enter your password"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                >
                  {isLoginMode ? 'Login' : 'Join Affiliate Program'}
                </button>
              </form>

              <div className="mt-6 text-center">
                <button
                  onClick={() => setIsLoginMode(!isLoginMode)}
                  className="text-green-600 hover:text-green-700 font-medium"
                >
                  {isLoginMode 
                    ? "Don't have an account? Sign up" 
                    : "Already have an account? Login"
                  }
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <div className="ml-3">
                <h1 className="text-xl font-bold text-gray-900">BFM Affiliate Dashboard</h1>
                <p className="text-xs text-gray-600">Welcome back, {user?.name}!</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <a 
                href="https://bfmfoods.com" 
                className="text-green-600 hover:text-green-700 font-medium"
              >
                BFM Foods
              </a>
              <button
                onClick={logout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
              { id: 'links', label: 'Referral Links', icon: Copy },
              { id: 'earnings', label: 'Earnings', icon: DollarSign }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as any)}
                className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === id
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Enhanced Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl shadow-lg p-6 border border-green-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-700">Total Earnings</p>
                    <p className="text-3xl font-bold text-green-800">₦{affiliateData.totalEarnings.toLocaleString()}</p>
                    <p className="text-xs text-green-600 mt-1">+12% from last month</p>
                  </div>
                  <div className="bg-green-500 p-3 rounded-full">
                    <DollarSign className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-lg p-6 border border-blue-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-700">Total Referrals</p>
                    <p className="text-3xl font-bold text-blue-800">{affiliateData.totalReferrals}</p>
                    <p className="text-xs text-blue-600 mt-1">+5 this week</p>
                  </div>
                  <div className="bg-blue-500 p-3 rounded-full">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl shadow-lg p-6 border border-orange-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-orange-700">Conversion Rate</p>
                    <p className="text-3xl font-bold text-orange-800">{affiliateData.conversionRate}%</p>
                    <p className="text-xs text-orange-600 mt-1">Above average</p>
                  </div>
                  <div className="bg-orange-500 p-3 rounded-full">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl shadow-lg p-6 border border-purple-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-purple-700">This Month</p>
                    <p className="text-3xl font-bold text-purple-800">₦{affiliateData.monthlyEarnings.toLocaleString()}</p>
                    <p className="text-xs text-purple-600 mt-1">On track for bonus</p>
                  </div>
                  <div className="bg-purple-500 p-3 rounded-full">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {affiliateData.recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                          <p className="text-xs text-gray-500">{activity.date}</p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-green-600">
                        +₦{activity.amount.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'links' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">Your Referral Links</h3>
                <p className="text-sm text-gray-600">Share these links to earn commissions</p>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {products.slice(0, 5).map((product) => {
                    const referralLink = `https://bfmfoods.com/product/${product.id}?ref=${user?.id}`;
                    return (
                      <div key={product.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="text-2xl mr-3">{product.image}</div>
                            <div>
                              <h4 className="font-medium text-gray-900">{product.name}</h4>
                              <p className="text-sm text-gray-600">Commission: 15%</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => copyToClipboard(referralLink)}
                              className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600 transition-colors flex items-center"
                            >
                              <Copy className="h-4 w-4 mr-1" />
                              Copy Link
                            </button>
                          </div>
                        </div>
                        <div className="mt-3 p-2 bg-gray-50 rounded text-sm text-gray-600 font-mono">
                          {referralLink}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'earnings' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">Earnings History</h3>
              </div>
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Product
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Commission
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {affiliateData.earningsHistory.map((earning) => (
                        <tr key={earning.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {earning.date}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {earning.productName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                            ₦{earning.commission.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              earning.status === 'paid' 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {earning.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AffiliateProgram;