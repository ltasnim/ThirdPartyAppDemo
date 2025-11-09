import { Button } from "@/components/ui/button";
import { VerificationBadge } from "@/components/VerificationBadge";
import { TrustScoreCard } from "@/components/TrustScoreCard";
import { FeatureCard } from "@/components/FeatureCard";
import { Shield, ShieldCheck, Users, AlertTriangle, Sparkles, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-verification.jpg";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="text-primary" size={28} />
            <span className="text-xl font-bold">SafeDate Verify</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate("/check")}>Check User</Button>
            <Button variant="ghost" onClick={() => navigate("/dashboard")}>Dashboard</Button>
            <Button variant="hero" onClick={() => navigate("/check")}>Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-5"></div>
        <div 
          className="absolute inset-0 opacity-10"
          style={{ 
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="container mx-auto px-4 py-24 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Sparkles size={16} />
              <span className="text-sm font-medium">Trusted by 50+ Dating Platforms</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Universal Dating App <span className="text-primary">Verification</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Cross-platform verification system that helps dating apps protect their communities. 
              Check user history, ban records, and build trust across the entire dating ecosystem.
            </p>
            <div className="flex items-center gap-4 justify-center">
              <Button variant="hero" size="lg" onClick={() => navigate("/check")}>
                <ShieldCheck size={20} />
                Start Verifying
              </Button>
              <Button variant="outline" size="lg" onClick={() => navigate("/dashboard")}>
                View Dashboard
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">See It In Action</h2>
              <p className="text-muted-foreground">Real-time verification checks across platforms</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-background p-6 rounded-lg border border-border/50">
                  <h3 className="font-semibold mb-4">Verification Status</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Sarah M.</span>
                      <VerificationBadge status="verified" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">John D.</span>
                      <VerificationBadge status="pending" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Alex P.</span>
                      <VerificationBadge status="flagged" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Mike R.</span>
                      <VerificationBadge status="banned" />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <TrustScoreCard 
                  score={92}
                  reportCount={0}
                  bannedApps={0}
                  verificationDate="2025-01-15"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why SafeDate Verify?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive verification system built for the dating app ecosystem
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <FeatureCard 
              icon={ShieldCheck}
              title="Cross-Platform Checks"
              description="Instantly verify users across multiple dating platforms. See their verification status, ban history, and trust scores in real-time."
            />
            <FeatureCard 
              icon={AlertTriangle}
              title="Report Tracking"
              description="Aggregate reports from multiple apps. Identify patterns of problematic behavior before they impact your community."
            />
            <FeatureCard 
              icon={Users}
              title="Shared Ban List"
              description="Users banned from one app are flagged across the network. Protect all communities simultaneously."
            />
            <FeatureCard 
              icon={Lock}
              title="Privacy First"
              description="End-to-end encryption and compliance with GDPR. User data is secure and only shared with authorized platforms."
            />
            <FeatureCard 
              icon={Sparkles}
              title="Easy Integration"
              description="Simple API integration with comprehensive documentation. Get up and running in under 30 minutes."
            />
            <FeatureCard 
              icon={Shield}
              title="Real-Time Updates"
              description="Instant notifications when a user's status changes. Keep your platform safe with up-to-the-minute information."
            />
          </div>
        </div>
      </section>

      {/* Integration CTA */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
        <div className="container mx-auto px-4 text-center relative">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Protect Your Community?
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Join 50+ dating platforms using SafeDate Verify to create safer dating experiences.
            </p>
            <div className="flex items-center gap-4 justify-center">
              <Button 
                variant="outline" 
                size="lg"
                className="bg-white hover:bg-white/90 text-primary border-white"
                onClick={() => navigate("/check")}
              >
                Try It Now
              </Button>
              <Button 
                variant="default" 
                size="lg"
                className="bg-white hover:bg-white/90 text-primary"
                onClick={() => navigate("/dashboard")}
              >
                View Dashboard
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="text-primary" size={24} />
              <span className="font-semibold">SafeDate Verify</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 SafeDate Verify. Protecting dating communities.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
