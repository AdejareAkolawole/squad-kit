import { Player } from './types';

export const FORMATIONS: Record<number, Record<string, Array<{ count: number; y: number }>>> = {
  4: {
    '1-2':    [{ count: 1, y: 88 }, { count: 1, y: 55 }, { count: 2, y: 16 }],
    '2-1':    [{ count: 1, y: 88 }, { count: 2, y: 55 }, { count: 1, y: 16 }],
    '1-1-1':  [{ count: 1, y: 88 }, { count: 1, y: 62 }, { count: 1, y: 38 }, { count: 1, y: 16 }],
  },
  5: {
    '2-1-1':  [{ count: 1, y: 88 }, { count: 2, y: 64 }, { count: 1, y: 40 }, { count: 1, y: 16 }],
    '1-2-1':  [{ count: 1, y: 88 }, { count: 1, y: 66 }, { count: 2, y: 42 }, { count: 1, y: 16 }],
    '1-1-2':  [{ count: 1, y: 88 }, { count: 1, y: 66 }, { count: 1, y: 44 }, { count: 2, y: 16 }],
  },
  6: {
    '2-2-1':  [{ count: 1, y: 88 }, { count: 2, y: 66 }, { count: 2, y: 42 }, { count: 1, y: 16 }],
    '3-1-1':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 1, y: 42 }, { count: 1, y: 16 }],
    '2-1-2':  [{ count: 1, y: 88 }, { count: 2, y: 66 }, { count: 1, y: 42 }, { count: 2, y: 16 }],
    '1-3-1':  [{ count: 1, y: 88 }, { count: 1, y: 66 }, { count: 3, y: 42 }, { count: 1, y: 16 }],
  },
  7: {
    '3-2-1':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 2, y: 42 }, { count: 1, y: 16 }],
    '2-3-1':  [{ count: 1, y: 88 }, { count: 2, y: 66 }, { count: 3, y: 42 }, { count: 1, y: 16 }],
    '2-2-2':  [{ count: 1, y: 88 }, { count: 2, y: 66 }, { count: 2, y: 42 }, { count: 2, y: 16 }],
    '3-1-2':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 1, y: 44 }, { count: 2, y: 16 }],
  },
  8: {
    '3-3-1':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 3, y: 42 }, { count: 1, y: 16 }],
    '3-2-2':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 2, y: 44 }, { count: 2, y: 16 }],
    '4-2-1':  [{ count: 1, y: 88 }, { count: 4, y: 66 }, { count: 2, y: 42 }, { count: 1, y: 16 }],
    '2-4-1':  [{ count: 1, y: 88 }, { count: 2, y: 66 }, { count: 4, y: 42 }, { count: 1, y: 16 }],
  },
  9: {
    '3-4-1':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 4, y: 42 }, { count: 1, y: 16 }],
    '4-3-1':  [{ count: 1, y: 88 }, { count: 4, y: 66 }, { count: 3, y: 42 }, { count: 1, y: 16 }],
    '3-3-2':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 3, y: 42 }, { count: 2, y: 16 }],
    '4-2-2':  [{ count: 1, y: 88 }, { count: 4, y: 66 }, { count: 2, y: 44 }, { count: 2, y: 16 }],
  },
  10: {
    '4-4-1':  [{ count: 1, y: 88 }, { count: 4, y: 66 }, { count: 4, y: 42 }, { count: 1, y: 16 }],
    '4-3-2':  [{ count: 1, y: 88 }, { count: 4, y: 66 }, { count: 3, y: 44 }, { count: 2, y: 16 }],
    '3-5-1':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 5, y: 42 }, { count: 1, y: 16 }],
    '3-4-2':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 4, y: 44 }, { count: 2, y: 16 }],
  },
  11: {
    '4-4-2':    [{ count: 1, y: 88 }, { count: 4, y: 68 }, { count: 4, y: 44 }, { count: 2, y: 16 }],
    '4-3-3':    [{ count: 1, y: 88 }, { count: 4, y: 68 }, { count: 3, y: 44 }, { count: 3, y: 16 }],
    '4-2-3-1':  [{ count: 1, y: 88 }, { count: 4, y: 70 }, { count: 2, y: 52 }, { count: 3, y: 32 }, { count: 1, y: 14 }],
    '4-1-4-1':  [{ count: 1, y: 88 }, { count: 4, y: 70 }, { count: 1, y: 55 }, { count: 4, y: 37 }, { count: 1, y: 14 }],
    '4-4-1-1':  [{ count: 1, y: 88 }, { count: 4, y: 70 }, { count: 4, y: 48 }, { count: 1, y: 30 }, { count: 1, y: 13 }],
    '4-5-1':    [{ count: 1, y: 88 }, { count: 4, y: 68 }, { count: 5, y: 42 }, { count: 1, y: 16 }],
    '3-5-2':    [{ count: 1, y: 88 }, { count: 3, y: 68 }, { count: 5, y: 44 }, { count: 2, y: 16 }],
    '3-4-3':    [{ count: 1, y: 88 }, { count: 3, y: 68 }, { count: 4, y: 44 }, { count: 3, y: 16 }],
    '5-3-2':    [{ count: 1, y: 88 }, { count: 5, y: 68 }, { count: 3, y: 44 }, { count: 2, y: 16 }],
    '5-4-1':    [{ count: 1, y: 88 }, { count: 5, y: 68 }, { count: 4, y: 44 }, { count: 1, y: 16 }],
    '3-6-1':    [{ count: 1, y: 88 }, { count: 3, y: 68 }, { count: 6, y: 42 }, { count: 1, y: 16 }],
  },
};

