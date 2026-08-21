import type { ReactNode } from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SquadKit — Football Lineup Builder',
  description: 'Build formations, set your squad, track goals & assists. Free football lineup builder by codewithadejare.',
};

export default function LineupLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,600,700,800,900&display=swap"
      />
      {children}
    </>
  );
}
