"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { AlertTriangle, Clock, DollarSign, Heart, Mail, MessageSquare, Moon, Phone, Users, Brain } from 'lucide-react';

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="small"
      sizing="small"
      background="dotGrid"
      cardStyle="glass-depth"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="minimal"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[
            { name: "Health Facts", id: "feature" },
            { name: "Statistics", id: "metric" },
            { name: "Stories", id: "testimonial" },
            { name: "Get Help", id: "contact" }
          ]}
          brandName="Aviv Intervention"
          button={{ text: "Take Action", href: "contact" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          title="Aviv, It's Time to Level Up Your Life"
          description="Your friends care about you. Gaming addiction is real, and it's affecting your health, relationships, and future. Let's help you find balance and reclaim your potential."
          tag="Intervention Alert"
          tagIcon={AlertTriangle}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763409466837-yefxsyq3.jpg"
          imageAlt="Person gaming late at night"
          buttons={[
            { text: "See the Facts", href: "feature" },
            { text: "Get Support", href: "contact" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="We Care About You"
          description={[
            "Aviv, your friends have noticed changes. You're missing social events, your sleep schedule is destroyed, and you seem disconnected from the real world.",
            "Gaming addiction affects millions worldwide. It's not about being weak - it's a recognized condition that requires support and understanding to overcome."
          ]}
          buttons={[
            { text: "Learn More", href: "feature" }
          ]}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardTwo
          title="The Hidden Impact on Your Health"
          description="Gaming addiction affects every aspect of your wellbeing. Here's what excessive gaming is doing to your body and mind."
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="uniform-all-items-equal"
          features={[
            {
              title: "Sleep Destruction",
              description: "Late-night gaming sessions disrupt your circadian rhythm, leading to chronic fatigue, poor concentration, and weakened immune system.",
              icon: Moon,
              button: { text: "Learn More", href: "#sleep" }
            },
            {
              title: "Social Isolation",
              description: "Choosing virtual interactions over real relationships damages your social skills and leaves you feeling lonely and disconnected.",
              icon: Users,
              button: { text: "Reconnect", href: "#social" }
            },
            {
              title: "Physical Health Decline",
              description: "Hours of sitting cause back pain, eye strain, carpal tunnel syndrome, and increased risk of obesity and cardiovascular problems.",
              icon: Heart,
              button: { text: "Get Healthy", href: "#physical" }
            },
            {
              title: "Mental Health Crisis",
              description: "Gaming addiction triggers anxiety, depression, and mood swings. Your brain's reward system becomes dependent on gaming dopamine hits.",
              icon: Brain,
              button: { text: "Find Help", href: "contact" }
            }
          ]}
        />
      </div>

      <div id="product" data-section="product">
        <ProductCardOne
          title="Healthy Alternatives to Consider"
          description="Instead of endless gaming, here are activities that will actually improve your life and make you feel accomplished."
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="uniform-all-items-equal"
          products={[
            {
              id: "1",
              name: "Gym Membership",
              price: "$30/month",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763409467340-enbrtrf8.jpg",
              imageAlt: "Gym equipment",
              onProductClick: () => window.open('https://example.com/gym', '_blank')
            },
            {
              id: "2",
              name: "Cooking Classes",
              price: "$50/class",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763409468026-eee9haha.jpg",
              imageAlt: "Cooking class",
              onProductClick: () => window.open('https://example.com/cooking', '_blank')
            },
            {
              id: "3",
              name: "Social Sports League",
              price: "$40/season",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763409468779-44ayn4ku.jpg",
              imageAlt: "Sports team",
              onProductClick: () => window.open('https://example.com/sports', '_blank')
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardOne
          title="Cost of Gaming Addiction"
          description="Here's what excessive gaming is actually costing you in time, money, and opportunities."
          textboxLayout="default"
          animationType="slide-up"
          plans={[
            {
              id: "time-cost",
              badge: "Time Lost",
              badgeIcon: Clock,
              price: "8+ hrs/day",
              subtitle: "Nearly 3000 hours per year",
              features: [
                "56 hours per week gaming",
                "2,920 hours annually wasted",
                "Could learn 3 new skills instead",
                "Missing life experiences"
              ]
            },
            {
              id: "money-cost",
              badge: "Financial Drain",
              badgeIcon: DollarSign,
              price: "$2000+/year",
              subtitle: "Games, equipment, subscriptions",
              features: [
                "New games: $60-100 each",
                "Gaming setup upgrades",
                "Monthly subscriptions",
                "In-game purchases"
              ]
            }
          ]}
        />
      </div>

      <div id="metric" data-section="metric">
        <MetricCardTwo
          title="Gaming Addiction Statistics"
          description="The numbers don't lie - gaming addiction is a serious global health crisis affecting millions."
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="uniform-all-items-equal"
          metrics={[
            {
              id: "1",
              value: "1-3%",
              description: "Of global population has gaming disorder"
            },
            {
              id: "2",
              value: "8.4%",
              description: "Of US youth show addiction symptoms"
            },
            {
              id: "3",
              value: "41%",
              description: "Experience withdrawal when not gaming"
            },
            {
              id: "4",
              value: "72%",
              description: "Neglect responsibilities for gaming"
            }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardTwo
          title="Your Support Network"
          description="These people care about you and want to help you overcome gaming addiction."
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="uniform-all-items-equal"
          members={[
            {
              id: "1",
              name: "Dr. Sarah Chen",
              role: "Gaming Addiction Specialist",
              description: "Licensed therapist specializing in behavioral addictions with 10+ years helping people reclaim their lives from gaming.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763409470154-dkppjphb.jpg",
              imageAlt: "Dr. Sarah Chen",
              socialLinks: [
                { icon: Mail, url: "mailto:help@example.com" },
                { icon: Phone, url: "tel:555-0123" }
              ]
            },
            {
              id: "2",
              name: "Marcus Rodriguez",
              role: "Recovery Coach",
              description: "Former gaming addict turned life coach. Overcame 12-hour daily gaming habits and now helps others find balance.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763409470903-0gwj7o02.jpg",
              imageAlt: "Marcus Rodriguez",
              socialLinks: [
                { icon: MessageSquare, url: "https://example.com/chat" },
                { icon: Users, url: "https://example.com/support-group" }
              ]
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardTwo
          title="Messages From People Who Care About You"
          description="Your friends and family want you to know how much they miss the real Aviv."
          textboxLayout="default"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Your Best Friend Jake",
              role: "Concerned Friend",
              testimonial: "Aviv, I miss hanging out with you. You used to be so funny and energetic. Now when I text you about grabbing dinner, you're always 'in the middle of a game.' I'm worried about you, man.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763409470154-dkppjphb.jpg",
              imageAlt: "Jake, concerned friend"
            },
            {
              id: "2",
              name: "Your Sister Emma",
              role: "Family Member",
              testimonial: "I barely see you anymore except when you emerge from your room looking exhausted. Mom asks about you all the time. We just want our Aviv back - the one who used to join family dinners and actually talk to us.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763409470903-0gwj7o02.jpg",
              imageAlt: "Emma, your sister"
            },
            {
              id: "3",
              name: "Your College Friend Alex",
              role: "Study Buddy",
              testimonial: "You missed another group study session. Your grades are slipping and you seem stressed all the time. Gaming isn't helping your anxiety - it's making it worse. Let's get coffee and talk?",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763409471815-b8v51dlk.jpg",
              imageAlt: "Alex, college friend"
            },
            {
              id: "4",
              name: "Your Roommate Chris",
              role: "Living Witness",
              testimonial: "Dude, I hear you gaming until 4am every night. You skip meals, shower less, and seem angry when anyone interrupts. This isn't healthy. I care about you and I'm here if you want to talk.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763409472556-r5a0i3d4.jpg",
              imageAlt: "Chris, your roommate"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Common Questions About Gaming Addiction"
          description="Get honest answers about gaming addiction, recovery, and how to start healing."
          textboxLayout="default"
          faqs={[
            {
              id: "1",
              title: "How do I know if I'm actually addicted to gaming?",
              content: "Signs include: gaming for 6+ hours daily, neglecting work/school/relationships, lying about gaming time, feeling anxious when not gaming, and unsuccessful attempts to cut back."
            },
            {
              id: "2",
              title: "Can't I just moderate my gaming instead of quitting?",
              content: "For true addiction, moderation rarely works initially. Most people need a complete break (30-90 days) to reset their brain's reward system before attempting controlled gaming."
            },
            {
              id: "3",
              title: "What will I do with all my free time?",
              content: "Rediscover hobbies you abandoned, exercise, socialize, read, learn new skills, work on career goals, or volunteer. The possibilities are endless when you're not gaming 8+ hours daily."
            },
            {
              id: "4",
              title: "Will I lose all my online friends?",
              content: "Real friends will support your recovery. Gaming-only relationships often fade, but you'll build deeper, more meaningful connections with people who share diverse interests."
            },
            {
              id: "5",
              title: "How long does recovery take?",
              content: "Initial withdrawal symptoms last 1-2 weeks. Significant improvement comes in 30-90 days. Full recovery varies, but most people feel dramatically better within 3-6 months of balanced living."
            },
            {
              id: "6",
              title: "What if I relapse and start gaming excessively again?",
              content: "Relapses are common and don't mean failure. Learn from triggers, adjust your strategy, strengthen your support network, and try again. Recovery is a process, not perfection."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Take Action"
          tagIcon={Heart}
          title="Ready to Change Your Life?"
          description="Your friends believe in you, Aviv. Take the first step toward recovery by reaching out for professional support. You don't have to do this alone."
          inputPlaceholder="Enter your email for support resources"
          buttonText="Get Help Now"
          termsText="By signing up, you'll receive recovery resources, support group information, and professional guidance. We respect your privacy."
          onSubmit={(email) => console.log('Support request:', email)}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="Aviv Recovery"
          columns={[
            {
              title: "Resources",
              items: [
                { label: "Gaming Addiction Help", href: "https://www.gamingaddict.org" },
                { label: "Mental Health Support", href: "https://www.nami.org" },
                { label: "Recovery Communities", href: "https://www.reddit.com/r/StopGaming" }
              ]
            },
            {
              title: "Professional Help",
              items: [
                { label: "Find a Therapist", href: "https://www.psychologytoday.com" },
                { label: "Support Groups", href: "https://www.gamersanonymous.org" },
                { label: "Crisis Helpline", href: "tel:988" }
              ]
            }
          ]}
          socialLinks={[
            { icon: Phone, href: "tel:555-HELP", ariaLabel: "Call for help" },
            { icon: Mail, href: "mailto:support@example.com", ariaLabel: "Email support" },
            { icon: MessageSquare, href: "https://crisis-text-line.org", ariaLabel: "Crisis text support" }
          ]}
          copyrightText="© 2025 | Your Friends Who Care About You"
        />
      </div>
    </ThemeProvider>
  );
}