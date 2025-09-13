import React, { useState, useEffect } from 'react';
import { User, Package, CreditCard, Bell, TrendingUp, Gift, Star, AlertCircle, CheckCircle, X, Menu } from 'lucide-react';

const UserPortal = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState({
    id: 1,
    name: 'John Doe',
    email: 'john.doe@email.com',
    currentPlan: 'Fibernet Premium',
    dataUsed: 285,
    dataQuota: 500,
    renewalDate: '2024-10-15',
    subscriptionStatus: 'active'
  });

  const [availablePlans, setAvailablePlans] = useState([
    {
      id: 1,
      name: 'Fibernet Basic',
      type: 'Fibernet',
      price: 999,
      dataQuota: 100,
      features: ['100 GB Data', '100 Mbps Speed', 'Basic Support'],
      popular: false
    },
    {
      id: 2,
      name: 'Fibernet Premium',
      type: 'Fibernet',
      price: 1999,
      dataQuota: 500,
      features: ['500 GB Data', '200 Mbps Speed', 'Priority Support', 'Free Router'],
      popular: true
    },
    {
      id: 3,
      name: 'Fibernet Ultra',
      type: 'Fibernet',
      price: 2999,
      dataQuota: 1000,
      features: ['1 TB Data', '500 Mbps Speed', '24/7 Support', 'Free Router', 'Static IP'],
      popular: false
    },
    {
      id: 4,
      name: 'Broadband Copper Basic',
      type: 'Broadband Copper',
      price: 699,
      dataQuota: 50,
      features: ['50 GB Data', '50 Mbps Speed', 'Basic Support'],
      popular: false
    }
  ]);

  const [recommendations, setRecommendations] = useState([]);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Upgrade Recommendation',
      message: 'Based on your usage, Fibernet Ultra might be perfect for you!',
      type: 'recommendation',
      date: '2024-09-12'
    },
    {
      id: 2,
      title: 'Renewal Reminder',
      message: 'Your subscription expires in 32 days. Renew now to avoid interruption.',
      type: 'reminder',
      date: '2024-09-10'
    }
  ]);

  const [offers, setOffers] = useState([
    {
      id: 1,
      title: '20% Off Premium Plans',
      description: 'Get 20% discount on your first 3 months of any premium plan',
      validUntil: '2024-10-31',
      code: 'PREMIUM20'
    },
    {
      id: 2,
      title: 'Free Router Upgrade',
      description: 'Get a free Wi-Fi 6 router with annual subscriptions',
      validUntil: '2024-12-31',
      code: 'ROUTER2024'
    }
  ]);

  const [showPlanModal, setShowPlanModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Generate AI-based recommendations
    const generateRecommendations = () => {
      const usagePercentage = (user.dataUsed / user.dataQuota) * 100;
      const currentPlan = availablePlans.find(p => p.name === user.currentPlan);
      let recs = [];

      if (usagePercentage > 80) {
        const higherPlans = availablePlans.filter(p => p.dataQuota > currentPlan?.dataQuota);
        if (higherPlans.length > 0) {
          recs.push({
            type: 'upgrade',
            plan: higherPlans[0],
            reason: 'You\'re using 85% of your data quota. Upgrading will give you more freedom.'
          });
        }
      } else if (usagePercentage < 40) {
        const lowerPlans = availablePlans.filter(p => p.dataQuota < currentPlan?.dataQuota && p.price < currentPlan?.price);
        if (lowerPlans.length > 0) {
          recs.push({
            type: 'downgrade',
            plan: lowerPlans[lowerPlans.length - 1],
            reason: 'You\'re only using 30% of your data. Save money with a smaller plan.'
          });
        }
      }

      setRecommendations(recs);
    };

    generateRecommendations();
  }, [user, availablePlans]);

  const handlePlanAction = (action, plan) => {
    setSelectedPlan({ ...plan, action });
    setShowPlanModal(true);
  };

  const confirmPlanAction = () => {
    if (selectedPlan) {
      setUser(prev => ({
        ...prev,
        currentPlan: selectedPlan.name,
        dataQuota: selectedPlan.dataQuota
      }));
      
      // Add success notification
      const newNotification = {
        id: Date.now(),
        title: `${selectedPlan.action} Successful`,
        message: `You have successfully ${selectedPlan.action.toLowerCase()}d to ${selectedPlan.name}`,
        type: 'success',
        date: new Date().toISOString().split('T')[0]
      };
      setNotifications(prev => [newNotification, ...prev]);
    }
    setShowPlanModal(false);
    setSelectedPlan(null);
  };

  const handleCancelSubscription = () => {
    setUser(prev => ({ ...prev, subscriptionStatus: 'cancelled' }));
    const newNotification = {
      id: Date.now(),
      title: 'Subscription Cancelled',
      message: 'Your subscription has been cancelled. You can reactivate anytime.',
      type: 'info',
      date: new Date().toISOString().split('T')[0]
    };
    setNotifications(prev => [newNotification, ...prev]);
    setShowCancelModal(false);
  };

  const handleRenewSubscription = () => {
    setUser(prev => ({ ...prev, subscriptionStatus: 'active' }));
    const newNotification = {
      id: Date.now(),
      title: 'Subscription Renewed',
      message: 'Your subscription has been successfully renewed.',
      type: 'success',
      date: new Date().toISOString().split('T')[0]
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const getUsageColor = () => {
    const percentage = (user.dataUsed / user.dataQuota) * 100;
    if (percentage < 50) return 'bg-green-500';
    if (percentage < 80) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const TabButton = ({ id, icon: Icon, label, isActive, onClick }) => (
    <button
      onClick={() => onClick(id)}
      className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-colors duration-200 w-full ${
        isActive 
          ? 'bg-gray-200 text-gray-800 border border-gray-300' 
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800 border border-transparent'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  const renderDashboard = () => (
    <div className="space-y-4">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white shadow-lg">
        <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h2>
        <p className="text-blue-100 text-lg">Manage your subscription and explore new plans</p>
      </div>

      {/* Current Plan Overview */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <Package className="mr-2 text-blue-600" size={24} />
            Current Plan
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Plan:</span>
              <span className="font-semibold">{user.currentPlan}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className={`font-semibold capitalize ${
                user.subscriptionStatus === 'active' ? 'text-green-600' : 'text-red-600'
              }`}>
                {user.subscriptionStatus}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Next Renewal:</span>
              <span className="font-semibold">{user.renewalDate}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <TrendingUp className="mr-2 text-green-600" size={24} />
            Data Usage
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Used: {user.dataUsed} GB</span>
              <span>Total: {user.dataQuota} GB</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="h-3 rounded-full transition-all duration-300 bg-yellow-500"
                style={{ width: `${Math.min((user.dataUsed / user.dataQuota) * 100, 100)}%` }}
              />
            </div>
            <p className="text-sm text-gray-600">
              {Math.round(((user.dataQuota - user.dataUsed) / user.dataQuota) * 100)}% remaining
            </p>
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      {recommendations.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <Star className="mr-2 text-yellow-500" />
            AI Recommendations
          </h3>
          <div className="space-y-4">
            {recommendations.map((rec, idx) => (
              <div key={idx} className="border border-yellow-200 rounded-lg p-4 bg-yellow-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800 capitalize">
                      Recommended: {rec.type} to {rec.plan.name}
                    </h4>
                    <p className="text-gray-600 mt-1">{rec.reason}</p>
                    <div className="mt-2 text-sm text-gray-700">
                      <span className="font-medium">₹{rec.plan.price}/month</span> • 
                      <span className="ml-1">{rec.plan.dataQuota} GB</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handlePlanAction(rec.type, rec.plan)}
                    className="ml-4 bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors"
                  >
                    {rec.type === 'upgrade' ? 'Upgrade' : 'Downgrade'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
        <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => setActiveTab('plans')}
            className="p-4 text-center border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Package className="mx-auto mb-2 text-blue-600" size={24} />
            <span className="text-sm font-medium">Browse Plans</span>
          </button>
          <button
            onClick={() => setActiveTab('subscription')}
            className="p-4 text-center border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <CreditCard className="mx-auto mb-2 text-green-600" size={24} />
            <span className="text-sm font-medium">My Subscription</span>
          </button>
          <button
            onClick={() => setActiveTab('offers')}
            className="p-4 text-center border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Gift className="mx-auto mb-2 text-purple-600" size={24} />
            <span className="text-sm font-medium">Offers</span>
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className="p-4 text-center border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Bell className="mx-auto mb-2 text-orange-600" size={24} />
            <span className="text-sm font-medium">Notifications</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderPlans = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Choose Your Plan</h2>
        <p className="text-gray-600">Select the perfect plan for your internet needs</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {availablePlans.map(plan => (
          <div key={plan.id} className={`bg-white rounded-xl p-6 shadow-lg border-2 transition-all duration-300 hover:shadow-xl ${
            plan.popular ? 'border-blue-500 ring-2 ring-blue-100' : 'border-gray-200 hover:border-blue-300'
          }`}>
            {plan.popular && (
              <div className="bg-blue-500 text-white text-sm font-bold py-1 px-3 rounded-full inline-block mb-4">
                Most Popular
              </div>
            )}
            
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{plan.name}</h3>
              <div className="text-3xl font-bold text-blue-600 mb-1">
                ₹{plan.price}
                <span className="text-base font-normal text-gray-600">/month</span>
              </div>
              <p className="text-gray-600">{plan.dataQuota} GB Data</p>
            </div>

            <ul className="space-y-3 mb-6">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-center text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="space-y-2">
              {user.currentPlan === plan.name ? (
                <button className="w-full bg-gray-100 text-gray-600 py-3 px-4 rounded-lg font-semibold cursor-not-allowed">
                  Current Plan
                </button>
              ) : (
                <>
                  <button
                    onClick={() => handlePlanAction('subscribe', plan)}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Subscribe Now
                  </button>
                  {availablePlans.find(p => p.name === user.currentPlan)?.price && (
                    <>
                      {plan.price > availablePlans.find(p => p.name === user.currentPlan).price && (
                        <button
                          onClick={() => handlePlanAction('upgrade', plan)}
                          className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors"
                        >
                          Upgrade
                        </button>
                      )}
                      {plan.price < availablePlans.find(p => p.name === user.currentPlan).price && (
                        <button
                          onClick={() => handlePlanAction('downgrade', plan)}
                          className="w-full bg-yellow-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-yellow-700 transition-colors"
                        >
                          Downgrade
                        </button>
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSubscription = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">My Subscription</h2>
      
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Subscription Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Plan Name:</span>
                <span className="font-semibold">{user.currentPlan}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Status:</span>
                <span className={`font-semibold capitalize ${
                  user.subscriptionStatus === 'active' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {user.subscriptionStatus}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Monthly Price:</span>
                <span className="font-semibold">
                  ₹{availablePlans.find(p => p.name === user.currentPlan)?.price || 0}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Data Quota:</span>
                <span className="font-semibold">{user.dataQuota} GB</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Next Renewal:</span>
                <span className="font-semibold">{user.renewalDate}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Usage Statistics</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Data Used This Month</span>
                  <span>{user.dataUsed} GB / {user.dataQuota} GB</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all duration-300 ${getUsageColor()}`}
                    style={{ width: `${Math.min((user.dataUsed / user.dataQuota) * 100, 100)}%` }}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {Math.round(((user.dataQuota - user.dataUsed) / user.dataQuota) * 100)}%
                  </div>
                  <div className="text-sm text-gray-600">Remaining</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-600">32</div>
                  <div className="text-sm text-gray-600">Days Left</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6 mt-6">
          <h3 className="text-lg font-semibold mb-4">Subscription Actions</h3>
          <div className="flex flex-wrap gap-4">
            {user.subscriptionStatus === 'active' ? (
              <>
                <button
                  onClick={() => setActiveTab('plans')}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Change Plan
                </button>
                <button
                  onClick={handleRenewSubscription}
                  className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Renew Now
                </button>
                <button
                  onClick={() => setShowCancelModal(true)}
                  className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Cancel Subscription
                </button>
              </>
            ) : (
              <button
                onClick={handleRenewSubscription}
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
              >
                Reactivate Subscription
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderOffers = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">Special Offers & Discounts</h2>
      
      <div className="grid md:grid-cols-2 gap-6">
        {offers.map(offer => (
          <div key={offer.id} className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <Gift className="w-8 h-8 text-purple-200" />
              <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm">
                Valid until {offer.validUntil}
              </span>
            </div>
            
            <h3 className="text-xl font-bold mb-2">{offer.title}</h3>
            <p className="text-purple-100 mb-4">{offer.description}</p>
            
            <div className="flex items-center justify-between">
              <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                <span className="text-sm">Code: </span>
                <span className="font-bold">{offer.code}</span>
              </div>
              <button className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Use Offer
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
        <h3 className="text-xl font-bold mb-4">How to Use Offers</h3>
        <div className="space-y-3 text-gray-600">
          <p>• Copy the offer code from above</p>
          <p>• Select a plan or proceed with subscription changes</p>
          <p>• Enter the code during checkout to apply the discount</p>
          <p>• Offers cannot be combined with other promotions</p>
        </div>
      </div>
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">Notifications</h2>
      
      <div className="space-y-4">
        {notifications.map(notification => (
          <div key={notification.id} className={`bg-white rounded-xl p-6 shadow-lg border-l-4 ${
            notification.type === 'success' ? 'border-green-500' :
            notification.type === 'recommendation' ? 'border-blue-500' :
            notification.type === 'reminder' ? 'border-yellow-500' : 'border-gray-500'
          }`}>
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                {notification.type === 'success' && <CheckCircle className="w-6 h-6 text-green-500 mt-0.5" />}
                {notification.type === 'recommendation' && <Star className="w-6 h-6 text-blue-500 mt-0.5" />}
                {notification.type === 'reminder' && <AlertCircle className="w-6 h-6 text-yellow-500 mt-0.5" />}
                {notification.type === 'info' && <Bell className="w-6 h-6 text-gray-500 mt-0.5" />}
                
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{notification.title}</h3>
                  <p className="text-gray-600 mt-1">{notification.message}</p>
                  <span className="text-sm text-gray-400 mt-2 block">{notification.date}</span>
                </div>
              </div>
              <button 
                onClick={() => setNotifications(prev => prev.filter(n => n.id !== notification.id))}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        ))}
        
        {notifications.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <Bell className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-medium mb-2">No notifications</h3>
            <p>You're all caught up! New notifications will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <Package size={24} />
              </div>
              <h1 className="text-2xl font-bold text-gray-800">Lumen Portal</h1>
            </div>
            
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-gray-600">
                <User size={20} />
                <span className="font-medium">{user.name}</span>
              </div>
              <button className="text-gray-600 hover:text-gray-800 font-medium">
                Logout
              </button>
            </div>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-600"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="lg:grid lg:grid-cols-4 lg:gap-6">
          {/* Sidebar */}
          <div className={`lg:col-span-1 ${mobileMenuOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <nav className="space-y-2">
                <TabButton 
                  id="dashboard" 
                  icon={TrendingUp} 
                  label="Dashboard" 
                  isActive={activeTab === 'dashboard'}
                  onClick={setActiveTab}
                />
                <TabButton 
                  id="plans" 
                  icon={Package} 
                  label="Browse Plans" 
                  isActive={activeTab === 'plans'}
                  onClick={setActiveTab}
                />
                <TabButton 
                  id="subscription" 
                  icon={CreditCard} 
                  label="My Subscription" 
                  isActive={activeTab === 'subscription'}
                  onClick={setActiveTab}
                />
                <TabButton 
                  id="offers" 
                  icon={Gift} 
                  label="Offers" 
                  isActive={activeTab === 'offers'}
                  onClick={setActiveTab}
                />
                <TabButton 
                  id="notifications" 
                  icon={Bell} 
                  label="Notifications" 
                  isActive={activeTab === 'notifications'}
                  onClick={setActiveTab}
                />
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 mt-6 lg:mt-0">
            {activeTab === 'dashboard' && renderDashboard()}
            {activeTab === 'plans' && renderPlans()}
            {activeTab === 'subscription' && renderSubscription()}
            {activeTab === 'offers' && renderOffers()}
            {activeTab === 'notifications' && renderNotifications()}
          </div>
        </div>
      </div>

      {/* Plan Action Modal */}
      {showPlanModal && selectedPlan && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4 capitalize">
              Confirm {selectedPlan.action}
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to {selectedPlan.action.toLowerCase()} to {selectedPlan.name}?
            </p>
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <h4 className="font-semibold">{selectedPlan.name}</h4>
              <p className="text-sm text-gray-600">₹{selectedPlan.price}/month • {selectedPlan.dataQuota} GB</p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowPlanModal(false)}
                className="flex-1 bg-gray-200 text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmPlanAction}
                className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Subscription Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold mb-4 text-red-600">Cancel Subscription</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to cancel your subscription? You can reactivate it anytime.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 bg-gray-200 text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Keep Subscription
              </button>
              <button
                onClick={handleCancelSubscription}
                className="flex-1 bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 transition-colors"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserPortal;