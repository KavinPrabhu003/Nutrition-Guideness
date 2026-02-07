import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Heart, 
  Leaf, 
  Users, 
  Award, 
  Target, 
  Sparkles,
  ChevronRight
} from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Health First",
    description: "We believe everyone deserves access to personalized nutrition guidance that puts their wellbeing first.",
  },
  {
    icon: Target,
    title: "Science-Backed",
    description: "Our recommendations are grounded in the latest nutritional science and research.",
  },
  {
    icon: Users,
    title: "Community",
    description: "We foster a supportive community where members motivate and inspire each other.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description: "We continuously improve our AI to provide the most personalized experience possible.",
  },
];

const team = [
  { name: "Dr. Sarah Chen", role: "Founder & CEO", initials: "SC" },
  { name: "Michael Torres", role: "Head of Nutrition", initials: "MT" },
  { name: "Emily Watson", role: "Lead Developer", initials: "EW" },
  { name: "David Kim", role: "UX Designer", initials: "DK" },
];

const stats = [
  { value: "50K+", label: "Active Members" },
  { value: "1M+", label: "Meals Planned" },
  { value: "95%", label: "Goal Achievement" },
  { value: "4.9★", label: "User Rating" },
];

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-gradient-subtle relative overflow-hidden">
        <div className="blob w-96 h-96 -top-48 -right-48" />
        
        <div className="container-narrow relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-wellness-green-light text-primary text-sm font-medium mb-6">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
              We're on a Mission to Transform{" "}
              <span className="text-gradient-hero">Global Health</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              NutriWell was founded with a simple belief: personalized nutrition should be accessible to everyone, not just the privileged few.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-display font-bold text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2020, NutriWell began when our founder, Dr. Sarah Chen, noticed a troubling pattern: her patients struggled to maintain healthy eating habits despite knowing what they should eat.
                </p>
                <p>
                  The problem wasn't knowledge—it was personalization. Cookie-cutter diet plans failed because they ignored individual preferences, lifestyles, and metabolic differences.
                </p>
                <p>
                  So she assembled a team of nutritionists, AI researchers, and wellness experts to build something different: an intelligent platform that learns your unique needs and adapts to help you succeed.
                </p>
              </div>
              <Button variant="hero" className="mt-8" asChild>
                <Link to="/assessment">
                  Start Your Journey
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`glass-card p-6 text-center ${
                    index % 2 === 1 ? "translate-y-8" : ""
                  }`}
                >
                  <p className="text-3xl font-display font-bold text-gradient-hero mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-wellness-cream">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-wellness-green-light text-primary text-sm font-medium mb-4">
              Our Values
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              What Drives Us
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 text-center hover-lift"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-hero flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-wellness-coral-light text-accent text-sm font-medium mb-4">
              Our Team
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Meet the Experts Behind NutriWell
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A passionate team of nutritionists, technologists, and wellness enthusiasts dedicated to your health.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 text-center hover-lift"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-hero flex items-center justify-center mx-auto mb-4 text-xl font-bold text-primary-foreground">
                  {member.initials}
                </div>
                <h3 className="font-display font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-hero relative overflow-hidden">
        <div className="blob w-96 h-96 -bottom-48 -left-48 bg-primary-foreground/10" />
        
        <div className="container-narrow relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-6">
              Ready to Join Our Community?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Start your personalized wellness journey today and become part of the NutriWell family.
            </p>
            <Button variant="accent" size="xl" asChild>
              <Link to="/assessment">
                Get Started Free
                <ChevronRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
