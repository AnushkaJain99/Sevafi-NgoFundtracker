import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Eye, Lock, TrendingUp, Users, CheckCircle, Globe, Zap, Heart, BarChart3, Award } from 'lucide-react';
import { useWallet } from '../contexts/WalletContext';
import AnimatedSevaFi from '../components/AnimatedSevaFi';
import HeroVideoBackground from '../components/HeroVideoBackground';

const LandingPage = () => {
  const { account } = useWallet();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white">
        {/* Animated Video Background */}
        <HeroVideoBackground />

        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%),
                             radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
                             radial-gradient(circle at 40% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)`
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40 z-10">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
              <Globe className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium">SevaFi - Service Meets Blockchain</span>
            </div>

            {/* Main Heading */}
            <div className="mb-6">
              <AnimatedSevaFi />
            </div>
            <h2 className="text-2xl md:text-3xl font-light text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed tracking-wide">
              Service Meets Blockchain
            </h2>

            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              Transparent NGO fund tracking powered by blockchain technology.
              <br />
              Every transaction, every milestone, every verification—all on-chain and verifiable.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {account ? (
                <Link
                  to="/donor"
                  className="group bg-white text-indigo-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-white/20 hover:scale-105 flex items-center space-x-2"
                >
                  <span>Go to Dashboard</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              ) : (
                <Link
                  to="/connect"
                  className="group bg-white text-indigo-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-white/20 hover:scale-105 flex items-center space-x-2"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              )}
              <Link
                to="#features"
                className="px-8 py-4 rounded-xl font-semibold text-lg bg-white/10 backdrop-blur-sm border-2 border-white/30 hover:bg-white/20 transition-all duration-300"
              >
                Learn More
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">100%</div>
                <div className="text-sm text-gray-300">Transparent</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">24/7</div>
                <div className="text-sm text-gray-300">Tracking</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">∞</div>
                <div className="text-sm text-gray-300">Trust</div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose SevaFi?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built on blockchain technology for complete transparency and accountability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Immutable Records',
                description: 'All transactions are permanently recorded on the blockchain, ensuring complete transparency and preventing any tampering.',
                color: 'bg-blue-100 text-blue-600',
                slug: 'immutable-records'
              },
              {
                icon: Eye,
                title: 'Real-time Tracking',
                description: 'Monitor fund utilization in real-time with automated milestone tracking and instant verification updates.',
                color: 'bg-green-100 text-green-600',
                slug: 'real-time-tracking'
              },
              {
                icon: TrendingUp,
                title: 'Trust Score System',
                description: 'NGOs build trust scores based on verified milestones, helping donors make informed decisions.',
                color: 'bg-purple-100 text-purple-600',
                slug: 'trust-score'
              },
              {
                icon: Lock,
                title: 'Secure & Decentralized',
                description: 'Funds are locked in smart contracts until verified, ensuring complete security and accountability.',
                color: 'bg-red-100 text-red-600',
                slug: 'secure-decentralized'
              },
              {
                icon: Zap,
                title: 'Instant Verification',
                description: 'Automated verification process with instant fund release upon approval by validators.',
                color: 'bg-yellow-100 text-yellow-600',
                slug: 'instant-verification'
              },
              {
                icon: BarChart3,
                title: 'Analytics Dashboard',
                description: 'Comprehensive analytics and insights into fund utilization, milestones, and NGO performance.',
                color: 'bg-indigo-100 text-indigo-600',
                slug: 'analytics-dashboard'
              }
            ].map((feature, index) => (
              <Link
                key={index}
                to={`/feature/${feature.slug}`}
                className="group bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-indigo-300 hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{feature.description}</p>
                <div className="flex items-center space-x-2 text-indigo-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Simple, transparent, and secure fund tracking
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { 
                icon: Users, 
                title: 'Donor', 
                desc: 'Contribute funds securely',
                step: '01',
                gradient: 'from-blue-500 to-blue-600'
              },
              { 
                icon: Lock, 
                title: 'Smart Contract', 
                desc: 'Funds locked securely',
                step: '02',
                gradient: 'from-purple-500 to-purple-600'
              },
              { 
                icon: Eye, 
                title: 'NGO', 
                desc: 'Create milestones',
                step: '03',
                gradient: 'from-green-500 to-green-600'
              },
              { 
                icon: Shield, 
                title: 'Validator', 
                desc: 'Verify & release funds',
                step: '04',
                gradient: 'from-orange-500 to-orange-600'
              }
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className={`bg-gradient-to-br ${step.gradient} rounded-2xl p-8 text-white text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105`}>
                  <div className="absolute top-4 right-4 text-white/30 text-6xl font-bold">{step.step}</div>
                  <div className="relative z-10">
                    <step.icon className="w-12 h-12 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-white/90 text-sm">{step.desc}</p>
                  </div>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-1 bg-gradient-to-r from-gray-300 to-gray-400 transform -translate-y-1/2 z-0">
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-gray-400 rounded-full"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Complete Transparency
                <br />
                <span className="text-indigo-600">Every Step of the Way</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our blockchain-based platform ensures that every donation, every milestone, 
                and every verification is recorded permanently and transparently. Donors can 
                track their contributions in real-time, and NGOs can build trust through 
                verified milestones.
              </p>
              <div className="space-y-4">
                {[
                  'Real-time fund tracking',
                  'Automated milestone verification',
                  'IPFS-based expense proof storage',
                  'Trust score calculation',
                  'Blockchain transaction history'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-white/80">Total Donations</span>
                      <span className="text-2xl font-bold text-white">1,234 ETH</span>
                    </div>
                    <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full bg-white w-3/4"></div>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-white/20">
                      <span className="text-white/80">Funds Released</span>
                      <span className="text-xl font-semibold text-white">987 ETH</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/80">Active Milestones</span>
                      <span className="text-xl font-semibold text-white">42</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/80">Trust Score</span>
                      <div className="flex items-center space-x-2">
                        <Award className="w-5 h-5 text-yellow-300" />
                        <span className="text-xl font-semibold text-white">95/100</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 30% 50%, rgba(255,255,255,0.2) 0%, transparent 50%)`
          }}></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="w-16 h-16 mx-auto mb-6 text-yellow-300" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
            Join thousands of donors and NGOs using SevaFi to build trust through transparent blockchain technology.
            Start tracking your impact today.
          </p>
          {!account && (
            <Link
              to="/connect"
              className="inline-flex items-center space-x-2 bg-white text-indigo-900 px-10 py-5 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:scale-105"
            >
              <span>Connect Your Wallet</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
