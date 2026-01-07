import { useState } from 'react';
import { X } from 'lucide-react';

const FeatureModal = ({ feature, isOpen, onClose }) => {
  if (!isOpen) return null;

  const featureDetails = {
    'Immutable Records': {
      title: 'Immutable Records',
      description: 'All transactions are permanently recorded on the blockchain, ensuring complete transparency and preventing any tampering.',
      details: [
        'Every transaction is cryptographically signed and stored on the blockchain',
        'Records cannot be altered or deleted once created',
        'Complete audit trail for all fund movements',
        'Transparent verification of all NGO activities',
        'Real-time access to historical data'
      ],
      benefits: [
        'Build donor confidence through permanent records',
        'Comply with regulatory requirements',
        'Prevent fraud and misuse of funds',
        'Enable independent audits',
        'Create accountability at every level'
      ],
      image: '🔐'
    },
    'Real-time Tracking': {
      title: 'Real-time Tracking',
      description: 'Monitor fund utilization in real-time with automated milestone tracking and instant verification updates.',
      details: [
        'Live dashboard showing fund status and milestones',
        'Instant notifications for fund movements',
        'Automated milestone verification',
        'Real-time progress updates for donors',
        'Transparent fund allocation tracking'
      ],
      benefits: [
        'Donors see exactly where their money goes',
        'NGOs can track progress efficiently',
        'Validators get instant verification requests',
        'Reduce delays in fund release',
        'Improve operational efficiency'
      ],
      image: '📊'
    },
    'Trust Score System': {
      title: 'Trust Score System',
      description: 'NGOs build trust scores based on verified milestones, helping donors make informed decisions.',
      details: [
        'Automated trust score calculation based on performance',
        'Milestone completion tracking and verification',
        'Donor feedback integration',
        'Transparent scoring methodology',
        'Historical performance metrics'
      ],
      benefits: [
        'Help donors identify reliable NGOs',
        'Incentivize NGOs to perform better',
        'Create competitive advantage for trustworthy organizations',
        'Reduce risk for donors',
        'Encourage transparency and accountability'
      ],
      image: '⭐'
    },
    'Secure & Decentralized': {
      title: 'Secure & Decentralized',
      description: 'Funds are locked in smart contracts until verified, ensuring complete security and accountability.',
      details: [
        'Smart contract-based fund management',
        'Multi-signature verification requirements',
        'Decentralized validator network',
        'No single point of failure',
        'Cryptographic security protocols'
      ],
      benefits: [
        'Eliminate intermediaries and reduce costs',
        'Ensure funds cannot be misused',
        'Distribute trust across multiple validators',
        'Reduce operational risks',
        'Enable peer-to-peer transactions'
      ],
      image: '🔒'
    },
    'Instant Verification': {
      title: 'Instant Verification',
      description: 'Automated verification process with instant fund release upon approval by validators.',
      details: [
        'Automated milestone verification system',
        'Smart contract-based approval workflow',
        'Instant fund release upon verification',
        'Reduced processing time',
        'Transparent verification criteria'
      ],
      benefits: [
        'Speed up fund disbursement',
        'Reduce administrative overhead',
        'Improve cash flow for NGOs',
        'Minimize delays in project execution',
        'Increase operational efficiency'
      ],
      image: '⚡'
    },
    'Analytics Dashboard': {
      title: 'Analytics Dashboard',
      description: 'Comprehensive analytics and insights into fund utilization, milestones, and NGO performance.',
      details: [
        'Detailed fund utilization reports',
        'Milestone completion analytics',
        'NGO performance metrics',
        'Donor contribution tracking',
        'Custom report generation'
      ],
      benefits: [
        'Make data-driven decisions',
        'Identify trends and patterns',
        'Optimize fund allocation',
        'Measure impact effectively',
        'Generate compliance reports'
      ],
      image: '📈'
    }
  };

  const details = featureDetails[feature?.title] || featureDetails['Immutable Records'];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 flex justify-between items-start">
          <div className="flex items-start space-x-4">
            <div className="text-5xl">{details.image}</div>
            <div>
              <h2 className="text-3xl font-bold mb-2">{details.title}</h2>
              <p className="text-white/90">{details.description}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          {/* Key Features */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Key Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {details.details.map((detail, index) => (
                <div key={index} className="flex items-start space-x-3 bg-gray-50 p-4 rounded-lg">
                  <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">{detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Benefits</h3>
            <div className="space-y-3">
              {details.benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3 border-l-4 border-purple-600 pl-4">
                  <div className="text-purple-600 text-xl mt-1">→</div>
                  <p className="text-gray-700">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl border-2 border-purple-200">
            <p className="text-gray-700 mb-4">
              Ready to experience {details.title.toLowerCase()} with SevaFi?
            </p>
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
              Get Started Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureModal;
