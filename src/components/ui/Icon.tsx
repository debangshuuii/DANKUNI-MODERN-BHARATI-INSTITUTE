import {
  BookOpen, FlaskConical, Cpu, Library, Theater, Trophy, Palette, Music, Users, Compass, ShieldCheck, Bus, HeartHandshake,
  UtensilsCrossed, Trees, Building2, GraduationCap, CalendarDays, Clock, FileText, Star, Lightbulb, Globe, Mic, Bot, Microscope,
  Sprout, Landmark, Award, Target, Eye, Feather, Scale, Puzzle, PenLine, Monitor, Dumbbell, Handshake, Map, Camera, Sparkles,
  Brain, Medal, Flag, Leaf, Home, Search, type LucideProps,
} from "lucide-react";
import type { IconName } from "@/content/types";

const map: Record<IconName, React.ComponentType<LucideProps>> = {
  book: BookOpen, flask: FlaskConical, cpu: Cpu, library: Library, theater: Theater, trophy: Trophy, palette: Palette, music: Music,
  users: Users, compass: Compass, shield: ShieldCheck, bus: Bus, heart: HeartHandshake, utensils: UtensilsCrossed, tree: Trees,
  building: Building2, graduation: GraduationCap, calendar: CalendarDays, clock: Clock, file: FileText, star: Star, lightbulb: Lightbulb,
  globe: Globe, mic: Mic, bot: Bot, microscope: Microscope, sprout: Sprout, landmark: Landmark, award: Award, target: Target, eye: Eye,
  feather: Feather, scale: Scale, puzzle: Puzzle, pen: PenLine, monitor: Monitor, dumbbell: Dumbbell, handshake: Handshake, map: Map,
  camera: Camera, sparkles: Sparkles, brain: Brain, medal: Medal, flag: Flag, leaf: Leaf, home: Home, search: Search,
};

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = map[name] ?? Sparkles;
  return <C aria-hidden="true" strokeWidth={1.5} {...props} />;
}
