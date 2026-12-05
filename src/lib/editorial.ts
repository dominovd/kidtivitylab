export interface ListingEditorial {
  /** Overrides the page H1. */
  h1?: string;
  /** Overrides the <title>. `{count}` is replaced with the activity count. */
  metaTitle?: string;
  intro?: string;
  quickPicks?: { label: string; activityId: string; reason: string }[];
  quickPicksHeading?: string;
  quickPicksIntro?: string;
  allActivitiesHeading?: string;
  guideHeading?: string;
  guideIntro?: string;
  guideKicker?: string;
  guideTips?: { title: string; text: string }[];
  faqs?: { question: string; answer: string }[];
  faqHeading?: string;
  faqKicker?: string;
  /** Overrides the template meta description. `{count}` is replaced with the activity count. */
  metaDescription?: string;
  /** Developmental milestones mapped to activities that practice them. */
  milestones?: {
    kicker?: string;
    heading: string;
    intro: string;
    source: { label: string; url: string };
    note?: string;
    items: { area: string; milestone: string; activityIds: string[]; extra?: { label: string; href: string } }[];
  };
  /** Groups the full activity list by each activity's primary (first) goal. */
  skillGroups?: { goal: string; heading: string; text: string }[];
  /** Hand-picked links to tools and articles for this page, rendered with a one-line reason. */
  moreLinks?: { label: string; href: string; text: string }[];
}

