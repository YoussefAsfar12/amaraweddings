import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ServiceCardProps = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export function ServiceCard({ icon: Icon, title, text }: ServiceCardProps) {
  return (
    <Card className="group h-full overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_28px_80px_rgba(61,42,31,0.12)]">
      <CardHeader>
        <div className="flex size-12 items-center justify-center rounded-full bg-champagne text-brown transition group-hover:bg-brown group-hover:text-ivory">
          <Icon className="size-5" />
        </div>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <p className="text-sm leading-7 text-brown/70">{text}</p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brown transition hover:text-gold"
        >
          Demander ce service
          <ArrowUpRight className="size-4" />
        </Link>
      </CardContent>
    </Card>
  );
}
