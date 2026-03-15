import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Starter Template',
  description: 'Professional electrical services — خدمات كهربائية احترافية',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
