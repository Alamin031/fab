import Image from 'next/image';
import { Star, Users, Award, Heart } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function AboutPage() {
  const stats = [
    { icon: Users, label: 'Happy Customers', value: '10,000+' },
    { icon: Award, label: 'Years Experience', value: '15+' },
    { icon: Star, label: 'Products Sold', value: '100K+' },
    { icon: Heart, label: 'Customer Rating', value: '4.9/5' },
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: '/team/sarah.jpg',
      bio: 'Passionate about sustainable fashion and ethical business practices.',
    },
    {
      name: 'Marcus Chen',
      role: 'Head of Design',
      image: '/team/marcus.jpg',
      bio: 'Creates innovative designs that blend comfort with contemporary style.',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Sustainability Director',
      image: '/team/emily.jpg',
      bio: 'Ensures all our products meet the highest environmental standards.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-neutral-50 to-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground">
              About <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Fabrilife</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're on a mission to create sustainable, high-quality fashion that doesn't compromise on style or comfort.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24 bg-neutral-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2009, Fabrilife began as a small startup with a big dream: to revolutionize the fashion industry by creating clothing that's both stylish and sustainable.
                </p>
                <p>
                  Our journey started when our founder, Sarah Johnson, couldn't find high-quality, ethically-made clothing that matched her personal style. Frustrated by the fast fashion industry's impact on the environment and workers, she decided to create a brand that would do things differently.
                </p>
                <p>
                  Today, we're proud to be a certified B-Corp, working with ethical manufacturers and using sustainable materials to create clothing that looks good, feels good, and does good for the planet.
                </p>
              </div>
              <Button>Learn More About Our Mission</Button>
            </div>
            <div className="relative aspect-square bg-neutral-200 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <span className="text-6xl">🌿</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything we do is guided by our core values that shape our products, processes, and partnerships.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground">Sustainability</h3>
              <p className="text-muted-foreground">
                We use eco-friendly materials and processes to minimize our environmental impact.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground">Quality</h3>
              <p className="text-muted-foreground">
                Every piece is crafted with attention to detail and built to last for years to come.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground">Ethics</h3>
              <p className="text-muted-foreground">
                We ensure fair wages and safe working conditions throughout our supply chain.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-neutral-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The passionate people behind Fabrilife who make our mission possible.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-soft">
                <div className="w-24 h-24 mx-auto mb-4 bg-neutral-200 rounded-full overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Ready to Join Our Journey?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our collection of sustainable, stylish clothing and become part of the movement towards better fashion.
            </p>
            <Button size="lg">Shop Our Collection</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
