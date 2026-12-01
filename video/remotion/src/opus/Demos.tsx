// Demos.tsx — opus-motion-library'den 3 KARIŞIK örnek (kopyalanan motion'larla).
// Kullanıcı stili: ÇOK BEYAZ / açık tonlar · alt 380px güvenli alan BOŞ · görsel estetik.
// Band sarmalayıcı içeriği y160–1540 arasına kırpar.
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import {
  blurInTitle, scribbleCircleHighlight,
  bigStatSlide, chipStackBars, donutBreakdown, handDrawnArrowCallout,
  commentBubbleStream, cardStackCascade, cursorDriver,
} from './motions/opus-motion';

const INK = '#17171C';
const RED = '#E8442E';
const GRAY = '#8A857A';
const YEL = '#FCE96A';
const WHITE = '#FFFFFF';

// güvenli alan: üst 160 / alt 380 boş
const Band: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: 'absolute', left: 0, top: 160, width: 1080, height: 1380, overflow: 'hidden' }}>
    <div style={{ position: 'absolute', left: 0, top: -40, width: 1080, height: 1920 }}>{children}</div>
  </div>
);

// ——— ÖRNEK 1: Tipografi sting (blur-in-title + karalama vurgu) ———
export const OpusDemo1: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: WHITE }}>
    <Band>
      <Sequence from={0} durationInFrames={300}>
        <blurInTitle.component
          {...blurInTitle.defaultProps}
          title="HUKUK NOTU"
          subtitle="haklarını bil · kısa hukuk rehberleri"
          swapTo={{ title: 'HAKLARINI BİL', subtitle: 'kısa · net · sade' }}
          swapAt={112}
          startFrame={8}
          stagger="random"
          font="serif"
          weight={700}
          size={112}
          tracking={1.2}
          color={INK}
          subtitleFont="sans"
          subtitleItalic={false}
          subtitleColor={GRAY}
          underline
          layout="center"
          glow={0}
          backdrop="none"
          background={WHITE}
          fadeOut={false}
          material="plain"
          sheenAt={-1}
          glint={null}
          kicker="kısa rehberler serisi"
        />
      </Sequence>
      <Sequence from={150} durationInFrames={150}>
        <scribbleCircleHighlight.component
          {...scribbleCircleHighlight.defaultProps}
          marks={[{ type: 'circle', x: 0.285, y: 0.415, w: 0.43, h: 0.115, label: 'yeni' }]}
          color={RED}
          startAt={8}
          stagger={20}
          demoBackground={false}
          passes={2}
        />
      </Sequence>
    </Band>
  </AbsoluteFill>
);

// ——— ÖRNEK 2: Veri sayfa (büyük sayaç + adım çipleri + donut + ok) ———
export const OpusDemo2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: WHITE }}>
    <Band>
      <Sequence from={0} durationInFrames={112}>
        <bigStatSlide.component
          {...bigStatSlide.defaultProps}
          value={3}
          suffix=" adım"
          label="kendi poliçeni iptal etmen için gereken her şey"
          eyebrow="HUKUK NOTU · KISA REHBER"
          source=""
          background={WHITE}
          ink={INK}
          accent={RED}
          ring={false}
          countFrames={56}
        />
      </Sequence>
      <Sequence from={112} durationInFrames={104}>
        <chipStackBars.component
          {...chipStackBars.defaultProps}
          rows={[
            { label: 'ADIM 1 · DİLEKÇE', items: ['D', 'İ', 'L', 'E', 'K', 'Ç', 'E'] },
            { label: 'ADIM 2 · ŞUBE YOK', items: ['İ', 'P', 'T', 'A', 'L'] },
            { label: 'ADIM 3 · TAM İADE', items: ['İ', 'A', 'D', 'E'], accent: true },
          ]}
          title="3 ADIM"
          subtitle="HEPSİ ÜCRETSİZ"
          background={WHITE}
          chipColor={INK}
          accentColor={RED}
          startAt={8}
          rowGap={16}
        />
      </Sequence>
      <Sequence from={216} durationInFrames={84}>
        <donutBreakdown.component
          {...donutBreakdown.defaultProps}
          data={[
            { label: 'Keşfet', value: 1 },
            { label: 'Dilekçe', value: 1 },
            { label: 'İade', value: 1 },
          ]}
          title="Süreç"
          subtitle="üç eşit adım"
          centerLabel="3/3"
          suffix=""
          showPercent
          background={WHITE}
          ink={INK}
          colors={[RED, '#F7C948', '#2F6BFF']}
          startAt={4}
        />
      </Sequence>
      <Sequence from={228} durationInFrames={72}>
        <handDrawnArrowCallout.component
          {...handDrawnArrowCallout.defaultProps}
          callouts={[{ x: 0.52, y: 0.55, label: 'sen yapabilirsin', lx: 0.13, ly: 0.76, curve: 0.22 }]}
          color={RED}
          labelBg={YEL}
          labelInk={INK}
          labelSize={58}
          startAt={6}
          demoBackground={false}
        />
      </Sequence>
    </Band>
  </AbsoluteFill>
);

// ——— ÖRNEK 3: UI / sosyal (yorum akışı + kart destesi + imleç) ———
export const OpusDemo3: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: WHITE }}>
    <Band>
      <Sequence from={0} durationInFrames={95}>
        <commentBubbleStream.component
          {...commentBubbleStream.defaultProps}
          comments={[
            { name: 'Ayşe Yılmaz', text: 'SİGORTA', likes: 128 },
            { name: 'Mert Kaya', text: 'SİGORTA!!!', likes: 54 },
            { name: 'Zeynep Demir', text: 'bu çok işime yaradı', likes: 301 },
            { name: 'Can Aydın', text: 'SİGORTA', likes: 17 },
            { name: 'Ece Çelik', text: 'anlatım çok net olmuş', likes: 89 },
          ]}
          title="Yorumlar"
          totalCount={128}
          background={WHITE}
          ink={INK}
          accent={RED}
          startAt={2}
          stagger={12}
        />
      </Sequence>
      <Sequence from={95} durationInFrames={85}>
        <cardStackCascade.component
          {...cardStackCascade.defaultProps}
          cards={[
            { title: 'Video rehber', body: '22 saniyede adım adım.', icon: 'spark', span: '2x1' },
            { title: 'PDF döküman', body: 'Dilekçe şablonu hazır.', icon: 'shield' },
            { title: 'Ücretsiz', body: 'Yoruma yaz, hemen gelsin.', icon: 'bolt' },
          ]}
          layout="bento"
          dark={false}
          accent={RED}
          background={WHITE}
          focusAt={55}
          focusIndex={0}
          unfocusAt={140}
          stagger={5}
        />
      </Sequence>
      <Sequence from={180} durationInFrames={120}>
        <cursorDriver.component
          {...cursorDriver.defaultProps}
          demo
          demoText="SİGORTA"
          cardTitle="Yorum oluştur"
          cardSubtitle={'Yoruma "SİGORTA" yaz, rehberi gönderelim.'}
          fieldPlaceholder="yorumunu yaz…"
          sliderLabel="Sıklık"
          sliderUnit="gün"
          toggleLabel="Bildirimler"
          buttonLabel="Gönder"
          savedLabel="Gönderildi!"
          accent={RED}
          background={WHITE}
          dark={false}
        />
      </Sequence>
    </Band>
  </AbsoluteFill>
);