export const SITUATION_EDITORIAL: Record<string, ListingEditorial> = {
  indoor: {
    quickPicksHeading: 'Match the activity to the room',
    quickPicksIntro: 'Start with the space, noise level, and attention span you actually have today.',
    quickPicks: [
      { label: 'For a clear patch of floor', activityId: 'masking-tape-shape-jump', reason: 'A few tape outlines create a short, energetic game without sending children running through the whole home.' },
      { label: 'For the kitchen table', activityId: 'muffin-tin-color-sort', reason: 'A contained sorting setup gives small hands a focused job and takes only minutes to prepare.' },
      { label: 'For open-ended pretend play', activityId: 'painters-tape-road', reason: 'The route can grow around furniture and keep changing as new destinations enter the story.' },
    ],
    guideKicker: 'Use the home you have',
    guideHeading: 'Choosing indoor play without creating more work',
    guideIntro: 'The best indoor activity fits the current room and ends before everyone is tired of it.',
    guideTips: [
      { title: 'Protect one clear zone', text: 'A single rug or table is easier to supervise and reset than an activity spread through every room.' },
      { title: 'Alternate noise levels', text: 'Follow marching or jumping with sorting, stories, or a simple observation game.' },
      { title: 'Keep setup visible', text: 'Put out only the first few materials; add more when the child shows what they want to do.' },
    ],
    faqHeading: 'Indoor play questions',
    faqs: [
      { question: 'What can children do indoors without screens?', answer: 'Try movement cues, pretend roads, sorting, forts, storytelling, music, or simple cause-and-effect play. Choose one clear invitation rather than presenting many options at once.' },
      { question: 'How can children burn energy in a small space?', answer: 'Use controlled movements such as animal walks, shape jumps, balance poses, or underarm sock tossing after clearing a safe area.' },
    ],
  },
  outdoor: {
    quickPicksHeading: 'Three ways to use the fresh air',
    quickPicksIntro: 'Explore, create, or move—the setting does most of the work.',
    quickPicks: [
      { label: 'For curious explorers', activityId: 'nature-scavenger-hunt', reason: 'Open-ended clues help children notice texture, shape, sound, and color in a familiar place.' },
      { label: 'For a hot day', activityId: 'water-painting', reason: 'Plain water creates instant marks and an automatically renewing canvas with almost no cleanup.' },
      { label: 'For big movement', activityId: 'sidewalk-chalk-obstacle-course', reason: 'Children can follow, repeat, and then redesign a route built to fit the available pavement.' },
    ],
    guideKicker: 'Before heading out',
    guideHeading: 'Let the setting choose the activity',
    guideIntro: 'Sun, surface, boundaries, and available shade matter more outdoors than an elaborate supply list.',
    guideTips: [
      { title: 'Name the boundary first', text: 'Show exactly where children may move before introducing the exciting part of the game.' },
      { title: 'Check the ground', text: 'Look for traffic, water, hot surfaces, loose gravel, animal waste, and tripping hazards.' },
      { title: 'Bring the basic three', text: 'Water to drink, sun protection, and a small towel solve more problems than extra craft supplies.' },
    ],
    faqHeading: 'Outdoor activity questions',
    faqs: [
      { question: 'What are easy outdoor activities with no play equipment?', answer: 'Animal walks, sensory observation, cloud stories, color hunts, and collecting permitted fallen natural objects need little or nothing.' },
      { question: 'How long should outdoor play last?', answer: 'There is no required duration. Consider weather, shade, the child’s comfort, and whether interest is still genuine rather than trying to reach a fixed time.' },
    ],
  },
  'road-trip': {
    intro: 'Travel games that keep eyes up and conversation moving. These ideas use passing scenery, words, and imagination—nothing that can roll under a seat.',
    allActivitiesHeading: 'Games for the miles between stops',
    guideKicker: 'A smoother journey',
    guideHeading: 'Use travel games in short rounds',
    guideIntro: 'A game does not need to occupy the whole drive. Save a few distinct ideas for the moments when patience starts to thin.',
    guideTips: [
      { title: 'Passengers play; drivers drive', text: 'The driver should never search signs, check answers, or manage materials.' },
      { title: 'Finish while it is still fun', text: 'Pause a successful game and return to it later instead of stretching it until children lose interest.' },
      { title: 'Make mixed ages a team', text: 'Let early readers spot shapes or colors while older children handle letters and longer clues.' },
    ],
    faqHeading: 'Screen-free travel game FAQ',
    faqs: [
      { question: 'What road-trip games need no supplies?', answer: 'I Spy, Story Chain, alphabet spotting, category naming, and collaborative “what happens next?” stories can all begin immediately.' },
      { question: 'What if a child gets carsick?', answer: 'Avoid books and close visual tasks. Choose conversation, music, storytelling, or looking toward distant scenery, and follow medical advice for persistent symptoms.' },
    ],
  },
  'sick-day': {
    quickPicksHeading: 'Choose by how much energy is available',
    quickPicksIntro: 'Comfort comes first; an activity is optional and can stop after one minute.',
    quickPicks: [
      { label: 'For tired hands', activityId: 'pom-pom-whisk-rescue', reason: 'The contained task can sit on a tray or lap and offers a small, visible goal.' },
      { label: 'For company without movement', activityId: 'story-chain', reason: 'A child can contribute one word, choose a character, or simply listen.' },
      { label: 'For a cozy reset', activityId: 'blanket-fort-reading-den', reason: 'A simple couch den makes rest feel intentional without requiring active play.' },
    ],
    guideKicker: 'Recovery leads',
    guideHeading: 'Keep sick-day play genuinely low pressure',
    guideIntro: 'The goal is not enrichment or productivity. Offer comfort, a little novelty, and an easy way to say no.',
    guideTips: [
      { title: 'Shrink the setup', text: 'Use a tray, couch corner, or bedside basket so the child does not need to relocate.' },
      { title: 'Avoid shared sensory materials', text: 'Choose washable personal items and clean high-touch tools before another child uses them.' },
      { title: 'Watch the child, not the plan', text: 'Stop if fatigue, pain, breathing, fever, or mood worsens and seek appropriate medical care when needed.' },
    ],
    faqHeading: 'Gentle sick-day activity questions',
    faqs: [
      { question: 'What can a sick child do besides watch television?', answer: 'Audiobooks, simple stories, sticker-free sorting, a calm sensory bottle, looking through photos, and quiet conversation can offer variety with little physical demand.' },
      { question: 'Should I encourage play when my child is ill?', answer: 'Offer rather than insist. Rest, fluids, comfort, and medical guidance take priority; quiet play is useful only when the child wants it.' },
    ],
  },
  'birthday-party': {
    quickPicksHeading: 'Pick by the moment in the party',
    quickPicksIntro: 'Every party has three phases: arrivals, the energy peak, and the wind-down before cake. Plan one game for each.',
    quickPicks: [
      { label: 'While guests arrive', activityId: 'picture-clue-treasure-hunt', reason: 'Early arrivals join the hunt one by one — nobody waits awkwardly for the party to start.' },
      { label: 'For the energy peak', activityId: 'freeze-dance', reason: 'Everyone plays at once, nobody is eliminated for long, and the adult controls the volume with the pause button.' },
      { label: 'To calm the room before cake', activityId: 'sleeping-lions', reason: 'The whole group lies still on purpose — the only party game where quiet is the goal.' },
    ],
    guideKicker: 'Party survival',
    guideHeading: 'Running games for a room full of excited kids',
    guideIntro: 'Party games fail for predictable reasons: rules explained too long, eliminated kids with nothing to do, and prizes that matter more than playing.',
    guideTips: [
      { title: 'Demonstrate, don’t explain', text: 'Play one fast example round yourself. Thirty seconds of showing beats three minutes of telling a crowd of five-year-olds.' },
      { title: 'Avoid true elimination', text: 'Kids who are "out" should re-enter within a round — collecting points, judging, or doing a silly task — or the game ends with most guests bored.' },
      { title: 'Plan more games than you need', text: 'Have five ready, expect to use three. Cut a game the moment energy dips instead of pushing it to the planned end.' },
    ],
    faqHeading: 'Birthday party game questions',
    faqs: [
      { question: 'How many games do I need for a 2-hour birthday party?', answer: 'Three to four organized games of 10–15 minutes each is usually enough, spaced between free play, food, and cake. Keep one or two backups ready in case a game ends early.' },
      { question: 'What party games work for mixed ages?', answer: 'Choose games where each child performs at their own level rather than competing head-to-head: freeze dance, treasure hunts with picture clues, cooperative balloon games, and Sleeping Lions all scale across ages.' },
      { question: 'Do party games need prizes?', answer: 'No — and skipping individual prizes avoids most party tears. If you want rewards, give the same small favor to everyone at the end, tied to the whole set of games rather than winning one.' },
    ],
  },
  'quiet-time': {
    quickPicksHeading: 'Different kinds of quiet',
    quickPicksIntro: 'Quiet time may mean focused hands, a soothing visual, or a shared story—not complete silence.',
    quickPicks: [
      { label: 'For focused fingers', activityId: 'muffin-tin-color-sort', reason: 'Repeated sorting creates a predictable tabletop rhythm for younger children.' },
      { label: 'For watching and breathing', activityId: 'calm-down-sensory-bottle', reason: 'The slow fall of glitter gives eyes one uncomplicated place to rest.' },
      { label: 'For connection', activityId: 'story-chain', reason: 'Taking one sentence at a time keeps bodies still while imaginations remain active.' },
    ],
    guideKicker: 'Lower the volume gradually',
    guideHeading: 'Build a transition instead of demanding calm',
    guideIntro: 'Children often settle more easily when the environment changes first and expectations stay concrete.',
    guideTips: [
      { title: 'Reduce choices', text: 'Present one or two calm invitations rather than a shelf full of possibilities.' },
      { title: 'Signal the change', text: 'Dim one light, move to a smaller space, or use the same short song before quiet time.' },
      { title: 'Allow quiet movement', text: 'Rocking, squeezing a cushion, or working with the hands may help a child regulate better than forced stillness.' },
    ],
    faqHeading: 'Quiet-time questions',
    faqs: [
      { question: 'How long should quiet time be?', answer: 'Start with a period the child can succeed at—even five or ten minutes. Extend it gradually only if the routine remains comfortable.' },
      { question: 'What if my child will not stay in one place?', answer: 'Define a safe area rather than one seat and offer low-energy movement such as carrying books, arranging cushions, or walking a taped line slowly.' },
    ],
  },
};

