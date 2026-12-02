import { NavLink } from 'react-router-dom';

import { cn } from '@/lib/utils';

const TABS = [
  { to: '/content/current-affairs', label: 'Quick Desk', end: true },
  { to: '/content/current-affairs/questions', label: 'Questions', end: true },
  { to: '/content/current-affairs/sources', label: 'Sources', end: false },
  { to: '/content/current-affairs/export', label: 'Export briefs', end: false },
  { to: '/content/current-affairs/full', label: 'Full pipeline desk', end: false },
];

export function CurrentAffairsTabs() {
  return <nav aria-label="Current Affairs" className="flex flex-wrap gap-1 border-b text-sm">
    {TABS.map((tab) => <NavLink key={tab.to} to={tab.to} end={tab.end}
      className={({ isActive }) => cn('-mb-px border-b-2 px-3 py-2', isActive ? 'border-primary font-semibold' : 'border-transparent text-muted-foreground hover:text-foreground')}>{tab.label}</NavLink>)}
  </nav>;
}
