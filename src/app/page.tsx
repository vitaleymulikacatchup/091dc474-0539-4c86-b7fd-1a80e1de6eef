"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { BookOpen, Coffee, Heart, Flame, Leaf, Home, Star, MenuBook, MessageCircle, Users, Mail, Instagram, Facebook, Twitter } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="medium"
      sizing="small"
      background="plain"
      cardStyle="glass-elevated"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="glass"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Location", id: "location" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Brew & Bean"
          button={{
            text: "Order Online",
            href: "https://order.brewandbean.com"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Welcome to Brew & Bean"
          description="Experience the perfect cup of coffee in our cozy atmosphere. Freshly roasted beans, artisan pastries, and exceptional service await you."
          tag="Premium Coffee Experience"
          tagIcon={Coffee}
          buttons={[
            { text: "View Menu", href: "menu" },
            { text: "Visit Us", href: "location" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464528571-zchlvka1.jpg"
          imageAlt="Cozy coffee shop interior with warm lighting"
          frameStyle="card"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Our Coffee Story"
          description="At Brew & Bean, we're passionate about delivering the perfect coffee experience. From bean to cup, every step is crafted with care."
          tag="Our Story"
          tagIcon={Heart}
          textboxLayout="default"
          bulletPoints={[
            {
              title: "Artisan Roasting",
              description: "We roast our beans in small batches to ensure optimal flavor and freshness in every cup.",
              icon: Flame
            },
            {
              title: "Fresh Ingredients",
              description: "All our pastries and food items are made daily with the finest local ingredients.",
              icon: Leaf
            },
            {
              title: "Cozy Atmosphere",
              description: "Our welcoming space is perfect for work, meetings, or simply enjoying a quiet moment.",
              icon: Home
            }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464529927-6dyl4vky.jpg"
          imageAlt="Coffee beans being artisan roasted"
          imagePosition="right"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardSeven
          title="What Makes Us Special"
          description="Discover the features that make Brew & Bean your perfect coffee destination."
          tag="Features"
          tagIcon={Star}
          textboxLayout="default"
          animationType="blur-reveal"
          features={[
            {
              id: "1",
              title: "Artisan Coffee",
              description: "Hand-selected premium beans roasted to perfection, creating unique flavor profiles that delight your senses.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464529927-6dyl4vky.jpg",
              imageAlt: "Artisan coffee beans and roasting"
            },
            {
              id: "2",
              title: "Fresh Pastries",
              description: "Baked fresh daily by our skilled bakers, our pastries pair perfectly with your favorite coffee blend.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464532102-joa1l1zj.jpg",
              imageAlt: "Fresh bakery pastries and croissants"
            },
            {
              id: "3",
              title: "Cozy Atmosphere",
              description: "A warm, inviting space designed for relaxation, productivity, and meaningful conversations over great coffee.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464534106-es9slkuq.jpg",
              imageAlt: "Cozy coffee shop seating area"
            }
          ]}
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardThree
          title="Our Menu"
          description="Explore our carefully curated selection of premium coffees and fresh pastries."
          tag="Menu"
          tagIcon={MenuBook}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          products={[
            {
              id: "1",
              name: "Signature House Latte",
              price: "$5.50",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464535317-h8q5nhvw.jpg",
              imageAlt: "Signature latte with coffee art",
              initialQuantity: 1
            },
            {
              id: "2",
              name: "Ethiopian Single Origin",
              price: "$4.75",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464536813-dnaqfmlo.jpg",
              imageAlt: "Ethiopian coffee beans premium blend",
              initialQuantity: 1
            },
            {
              id: "3",
              name: "Croissant Sandwich",
              price: "$7.25",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464539450-0qnm6rk6.jpg",
              imageAlt: "Fresh croissant sandwich with filling",
              initialQuantity: 1
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Hear from our loyal customers about their Brew & Bean experience."
          tag="Testimonials"
          tagIcon={MessageCircle}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Marketing Director",
              company: "Creative Agency",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464541016-g0036c2j.jpg",
              imageAlt: "Portrait of Sarah Johnson"
            },
            {
              id: "2",
              name: "Mike Chen",
              role: "Software Engineer",
              company: "Tech Startup",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464542617-y7uyy8v8.jpg",
              imageAlt: "Portrait of Mike Chen"
            },
            {
              id: "3",
              name: "Emma Rodriguez",
              role: "Freelance Writer",
              company: "Independent",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464544388-4qqk3l5u.jpg",
              imageAlt: "Portrait of Emma Rodriguez"
            },
            {
              id: "4",
              name: "David Kim",
              role: "Business Analyst",
              company: "Consulting Firm",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464545906-2usptfhc.jpg",
              imageAlt: "Portrait of David Kim"
            }
          ]}
        />
      </div>

      <div id="socialproof" data-section="socialproof">
        <SocialProofOne
          title="Trusted by Coffee Lovers Everywhere"
          description="Join the community of coffee enthusiasts who choose quality and taste."
          tag="Partners"
          tagIcon={Users}
          textboxLayout="default"
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464547429-h1atjedt.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464548494-grsr0d0n.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464550106-0ih00fqw.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464551241-8620ahmf.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464552233-2xw4tkvg.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464553265-fauz25qd.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464554492-stbk810s.jpg"
          ]}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="blog" data-section="blog">
        <BlogCardOne
          title="Coffee Insights & Tips"
          description="Learn more about coffee culture, brewing techniques, and industry updates from our experts."
          tag="Blog"
          tagIcon={BookOpen}
          textboxLayout="default"
          animationType="slide-up"
          blogs={[
            {
              id: "1",
              category: "Brewing",
              title: "Perfect Brewing Techniques",
              excerpt: "Master the art of coffee brewing with our comprehensive guide to different methods and techniques.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464555929-4nobeaf4.jpg",
              imageAlt: "Coffee brewing methods and techniques",
              authorName: "Jessica Miller",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464560033-qr9hqro5.jpg",
              date: "15 Dec 2024"
            },
            {
              id: "2",
              category: "Coffee Knowledge",
              title: "Understanding Coffee Bean Origins",
              excerpt: "Explore the world of coffee origins and how different regions create unique flavor profiles.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464557519-0wak6rvf.jpg",
              imageAlt: "Coffee bean selection and origins",
              authorName: "Carlos Rodriguez",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464561341-8y5pu8v6.jpg",
              date: "10 Dec 2024"
            },
            {
              id: "3",
              category: "Latte Art",
              title: "Creating Beautiful Latte Art",
              excerpt: "Learn the secrets behind creating stunning latte art that will impress your customers and friends.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464558795-5useq7lk.jpg",
              imageAlt: "Latte art tutorial and techniques",
              authorName: "Maria Santos",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464562784-251iixwv.jpg",
              date: "5 Dec 2024"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Stay Connected"
          title="Join Our Coffee Community"
          description="Subscribe to our newsletter for exclusive offers, brewing tips, and updates on new coffee arrivals."
          tagIcon={Mail}
          inputPlaceholder="Enter your email address"
          buttonText="Subscribe"
          termsText="By subscribing, you agree to receive our newsletter and promotional emails. You can unsubscribe at any time."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_30ordogEOn7VO6LZdIWb5atLXky/uploaded-1763464528571-zchlvka1.jpg"
          imageAlt="Coffee shop newsletter signup"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="Brew & Bean"
          columns={[
            {
              title: "Menu",
              items: [
                { label: "Coffee", href: "menu" },
                { label: "Pastries", href: "menu" },
                { label: "Breakfast", href: "menu" }
              ]
            },
            {
              title: "About",
              items: [
                { label: "Our Story", href: "about" },
                { label: "Our Beans", href: "about" },
                { label: "Careers", href: "careers" }
              ]
            },
            {
              title: "Visit",
              items: [
                { label: "Location", href: "location" },
                { label: "Hours", href: "hours" },
                { label: "Contact", href: "contact" }
              ]
            }
          ]}
          socialLinks={[
            {
              icon: Instagram,
              href: "https://instagram.com/brewandbean",
              ariaLabel: "Follow us on Instagram"
            },
            {
              icon: Facebook,
              href: "https://facebook.com/brewandbean",
              ariaLabel: "Follow us on Facebook"
            },
            {
              icon: Twitter,
              href: "https://twitter.com/brewandbean",
              ariaLabel: "Follow us on Twitter"
            }
          ]}
          copyrightText="© 2025 Brew & Bean. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}