import PageAdWrapper from '@/components/ads/PageAdWrapper';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PageAdWrapper>{children}</PageAdWrapper>;
}
