import { ReactNode } from "react";

import Breadcrumb from "@components/Navigation/Breadcrumb";
import { Starfield } from "@components/Space";
import { Wrapper } from "@components/Surfaces";
import { cn } from "@lib/utils";

interface PageLayoutProps {
  children: ReactNode
  breadcrumbItems: Array<{
    label: string
    href: string
  }>
  title: string
  /** Rendered under the title, e.g. a post's excerpt and date. */
  meta?: ReactNode
  /** Hide the h1 when printing, e.g. when `meta` prints its own heading. */
  hideTitleInPrint?: boolean
}

export default function PageLayout({ children, breadcrumbItems, title, meta, hideTitleInPrint = false }: PageLayoutProps) {
  return (
    <div className="min-h-screen">
      <div className="space-gradient relative isolate overflow-hidden border-b border-border">
        <Starfield />
        <Wrapper>
          <div className="pb-10 pt-28 print:pb-4 print:pt-0">
            <Breadcrumb items={breadcrumbItems} />
            <h1 className={cn("mb-0 mt-4 text-3xl font-bold tracking-tight sm:text-4xl", hideTitleInPrint && "print:hidden")}>{title}</h1>
            {meta}
          </div>
        </Wrapper>
      </div>
      <div className="bg-background py-10 print:py-0">
        <Wrapper>
          {children}
        </Wrapper>
      </div>
    </div>
  );
}