export const AGE_EDITORIAL: Record<string, ListingEditorial> = {
  '1-year-olds': {
    intro: 'One-year-olds learn through repeating simple actions: drop, pull, carry, bang, fill, and empty. These activities keep the goal obvious and the adult close.',
    guideKicker: 'At this stage',
    guideHeading: 'What makes an activity work for a one-year-old',
    guideTips: [
      { title: 'Make safety visible', text: 'Assume materials may be mouthed. Use large pieces, shallow water, stable containers, and hands-on supervision.' },
      { title: 'Expect a short encounter', text: 'Two interested minutes followed by a return later can be more realistic than one long session.' },
      { title: 'Let repetition be the activity', text: 'Emptying and refilling the same container is meaningful practice, not a failure to progress.' },
    ],
    faqHeading: 'Activities for one-year-olds: common questions',
    faqs: [
      { question: 'How much adult help does a one-year-old need?', answer: 'Usually close, active supervision. Prepare the environment, model one action, and remain near enough to intervene immediately.' },
      { question: 'Why does my toddler only dump everything out?', answer: 'Dumping explores gravity, sound, quantity, and control. Offer a clear container and make putting pieces back a separate invitation.' },
    ],
  },
  '2-year-olds': {
    intro: 'Two-year-olds want independence but still need simple boundaries. Look for activities with one clear action, room to repeat it, and an easy version of “I do it.”',
    guideKicker: 'Toddler logic',
    guideHeading: 'Plan for movement, imitation, and strong opinions',
    guideTips: [
      { title: 'Give one direction at a time', text: 'Show the first action instead of explaining the whole game before it begins.' },
      { title: 'Offer controlled choices', text: '“Blue or yellow?” is easier to act on than “What do you want to do?”' },
      { title: 'End with participation', text: 'Carry one cushion, peel one tape strip, or drop pieces into a box so cleanup feels like the last turn.' },
    ],
    faqHeading: 'Playing with a two-year-old',
    faqs: [
      { question: 'Why does my two-year-old change the rules?', answer: 'Toddlers are exploring materials before following shared plans. Describe what they are doing and join the new version when it is safe.' },
      { question: 'What activities hold a toddler’s attention?', answer: 'Immediate cause and effect, water, carrying, posting, pretend imitation, and big movement tend to work better than tasks with delayed results.' },
    ],
  },
  '3-year-olds': {
    intro: 'Three-year-olds can hold a short sequence, enter pretend worlds, and practise rules—especially when the game still leaves room for their own idea.',
    guideKicker: 'Preschool momentum',
    guideHeading: 'Use a clear start and an open middle',
    guideTips: [
      { title: 'Model the first round', text: 'Playing once together communicates more than a long explanation.' },
      { title: 'Build in a job', text: 'Caller, collector, builder, and helper roles give a three-year-old meaningful control.' },
      { title: 'Keep rules flexible', text: 'Preserve safety boundaries, but allow the child to rename, reorder, or extend the game.' },
    ],
    faqHeading: 'Activity questions for age three',
    faqs: [
      { question: 'How many steps can a three-year-old follow?', answer: 'Many can manage two related steps with a visual cue or demonstration. Reduce the sequence when the child is tired or excited.' },
      { question: 'Should activities teach letters and numbers?', answer: 'They can include them, but conversation, movement, pretend play, sorting, and problem-solving are equally valuable foundations.' },
    ],
  },
  '4-year-olds': {
    intro: 'At four, children often enjoy richer pretend play, small challenges, and being trusted with a real role. The strongest ideas let them plan as well as participate.',
    guideKicker: 'Growing independence',
    guideHeading: 'Move from following the game to shaping it',
    guideTips: [
      { title: 'Invite a prediction', text: 'Ask what might happen before adding water, moving the light, or changing the route.' },
      { title: 'Hand over one decision', text: 'Let the child choose the next obstacle, character, clue, or destination.' },
      { title: 'Talk about strategy', text: '“What could we try differently?” builds more flexible thinking than immediately supplying the answer.' },
    ],
    faqHeading: 'Activities for four-year-olds',
    faqs: [
      { question: 'How can I encourage independent play at four?', answer: 'Begin together, define where materials stay, and step back while remaining available. Open-ended worlds and familiar sorting tasks are easier to continue alone.' },
      { question: 'What if losing ruins every game?', answer: 'Use cooperative goals, personal bests, or games without winners while the child practises handling small disappointments.' },
    ],
  },
  '5-year-olds': {
    intro: 'Five-year-olds can remember more rules, explain their choices, and stay with a shared project longer. Many are in their kindergarten year, so the best activities mix big movement, real conversation, counting, letters, and pretend play without feeling like homework.',
    metaDescription: '{count} games and activities for 5-year-olds, grouped by skill: active games, fine motor, language and early literacy, math and science, pretend play, and self-control. Matched to CDC milestones for age 5.',
    quickPicksHeading: 'Three good places to start',
    quickPicksIntro: 'One game with rules, one for words and stories, and one for thinking things through.',
    quickPicks: [
      { label: 'For practicing rules', activityId: 'four-corners', reason: 'Simple rules, quick rounds, and counting out loud. Children can take over as the caller once they know the game.' },
      { label: 'For language', activityId: 'story-chain', reason: 'Each player adds one sentence, so the child practices sequencing events and listening before speaking.' },
      { label: 'For problem-solving', activityId: 'picture-clue-treasure-hunt', reason: 'Picture clues let pre-readers follow a chain of steps on their own, which holds attention longer than a single task.' },
    ],
    milestones: {
      kicker: 'Development at five',
      heading: 'What five-year-olds are working on',
      intro: 'These are milestones from the CDC checklist for age 5, next to activities on this site that practice each skill through play.',
      source: { label: 'CDC: Important milestones by 5 years', url: 'https://www.cdc.gov/ncbddd/actearly/milestones/milestones-5yr.html' },
      note: 'CDC milestones describe what most children (75% or more) can do by this age. If your child is not doing several of them, or loses skills they had, talk to your pediatrician.',
      items: [
        { area: 'Social and emotional', milestone: 'Follows rules and takes turns in games with other children', activityIds: ['homemade-board-game', 'four-corners', 'musical-cushions'] },
        { area: 'Social and emotional', milestone: 'Sings, dances, or acts for you', activityIds: ['charades-for-kids', 'freeze-dance', 'shadow-puppet-theater'] },
        { area: 'Social and emotional', milestone: 'Does simple chores, like matching socks or clearing the table', activityIds: ['sock-match-sort', 'corn-husking-station'] },
        { area: 'Language', milestone: 'Tells a story with at least two events and answers simple questions about a story', activityIds: ['story-chain', 'teddy-bear-checkup', 'blanket-fort-reading-den'] },
        { area: 'Language', milestone: 'Keeps a conversation going for more than three back-and-forth exchanges and recognizes simple rhymes', activityIds: ['rhyme-match-basket', 'rhyme-or-not-hop', 'five-things'], extra: { label: 'Rhyming games in Kidtivity Learn', href: '/learn/' } },
        { area: 'Thinking', milestone: 'Counts to 10 and names some numbers between 1 and 5', activityIds: ['roll-and-build-tower', 'hopscotch-number-hop', 'hide-and-seek'] },
        { area: 'Thinking', milestone: 'Names some letters and writes some letters of their name', activityIds: ['name-puzzle', 'salt-tray-writing', 'license-plate-alphabet'] },
        { area: 'Thinking', milestone: 'Pays attention for 5 to 10 minutes during activities like story time or crafts (screen time does not count)', activityIds: ['picture-memory-match', 'hot-and-cold', 'guess-the-sound'] },
        { area: 'Movement', milestone: 'Hops on one foot', activityIds: ['hopscotch-number-hop', 'rhyme-or-not-hop', 'sidewalk-chalk-obstacle-course'] },
        { area: 'Movement', milestone: 'Buttons some buttons', activityIds: ['button-snake', 'dress-up-relay', 'play-dough-spiders'] },
      ],
    },
    allActivitiesHeading: 'All activities for 5 year olds, by skill',
    skillGroups: [
      { goal: 'energy', heading: 'Active games for gross motor skills', text: 'Running, hopping, balancing, and freezing on cue. Good for a restless afternoon and for practicing stop-and-go self-control.' },
      { goal: 'motor', heading: 'Fine motor and hand strength', text: 'Pinching, squeezing, pouring, and hammering build the hand control children use for buttons, scissors, and pencils.' },
      { goal: 'speech', heading: 'Language, listening, and early literacy', text: 'Guessing games, letters, describing, and storytelling. Most need no materials and work in the car or at the table.' },
      { goal: 'stem', heading: 'Early math, logic, and science', text: 'Counting real things, sorting, following clues, and watching what happens when you change one thing.' },
      { goal: 'creative', heading: 'Pretend play, art, and music', text: 'Open-ended play where the child decides the story, the picture, or the rhythm.' },
      { goal: 'calm', heading: 'Calm-down and self-control', text: 'Quiet games for before bed, after a party, or when feelings run high.' },
    ],
    guideKicker: 'Ready for another layer',
    guideHeading: 'Add challenge without turning play into a lesson',
    guideTips: [
      { title: 'Use meaningful counting', text: 'Count throws, rescued toys, steps, or finds instead of adding disconnected worksheets.' },
      { title: 'Ask for the child’s rule', text: 'After one normal round, invite a new constraint that everyone must follow.' },
      { title: 'Leave room for competence', text: 'Give enough time to solve a manageable problem before offering help.' },
    ],
    faqHeading: 'Choosing activities at age five',
    faqs: [
      { question: 'What makes an activity challenging enough?', answer: 'Look for one stretch, such as longer focus, a new rule, finer control, or more planning, while keeping the materials and basic goal familiar.' },
      { question: 'How can play support kindergarten readiness?', answer: 'Turn-taking, listening, hand strength, storytelling, counting real objects, rhyming, and coping with mistakes all support classroom participation. Self-care matters too: buttons, zippers, opening a lunchbox, and asking for help.' },
      { question: 'How long can a 5-year-old focus on one activity?', answer: 'The CDC lists paying attention for 5 to 10 minutes during activities like story time or crafts as a milestone by age 5. Games with a clear goal and quick rounds often hold attention longer, so plan short rounds and stop while it is still fun.' },
      { question: 'How much active play does a five-year-old need?', answer: 'The U.S. Physical Activity Guidelines say children ages 3 through 5 should be physically active throughout the day, with a variety of active play. From age 6, the guideline becomes 60 minutes or more of moderate-to-vigorous activity daily.' },
      { question: 'How much screen time is okay at age five?', answer: 'The CDC suggests no more than 1 hour of screen time a day at this age, with screens kept out of meals and the bedroom. Games like charades, I Spy, or Hot and Cold are easy swaps.' },
      { question: 'What chores can a 5-year-old do?', answer: 'Matching socks, clearing their own plate, watering plants, feeding a pet, sorting laundry by color, and helping with simple food prep like husking corn or washing vegetables.' },
    ],
    moreLinks: [
      { label: 'Kidtivity Learn', href: '/learn/', text: 'Math, phonics, and rhyming games for ages 5 to 8. No ads, progress stays in the browser.' },
      { label: 'Preschool adaptive skills checklist', href: '/blog/preschool-adaptive-skills-checklist/', text: 'Self-care skills like dressing and cleanup, with a printable checklist.' },
      { label: 'Balancing screen time and social play', href: '/blog/balancing-screen-time-and-social-play-for-kids/', text: 'How to set screen limits and plan more play with other kids.' },
    ],
  },
  '6-7-year-olds': {
    intro: 'Six- and seven-year-olds are ready to design, measure, negotiate rules, and improve an idea across several attempts—not just complete it once.',
    guideKicker: 'More ownership',
    guideHeading: 'Give school-age children a problem worth solving',
    guideTips: [
      { title: 'Specify the goal, not the method', text: 'Ask for a stable fort or a five-part course and let the child decide how to achieve it.' },
      { title: 'Make fairness discussable', text: 'Let players agree distances, turns, scoring, and exceptions before competitive play.' },
      { title: 'Record improvement', text: 'A sketch, time, count, or photo can make revision visible without turning it into grading.' },
    ],
    faqHeading: 'Activities for ages six and seven',
    faqs: [
      { question: 'How do I make a simple activity feel less babyish?', answer: 'Add design responsibility, a constraint, a mystery, measurement, or the chance to teach the game to someone else.' },
      { question: 'Should I correct the final result?', answer: 'Ask the child whether it works for their goal. Feedback tied to function—stability, clarity, fairness—is more useful than making it look adult-made.' },
    ],
  },
  '8-10-year-olds': {
    intro: 'Older children need genuine ownership. These ideas work best as design briefs, investigations, performances, or family challenges they can modify and lead.',
    guideKicker: 'Respect the age',
    guideHeading: 'Offer autonomy, not just a harder instruction',
    guideTips: [
      { title: 'Let them set constraints', text: 'Budget, materials, time, audience, and scoring are useful choices that make a familiar idea their project.' },
      { title: 'Connect to a real purpose', text: 'Create a course for a sibling, a show for the family, or a hunt for a visitor.' },
      { title: 'Do not over-direct', text: 'Agree on safety and available resources, then allow planning time and imperfect first attempts.' },
    ],
    faqHeading: 'Keeping ages eight to ten engaged',
    faqs: [
      { question: 'Why do older children reject “kids’ activities”?', answer: 'They may be protecting a growing sense of competence. Present the same materials as a challenge, production, experiment, or chance to lead.' },
      { question: 'How involved should an adult be?', answer: 'Be a resource, participant, or audience depending on the child’s request. Avoid taking over design decisions simply to speed things up.' },
    ],
  },
};

