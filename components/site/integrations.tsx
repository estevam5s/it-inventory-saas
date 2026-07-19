'use client';

import { useStaggerReveal } from '@/hooks/use-scroll-reveal';
import { SectionHeading } from './section-heading';
import {
  FaMicrosoft,
  FaGoogle,
  FaSlack,
  FaJira,
  FaAws,
} from 'react-icons/fa';
import { SiOkta } from 'react-icons/si';
import { LucideIcon, MessageSquare, Cloud } from 'lucide-react';

type Integration = {
  name: string;
  color: string;
  Icon: React.ComponentType<{ className?: string }>;
};

const integrations: Integration[] = [
  { Icon: FaMicrosoft, name: 'Microsoft 365', color: 'text-[#5E5E5E]' },
  { Icon: FaGoogle, name: 'Google Workspace', color: 'text-[#4285F4]' },
  { Icon: FaSlack, name: 'Slack', color: 'text-[#4A154B]' },
  { Icon: MessageSquare as LucideIcon, name: 'Teams', color: 'text-[#5059C9]' },
  { Icon: FaJira, name: 'Jira', color: 'text-[#0052CC]' },
  { Icon: Cloud as LucideIcon, name: 'Azure', color: 'text-[#0078D4]' },
  { Icon: FaAws, name: 'AWS', color: 'text-[#FF9900]' },
  { Icon: SiOkta, name: 'Okta', color: 'text-[#007DC5]' },
];

export function Integrations() {
  const ref = useStaggerReveal<HTMLDivElement>('[data-int]', 70);
  return (
    <section id="integracoes" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Integrações"
          title="Conecte-se com as ferramentas que você já usa"
          subtitle="Integrações nativas com os principais provedores de identidade, comunicação e cloud."
        />
        <div ref={ref} className="mt-14 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {integrations.map((i) => (
            <div
              key={i.name}
              data-int
              className="flex flex-col items-center gap-3 rounded-2xl border border-border/70 bg-card p-5 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all duration-300"
            >
              <i.Icon className={`h-8 w-8 ${i.color}`} />
              <span className="text-xs font-medium text-muted-foreground text-center">{i.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
