export const templateConfig = {
  sport: "Soccer",
  businessName: "OC Elite Soccer Training",
  coachName: "Coach Alex Rivera",
  location: "Orange County, CA",
  bookingLink: "https://calendly.com/oc-elite/demo-evaluation",
  paymentLink: "https://buy.stripe.com/demo-training-package",
  phone: "(949) 555-0147",
  email: "hello@ocelitesoccer.test",
  instagram: "https://instagram.com/ocelitesoccer",
  cta: {
    primary: "Book a Free Evaluation",
    secondary: "View Programs",
    signupSubmit: "Submit Inquiry",
    availability: "Request Availability"
  },
  hero: {
    kicker: "Orange County player development",
    headline: "Private Soccer Training for Serious Youth Players in Orange County",
    subheadline: "Capture more touches, improve confidence, and train with purpose this summer.",
    trustPoints: ["Club-ready reps", "Fast follow-up"]
  },
  coach: {
    bioTitle: "builds sessions around the player in front of him.",
    bioBody: "A good trainer page should make parents feel the coach is organized, specific, and ready to help their player improve.",
    image: "https://images.unsplash.com/photo-1626248801379-51a0748a5f96?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Coach setting up cones before a training session",
    highlights: [
      { label: "1:1", description: "Personalized attention and technical correction." },
      { label: "OC", description: "Localized messaging for trainer demos." }
    ]
  },
  programs: [
    {
      key: "privateTraining",
      title: "Private Training",
      slug: "/programs/private-training",
      summary: "Focused 1:1 sessions for technical skill, confidence, and game-speed decisions.",
      details: ["Ball mastery", "Position-specific reps", "Finishing and first touch"],
      heroTitle: "Focused 1:1 soccer sessions for players who need sharper touches and clearer feedback.",
      heroBody: "Private training is built around a player's current level, position, and goals. Start with an evaluation, then build a plan that fits the player.",
      whoFor: "Players ages 8-17 who want more confidence on the ball, cleaner technical habits, and a coach who can translate practice into game performance.",
      benefits: [
        "Individual feedback every rep",
        "Technical focus based on player position",
        "Confidence-building plan after evaluation",
        "Flexible package structure for busy families"
      ],
      price: "$75/session",
      pricingNote: "Replace with hourly rate, packages, or evaluation-first pricing for a real trainer.",
      scheduleNote: "Weekday evenings and Saturday mornings",
      ctaText: "Request Private Training",
      image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1100&q=80",
      imageAlt: "Soccer ball on a training field"
    },
    {
      key: "smallGroupTraining",
      title: "Small Group Training",
      slug: "/signup",
      summary: "High-energy reps with 3-6 players grouped by age, level, and goals.",
      details: ["Competitive touches", "Tactical awareness", "Decision-making under pressure"],
      heroTitle: "Small group sessions for players who need competitive reps and game-speed decisions.",
      heroBody: "Players train with a tight group by age, level, and goal so every session stays active and useful.",
      whoFor: "Players who respond well to competition and want more touches than team practice can provide.",
      benefits: ["Competitive touches", "Small-sided decisions", "Peer accountability", "Coach-led feedback"],
      price: "$45/session",
      pricingNote: "Replace with the trainer's actual small-group rate or package.",
      scheduleNote: "Limited weekly group blocks",
      ctaText: "Ask About Small Group",
      image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1100&q=80",
      imageAlt: "Youth soccer players training together"
    },
    {
      key: "summerCamp",
      title: "Summer Camp",
      slug: "/programs/summer-camp",
      summary: "A short-format skills camp built for serious players who want a sharper summer.",
      details: ["Daily technical blocks", "Small-sided games", "Confidence-building feedback"],
      heroTitle: "A focused soccer camp for players who want to make summer training count.",
      heroBody: "Camp gives players structured technical reps, small-sided decisions, and a clear training rhythm during the summer break.",
      whoFor: "Motivated players who want structured summer reps, more touches, and a training environment that balances fun with meaningful improvement.",
      benefits: [
        "Fast-paced technical stations",
        "Age-appropriate groups",
        "Small-sided games and decision reps",
        "Parent recap with next-step recommendations"
      ],
      price: "$249/week",
      pricingNote: "Replace with real camp pricing, sibling discounts, deposits, or payment plans.",
      scheduleNote: "June and July camp weeks",
      ctaText: "Join Camp Interest List",
      image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1100&q=80",
      imageAlt: "Youth soccer game during sunny field training"
    }
  ],
  testimonials: [
    {
      quote: "Our daughter started asking to practice after school again. The structure and confidence boost were exactly what she needed.",
      name: "Parent of U12 winger"
    },
    {
      quote: "The evaluation gave us a clear plan. After four sessions, his first touch and composure were noticeably better.",
      name: "Parent of U14 midfielder"
    },
    {
      quote: "Professional, organized, and great communication. The signup process was simple and follow-up was fast.",
      name: "Camp parent"
    }
  ],
  faqs: [
    {
      question: "What ages do you train?",
      answer: "Most sessions are best for motivated players ages 8-17. Younger players can be evaluated for readiness."
    },
    {
      question: "Where are sessions held?",
      answer: "Training is offered at partner fields and approved local parks in Orange County. Exact location is shared after booking."
    },
    {
      question: "Do we need to commit to a package?",
      answer: "No. Start with a free evaluation, then choose private sessions, small group, or camp based on fit."
    },
    {
      question: "Can siblings or teammates train together?",
      answer: "Yes. Small group sessions work well when players are close in age and ability."
    }
  ]
} as const;

export function getProgramByKey(key: (typeof templateConfig.programs)[number]["key"]) {
  const program = templateConfig.programs.find((item) => item.key === key);

  if (!program) {
    throw new Error(`Missing program config for ${key}.`);
  }

  return program;
}