export const SEASON_EDITORIAL: Record<string, ListingEditorial> = {
  christmas: {
    quickPicksHeading: 'Three ways into the Christmas spirit',
    quickPicksIntro: 'A craft for the fridge door, a game for the wiggles, and a quiet one for the evening.',
    quickPicks: [
      { label: 'For a keepable craft', activityId: 'sponge-paint-christmas-tree', reason: 'The sponge does most of the shaping, so children can focus on printing a forest and choosing the decorations.' },
      { label: 'For burning energy', activityId: 'santa-says', reason: 'This familiar listening game needs no setup and works well when children need to move indoors.' },
      { label: 'For a calm moment', activityId: 'mystery-stocking', reason: 'Reaching into the stocking and guessing by touch is quiet, focused, and endlessly refillable.' },
    ],
    guideKicker: 'Keeping December sane',
    guideHeading: 'Christmas play without extra pressure',
    guideIntro: 'December is busy enough. Short activities that can be repeated, paused, and set up with familiar materials are often the easiest to enjoy.',
    guideTips: [
      { title: 'Make it easy to revisit', text: 'Leave a sturdy setup such as the tree color sort available for several days. Familiar play reduces prep and often becomes more independent over time.' },
      { title: 'Choose decorations by age', text: 'Large stickers add color without loose glitter or tiny pieces. Save sequins and small pom-poms for older children who no longer mouth materials.' },
      { title: 'Include a quieter option', text: 'After an active game, offer something slower, such as a stocking guessing game, simple painting, or supervised sensory play.' },
    ],
    faqHeading: 'Christmas activity questions',
    faqs: [
      { question: 'What Christmas activities work for toddlers who can’t craft yet?', answer: 'Choose actions they already enjoy: dropping large cotton balls into a wide bottle, posting large balls through a cardboard tree, or scooping safe materials in a deep tub. The colors and objects provide the Christmas theme.' },
      { question: 'How do I keep kids busy in the run-up to Christmas?', answer: 'Rotate three stations rather than inventing daily: one standing setup (tree color sort), one active game (Santa Says, freeze dance to Christmas songs), and one table activity (crafts, sensory bag). Familiar repeats lower the daily effort for everyone.' },
    ],
  },
  halloween: {
    quickPicksHeading: 'Spooky, not scary',
    quickPicksIntro: 'For younger children, Halloween can stay playful with friendly monsters, bubbling experiments, and make-believe rescues.',
    quickPicks: [
      { label: 'For craft time', activityId: 'play-dough-spiders', reason: 'A play-dough spider combines rolling, counting, and construction, then becomes a character for pretend play.' },
      { label: 'For color learning', activityId: 'feed-the-monsters', reason: 'Friendly paper-bag monsters give children a memorable reason to match and post large colored paper balls.' },
      { label: 'For a science surprise', activityId: 'fizzy-pumpkin-potions', reason: 'Frozen baking-soda shapes react slowly enough for children to observe, predict, and try another squeeze.' },
    ],
    guideKicker: 'October playbook',
    guideHeading: 'Getting the most out of Halloween month',
    guideIntro: 'Pumpkins, spiders, and friendly ghosts can support movement, art, practical jobs, and simple science throughout October.',
    guideTips: [
      { title: 'Follow the child’s comfort level', text: 'Keep monsters friendly and let the child decide how spooky the story becomes. Skip masks or sounds that make them uneasy.' },
      { title: 'Reuse the pumpkin', text: 'A whole pumpkin can be washed, compared by size, used for supervised hammering, and finally opened with an adult.' },
      { title: 'Practise wearing the costume', text: 'A short dress-up session at home can reveal scratchy seams, blocked vision, or shoes that are hard to walk in before the main event.' },
    ],
    faqHeading: 'Halloween activity questions',
    faqs: [
      { question: 'What Halloween activities are good for toddlers who scare easily?', answer: 'Try washing mini pumpkins, feeding smiling paper-bag monsters, or making soft play-dough spiders with large felt eyes. Let the child control the pretend story and stop if a mask, sound, or character feels uncomfortable.' },
      { question: 'What can kids do with pumpkins besides carving?', answer: 'Wash them, hammer golf tees into them, use them as water-scoop targets, paint them, roll them down ramps, and sort minis by size. Carving is the finale, not the whole show.' },
    ],
  },
  fall: {
    guideKicker: 'The season is the toy',
    guideHeading: 'Let autumn supply the materials',
    guideIntro: 'Leaves, pinecones, corn, flowers, and pumpkins provide texture and purpose without requiring a large craft supply list.',
    guideTips: [
      { title: 'Collect first, play later', text: 'A short basket walk can be the first activity. Dry leaves, pinecones, and twigs can then support sorting, counting, collage, or pretend play.' },
      { title: 'Bring practical work indoors', text: 'Husking corn, washing pumpkins, and arranging flowers give toddlers a clear job with a visible result.' },
      { title: 'Use outdoor space while you can', text: 'Leaf piles, pumpkin scooping, and muddy nature play are easier to manage outside before colder weather arrives.' },
    ],
    faqHeading: 'Fall activity questions',
    faqs: [
      { question: 'What are easy fall activities for toddlers?', answer: 'Nature-walk collecting, corn husking, pumpkin washing, leaf sorting by color, and pinecone one-to-one games need almost no prep and use what the season drops for free.' },
      { question: 'What fall activities work indoors on cold days?', answer: 'Bring the outside in: a corn-husk sensory bin, fall flower arranging, leaf collages, and pumpkin hammering all work at the kitchen table.' },
    ],
  },
  winter: {
    guideKicker: 'The long indoor season',
    guideHeading: 'Build a winter rhythm that can last',
    guideIntro: 'A simple rotation of movement, focused table play, and familiar cozy routines can make long indoor weeks easier to manage.',
    guideTips: [
      { title: 'Make room for movement', text: 'Clear a safe area for freeze dance, animal walks, or a rolled-sock snowball game when outdoor time is short.' },
      { title: 'Repeat a cozy routine', text: 'A familiar story corner, blanket fort, or warm drink after outdoor play gives the day a reassuring anchor.' },
      { title: 'Keep one fresh idea in reserve', text: 'You do not need to introduce everything in December. Save one easy setup for a later week when familiar choices feel stale.' },
    ],
    faqHeading: 'Winter activity questions',
    faqs: [
      { question: 'How do kids burn energy in winter without going outside?', answer: 'Try rolled-sock snowball games, freeze dance, animal walks, or a simple cushion course in a cleared room. Short movement breaks can be easier to repeat than one long session.' },
      { question: 'What can kids do on a snow day besides sledding?', answer: 'Bring snow inside in a tray for mitten-free play, freeze toys into ice for a rescue mission, make bird feeders, or build the fort indoors when fingers get cold.' },
    ],
  },
  spring: {
    guideKicker: 'Everything is waking up',
    guideHeading: 'Use the season of firsts',
    guideIntro: 'Spring hands children a stream of visible changes: first buds, first bugs, first warm puddles. The best spring activities simply give that curiosity a job.',
    guideTips: [
      { title: 'Dress for puddles, not against them', text: 'Rain boots and a change of clothes turn wet weather from a cancellation into the main event.' },
      { title: 'Follow the small creatures', text: 'Worms, snails and ants come back before the flowers do. A magnifying glass and unhurried time beat any planned craft in April.' },
      { title: 'Plant one visible thing', text: 'A bean in a clear cup shows roots and shoots within days, spring science at toddler pace.' },
    ],
    faqHeading: 'Spring activity questions',
    faqs: [
      { question: 'What are good outdoor activities for spring with toddlers?', answer: 'Puddle jumping in boots, nature scavenger hunts for signs of spring, water painting on dry pavement, chalk courses, and bug watching all use the season itself as the material.' },
      { question: 'What can kids do on a rainy spring day?', answer: 'Split the difference: short boots-on puddle sessions outside, then indoor standbys like sensory bins, taped courses, and window-watching the rain with a hot drink.' },
    ],
  },
  summer: {
    guideKicker: 'The long outdoor season',
    guideHeading: 'Water, shade, and low-prep wins',
    guideIntro: 'Summer play barely needs equipment: a bucket of water and a patch of shade cover most of the season. The real planning is around sun and the hottest hours.',
    guideTips: [
      { title: 'Schedule around the sun', text: 'Big active play belongs to mornings and late afternoons; save water play and quiet indoor resets for the midday peak.' },
      { title: 'Water is the whole toolbox', text: 'Painting pavement with plain water, pouring stations, ice rescues and sprinkler runs deliver hours from a single tap.' },
      { title: 'Keep an indoor plan for heat waves', text: 'Too-hot days are winter days in disguise, the same indoor rotation of movement games and table play applies.' },
    ],
    faqHeading: 'Summer activity questions',
    faqs: [
      { question: 'What are easy summer activities that keep kids cool?', answer: 'Water painting on pavement, frozen toy rescues, sponge and pouring stations, shaded sensory bins, and early-morning chalk courses all beat the heat without a pool.' },
      { question: 'What can kids do when it is too hot to play outside?', answer: 'Treat it like a rainy day: indoor movement games like freeze dance and sock toss, calm table activities, and a cool bath with floating toys as the finale.' },
    ],
  },
};

