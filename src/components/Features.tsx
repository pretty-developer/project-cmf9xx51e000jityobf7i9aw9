import { Card, CardContent } from '@/components/ui/card'
import { 
  Shield, 
  Zap, 
  Globe, 
  CreditCard, 
  ArrowLeftRight, 
  Lock,
  TrendingUp,
  Smartphone,
  Users
} from 'lucide-react'

const features = [
  {
    icon: Globe,
    title: 'All ERC-20 Tokens',
    description: 'Trade any ERC-20 token including ETH, USDT, USDC, LINK, and 500+ more popular cryptocurrencies.'
  },
  {
    icon: CreditCard,
    title: 'Multiple Payment Methods',
    description: 'Support for UPI, bank transfers, NEFT, RTGS, and all major Indian payment gateways for seamless transactions.'
  },
  {
    icon: Zap,
    title: 'Instant Settlement',
    description: 'Lightning-fast transactions with real-time settlement. Your INR is credited within minutes of trade completion.'
  },
  {
    icon: Shield,
    title: 'Bank-Grade Security',
    description: 'Multi-layer security with cold storage, 2FA, and advanced encryption to keep your assets completely safe.'
  },
  {
    icon: ArrowLeftRight,
    title: 'Best Exchange Rates',
    description: 'Competitive rates with real-time price feeds from multiple exchanges ensuring you get the best value.'
  },
  {
    icon: Lock,
    title: 'Non-Custodial Trading',
    description: 'Maintain full control of your private keys. We never hold your funds - trade directly from your wallet.'
  },
  {
    icon: TrendingUp,
    title: 'Advanced Analytics',
    description: 'Professional trading tools with charts, indicators, and portfolio tracking to make informed decisions.'
  },
  {
    icon: Smartphone,
    title: 'Mobile First Design',
    description: 'Optimized mobile experience allowing you to trade on-the-go with our responsive web platform.'
  },
  {
    icon: Users,
    title: '24/7 Customer Support',
    description: 'Round-the-clock support from our expert team in English and Hindi to assist with all your queries.'
  }
]

export default function Features() {
  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary mb-4">
            <Zap className="w-4 h-4 mr-2" />
            Platform Features
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Everything You Need for{' '}
            <span className="gradient-text">Crypto Trading</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our comprehensive platform provides all the tools and features you need 
            to trade cryptocurrencies safely and efficiently in the Indian market.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="crypto-card group hover:scale-105"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}