import { ArrowRightLeft, BookOpen, Bot, Braces, CalendarDays, ChartLine, ClipboardCheck, Compass, FileText, Flame, Gauge, Inbox, Kanban, ListFilter, MessageSquare, Network, Scale, ScanSearch, Send, Sparkles } from "lucide-react";

/** One icon per tool, keyed by the `icon` name in src/content.ts. Shared by the Built list and the board. */
export const iconFor: Record<string, typeof Kanban> = {
  kanban: Kanban,
  file: FileText,
  book: BookOpen,
  compass: Compass,
  send: Send,
  gauge: Gauge,
  network: Network,
  sparkles: Sparkles,
  handover: ArrowRightLeft,
  xray: ScanSearch,
  braces: Braces,
  bot: Bot,
  chart: ChartLine,
  flame: Flame,
  filter: ListFilter,
  inbox: Inbox,
  message: MessageSquare,
  clipboard: ClipboardCheck,
  calendar: CalendarDays,
  scale: Scale,
};
