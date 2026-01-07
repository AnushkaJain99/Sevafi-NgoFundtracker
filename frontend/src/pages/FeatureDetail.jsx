import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, Eye, Lock, TrendingUp, Zap, BarChart3, CheckCircle, ArrowRight } from 'lucide-react';

const FeatureDetail = () => {
  const { featureName } = useParams();
  const navigate = useNavigate();

  const features = {
    'immutable-records': {
      title: 'Immutable Records',
      icon: Shield,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      description: 'All transactions are permanently recorded on the blockchain, ensuring complete transparency and preventing any tampering.',
      fullDescription: 'SevaFi leverages blockchain technology to create immutable records of every transaction, milestone, and verification. Once data is recorded on the blockchain, it cannot be altered, deleted, or tampered with, ensuring complete transparency and accountability.',
      keyFeatures: [
        {
          title: 'Cryptographic Signing',
          description: 'Every transaction is cryptographically signed and stored on the blockchain'
        },
        {
          title: 'Permanent Records',
          description: 'Records cannot be altered or deleted once created'
        },
        {
          title: 'Complete Audit Trail',
          description: 'Full audit trail for all fund movements and transactions'
        },
        {
          title: 'Transparent Verification',
          description: 'Transparent verification of all NGO activities and milestones'
        },
        {
          title: 'Historical Access',
          description: 'Real-time access to historical data and transaction records'
        },
        {
          title: 'Regulatory Compliance',
          description: 'Meet regulatory requirements with permanent, verifiable records'
        }
      ],
      benefits: [
        'Build donor confidence through permanent records',
        'Comply with regulatory requirements and audits',
        'Prevent fraud and misuse of funds',
        'Enable independent third-party audits',
        'Create accountability at every level',
        'Reduce disputes and conflicts'
      ],
      useCases: [
        'NGOs can prove fund utilization to donors',
        'Regulators can audit transactions instantly',
        'Donors can verify their contributions',
        'Validators can confirm milestone completion',
        'Auditors can access complete transaction history'
      ]
    },
    'real-time-tracking': {
      title: 'Real-time Tracking',
      icon: Eye,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      description: 'Monitor fund utilization in real-time with automated milestone tracking and instant verification updates.',
      fullDescription: 'SevaFi provides real-time dashboards and notifications for all fund movements, milestone completions, and verification updates. Donors, NGOs, and validators can track progress instantly without delays.',
      keyFeatures: [
        {
          title: 'Live Dashboard',
          description: 'Live dashboard showing fund status and milestone progress'
        },
        {
          title: 'Instant Notifications',
          description: 'Instant notifications for fund movements and status changes'
        },
        {
          title: 'Automated Tracking',
          description: 'Automated milestone verification and tracking'
        },
        {
          title: 'Progress Updates',
          description: 'Real-time progress updates for all stakeholders'
        },
        {
          title: 'Fund Allocation',
          description: 'Transparent fund allocation tracking and reporting'
        },
        {
          title: 'Status Alerts',
          description: 'Customizable alerts for important events and milestones'
        }
      ],
      benefits: [
        'Donors see exactly where their money goes',
        'NGOs can track progress efficiently',
        'Validators get instant verification requests',
        'Reduce delays in fund release',
        'Improve operational efficiency',
        'Enable quick decision-making'
      ],
      useCases: [
        'Donors monitor their contributions in real-time',
        'NGOs track milestone completion progress',
        'Validators receive instant verification notifications',
        'Project managers monitor fund utilization',
        'Stakeholders get instant status updates'
      ]
    },
    'trust-score': {
      title: 'Trust Score System',
      icon: TrendingUp,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      description: 'NGOs build trust scores based on verified milestones, helping donors make informed decisions.',
      fullDescription: 'SevaFi calculates trust scores for NGOs based on their performance, milestone completion rates, and donor feedback. This helps donors identify reliable organizations and incentivizes NGOs to maintain high standards.',
      keyFeatures: [
        {
          title: 'Automated Calculation',
          description: 'Automated trust score calculation based on performance metrics'
        },
        {
          title: 'Milestone Tracking',
          description: 'Milestone completion tracking and verification'
        },
        {
          title: 'Donor Feedback',
          description: 'Donor feedback integration into trust score'
        },
        {
          title: 'Transparent Methodology',
          description: 'Transparent scoring methodology visible to all'
        },
        {
          title: 'Historical Metrics',
          description: 'Historical performance metrics and trends'
        },
        {
          title: 'Reputation System',
          description: 'Build reputation through consistent performance'
        }
      ],
      benefits: [
        'Help donors identify reliable NGOs',
        'Incentivize NGOs to perform better',
        'Create competitive advantage for trustworthy organizations',
        'Reduce risk for donors',
        'Encourage transparency and accountability',
        'Build long-term relationships'
      ],
      useCases: [
        'Donors compare NGOs by trust score',
        'NGOs improve performance to increase score',
        'New NGOs build credibility through performance',
        'Donors allocate funds to high-scoring NGOs',
        'Validators prioritize high-trust organizations'
      ]
    },
    'secure-decentralized': {
      title: 'Secure & Decentralized',
      icon: Lock,
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      description: 'Funds are locked in smart contracts until verified, ensuring complete security and accountability.',
      fullDescription: 'SevaFi uses smart contracts and decentralized validators to ensure funds are secure and cannot be misused. No single entity controls the funds, eliminating single points of failure.',
      keyFeatures: [
        {
          title: 'Smart Contracts',
          description: 'Smart contract-based fund management and release'
        },
        {
          title: 'Multi-signature',
          description: 'Multi-signature verification requirements for fund release'
        },
        {
          title: 'Validator Network',
          description: 'Decentralized validator network for verification'
        },
        {
          title: 'No Single Point',
          description: 'No single point of failure in the system'
        },
        {
          title: 'Cryptographic Security',
          description: 'Cryptographic security protocols for all transactions'
        },
        {
          title: 'Distributed Control',
          description: 'Distributed control across multiple validators'
        }
      ],
      benefits: [
        'Eliminate intermediaries and reduce costs',
        'Ensure funds cannot be misused',
        'Distribute trust across multiple validators',
        'Reduce operational risks',
        'Enable peer-to-peer transactions',
        'Increase system resilience'
      ],
      useCases: [
        'Funds locked until milestones are verified',
        'Multiple validators approve fund release',
        'Smart contracts execute automatically',
        'No intermediaries needed',
        'Transparent fund management'
      ]
    },
    'instant-verification': {
      title: 'Instant Verification',
      icon: Zap,
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-50',
      description: 'Automated verification process with instant fund release upon approval by validators.',
      fullDescription: 'SevaFi automates the verification process using smart contracts and validators. Once milestones are verified, funds are released instantly without manual processing delays.',
      keyFeatures: [
        {
          title: 'Automated Verification',
          description: 'Automated milestone verification system'
        },
        {
          title: 'Smart Workflows',
          description: 'Smart contract-based approval workflow'
        },
        {
          title: 'Instant Release',
          description: 'Instant fund release upon verification'
        },
        {
          title: 'Reduced Processing',
          description: 'Reduced processing time from days to minutes'
        },
        {
          title: 'Transparent Criteria',
          description: 'Transparent verification criteria for all'
        },
        {
          title: 'Automated Execution',
          description: 'Automated execution of fund transfers'
        }
      ],
      benefits: [
        'Speed up fund disbursement',
        'Reduce administrative overhead',
        'Improve cash flow for NGOs',
        'Minimize delays in project execution',
        'Increase operational efficiency',
        'Enable faster project completion'
      ],
      useCases: [
        'NGOs submit milestone proof',
        'Validators verify instantly',
        'Funds released automatically',
        'No manual processing needed',
        'Projects progress faster'
      ]
    },
    'analytics-dashboard': {
      title: 'Analytics Dashboard',
      icon: BarChart3,
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-50',
      description: 'Comprehensive analytics and insights into fund utilization, milestones, and NGO performance.',
      fullDescription: 'SevaFi provides comprehensive analytics dashboards with detailed insights into fund utilization, milestone completion, NGO performance, and donor contributions.',
      keyFeatures: [
        {
          title: 'Fund Reports',
          description: 'Detailed fund utilization reports and analytics'
        },
        {
          title: 'Milestone Analytics',
          description: 'Milestone completion analytics and trends'
        },
        {
          title: 'Performance Metrics',
          description: 'NGO performance metrics and KPIs'
        },
        {
          title: 'Donor Tracking',
          description: 'Donor contribution tracking and impact'
        },
        {
          title: 'Custom Reports',
          description: 'Custom report generation and export'
        },
        {
          title: 'Data Visualization',
          description: 'Advanced data visualization and charts'
        }
      ],
      benefits: [
        'Make data-driven decisions',
        'Identify trends and patterns',
        'Optimize fund allocation',
        'Measure impact effectively',
        'Generate compliance reports',
        'Track ROI and outcomes'
      ],
      useCases: [
        'Donors analyze fund impact',
        'NGOs optimize fund utilization',
        'Validators monitor performance',
        'Regulators generate compliance reports',
        'Stakeholders track outcomes'
      ]
    }
  };

  const feature = features[featureName];

  if (!feature) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">Feature Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center space-x-2 mx-auto text-sm md:text-base"
          >
            <ArrowLeft className="w-4 md:w-5 h-4 md:h-5" />
            <span>Back to Home</span>
          </button>
        </div>
      </div>
    );
  }

  const Icon = feature.icon;

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-700 font-semibold transition-colors text-sm md:text-base"
          >
            <ArrowLeft className="w-4 md:w-5 h-4 md:h-5" />
            <span>Back to Features</span>
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className={`bg-gradient-to-br ${feature.color} text-white py-12 md:py-20`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Icon className="w-8 md:w-12 h-8 md:h-12" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4">{feature.title}</h1>
              <p className="text-base sm:text-lg md:text-xl text-white/90">{feature.fullDescription}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-8 md:mb-12">Key Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {feature.keyFeatures.map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-4 md:p-6 hover:shadow-lg transition-shadow duration-300">
                <div className={`w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-3 md:mb-4`}>
                  <CheckCircle className="w-5 md:w-6 h-5 md:h-6 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm md:text-base text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className={`py-12 md:py-20 ${feature.bgColor}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-8 md:mb-12">Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {feature.benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-3 md:space-x-4 bg-white p-4 md:p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className={`w-7 h-7 md:w-8 md:h-8 bg-gradient-to-br ${feature.color} rounded-full flex items-center justify-center flex-shrink-0 mt-1`}>
                  <ArrowRight className="w-4 md:w-5 h-4 md:h-5 text-white" />
                </div>
                <p className="text-sm md:text-base lg:text-lg text-gray-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-8 md:mb-12">Real-World Use Cases</h2>
          <div className="space-y-3 md:space-y-4">
            {feature.useCases.map((useCase, index) => (
              <div key={index} className="flex items-start space-x-3 md:space-x-4 p-4 md:p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300">
                <div className={`w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5`}>
                  <span className="text-white font-bold text-sm md:text-base">{index + 1}</span>
                </div>
                <p className="text-sm md:text-base lg:text-lg text-gray-700">{useCase}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`bg-gradient-to-br ${feature.color} text-white py-12 md:py-20`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">{`Ready to Experience ${feature.title}?`}</h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 mb-8 md:mb-10 max-w-2xl mx-auto">
            Join SevaFi today and leverage {feature.title.toLowerCase()} for transparent and trustworthy NGO fund tracking.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <button className="bg-white text-gray-900 px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold text-sm md:text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105">
              Get Started Now
            </button>
            <button
              onClick={() => navigate('/')}
              className="border-2 border-white text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold text-sm md:text-lg hover:bg-white/10 transition-all duration-300"
            >
              Learn More Features
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FeatureDetail;
