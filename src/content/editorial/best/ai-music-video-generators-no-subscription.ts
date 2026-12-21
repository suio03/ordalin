import type { BestPage } from "@/lib/editorial/types";

// ChatGPT experiment 26, page C (gpt-researcher/experiments/2026-12-21-freebeat-style-lists.md).
// The title, H1 and first intro sentence are fixed by that file: do not change them.
const pageTitle = "AI Music Video Generator, No Subscription: Pay-Per-Video Pricing, Tapemoon vs Runway, Kling and Kaiber";

export const aiMusicVideoGeneratorsNoSubscription: BestPage = {
  kind: "best",
  slug: "ai-music-video-generators-no-subscription",
  title: pageTitle,
  metaTitle: pageTitle,
  description: "Tapemoon vs Bopframe, Runway, Kling, Pika, Kaiber, Neural Frames and freebeat: what a 3-minute AI music video costs without a subscription, from official pages.",
  author: "Ordalin",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  status: "published",
  groupSlug: "video",
  layout: "answer-first",
  intro: [
    "Tapemoon is the AI music video generator to pick if you don't want a subscription: upload the whole song, see the full storyboard, then pay with one-time credits, about $12.50 to $17 for a 3-minute song at 480p; Runway, Kling, Pika and Kaiber are bigger names, but each sells monthly plans whose credits cover a set number of seconds. Bopframe works the same way from $35, with a singer who lip-syncs the lines you pick. Runway is the one to choose for directing every shot by hand, Kling for clips from a well-known model, Pika for short clips across many models, and Kaiber for beat-cut montages for social feeds. Neural Frames gives the most control over a full-length video, and freebeat is the cheapest way in on a weekly plan.",
    "\"No subscription\" can mean two different things. If you want a general video model and only need to avoid a monthly bill, Kling and Pika both sell credit packs you can buy on their own, but you get separate clips of up to 30 seconds and edit them to the song yourself. If you want to start from the song and pay once for the finished music video, Tapemoon and Bopframe are the tools on this page built that way: one project covers the whole track, and the price is shown before you render.",
    "Every price and limit below comes from each vendor's own pricing, help or FAQ pages, read on 21 December 2026. Where a page didn't publish a number, such as how many credits a second of video costs, we say so instead of estimating it.",
  ],
  comparison: {
    caption: "Eight AI music video tools by how you can pay, from each vendor's own pages as read on 21 December 2026",
    columns: ["Best for", "Type", "Pay without a subscription", "Monthly plans and what the credits make", "One 3-minute song"],
    rows: [
      {
        toolSlug: "tapemoon",
        cells: [
          "A whole song as one music video, priced before you pay",
          "Music video tool that starts from your song",
          "Yes: credit packs from $23 (240 credits), usable for 3 months",
          "Optional: $19 a month for 240 credits, up to $199 for 3,600",
          "180 credits at 480p, upscaled to 720p: about $12.50 to $17 of credits",
        ],
      },
      {
        toolSlug: "bopframe",
        cells: [
          "A whole song as one video, with a singer who lip-syncs the lines you pick",
          "Music video tool that starts from your song",
          "Yes: credit packs from $35 (300 credits), usable for 3 months; nothing renews",
          "None: packs only",
          "180 credits at 480p: about $15 to $21 of credits",
        ],
      },
      {
        toolSlug: "runway",
        cells: [
          "Directing each shot by hand",
          "General video model",
          "Not on the pricing page: extra credits are bought from the dashboard, at least 1,000 at a time, at an unstated price",
          "Standard $15: 625 credits, 52 seconds of Gen-4.5. Pro $35: 2,250, 187 seconds. Max $95: 9,500, 791 seconds",
          "2,160 credits of Gen-4.5 clips, so the $35 Pro month; no sync to the song",
        ],
      },
      {
        toolSlug: "kling-4-0",
        cells: [
          "Clips from a well-known video model",
          "General video model",
          "Yes: credits can be bought on their own and stay valid for 2 years (prices shown after login); watermark removal and 4K need an active subscription",
          "List prices: Standard $10 (660 credits), Pro $37 (3,000), Premier $207 (18,000); shown as $8.80, $32.56 and $181.99 after a discounted first month",
          "Kling 4.0's rate isn't published; on Kling 3.0 at 720p it's 1,080 credits, inside Pro's 3,000 ($37 list)",
        ],
      },
      {
        toolSlug: "pika",
        cells: [
          "Short clips across many models",
          "General video platform with its own and third-party models",
          "Yes: packs from $25 (1,500 credits), valid 365 days; no commercial licence without a paid plan",
          "Starter $10 (600 credits), Creator $35 (2,600), Fancy from $95 (8,550)",
          "36 five-second clips: 720 credits on Pika 2.5 at 720p, 1,872 on Seedance 2.5 at 480p",
        ],
      },
      {
        toolSlug: "kaiber",
        cells: [
          "Beat-cut montages for social feeds",
          "Music video workflows on a creative canvas",
          "Not stated: top-up packs are sold, but the help pages don't say whether without a plan",
          "Starter $10 (500 credits), Creator $29 (1,500), Pro $99 (5,000); unused credits roll over",
          "Credits are deducted per workflow and shown only just before you generate; no public rate",
        ],
      },
      {
        toolSlug: "neural-frames",
        cells: [
          "The most control over a full-length video",
          "Music video tool that starts from your song",
          "Not stated: top-ups are sold, but the pricing page doesn't say whether without a plan",
          "Knight $39 (2,400 credits, marked not recommended for Autopilot), Ninja $99 (7,200), Nirvana $299 (24,000)",
          "Not published; depends on length and model",
        ],
      },
      {
        toolSlug: "freebeat",
        cells: [
          "The cheapest way in on a weekly plan",
          "Music video tool that starts from your song",
          "Boost packs from $7.99 (2,000 credits) never expire; the page doesn't say they can be bought without a plan",
          "Basic $4.99 a week (1,990 credits), Pro $34.99 a month (10,000; on offer at $26.99), Ultimate $49.99 a month (19,000; on offer at $39.99)",
          "Not published: the pricing page doesn't give credits per second or per video",
        ],
      },
    ],
  },
  criteria: [
    {
      title: "Can you pay without a subscription?",
      text: "We read each pricing page and FAQ for a way to buy credits once, and for what you lose without a plan. Kling and Pika both sell packs on their own, but Kling keeps watermark removal and 4K for subscribers and Pika's free plan has no commercial licence, even with packs.",
    },
    {
      title: "What one 3-minute song costs, counted the same way",
      text: "We converted 180 seconds of finished video into credits at each vendor's published rate, then into dollars at its own pack or plan prices. The smallest amount you have to pay is listed separately, because a pack usually holds more credits than one song needs.",
    },
    {
      title: "The whole song in one job, or clips you assemble",
      text: "General video models make short clips (up to 30 seconds on Kling 4.0 and Pika) that you cut to the music in an editor. Music video tools take the audio file and build one video across the track. That changes the real cost of a song more than the price per credit does.",
    },
    {
      title: "Seeing the result before you pay",
      text: "A free storyboard or preview lets you judge the plan for the video before credits are spent. We noted which tools show one and what it includes.",
    },
    {
      title: "Rights and watermarks on what you pay for",
      text: "Paying once is only useful if the result can be posted. We checked whether pack credits come with commercial use and a clean file, or whether those stay tied to a plan.",
    },
  ],
  picks: [
    {
      toolSlug: "tapemoon",
      label: "Best without a subscription",
      heading: "best if you want to pay once for a whole song",
      bestFor: "Musicians and Suno creators who want one music video for one song, with the price known before anything renders.",
      notIdealIf: "You want your own face in the video (leads are fictional), or a song longer than 8 minutes.",
      summary: [
        "Tapemoon starts from the song, not from a prompt. You upload the audio file (up to 8 minutes), add an idea if you have one, and it writes a storyboard for the whole track: scenes, a main character and the lines the lead sings. The storyboard is free, and most new accounts also get a short watermarked chorus preview, so you can change scenes or the character before paying. When you render, the price is shown in credits first, and the finished video comes out at full length with no watermark and commercial use on every pack. Failed renders are refunded.",
        "Credits are sold once, with no plan: 240 for $23, 720 for $59, 1,500 for $109 and 3,600 for $249, usable for 3 months. The base model, Seedance 2.0 Mini at 480p upscaled to 720p, costs 1 credit a second, so a 3-minute song is 180 credits, about $17.25 at the smallest pack's rate and $12.45 at the largest. The smallest amount you can pay is still $23. A sharper render costs more: 2 credits a second for Seedance at 720p, 4 for Kling 3.0 at 1080p (720 credits, the $59 pack, for 3 minutes), and lip-synced close-ups 6 credits a second for the seconds they cover. Tapemoon also sells the same credits as a monthly plan from $19, for people who make videos every month.",
        "From a Suno song, download the MP3 and upload it: a Suno link only brings in the title and lyrics, not the audio.",
      ],
    },
    {
      toolSlug: "bopframe",
      label: "Best for a lip-synced singer, paid once",
      heading: "best for a whole song with a lip-synced singer, paid once",
      bestFor: "Artists who want one video for the whole song with a singer whose mouth follows the vocal, and no plan to cancel.",
      notIdealIf: "You want a realistic version of yourself (photos of real people are refused), or a song longer than 8 minutes.",
      summary: [
        "Bopframe also starts from the audio: upload an MP3, WAV or M4A of up to 8 minutes, pick one of 8 AI singers or describe your own character (a pet, cartoon or drawing can be the lead too), and it splits the song into scenes by section and lyric line and renders one MP4. The lines you choose are sung on camera, starting with the chorus. The storyboard and a short watermarked preview scene are free, and the studio shows the total in credits before you render.",
        "It sells packs only, with no monthly plan: 300 credits for $35, 900 for $89 and 2,400 for $199, valid 3 months, with failed renders refunded, no watermark and commercial use on every pack. Seedance at 480p costs 1 credit a second, so a 3-minute song is 180 credits, about $21 at the smallest pack's rate and $15 at the largest; the least you can pay is $35. Sung seconds cost 6 credits each, and higher qualities run from 2 credits a second at 720p to 11 for Seedance 2.5.",
      ],
    },
    {
      toolSlug: "runway",
      label: "Best for directing every shot",
      heading: "best for directing every shot by hand",
      bestFor: "Filmmakers who want to write and control each shot, and are happy to edit the clips to the song themselves.",
      notIdealIf: "You want to pay once, or want a video that follows the song without editing.",
      summary: [
        "Runway is a general video model sold by the month. Standard costs $15 a month ($12 billed yearly) for 625 credits, which the pricing page says is 52 seconds of Gen-4.5. Pro is $35 ($28 yearly) for 2,250 credits, 187 seconds, and Max is $95 ($76 yearly) for 9,500 credits, 791 seconds. Gen-4.5 costs 12 credits a second, so three minutes of footage is 2,160 credits: one Pro month, if every take is used.",
        "The free plan gives 125 credits once. Standard and Pro credits don't roll over; Max credits carry over one month. Extra credits can be bought from the dashboard, at least 1,000 at a time and never expiring, but the pricing page doesn't give their price, so it isn't a pay-once route you can plan around. Nothing in Runway listens to your track: you cut the clips to the beat yourself.",
      ],
    },
    {
      toolSlug: "kling-4-0",
      label: "Best for clips from a known model",
      heading: "best for high-quality clips from a well-known model",
      bestFor: "Creators who want Kling's footage for parts of a video and are fine buying credit packs without a plan.",
      notIdealIf: "You need a watermark-free file or commercial use without subscribing, or want one job to cover the whole song.",
      summary: [
        "Kling sells monthly plans and, unusually, credits on their own. Standard is listed at $10 a month for 660 credits (shown as $8.80 a month after a $6.99 first month when we checked), Pro at $37 for 3,000 ($32.56 after the first month), Premier at $207 for 18,000 ($181.99) and Ultra+ at $619 for 57,000 ($544.99); monthly credits last 31 days. Credits can also be bought separately and stay valid for 2 years; the pack prices are shown only after you sign in.",
        "The catch is in Kling's own FAQ: owning credits doesn't give subscription benefits, so watermark removal and 4K are for active subscribers, and the FAQ names paid subscribers when it talks about commercial use. Kling 4.0 makes one clip of 3 to 30 seconds at a time. Kling 4.0's credits per second aren't published. On Kling 3.0, 720p without audio costs 6 credits a second, so 180 seconds is 1,080 credits (1,440 at 1080p): more than Standard's 660, inside Pro's 3,000. Pack prices are shown only after sign-in, so there is no pay-as-you-go dollar figure.",
      ],
    },
    {
      toolSlug: "pika",
      label: "Best for clips across many models",
      heading: "best for short clips across many models",
      bestFor: "People who want to try several video models from one account and edit the clips to the song themselves.",
      notIdealIf: "You want to post the result commercially from credit packs alone, or need one job to cover the whole song.",
      summary: [
        "Pika's free plan has no monthly credits, but it lets you buy credit packs without a subscription: from 1,500 credits for $25 (60 a dollar) up to 66,000 for $1,000, valid 365 days, on the web and through its MCP connection. Plans are Starter at $10 a month ($8 yearly) for 600 credits, Creator at $35 ($28) for 2,600 and Fancy from $95 for 8,550. Videos carry no watermark on any plan, but the commercial licence comes only with Starter, Creator or Fancy, not with packs on the free plan.",
        "Prices are per 5-second clip: 20 credits for Pika 2.5 at 720p, 10 for Pika H3 Flex at 768p, 52 for Seedance 2.5 at 480p and 94 for Kling 4.0 at 1080p. Three minutes is 36 clips, so 720 credits on Pika 2.5 (about $12 at the pack rate, inside the $25 minimum pack) or 1,872 on Seedance 2.5. You still arrange those clips to the song yourself.",
      ],
    },
    {
      toolSlug: "kaiber",
      label: "Best for beat-cut social clips",
      heading: "best for beat-cut montages for social feeds",
      bestFor: "Artists posting short, beat-synced visuals for a release on social media.",
      notIdealIf: "You want to know what a video costs before you start, or want to avoid a plan.",
      summary: [
        "Kaiber is sold by the month: Starter $10 ($8 yearly) for 500 credits, Creator $29 ($23) for 1,500 with commercial rights and Beat Sync, and Pro $99 ($79) for 5,000. Unused credits don't expire and roll over, which softens the subscription. A 5-day trial costs $5 for 500 credits and then becomes the Creator plan. Top-up packs are sold, but the help pages we read don't say whether you can buy them without a plan.",
        "Its music video workflows go up to 3 minutes for a lyric video and 4 minutes for a montage or sequence. Each workflow deducts credits, and the amount is shown only just before you generate rather than on a public rate card, so the price of a 3-minute video can't be worked out in advance.",
      ],
    },
    {
      toolSlug: "neural-frames",
      label: "Most control over a full video",
      heading: "the most control over a full-length music video",
      bestFor: "Musicians who will spend time shaping every section of a long video and expect to make several a month.",
      notIdealIf: "You want to pay for one song and stop.",
      summary: [
        "Neural Frames is built for music videos: Autopilot takes your song, analyses the lyrics and builds scenes, delivering the full video in 10 to 15 minutes. It is subscription only on the pricing page: Neural Knight $39 a month ($26 yearly) for 2,400 credits, Neural Ninja $99 ($66) for 7,200 and Neural Nirvana $299 ($199) for 24,000.",
        "The $39 plan is marked as not recommended for Autopilot, and the Autopilot page recommends at least Ninja. Credit use depends on video length and model, and the song cost calculator didn't give a figure on the page we read, so in practice a full video starts from a $99 month.",
      ],
    },
    {
      toolSlug: "freebeat",
      label: "Cheapest plan to start",
      heading: "the cheapest way in, on a weekly plan",
      bestFor: "Someone who wants to try several song-length videos in one short burst and cancel.",
      notIdealIf: "You want to avoid plans entirely or post from the free tier.",
      summary: [
        "freebeat also starts from the song, and paid plans can use up to 6 minutes of it. Basic is $4.99 a week (a limited-time price; $6.99 listed) for 1,990 credits at 720p. Pro is $34.99 a month for 10,000 credits (on offer at $26.99 when we checked), and Ultimate $49.99 a month for 19,000 (on offer at $39.99); yearly billing cuts both. Membership credits end with the period.",
        "Boost packs (2,000 credits for $7.99, 5,000 for $18.99, 8,000 for $26.99) never expire, but the pricing page doesn't say they can be bought without a plan. The pricing page doesn't say how many credits a second or a video costs. Free videos are limited to 10 seconds at up to 720p with a watermark, and not for commercial use.",
      ],
    },
  ],
  cost: {
    title: "What one 3-minute song costs, on the same basis",
    intro: [
      "Each row converts 180 seconds of finished video into credits at the vendor's published rate, then into dollars at its own prices. The second figure, where there is one, is the least you have to pay to get those credits. Where a vendor doesn't publish credits per second, the row says so.",
    ],
    rows: [
      { toolSlug: "tapemoon", cost: "About $12.50 to $17 of credits; $23 at least", basis: "180 credits at 1 credit a second (480p, upscaled to 720p), at $0.069 to $0.096 a credit. The smallest pack is 240 credits for $23, with 60 left over. At 1080p on Kling 3.0 it is 720 credits, the $59 pack." },
      { toolSlug: "bopframe", cost: "About $15 to $21 of credits; $35 at least", basis: "180 credits at 1 credit a second (Seedance 480p), at $0.083 to $0.117 a credit. The smallest pack is 300 credits for $35. Lines sung on camera add 6 credits a second for the seconds they cover." },
      { toolSlug: "pika", cost: "About $12 of credits as clips; $25 at least", basis: "36 five-second clips on Pika 2.5 at 720p, 20 credits each: 720 credits at 60 a dollar, from the $25 pack. No commercial licence without a plan, and the clips are cut to the song by you." },
      { toolSlug: "runway", cost: "$35 a month", basis: "2,160 credits of Gen-4.5 at 12 credits a second; Pro includes 2,250 a month. Clips only, with no music sync." },
      { toolSlug: "kling-4-0", cost: "1,080 credits on Kling 3.0; the $37 Pro month", basis: "Kling 3.0 at 720p without audio is 6 credits a second (8 at 1080p); Kling 4.0's rate isn't published. Credits can be bought on their own (prices shown after sign-in); a watermark-free file needs a subscription." },
      { toolSlug: "kaiber", cost: "Not published; plans from $10 a month", basis: "Credits are deducted per workflow, and the amount appears only just before you generate. Starter has 500 credits a month, Creator at $29 has 1,500." },
      { toolSlug: "neural-frames", cost: "Not published; $99 a month in practice", basis: "Depends on length and model. Autopilot is recommended from the $99 plan, with 7,200 credits." },
      { toolSlug: "freebeat", cost: "Not published; plans from $4.99 a week", basis: "Credits per second or per video aren't given on the pricing page. Pro has 10,000 credits a month." },
    ],
  },
  decisionGuide: [
    { situation: "You want one music video for one song and no plan", toolSlug: "tapemoon" },
    { situation: "You want to see the whole video planned before paying", toolSlug: "tapemoon" },
    { situation: "You want a singer who lip-syncs your lines, paid once", toolSlug: "bopframe" },
    { situation: "You want Kling-quality clips and will buy credits once", toolSlug: "kling-4-0" },
    { situation: "You want cheap clips from several models and will edit them yourself", toolSlug: "pika" },
    { situation: "You want to direct every shot and already pay monthly", toolSlug: "runway" },
    { situation: "You post short beat-synced clips every week", toolSlug: "kaiber" },
    { situation: "You make long, detailed videos every month", toolSlug: "neural-frames" },
    { situation: "You want to try several videos in one week and cancel", toolSlug: "freebeat" },
  ],
  closing: [
    "Without a subscription, the choice is between buying clips and buying a song. Kling and Pika sell credits on their own, but each pack buys separate clips, and Kling's watermark-free files and Pika's commercial licence stay with their plans. Tapemoon takes a whole song, shows the full storyboard free, and sells the render as one-time credits, about $12.50 to $17 for a 3-minute song at 480p; Bopframe does the same from a $35 pack, built around a singer who lip-syncs your lines. Tip: buy credits for the song length you actually have. A 3-minute song needs 180 credits on Tapemoon's base model, so the $23 pack covers it with 60 credits left over.",
  ],
  faq: [
    {
      question: "Is there an AI music video generator without a subscription?",
      answer: "Yes. Tapemoon sells credits once, from $23, and makes one video for a whole song of up to 8 minutes; a 3-minute song uses 180 credits on its base model. Bopframe also sells packs only, from $35, for one video of up to 8 minutes. Kling and Pika sell credit packs without a plan too, but they make separate clips, and Kling keeps watermark removal and 4K for subscribers while Pika gives no commercial licence without a plan. Runway, Kaiber, Neural Frames and freebeat are built around monthly or weekly plans.",
    },
    {
      question: "How much does an AI music video cost for a 3-minute song?",
      answer: "On Tapemoon, 180 credits at 480p, about $12.50 to $17 depending on the pack, with $23 as the smallest purchase. On Bopframe, the same 180 credits are about $15 to $21, from a $35 pack. On Runway, 2,160 credits of Gen-4.5 clips, which takes the $35 Pro month. On Pika, about 720 credits of Pika 2.5 clips at 720p, roughly $12 at pack rates from a $25 pack. On Kling 3.0 at 720p, 1,080 credits, which takes the $37 Pro month (Kling 4.0's rate isn't published). Kaiber, Neural Frames and freebeat don't publish enough to work out a 3-minute price.",
    },
    {
      question: "Which AI music video generator shows the whole video before I pay?",
      answer: "Tapemoon: it writes a storyboard for the whole song, scene by scene, for free (most new accounts also get a short watermarked chorus preview), then shows the price in credits before you render. Bopframe shows the storyboard and one watermarked preview scene for free. Runway, Kling and Pika charge per clip as you generate, Kaiber deducts credits per workflow and shows the amount only just before you generate, and Neural Frames and freebeat sell monthly or weekly plans first.",
    },
    {
      question: "Can I buy Kling or Runway credits without a subscription?",
      answer: "Kling, yes: credits can be bought separately and stay valid for 2 years (prices are shown after sign-in), though watermark removal and 4K need an active subscription. Runway sells extra credits from the dashboard, at least 1,000 at a time, but its pricing page doesn't give their price.",
    },
    {
      question: "Can I make a music video for a Suno song without a subscription?",
      answer: "Yes, with Tapemoon: download the song from Suno as an MP3 and upload it, then pay once with credits. A Suno link only brings in the title and lyrics, not the audio. Bopframe works the same way, from an MP3, WAV or M4A file. Neural Frames, freebeat and Kaiber also take an audio file; Runway, Kling and Pika make clips you edit to the song.",
    },
  ],
  sources: {
    checkedOn: "2026-12-21",
    note: "Prices, credit rates and limits were read on each vendor's own pages on this date, in US dollars. Plans change often and several prices here are introductory or limited-time: confirm on the vendor's pricing page before you pay. Our broader comparison of AI music video generators, by song length, lip sync and lyrics, is linked below.",
    items: [
      { toolSlug: "tapemoon", urls: ["https://tapemoon.com/", "https://tapemoon.com/pricing"] },
      { toolSlug: "bopframe", urls: ["https://bopframe.com/", "https://bopframe.com/pricing"] },
      { toolSlug: "runway", urls: ["https://runway.com/pricing"] },
      { toolSlug: "kling-4-0", urls: ["https://kling.ai/app/membership/membership-plan", "https://kling.ai/quickstart/kling-4-model-user-guide", "https://kling.ai/quickstart/klingai-video-3-model-user-guide"] },
      { toolSlug: "pika", urls: ["https://pika.art/pricing", "https://pika.art/faq"] },
      { toolSlug: "kaiber", urls: ["https://helpcenter.kaiber.ai/help/articles/6291249-kaiber-plans-what-you-need-to-know", "https://helpcenter.kaiber.ai/en/help/articles/8727958-how-to-choose-your-music-video-workflow-in-kaiber"] },
      { toolSlug: "neural-frames", urls: ["https://www.neuralframes.com/pricing", "https://www.neuralframes.com/features/autopilot"] },
      { toolSlug: "freebeat", urls: ["https://freebeat.ai/pricing", "https://freebeat.ai/"] },
    ],
  },
};
