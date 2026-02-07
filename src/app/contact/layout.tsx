import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Houston Construction Services',
  description: 'Contact Houston Construction Services for a free consultation. Call (832) 444-8300 or visit us in Spring, TX.',
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
