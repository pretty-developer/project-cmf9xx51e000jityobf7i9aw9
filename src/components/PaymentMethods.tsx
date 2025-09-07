import { Card, CardContent } from '@/components/ui/card'
import { 
  Smartphone, 
  Building2, 
  CreditCard, 
  Zap,
  CheckCircle,
  Clock,
  Shield
} from 'lucide-react'

const paymentMethods = [
  {
    icon: Smartphone,
    title: 'UPI Payments',
    description: 'Instant payments via UPI with support for all major UPI apps',
    features: ['Google Pay', 'PhonePe', 'Paytm', 'BHIM UPI'],
    processingTime: 'Instant',
    limits: '₹1 - ₹2,00,000',
    color: 'from-blue-500/20 to-blue-600/20'
  },
  {
    icon: Building2,
    title: 'Bank Transfer',
    description: 'Direct bank transfers via NEFT, RTGS, and IMPS',
    features: ['NEFT', 'RTGS', 'IMPS', 'All Indian Banks'],
    processingTime: '2-30 minutes',
    limits: '₹1,000 - ₹50,00,000',
    color: 'from-green-500/20 to-green-600/20'
  },
  {
    icon: CreditCard,
    title: 'Digital Wallets',
    description: 'Support for popular digital wallets and payment apps',
    features: ['PayPal', 'Amazon Pay', 'Mobikwik', 'Freecharge'],
    processingTime: 'Instant',
    limits: '₹100 - ₹1,00,000',
    color: 'from-purple-500/20 to-purple-600/20'
  }
]

const benefits = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Most payments processed within minutes'
  },
  {
    icon: Shield,
    title: 'Secure & Encrypted',
    description: 'Bank-grade security for all transactions'
  },
  {
    icon: CheckCircle,
    title: 'No Hidden Fees',
    description: 'Transparent pricing with no surprise charges'
  }
]

export default function PaymentMethods() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-accent/10 rounded-full text-sm font-medium text-accent mb-4">
            <CreditCard className="w-4 h-4 mr-2" />
            Payment Options
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Multiple{' '}
            <span className="gradient-text">Payment Methods</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose from a variety of payment methods to receive your INR. 
            We support all major Indian payment systems for your convenience.
          </p>
        </div>

        {/* Payment Methods Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {paymentMethods.map((method, index) => (
            <Card key={index} className="crypto-card group hover:scale-105">
              <CardContent className="p-6">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${method.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <method.icon className="w-7 h-7 text-primary" />
                </div>
                
                <h3 className="text-xl font-semibold mb-3">{method.title}</h3>
                <p className="text-muted-foreground mb-4">{method.description}</p>
                
                {/* Features */}
                <div className="space-y-2 mb-4">
                  {method.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 mr-2 text-secondary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
                
                {/* Details */}
                <div className="space-y-3 pt-4 border-t border-border">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-2" />
                      Processing
                    </div>
                    <span className="text-sm font-medium">{method.processingTime}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <CreditCard className="w-4 h-4 mr-2" />
                      Limits
                    </div>
                    <span className="text-sm font-medium">{method.limits}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits */}
        <div className="bg-card border border-border rounded-2xl p-8">
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}