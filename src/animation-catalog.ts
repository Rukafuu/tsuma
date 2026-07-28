export const ANIMATION_CATALOG = {
  idle: 'idle.vrma',
  talk1: 'talk1.vrma',
  talk2: 'talk2.vrma',
  talk3: 'talk3.vrma',
  greeting: 'greeting.vrma',
  celebrate1: 'celebrate1.vrma',
  celebrate2: 'celebrate2.vrma',
  dance1: 'dance1.vrma',
  dance2: 'dance2.vrma',
  showcase: 'showcase.vrma',
  peace: 'peace.vrma',
  shoot: 'shoot.vrma',
  spin: 'spin.vrma',
  pose: 'pose.vrma',
  squat: 'squat.vrma',
  headShake: 'head-shake.vrma',
  dance25: 'dance25.vrma',
  dance28: 'dance28.vrma',
  hack: 'hack.vrma',
  reading: 'reading.vrma',
} as const;

export type AnimationType =
  | 'IDLE'
  | 'GREETING'
  | 'TALK'
  | 'CELEBRATE'
  | 'DANCE'
  | 'SHOWCASE'
  | 'PEACE'
  | 'SHOOT'
  | 'SPIN'
  | 'POSE'
  | 'SQUAT'
  | 'HEAD_SHAKE'
  | 'DANCE_25'
  | 'DANCE_28'
  | 'HACK'
  | 'READING';

export const ANIMATION_MAP: Record<AnimationType, readonly string[]> = {
  IDLE: [ANIMATION_CATALOG.idle],
  GREETING: [ANIMATION_CATALOG.greeting],
  TALK: [
    ANIMATION_CATALOG.talk1,
    ANIMATION_CATALOG.talk2,
    ANIMATION_CATALOG.talk3,
  ],
  CELEBRATE: [
    ANIMATION_CATALOG.celebrate1,
    ANIMATION_CATALOG.celebrate2,
    ANIMATION_CATALOG.pose,
    ANIMATION_CATALOG.squat,
  ],
  DANCE: [
    ANIMATION_CATALOG.dance1,
    ANIMATION_CATALOG.dance2,
    ANIMATION_CATALOG.hack,
    ANIMATION_CATALOG.spin,
  ],
  SHOWCASE: [ANIMATION_CATALOG.showcase],
  PEACE: [ANIMATION_CATALOG.peace],
  SHOOT: [ANIMATION_CATALOG.shoot],
  SPIN: [ANIMATION_CATALOG.spin],
  POSE: [ANIMATION_CATALOG.pose],
  SQUAT: [ANIMATION_CATALOG.squat],
  HEAD_SHAKE: [ANIMATION_CATALOG.headShake],
  DANCE_25: [ANIMATION_CATALOG.dance25],
  DANCE_28: [ANIMATION_CATALOG.dance28],
  HACK: [ANIMATION_CATALOG.hack],
  READING: [ANIMATION_CATALOG.reading],
};

export function randomAnimation(type: AnimationType): string {
  const choices = ANIMATION_MAP[type];
  return choices[Math.floor(Math.random() * choices.length)]!;
}

export function nextAnimation(
  type: AnimationType,
  previous: string | null = null,
): string {
  const choices = ANIMATION_MAP[type];
  const previousIndex = previous == null ? -1 : choices.indexOf(previous);
  return choices[(previousIndex + 1) % choices.length]!;
}