export const THEME_EDITORIAL: Record<string, ListingEditorial> = {
  sensory: {
    intro: 'Sensory play invites children to notice pressure, texture, movement, temperature, and resistance while their hands solve a concrete problem.',
    guideKicker: 'More than a texture bin',
    guideHeading: 'Choose sensory play by the child, not the trend',
    guideTips: [
      { title: 'Start with familiar sensations', text: 'A brush, water, a sealed bottle, or large soft pieces may be more welcoming than a crowded mixed-material bin.' },
      { title: 'Never force touch', text: 'Watching, using a tool, or declining are valid ways to participate.' },
      { title: 'Plan containment', text: 'A tray, towel, shallow amount, and known cleanup route help adults stay relaxed enough to let children explore.' },
    ],
    faqHeading: 'Sensory play questions',
    faqs: [
      { question: 'Does every child enjoy messy sensory play?', answer: 'No. Sensory preferences differ. Offer tools, dry alternatives, predictable materials, and an easy way to stop.' },
      { question: 'What is a low-mess sensory activity?', answer: 'A sealed calm-down bottle, whisk rescue with large pieces, water painting outdoors, or moving toy cars along tape provides sensory feedback with limited cleanup.' },
    ],
  },
  crafts: {
    intro: 'Creative play does not need a perfect object at the end. These ideas prioritize making choices, testing materials, performing, and changing direction.',
    guideKicker: 'Process over product',
    guideHeading: 'Protect the child’s idea from the example',
    guideTips: [
      { title: 'Show materials, not a model', text: 'A finished adult sample can turn exploration into copying before the child has formed an idea.' },
      { title: 'Comment on decisions', text: 'Notice pressure, color, sound, story, and persistence instead of judging whether the result is pretty.' },
      { title: 'Use limits creatively', text: 'A small selection of tools often supports deeper experimentation than a table covered with everything.' },
    ],
    faqHeading: 'Creative activity FAQ',
    faqs: [
      { question: 'What if my child asks me to do it for them?', answer: 'Help with the part beyond their motor ability, then return the meaningful decisions—color, placement, character, sound, or next step—to the child.' },
      { question: 'Do crafts need a finished product?', answer: 'No. Building a temporary fort, creating shadows, making rhythms, and painting with water are valid creative experiences even when nothing is kept.' },
    ],
  },
  learning: {
    intro: 'Learning through play happens when children have something real to notice, compare, explain, test, or remember—not when a playful surface hides a worksheet.',
    guideKicker: 'Keep the thinking visible',
    guideHeading: 'Use questions that open the activity',
    guideTips: [
      { title: 'Ask before telling', text: '“What do you notice?” and “What might happen?” leave room for observation and prediction.' },
      { title: 'Wait through the attempt', text: 'A pause gives children time to retrieve a word, revise a plan, or discover that the first idea did not work.' },
      { title: 'Name the useful detail', text: 'Connect words to what is happening now: rough bark, three sides, faster melting, or a letter on a sign.' },
    ],
    faqHeading: 'Play-based learning questions',
    faqs: [
      { question: 'How do I know if my child is learning during play?', answer: 'Look for comparing, repeating with a change, explaining, predicting, remembering a rule, or using a new word—not just a correct final answer.' },
      { question: 'Should I quiz children while they play?', answer: 'Occasional genuine questions can extend thinking, but constant testing may interrupt concentration. Describe and wonder alongside the child instead.' },
    ],
  },
  'calm-down': {
    intro: 'Calming activities give a wound-up child something concrete to do with their attention: watch, breathe, sort, squeeze, or listen. They work best offered as an invitation, not a correction.',
    guideKicker: 'Regulation, not punishment',
    guideHeading: 'Helping a child actually settle',
    guideIntro: 'A calm-down activity is not a time-out. It works when the child feels the adult is on their side and the activity itself is genuinely interesting.',
    guideTips: [
      { title: 'Catch the ramp, not the peak', text: 'These activities help most in the wind-up phase or after the storm has passed. Mid-meltdown, presence and safety come first; save the activity for a few minutes later.' },
      { title: 'Lower your own volume first', text: 'Children borrow regulation from adults. A slower voice and slower movements do half the work before the activity starts.' },
      { title: 'Keep a calm kit ready', text: 'A sensory bottle, a favorite book, and one quiet sorting task in a known spot beat improvising while a child is already upset.' },
    ],
    faqHeading: 'Calm-down activity questions',
    faqs: [
      { question: 'What activities help a child calm down?', answer: 'Slow visual tasks (a glitter bottle, watching clouds), rhythmic hands-on work (sorting, squeezing dough), heavy-work movement (carrying cushions, wall pushes), and shared low-voice activities like stories all give the nervous system something steady to settle around.' },
      { question: 'Why won’t my child use calm-down activities during a tantrum?', answer: 'During a full meltdown the thinking brain is mostly offline — no activity will land. Stay close, keep everyone safe, and offer the activity as the storm passes, when the child can accept input again.' },
    ],
  },
  'active-games': {
    intro: 'Active games give children a safe job for their energy: travel a route, aim at a target, copy a movement, or complete a sequence.',
    guideKicker: 'Movement with boundaries',
    guideHeading: 'Make active play safer and easier to stop',
    guideTips: [
      { title: 'Clear before calling children over', text: 'Remove hard edges, loose rugs, breakables, and unrelated toys before excitement rises.' },
      { title: 'Choose control over speed', text: 'Balance, aiming, crawling, and stop-start cues build more varied skills than running alone.' },
      { title: 'Announce the final round', text: 'A visible ending and a slower last movement make transition easier than an abrupt stop.' },
    ],
    faqHeading: 'Active play questions',
    faqs: [
      { question: 'How can children burn energy indoors safely?', answer: 'Use a defined clear zone for animal movements, tape shapes, balance challenges, dancing cues, or soft underarm target throws.' },
      { question: 'Does active play help children calm down?', answer: 'Often, but not always immediately. Follow vigorous play with water, a snack, slower movement, or a quiet invitation and observe what works for the individual child.' },
    ],
  },
};
