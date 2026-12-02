import {
  Activity, PersonStanding, Hand, Sparkles, HeartPulse, Car, HardHat, Footprints, MessagesSquare, Shield, Waves, User,
  Dumbbell, Zap, Bone, Stethoscope, Move, type LucideProps,
} from "lucide-react";

const map = { Activity, PersonStanding, Hand, Sparkles, HeartPulse, Car, HardHat, Footprints, MessagesSquare, Shield, Waves, User, Dumbbell, Zap, Bone, Stethoscope, Move };
export const ICON_NAMES = Object.keys(map);

export function Icon({ name, ...p }: { name?: string } & LucideProps) {
  const C = map[(name as keyof typeof map) || "Activity"] ?? Activity;
  return <C aria-hidden="true" {...p} />;
}
