import { whatsappMessages, type CategoryKey } from '@/lib/site'

export type LocationPage = {
  slug: string
  navLabel: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  h1: string
  intro: string[]
  image: string
  imageAlt: string
  category: CategoryKey
  productFilter?: string
  message: string
  highlights: { title: string; text: string }[]
  guide: { title: string; paragraphs: string[] }
  faqs: { q: string; a: string }[]
  relatedPosts: string[]
}

export const locationPages: LocationPage[] = [
  {
    slug: 'mattress-shop-karimnagar',
    navLabel: 'Mattress shop in Karimnagar',
    metaTitle: 'Mattress Shop in Karimnagar | Sleep Fit Mattresses',
    metaDescription:
      'Sleep Fit serves Karimnagar customers with orthopedic, memory foam, pocket spring, latex, cool gel and hybrid mattresses from its Hanamkonda showroom. Ask on WhatsApp for models and sizes.',
    eyebrow: 'Serving Karimnagar',
    h1: 'A mattress shop for Karimnagar customers where you can lie down before you decide',
    intro: [
      'Buying a mattress online means trusting a photo. At our Hanamkonda showroom, customers from Karimnagar can lie on each mattress in their usual sleeping position, compare firmness side by side and ask questions in person.',
      'We stock six mattress families — orthopedic, memory foam, pocket spring, natural latex, cool gel and hybrid — in Single, Double, Queen and King sizes, so you can match a mattress to your body, your cot and your budget in one visit.',
    ],
    image: '/images/sleep-fit-orthopedic-mattress-karimnagar.png',
    imageAlt: 'Sleep Fit orthopedic mattress displayed at the Hanamkonda showroom',
    category: 'mattresses',
    message: 'Hi Sleep Fit, I am looking for a mattress in Karimnagar. Please share the available models and details.',
    highlights: [
      { title: 'Try every firmness', text: 'Compare firm orthopedic support with softer memory foam and responsive pocket spring in the same visit.' },
      { title: 'Sizes for local cots', text: 'Bring your cot measurements and we will help you choose the size that fits without gaps.' },
      { title: 'Ask before you come', text: 'Send a WhatsApp message to check models and sizes before you travel to the showroom.' },
    ],
    guide: {
      title: 'What to check when you visit a mattress shop',
      paragraphs: [
        'Lie down for at least a few minutes in the position you normally sleep in. Side sleepers usually need a little more give at the shoulders and hips, while back and stomach sleepers often prefer firmer support.',
        'If you share the bed, test the mattress together. Notice whether you feel your partner move — pocket spring and memory foam mattresses generally reduce motion transfer.',
      ],
    },
    faqs: [
      { q: 'Where is the Sleep Fit mattress shop?', a: 'Our showroom is in Prasanthinagar, beside Tejaswi High School, Waddepally, Hanamkonda 506004. Use the Google Maps link on our contact page for directions.' },
      { q: 'Which mattress types can I see in the showroom?', a: 'Orthopedic, memory foam, pocket spring, natural latex, cool gel and hybrid mattresses. Ask on WhatsApp to confirm a specific model is on display.' },
      { q: 'Can I check sizes on WhatsApp first?', a: 'Yes. Send us your cot size and the type of mattress you are interested in, and we will share the options.' },
    ],
    relatedPosts: ['best-mattress-buying-guide-karimnagar', 'how-to-choose-right-mattress-size'],
  },
  {
    slug: 'best-mattress-karimnagar',
    navLabel: 'Best mattress in Karimnagar',
    metaTitle: 'Best Mattress in Karimnagar – How to Choose | Sleep Fit',
    metaDescription:
      'Looking for the best mattress in Karimnagar? Compare orthopedic, memory foam, pocket spring and latex mattresses at Sleep Fit and find the right one for how you sleep.',
    eyebrow: 'Finding your best mattress',
    h1: 'The best mattress in Karimnagar is the one that fits how you sleep',
    intro: [
      'There is no single best mattress for everyone. The right choice depends on your sleeping position, body weight, any back or joint discomfort, and whether Karimnagar summers leave you sleeping hot.',
      'This page helps you narrow it down before you visit. Use the quick matches below, then come to the showroom to test your shortlist — or ask us on WhatsApp.',
    ],
    image: '/images/sleep-fit-hybrid-mattress.png',
    imageAlt: 'Cross-section of a Sleep Fit hybrid mattress with foam and spring layers',
    category: 'mattresses',
    message: 'Hi Sleep Fit, please help me choose the best mattress for my sleeping style.',
    highlights: [
      { title: 'Back discomfort', text: 'Start with an orthopedic mattress for firm, even support that keeps your spine aligned.' },
      { title: 'Sleep hot', text: 'Try the cool gel or natural latex mattress, which are designed to feel cooler than standard foam.' },
      { title: 'Share the bed', text: 'Pocket spring and hybrid mattresses help limit movement from a restless partner.' },
    ],
    guide: {
      title: 'Matching a mattress to your sleeping position',
      paragraphs: [
        'Side sleepers: look for pressure relief at the shoulders and hips — memory foam or a hybrid is usually comfortable.',
        'Back sleepers: medium-firm to firm support keeps the lower back from sagging, so orthopedic and latex mattresses work well.',
        'Stomach sleepers: a firmer surface stops the hips from sinking, which is why many choose orthopedic mattresses.',
      ],
    },
    faqs: [
      { q: 'Is a firmer mattress always better for my back?', a: 'Not always. Very firm mattresses can create pressure points. Most people with back discomfort do well on a supportive mattress that still lets the shoulders and hips settle slightly.' },
      { q: 'Which Sleep Fit mattress is best for hot nights?', a: 'The cool gel and natural latex mattresses are the ones to try first if you tend to sleep warm.' },
      { q: 'Can you recommend a mattress over WhatsApp?', a: 'Yes. Tell us your sleeping position, any discomfort and your cot size, and we will suggest a shortlist.' },
    ],
    relatedPosts: ['memory-foam-vs-pocket-spring-mattress', 'memory-foam-vs-orthopedic-mattress'],
  },
  {
    slug: 'orthopedic-mattress-karimnagar',
    navLabel: 'Orthopedic mattress in Karimnagar',
    metaTitle: 'Orthopedic Mattress in Karimnagar | Sleep Fit Mattresses',
    metaDescription:
      'Firm, supportive orthopedic mattresses in Karimnagar from Sleep Fit. Available in Single, Double, Queen and King sizes. Chat on WhatsApp to compare models.',
    eyebrow: 'Orthopedic support',
    h1: 'Orthopedic mattresses in Karimnagar for firm, even back support',
    intro: [
      'An orthopedic mattress is built to keep your spine in a neutral line while you sleep. It uses a firmer support core so your hips and lower back do not sink, which is why it is often the first choice for people who wake up stiff.',
      'At our Hanamkonda showroom, customers from Karimnagar can compare our orthopedic mattress with softer options and feel the difference in support before they buy.',
    ],
    image: '/images/sleep-fit-orthopedic-mattress-karimnagar.png',
    imageAlt: 'Sleep Fit orthopedic mattress with a firm, supportive profile',
    category: 'mattresses',
    productFilter: 'Orthopedic',
    message: 'Hi Sleep Fit, I am interested in an orthopedic mattress. Please share the models, sizes and details.',
    highlights: [
      { title: 'Even support', text: 'A firmer core spreads your weight so the heaviest parts of your body do not sink.' },
      { title: 'Comfort layer', text: 'A cushioned top layer keeps the surface comfortable rather than hard.' },
      { title: 'Every size', text: 'Available in Single, Double, Queen and King sizes for standard cots.' },
    ],
    guide: {
      title: 'Is an orthopedic mattress right for you?',
      paragraphs: [
        'If you sleep on your back or stomach, or your current mattress has started to sag in the middle, an orthopedic mattress is worth trying.',
        'If you have a medical condition affecting your back or joints, speak to your doctor about what they recommend, then test a few firmness levels in the showroom.',
      ],
    },
    faqs: [
      { q: 'Is an orthopedic mattress hard?', a: 'It is firm underneath but has a comfort layer on top, so it feels supportive rather than hard.' },
      { q: 'Are orthopedic mattresses good for side sleepers?', a: 'Some side sleepers find them too firm at the shoulders. If you sleep on your side, compare it with our memory foam and hybrid mattresses in the showroom.' },
      { q: 'What sizes are available?', a: 'Single, Double, Queen and King. Send your cot measurements on WhatsApp to confirm the right size.' },
    ],
    relatedPosts: ['how-to-choose-orthopedic-mattress', 'memory-foam-vs-orthopedic-mattress'],
  },
  {
    slug: 'bed-shop-karimnagar',
    navLabel: 'Bed shop in Karimnagar',
    metaTitle: 'Bed Shop in Karimnagar – Cots, King & Queen Beds | Sleep Fit',
    metaDescription:
      'Sleep Fit serves Karimnagar with upholstered, wooden, king, queen and hydraulic storage beds, plus custom bedroom furniture from our Hanamkonda showroom. Ask on WhatsApp.',
    eyebrow: 'Beds & cots',
    h1: 'A bed shop in Karimnagar for upholstered, wooden and storage beds',
    intro: [
      'A good bed frame matters as much as the mattress on it. At our Hanamkonda showroom, customers from Karimnagar can compare upholstered headboard beds, solid wooden cots and hydraulic storage beds, then choose the frame and mattress as a matched pair.',
      'Tell us the size of your room and we will help you pick a king or queen bed that leaves comfortable walking space around it.',
    ],
    image: '/images/sleep-fit-upholstered-king-bed.png',
    imageAlt: 'Sleep Fit upholstered king size bed with a tall padded headboard',
    category: 'beds',
    message: whatsappMessages.bed,
    highlights: [
      { title: 'Upholstered beds', text: 'Padded headboards in soft fabrics for a hotel-style bedroom.' },
      { title: 'Wooden cots', text: 'Warm sheesham finishes for a classic look that lasts.' },
      { title: 'Storage beds', text: 'Hydraulic lift storage to keep blankets and luggage out of sight.' },
    ],
    guide: {
      title: 'Choosing between a king and queen bed',
      paragraphs: [
        'Leave roughly two to three feet of space on the sides of the bed you walk around. If that is not possible with a king, a queen bed will make the room feel larger.',
        'Buying a mattress too? Choose them together so the mattress sits flush with the frame and is properly supported.',
      ],
    },
    faqs: [
      { q: 'Which bed types do you have?', a: 'Upholstered, wooden, king size, queen size and hydraulic storage beds, plus custom bedroom furniture on request.' },
      { q: 'Can I buy a bed and mattress together?', a: 'Yes, and we recommend it. Ask us on WhatsApp for matching bed and mattress combinations.' },
      { q: 'Can I get a bed made to fit my room?', a: 'Share your room and design requirements on WhatsApp and we will discuss custom bedroom furniture options with you.' },
    ],
    relatedPosts: ['best-bed-designs-modern-homes', 'how-to-choose-right-mattress-size'],
  },
  {
    slug: 'sofa-shop-karimnagar',
    navLabel: 'Sofa shop in Karimnagar',
    metaTitle: 'Sofa Shop in Karimnagar – L-Shaped, U-Shaped & Sectional | Sleep Fit',
    metaDescription:
      'Sleep Fit serves Karimnagar with L-shaped, U-shaped, sectional, modern fabric and luxury sofas from our Hanamkonda showroom. Customise fabric, colour and size on WhatsApp.',
    eyebrow: 'Sofas for living rooms',
    h1: 'A sofa shop in Karimnagar for L-shaped, U-shaped and sectional sofas',
    intro: [
      'Your sofa is where the family gathers, guests sit and evenings end. Visit our Hanamkonda showroom to try L-shaped, U-shaped, sectional and luxury designs and feel the fabrics in person.',
      'Every sofa can be adjusted to your living room — choose the shape, fabric, colour and seating size that suits your space.',
    ],
    image: '/images/sleep-fit-family-living-room.png',
    imageAlt: 'Family relaxing on a green L-shaped fabric sofa in a bright living room',
    category: 'sofas',
    message: whatsappMessages.sofa,
    highlights: [
      { title: 'Shapes for every room', text: 'L-shaped for corners, U-shaped for large halls and sectionals you can rearrange.' },
      { title: 'Feel the fabric', text: 'Compare velvet, chenille, linen-look and textured weaves in the showroom.' },
      { title: 'Design consultation', text: 'Message us your room size and we will reply with design suggestions within about 30 minutes.' },
    ],
    guide: {
      title: 'Measuring your room for a sofa',
      paragraphs: [
        'Measure the wall length and the distance you want to keep for walking in front of the sofa. Photograph the room and send it to us on WhatsApp — it helps us suggest the right shape.',
        'For homes with children or pets, ask about tightly woven, easy-to-clean fabrics.',
      ],
    },
    faqs: [
      { q: 'What sofa designs do you make?', a: 'L-shaped, U-shaped, sectional, modern fabric and luxury sofas, all of which can be customised.' },
      { q: 'How fast do you reply to design requests?', a: 'Our team aims to reply to WhatsApp design requests within about 30 minutes during working hours.' },
      { q: 'Can I see fabric options before ordering?', a: 'Yes. Visit the showroom to feel the fabrics, or ask us to share fabric photos on WhatsApp.' },
    ],
    relatedPosts: ['latest-l-shaped-sofa-designs', 'how-to-choose-custom-sofa-fabric'],
  },
  {
    slug: 'custom-sofa-karimnagar',
    navLabel: 'Custom sofa in Karimnagar',
    metaTitle: 'Custom Sofa in Karimnagar – Choose Fabric, Colour & Size | Sleep Fit',
    metaDescription:
      'Design a custom sofa for your Karimnagar home with Sleep Fit in Hanamkonda. Pick the shape, fabric, colour and dimensions, share your requirements on WhatsApp and get a design consultation.',
    eyebrow: 'Made to your measurements',
    h1: 'Custom sofas in Karimnagar, designed around your living room',
    intro: [
      'A ready-made sofa rarely fits a room perfectly. With Sleep Fit you choose the design, fabric, colour and dimensions, and our team works with you on WhatsApp to turn that into a sofa that fits your space.',
      'Use the sofa customiser to put your ideas together, and we will send them straight to our design team.',
    ],
    image: '/images/sleep-fit-sofa-craftsmanship.png',
    imageAlt: 'Craftsman upholstering a custom sofa frame at the Sleep Fit workshop',
    category: 'sofas',
    message: 'Hi Sleep Fit, I want a custom sofa made for my living room. Please help me with designs, fabrics and sizes.',
    highlights: [
      { title: 'Your dimensions', text: 'Share your wall length and seating needs and we will plan the sofa around them.' },
      { title: 'Your fabric & colour', text: 'Choose from fabric families and colours that suit your interiors.' },
      { title: '30-minute consultation', text: 'Send your requirements and get a design consultation in about 30 minutes.' },
    ],
    guide: {
      title: 'What to send us for a custom sofa',
      paragraphs: [
        'A photo of the room, the wall length in feet, how many people you want to seat, your preferred shape and any colours you already have in the room.',
        'If you have a reference photo of a sofa you like, send that too — it is the quickest way to show us your style.',
      ],
    },
    faqs: [
      { q: 'What can I customise?', a: 'The shape, number of seats, overall dimensions, fabric type and colour.' },
      { q: 'How do I start?', a: 'Use the sofa customiser on our Sofas page or send your requirements directly on WhatsApp.' },
      { q: 'What does the 30-minute promise cover?', a: 'It covers the design consultation — we aim to reply with design ideas within about 30 minutes. Production and delivery timelines are shared separately.' },
    ],
    relatedPosts: ['how-to-choose-custom-sofa-fabric', 'latest-l-shaped-sofa-designs'],
  },
  {
    slug: 'mattress-shop-hanamkonda',
    navLabel: 'Sleep Fit showroom in Hanamkonda',
    metaTitle: 'Mattresses, Beds & Sofas for Hanamkonda Customers – Sleep Fit',
    metaDescription:
      'Looking for a mattress shop in Hanamkonda? Visit Sleep Fit in Prasanthinagar, Waddepally, or shortlist orthopedic, memory foam and pocket spring mattresses on WhatsApp.',
    eyebrow: 'For customers in Hanamkonda',
    h1: 'Choosing a Sleep Fit mattress from Hanamkonda',
    intro: [
      'Our showroom is in Prasanthinagar, beside Tejaswi High School, Waddepally, Hanamkonda 506004. Visit to compare mattresses in person, or message us first to check models and sizes.',
      'The easiest way to start is on WhatsApp: tell us your cot size and sleeping preferences, and we will share a shortlist with photos before you visit.',
    ],
    image: '/images/sleep-fit-memory-foam-mattress.png',
    imageAlt: 'Sleep Fit memory foam mattress with a soft quilted cover',
    category: 'mattresses',
    message: 'Hi Sleep Fit, I am from Hanamkonda and looking for a mattress. Please share the models and details.',
    highlights: [
      { title: 'Shortlist remotely', text: 'Get photos and details of suitable mattresses on WhatsApp before you travel.' },
      { title: 'Try in Hanamkonda', text: 'Visit the showroom to try your shortlist in person.' },
      { title: 'Ask about delivery', text: 'Message us to check delivery options to your address in Hanamkonda.' },
    ],
    guide: {
      title: 'Making the most of one showroom visit',
      paragraphs: [
        'Measure your cot length and width before you message us, and note whether you sleep on your side, back or stomach.',
        'Shortlist two or three mattresses on WhatsApp so your visit is focused on testing, not browsing.',
      ],
    },
    faqs: [
      { q: 'Where is the Hanamkonda showroom?', a: 'We are in Prasanthinagar, beside Tejaswi High School, Waddepally, Hanamkonda 506004. Open the map link on our contact page for directions.' },
      { q: 'Can you deliver to Hanamkonda?', a: 'Please message us on WhatsApp with your location and we will confirm the delivery options available.' },
      { q: 'Which mattress should I shortlist?', a: 'Tell us your sleeping position and any discomfort, and we will suggest options from our orthopedic, memory foam, pocket spring, latex, cool gel and hybrid ranges.' },
    ],
    relatedPosts: ['best-mattress-buying-guide-karimnagar', 'memory-foam-vs-pocket-spring-mattress'],
  },
  {
    slug: 'mattress-shop-warangal',
    navLabel: 'Mattresses for Warangal',
    metaTitle: 'Mattress Shop near Warangal | Sleep Fit Mattresses, Karimnagar',
    metaDescription:
      'Searching for a mattress shop near Warangal? Compare Sleep Fit orthopedic, latex, cool gel and hybrid mattresses on WhatsApp, then test them at our Hanamkonda showroom.',
    eyebrow: 'For customers in Warangal',
    h1: 'Shopping for a Sleep Fit mattress from Warangal',
    intro: [
      'If you live in Warangal and want to try Sleep Fit, our Hanamkonda showroom is where you can test every mattress in person.',
      'Before you travel, send us a WhatsApp message. We will help you compare models, check sizes for your cot and confirm what is available, so your visit is quick and useful.',
    ],
    image: '/images/sleep-fit-natural-latex-mattress.png',
    imageAlt: 'Sleep Fit natural latex mattress in a calm bedroom setting',
    category: 'mattresses',
    message: 'Hi Sleep Fit, I am from Warangal and looking for a mattress. Please share the models and details.',
    highlights: [
      { title: 'Compare on WhatsApp', text: 'See photos and details of each mattress family before you visit.' },
      { title: 'Sizes confirmed first', text: 'Send your cot size and we will confirm the matching mattress size.' },
      { title: 'Ask about delivery', text: 'Message us to check delivery options to Warangal.' },
    ],
    guide: {
      title: 'Which mattress families to compare',
      paragraphs: [
        'If you sleep warm, compare the cool gel and natural latex mattresses. If you want firm support for your back, start with orthopedic.',
        'For a balance of bounce and pressure relief, try the hybrid mattress, which combines springs with comfort foam.',
      ],
    },
    faqs: [
      { q: 'Is there a Sleep Fit showroom in Warangal?', a: 'Our showroom is in Hanamkonda. Customers from Warangal can shortlist on WhatsApp and then visit to test.' },
      { q: 'Can you deliver to Warangal?', a: 'Please message us on WhatsApp with your address and we will confirm the delivery options.' },
      { q: 'Can I see the mattress layers before visiting?', a: 'Yes, ask us on WhatsApp and we will share photos and details of the layers.' },
    ],
    relatedPosts: ['memory-foam-vs-orthopedic-mattress', 'mattress-care-maintenance-tips'],
  },
]

export function getLocationPage(slug: string) {
  return locationPages.find((l) => l.slug === slug)
}