export const ROLE_DESCRIPTIONS: Record<string, { emoji: string; headline: string; duties: string[]; tips: string }> = {
  'GK – Goalkeeper': {
    emoji: '🧤',
    headline: 'Last line of defence. Your job is to stop the ball going in the net.',
    duties: [
      'Stay on your line and read the game — don\'t rush out unless you\'re certain',
      'Command your box: shout early on corners and crosses ("KEEPER!")',
      'Distribute quickly and accurately — start attacks with a throw or kick',
      'Organise the defence in front of you, call out positions',
    ],
    tips: 'Set yourself early. Feet always moving so you\'re ready to dive either way.',
  },
  'SK – Sweeper Keeper': {
    emoji: '🧤',
    headline: 'An aggressive keeper who acts as an extra defender outside the box.',
    duties: [
      'Sweep up through balls played in behind the defence',
      'Comfortable with the ball at your feet — be a passing option',
      'Push up your line high to compress space',
      'Same shot-stopping duties as a regular GK',
    ],
    tips: 'Communication is everything. Your defenders must know when you\'re coming.',
  },
  'CB – Centre Back': {
    emoji: '🛡️',
    headline: 'The backbone of the defence. Win your headers, make your tackles.',
    duties: [
      'Mark the opposing striker tightly, never let them turn',
      'Win aerial duels — attack the ball, don\'t wait for it',
      'Cover your partner: if they step out, you hold the line',
      'Play the ball forward calmly under pressure',
    ],
    tips: 'Stay goalside of your man. Never get beaten on the inside.',
  },
  'LCB – Left Centre Back': {
    emoji: '🛡️',
    headline: 'Left-sided centre back. Covers the left channel in a back three.',
    duties: [
      'Defend the left half-space and wide left channel',
      'Can push into midfield with the ball in a back three system',
      'Communicate constantly with the left wing-back ahead of you',
      'Sweep behind the left side when the wing-back attacks',
    ],
    tips: 'In a back three, you have more freedom to carry the ball — use it.',
  },
  'RCB – Right Centre Back': {
    emoji: '🛡️',
    headline: 'Right-sided centre back. Covers the right channel in a back three.',
    duties: [
      'Defend the right half-space and wide right channel',
      'Support the right wing-back when they bomb forward',
      'Keep shape with the other two CBs — never leave gaps',
      'Be comfortable on the ball; often start build-up play on the right',
    ],
    tips: 'Talk to your wing-back constantly — you cover for each other.',
  },
  'LB – Left Back': {
    emoji: '⬅️',
    headline: 'Defends the left flank. Gets forward to create width in attack.',
    duties: [
      'Track the opposing winger — your first job is always defensive',
      'Overlap the left winger when the team is in possession',
      'Deliver crosses from the left — aim for the far post',
      'Get back quickly when possession is lost',
    ],
    tips: 'Fitness is key. You run more than almost anyone on the pitch.',
  },
  'RB – Right Back': {
    emoji: '➡️',
    headline: 'Defends the right flank. Gets forward to create width in attack.',
    duties: [
      'Defend against the opposing left winger one-on-one',
      'Overlap or underlap the right winger to create chances',
      'Deliver crosses into the box — pace and accuracy matter',
      'Be the first to press when the ball comes wide to their team',
    ],
    tips: 'Read when to hold your position vs when to join the attack.',
  },
  'LWB – Left Wing Back': {
    emoji: '⬅️',
    headline: 'A wide player in a back-five who both defends and attacks aggressively.',
    duties: [
      'Push forward constantly — you are the team\'s width on the left',
      'Deliver crosses and cut-backs from the byline',
      'Track back hard when the ball is lost — defence is still your job',
      'Work in a double pivot with the LCB behind you',
    ],
    tips: 'You cover the whole left side. Fitness and decision-making are everything.',
  },
  'RWB – Right Wing Back': {
    emoji: '➡️',
    headline: 'A wide player in a back-five who both defends and attacks aggressively.',
    duties: [
      'Be the outlet on the right — stretch the pitch in attack',
      'Cross early or cut back when you reach the byline',
      'Sprint back into the back five when possession is lost',
      'Combine with the RCB behind you and the striker/winger ahead',
    ],
    tips: 'Decision speed is crucial — you won\'t have time to slow down.',
  },
  'BPD – Ball-Playing Defender': {
    emoji: '🛡️',
    headline: 'A technically gifted CB who starts attacks from the back.',
    duties: [
      'Carry the ball forward into midfield when space opens',
      'Play sharp, accurate passes under pressure — never just hoof it',
      'Read the game to intercept before needing to tackle',
      'Still responsible for all the standard CB defensive duties',
    ],
    tips: 'Your passing must be reliable under pressure — no misplaced balls in the third.',
  },
  'SW – Sweeper': {
    emoji: '🛡️',
    headline: 'Plays behind the other defenders as a free man to mop up.',
    duties: [
      'Stay deep and read the game — you cover for mistakes in front',
      'Don\'t commit to tackles unless absolutely necessary',
      'Start counter-attacks with a quick pass once you win the ball',
      'Keep the defensive line organised from behind',
    ],
    tips: 'Patience is your superpower. Let the play come to you.',
  },
  'CDM – Defensive Mid': {
    emoji: '🔒',
    headline: 'Sits in front of the defence. Breaks up play and protects the back line.',
    duties: [
      'Screen the centre-backs — cut passing lanes into the box',
      'Win the ball back quickly after possession is lost',
      'Be available for short passes when defenders need an out',
      'Don\'t get drawn out of position chasing the ball',
    ],
    tips: 'Your job is to stay disciplined. Resist the urge to join the attack.',
  },
  'HM – Half Back': {
    emoji: '🔒',
    headline: 'Drops between the centre-backs in possession to create an extra passing option.',
    duties: [
      'Drop deep to collect the ball from defenders',
      'Draw opponents out of position with your movement',
      'Switch play from side to side with long accurate passes',
      'Cover the space when full-backs push forward',
    ],
    tips: 'Your positioning is everything — always offer an angle for the pass.',
  },
  'DM – Deep-Lying Mid': {
    emoji: '🔒',
    headline: 'Sits deep to receive, recycle, and control the tempo of the game.',
    duties: [
      'Drop between the CB pairing to receive and start attacks',
      'Recycle possession calmly — keep the ball moving',
      'Break up play when the opposition has the ball in midfield',
      'Control the tempo by deciding when to go forward and when to hold',
    ],
    tips: 'Think two passes ahead. Your vision sets the rhythm for the whole team.',
  },
  'CM – Central Mid': {
    emoji: '⚙️',
    headline: 'The engine of the team. Does a bit of everything in the middle.',
    duties: [
      'Link defence and attack — always find the pass to move the team forward',
      'Cover ground both ways: press high and track runners',
      'Get into the box for late runs when the moment is right',
      'Communicate constantly — you see the whole pitch',
    ],
    tips: 'Never stop moving. The best CMs are always available for the next pass.',
  },
  'BCM – Box-to-Box Mid': {
    emoji: '⚙️',
    headline: 'A high-energy midfielder who contributes at both ends of the pitch.',
    duties: [
      'Attack: get into the penalty box for late runs and shots',
      'Defend: track back and help the CDM win the ball',
      'Cover every blade of grass — you\'re expected to be everywhere',
      'Win second balls and keep attacks going with your energy',
    ],
    tips: 'Fitness is your foundation. Arrive late in the box and you\'ll score goals.',
  },
  'CAM – Attacking Mid': {
    emoji: '🎯',
    headline: 'Plays in the hole behind the striker. Creates and scores goals.',
    duties: [
      'Find pockets of space between opposition midfield and defence',
      'Thread through-balls to the striker at exactly the right moment',
      'Shoot from distance when you get the chance — you should score',
      'Press from the front when the team defends',
    ],
    tips: 'Keep moving. The best CAMs are impossible to mark because they never stand still.',
  },
  'TQ – Trequartista': {
    emoji: '🎯',
    headline: 'A free-roaming creative player who makes magic in the final third.',
    duties: [
      'Float freely across the attacking third — drift into space wherever it opens',
      'Create chances with one-touch passes, flicks, and dribbles',
      'Not expected to press or track back — your job is pure creativity',
      'Stay close to the striker and link play with the wingers',
    ],
    tips: 'Trust your instincts. Your unpredictability is your biggest weapon.',
  },
  'SS – Shadow Striker': {
    emoji: '🎯',
    headline: 'A second striker who arrives late and strikes from deep positions.',
    duties: [
      'Make runs from deep into the box to arrive at the back post',
      'Press the opposing CBs aggressively to force mistakes',
      'Combine quickly with the main striker in tight spaces',
      'Ghost in behind the defence — time your runs to stay onside',
    ],
    tips: 'Your runs must be timed perfectly. Too early and you\'re offside; too late and the chance is gone.',
  },
  'LM – Left Mid': {
    emoji: '↖️',
    headline: 'Patrols the left side of midfield — defends and attacks on that flank.',
    duties: [
      'Track back and help the left back defend against the winger',
      'Get forward and deliver crosses or cut inside to shoot',
      'Win the ball in midfield duels on the left side',
      'Keep width to stretch the opposition',
    ],
    tips: 'Your work rate has to be elite — you\'re doing two jobs on one flank.',
  },
  'RM – Right Mid': {
    emoji: '↗️',
    headline: 'Patrols the right side of midfield — defends and attacks on that flank.',
    duties: [
      'Help the right back defend when the opposition attacks down the right',
      'Bomb forward to cross or cut inside and shoot',
      'Win midfield battles on the right side',
      'Maintain width and give the team an option on the right',
    ],
    tips: 'Versatility is your strength — be comfortable defending and creating.',
  },
  'LW – Left Winger': {
    emoji: '⚡',
    headline: 'Attacks down the left, beats defenders, delivers crosses and cuts inside.',
    duties: [
      'Take on your full-back one-on-one and beat them on the outside',
      'Deliver accurate crosses from the left byline',
      'Cut inside onto your right foot and shoot at goal',
      'Press the right-back when the opposition has the ball',
    ],
    tips: 'Speed and directness. Don\'t slow down — attack the defender straight away.',
  },
  'RW – Right Winger': {
    emoji: '⚡',
    headline: 'Attacks down the right, beats defenders, delivers crosses and cuts inside.',
    duties: [
      'Beat the opposing left-back using pace and trickery',
      'Cross from the right or cut inside onto your left foot',
      'Be a constant threat running in behind the defence',
      'Press the left-back aggressively when possession is lost',
    ],
    tips: 'Attack with purpose every single time you get the ball. No hesitation.',
  },
  'IF – Inside Forward': {
    emoji: '⚡',
    headline: 'A winger who cuts inside to create or score rather than crossing.',
    duties: [
      'Receive wide, then drive inside onto your stronger foot',
      'Shoot at goal whenever you cut inside — you\'re expected to score',
      'Combine with the overlapping full-back behind you',
      'Press the full-back and winger-back when defending',
    ],
    tips: 'Your movement is your weapon — show wide first, then cut inside to surprise them.',
  },
  'WG – Winger': {
    emoji: '⚡',
    headline: 'Wide attacker who provides pace, width, and creativity on either flank.',
    duties: [
      'Stay wide to stretch the opposition defence',
      'Beat your marker with pace or skill and get to the byline',
      'Deliver crosses, cut-backs, or cut inside to shoot',
      'Track back to help your full-back when needed',
    ],
    tips: 'Directness beats complexity. Get at defenders, don\'t dwell on the ball.',
  },
  'ST – Striker': {
    emoji: '⚽',
    headline: 'The goal scorer. Your job is simple: put the ball in the net.',
    duties: [
      'Make runs in behind the defence — time them to stay onside',
      'Hold the ball up when it\'s played into your feet under pressure',
      'Shoot first time when possible — don\'t overthink it',
      'Lead the press from the front to win the ball high up the pitch',
    ],
    tips: 'Goals are all that matters. Be selfish in front of goal.',
  },
  'CF – Centre Forward': {
    emoji: '⚽',
    headline: 'A complete forward — scores, creates, and links play for others.',
    duties: [
      'Drop deep to receive and link midfield to attack',
      'Make runs in behind as well as to feet',
      'Create chances for the wingers and attacking mids around you',
      'Score goals — both from open play and set pieces',
    ],
    tips: 'Combination play is your strength. Work with the team, not just solo.',
  },
  'F9 – False Nine': {
    emoji: '⚽',
    headline: 'Drops into midfield, dragging defenders out of position to create space.',
    duties: [
      'Drop deep into midfield to receive and turn',
      'Drag centre-backs out of position — create space for runners behind',
      'Combine in tight spaces and play one-twos with midfielders',
      'Make late runs into the vacated space when the moment comes',
    ],
    tips: 'Your movement is more important than your finishing. Confuse defenders constantly.',
  },
  'DLF – Deep-Lying Fwd': {
    emoji: '⚽',
    headline: 'Drops deep to link play and bring others into the game.',
    duties: [
      'Receive the ball with back to goal and hold it up',
      'Lay the ball off to midfielders and turn quickly when possible',
      'Create chances for runs from midfield with clever passes',
      'Win flick-ons from long balls played over the top',
    ],
    tips: 'Your touch and awareness under pressure define how well your team attacks.',
  },
  'PF – Poacher': {
    emoji: '⚽',
    headline: 'Lives in the box. Gets on the end of chances and finishes them.',
    duties: [
      'Stay inside the penalty box — that\'s your territory',
      'Read where the ball will fall and get there first',
      'Finish with either foot from close range — composure is everything',
      'Make runs across defenders to lose your marker at the back post',
    ],
    tips: 'Don\'t try to do too much. Get in the box, get the ball, score.',
  },
  'TM – Target Man': {
    emoji: '⚽',
    headline: 'A powerful striker who holds the ball up and wins aerial duels.',
    duties: [
      'Win every header in the air — attack the ball aggressively',
      'Hold the ball up with your back to goal, protecting it from defenders',
      'Bring midfielders and wingers into the game with lay-offs',
      'Finish from crosses and set-pieces with power',
    ],
    tips: 'Use your body. Muscle defenders off the ball legally — that\'s your advantage.',
  },
};

