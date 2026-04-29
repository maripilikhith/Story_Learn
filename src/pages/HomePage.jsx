import { useMemo } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/home/HeroSection';
import ContentRow from '../components/home/ContentRow';
import Top10Item from '../components/home/Top10Item';
import { useContentData } from '../hooks/useContentData';
import Skeleton from '../components/ui/Skeleton';

const PAGE_VARIANTS = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export default function HomePage() {
  const { data, loading } = useContentData();

  const continueWatching = useMemo(() => data?.continueWatching ?? [], [data]);
  const trending         = useMemo(() => data?.trending ?? [],         [data]);
  const top10            = useMemo(() => data?.top10 ?? [],            [data]);

  return (
    <motion.div
      variants={PAGE_VARIANTS}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.4 }}
      style={{ minHeight: '100vh', background: '#0a0a0a' }}
    >
      <Navbar />

      <main>
        {/* Hero — full bleed, no top padding (navbar is transparent overlay) */}
        <HeroSection data={data?.hero} />

        {/* Content rows — sit directly below hero with a bit of overlap */}
        <div style={{ position: 'relative', zIndex: 10, marginTop: -16 }}>

          {/* ── Continue Watching ─────────────────────────── */}
          <div style={{ marginBottom: 8 }}>
            <ContentRow
              title="Continue Watching"
              items={continueWatching}
              loading={loading}
              cardVariant="landscape"
            />
          </div>

          {/* ── Trending Now ──────────────────────────────── */}
          <ContentRow
            title="Trending Now"
            items={trending}
            loading={loading}
            cardVariant="portrait"
          />

          {/* ── Top 10 This Week ──────────────────────────── */}
          <section style={{ marginBottom: 48, paddingLeft: 32, paddingRight: 32 }}>
            <h2 style={{
              color: '#fff',
              fontSize: 20,
              fontWeight: 700,
              marginBottom: 24,
              letterSpacing: '-0.01em',
            }}>
              Top 10 This Week
            </h2>

            <div
              className="scrollbar-hide"
              style={{
                display: 'flex',
                gap: 12,
                overflowX: 'auto',
                paddingBottom: 8,
              }}
            >
              {loading
                ? Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-end', flexShrink: 0, minWidth: 220 }}>
                      <Skeleton style={{ width: 72, height: 96, flexShrink: 0 }} />
                      <Skeleton style={{ width: 160, height: 240, marginLeft: -16, borderRadius: 8, flexShrink: 0 }} />
                    </div>
                  ))
                : top10.map((item, idx) => (
                    <Top10Item key={item.id} item={item} index={idx} />
                  ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </motion.div>
  );
}
