import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Wallet, 
  Search, 
  ArrowLeftRight, 
  CreditCard,
  ArrowRight,
  CheckCircle
} from 'lucide-react'

const steps = [
  {
    icon: Wallet,
    number: '01',
    title: 'Connect Your Wallet',
    description: 'Connect your MetaMask, WalletConnect, or any ERC-20 compatible wallet to our secure platform.',
    details: ['MetaMask Support', 'WalletConnect Integration', 'Hardware Wallet Compatible']
  },
  {
    icon: Search,
    number: '02',
    title: 'Select Token & Amount',
    description: 'Choose from 500+ supported ERC-20 tokens and enter the amount you want to convert to INR.',
    details: ['Real-time Price Feeds', '500+ Token Support', 'Live Market Rates']
  },
  {
    icon: ArrowLeftRight,
    number: '03',
    title: 'Confirm Trade Details',
    description: 'Review the exchange rate, fees, and estimated INR amount before confirming your transaction.',
    details: ['Transparent Pricing', 'No Hidden Fees', 'Rate Lock Feature']
  },
  {
    icon: CreditCard,
    number: '04',
    title: 'Receive INR Instantly',
    description: 'Get INR directly in your bank account via UPI, NEFT, or RTGS within minutes of confirmation.',
    details: ['UPI Support', 'Bank Transfer', 'Instant Settlement']
  }
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-secondary/10 rounded-full text-sm font-medium text-secondary mb-4">
            <CheckCircle className="w-4 h-4 mr-2" />
            Simple Process
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            How It{' '}
            <span className="gradient-text">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Convert your ERC-20 tokens to Indian Rupees in just 4 simple steps. 
            Our streamlined process makes crypto trading accessible to everyone.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-8 mb-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="crypto-card group hover:scale-105 h-full">
                <CardContent className="p-6 text-center">
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                      <step.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      {step.number}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{step.description}</p>
                  
                  <div className="space-y-2">
                    {step.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-center justify-center text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 mr-2 text-secondary" />
                        {detail}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              {/* Connector Arrow */}
              {index < steps.length - 1 && (
                <div className="hidden xl:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-6 h-6 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            className="hero-gradient text-white hover:opacity-90 glow-effect group"
          >
            Start Your First Trade
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  )
}