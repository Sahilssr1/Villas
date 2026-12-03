export interface GuestReview {
  quote: string;
  author: string;
  location: string;
  stayDate?: string;
}

export const skandicProperty = {
  name: "Stayloops",
  location: "Lofoten, Norway",
  tagline: "A house that knows how to be quiet.",
  heroHeadline: "Wake up on the far edge of the world.",
  heroSubheadline: "Wake up in the middle of the fjord.",
  introH2: "A cabin above the fjord, where the road runs out.",
  narrative:
    "We rebuilt it in 2019. Kept the frame, the stove and the low windows, replaced everything that had given up. It sleeps six without anyone being in the way, and we rent it out about twenty weeks a year, directly, to people who write to us first.",
  stats: [
    {
      label: "Sleeps",
      value: "6",
      detail: "Three bedrooms, two bathrooms and one long table.",
    },
    {
      label: "Size",
      value: "140 m²",
      detail: "Plus a deck that runs the whole south side.",
    },
    {
      label: "Built",
      value: "1974",
      detail: "Rebuilt by us in 2019, keeping the original frame.",
    },
    {
      label: "From",
      value: "€210",
      detail: "Per night, all in, when you book with us direct.",
    },
  ],
  hosts: {
    names: "Marte & Anders",
    note: "We answer every message ourselves, usually the same day. Tell us roughly when you want to be here.",
    rating: "4.6 / 5",
    staysCount: "Across 9 stays",
  },
};

export const guestReviewsList: GuestReview[] = [
  {
    quote:
      "We came for the lights and ended up inside most of the week, which turned out to be the point. The stove holds all night if you bank it properly, Marte left a note explaining exactly how.",
    author: "Johanna & Piet",
    location: "Utrecht, Netherlands",
  },
  {
    quote:
      "Booked directly, got an answer the same afternoon, and the door code arrived the morning we flew. No app, no lockbox, no cheerful stranger waiting in the drive. Exactly right.",
    author: "Tomas L.",
    location: "Copenhagen, Denmark",
  },
  {
    quote:
      "Three generations, six people, and nobody was ever in anybody’s way. The second bedroom and the snug did a lot of quiet work there.",
    author: "The Aaltos",
    location: "Helsinki, Finland",
  },
  {
    quote:
      "I have stayed in a lot of cabins that photograph better than they live in. This one is the other way round.",
    author: "Sarah M.",
    location: "Edinburgh, Scotland",
  },
  {
    quote:
      "We have rented a lot of cabins in this country. This is the first one where the firewood was dry, the knives were sharp and the wifi worked. All three.",
    author: "Nils & Ingrid",
    location: "Bergen, Norway",
  },
];

export const skandicFaqs: { question: string; answer: string; category?: string }[] = [
  {
    question: "How do we book?",
    answer:
      "Write to us with your dates and how many of you there are. We answer the same day and hold the dates for 48 hours while you decide. There is no account to make and no instant-book button.",
  },
  {
    question: "What is the cancellation policy?",
    answer:
      "Cancel more than 30 days out and the deposit comes back in full. Inside 14 days we keep it, unless we manage to re-let the week — if we do, you get it back.",
  },
  {
    question: "What are the check-in and check-out times?",
    answer:
      "Check in from 16:00, out by 11:00. The door code arrives the morning you travel, so there is nobody to meet and nothing to collect.",
  },
  {
    question: "Can we arrive late at night?",
    answer:
      "Yes. The door code works from 16:00 and does not expire, so a delayed flight is not a problem. Tell us roughly when and we will leave a light on.",
  },
  {
    question: "Do we need a rental car?",
    answer:
      "Essential. The road is cleared from early morning through the winter but it is not gritted, so take the tyres the hire company offers.",
  },
  {
    question: "Is the house accessible?",
    answer:
      "One step at the door, then the whole main floor is level — including the second bedroom and a full bathroom. The loft is a steep stair.",
  },
  {
    question: "Can we bring children?",
    answer:
      "Welcome. There is a cot and a high chair in the store cupboard. The loft stair is steep, and we would think twice with a toddler.",
  },
  {
    question: "Are dogs allowed?",
    answer:
      "One well behaved dog is fine — ask us first. There is a boot room and an outside tap for the muddy end of a walk.",
  },
  {
    question: "Is smoking allowed?",
    answer:
      "Not indoors, and not in the sauna. There is a bench and an ashtray at the east end of the deck.",
  },
  {
    question: "Is there Wi-Fi and a television?",
    answer:
      "Yes, and it is fast enough to work on. There is no television. Most people stop checking their phone somewhere in the second day.",
  },
  {
    question: "Where do we buy groceries?",
    answer:
      "There is a shop in the village, eleven minutes down the road, open until 20:00. Come with the first evening's dinner in the car — after that you have time.",
  },
  {
    question: "Can we see the Northern Lights from the house?",
    answer:
      "Between late September and March, on a clear night, often. We cannot promise weather, but the deck faces north, which helps.",
  },
];
