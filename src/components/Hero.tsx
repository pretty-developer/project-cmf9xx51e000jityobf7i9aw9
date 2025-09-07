import { Button } from '@/components/ui/button'
import { ArrowRight, Shield, Zap, Globe, TrendingUp } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative pt-24 pb-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary">
                <Zap className="w-4 h-4 mr-2" />
                Decentralized Trading Platform
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Trade Any{' '}
                <span className="gradient-text">ERC-20 Token</span>{' '}
                to INR Instantly
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed">
                Experience seamless cryptocurrency trading with support for all ERC-20 tokens. 
                Convert your crypto to Indian Rupees with UPI, bank transfers, and more payment methods.
              </p>
            </div>

            {/* Features Pills */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center px-4 py-2 bg-card border border-border rounded-full">
                <Shield className="w-4 h-4 mr-2 text-secondary" />
                <span className="text-sm font-medium">100% Secure</span>
              </div>
              <div className="flex items-center px-4 py-2 bg-card border border-border rounded-full">
                <Globe className="w-4 h-4 mr-2 text-primary" />
                <span className="text-sm font-medium">All ERC-20 Tokens</span>
              </div>
              <div className="flex items-center px-4 py-2 bg-card border border-border rounded-full">
                <TrendingUp className="w-4 h-4 mr-2 text-accent" />
                <span className="text-sm font-medium">Real-time Rates</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="hero-gradient text-white hover:opacity-90 glow-effect group"
              >
                Start Trading Now
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Supported Tokens</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-secondary">₹10M+</div>
                <div className="text-sm text-muted-foreground">Trading Volume</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-accent">50K+</div>
                <div className="text-sm text-muted-foreground">Happy Users</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1634097537825-b446635b2f7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODgxNDV8MHwxfHNlYXJjaHwxfHxjcnlwdG9jdXJyZW5jeSUyMHRyYWRpbmclMjBwbGF0Zm9ybSUyMG1vZGVybnxlbnwwfHx8fDE3NTcyNjQ2MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Cryptocurrency Trading Platform"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-2xl" />
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -top-4 -left-4 p-4 bg-card border border-border rounded-xl shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-sm font-medium">ETH/INR</div>
                  <div className="text-xs text-muted-foreground">₹2,45,000</div>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -right-4 p-4 bg-card border border-border rounded-xl shadow-lg">
              <div className="text-sm font-medium text-secondary">+12.5%</div>
              <div className="text-xs text-muted-foreground">24h Change</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}