export const ROLE_GROUPS = [
  { group: 'Goalkeeper', options: ['GK – Goalkeeper', 'SK – Sweeper Keeper'] },
  { group: 'Defender', options: ['CB – Centre Back', 'LCB – Left Centre Back', 'RCB – Right Centre Back', 'LB – Left Back', 'RB – Right Back', 'LWB – Left Wing Back', 'RWB – Right Wing Back', 'BPD – Ball-Playing Defender', 'SW – Sweeper'] },
  { group: 'Defensive Mid', options: ['CDM – Defensive Mid', 'HM – Half Back', 'DM – Deep-Lying Mid'] },
  { group: 'Central Mid', options: ['CM – Central Mid', 'BCM – Box-to-Box Mid'] },
  { group: 'Attacking Mid', options: ['CAM – Attacking Mid', 'TQ – Trequartista', 'SS – Shadow Striker'] },
  { group: 'Wide', options: ['LM – Left Mid', 'RM – Right Mid', 'LW – Left Winger', 'RW – Right Winger', 'IF – Inside Forward', 'WG – Winger'] },
  { group: 'Forward', options: ['ST – Striker', 'CF – Centre Forward', 'F9 – False Nine', 'DLF – Deep-Lying Fwd', 'PF – Poacher', 'TM – Target Man'] },
];

export function defaultRole(lineIndex: number, totalLines: number): string {
  if (lineIndex === 0) return 'GK – Goalkeeper';
  if (lineIndex === 1) return 'CB – Centre Back';
  if (lineIndex === totalLines - 1) return 'ST – Striker';
  return 'CM – Central Mid';
}

export function buildPlayers(size: number, formation: string, existing?: Player[]): Player[] {
  const rows = FORMATIONS[size][formation];
  const out: Player[] = [];
  let id = 0;
  rows.forEach((row, lineIndex) => {
    for (let i = 0; i < row.count; i++) {
      const spacing = 80 / (row.count + 1);
      const x = 10 + spacing * (i + 1);
      const prev = existing?.[id];
      out.push(prev
        ? { ...prev, x, y: row.y, id }
        : {
            id, name: '', number: id + 1,
            role: defaultRole(lineIndex, rows.length),
            isCaptain: false, yellowCards: 0, redCard: false, isInjured: false,
            goals: 0, assists: 0, x, y: row.y, onBench: false,
          }
      );
      id++;
    }
  });
  return out;
}
