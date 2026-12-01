// Fontlar yerel fontsource paketlerinden yüklenir (ağ erişimi GEREKMEZ).
// Google Fonts (gstatic) sandbox'ta engelli olduğu için @remotion/google-fonts KULLANMA.
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';
import '@fontsource/archivo-black/400.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/700.css';
import '@fontsource/bangers/400.css';
import '@fontsource/caveat/400.css';
import '@fontsource/caveat/700.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';

/** Motion'ların referans verdiği font rolleri. */
export const fonts = {
  /** clean UI sans (captions, labels, web hero) */
  sans: 'Inter',
  /** heavy display caps */
  display: 'Archivo Black',
  /** HUD / code / data overlays */
  mono: 'JetBrains Mono',
  /** editorial serif */
  serif: 'Cormorant Garamond',
  /** comic SFX bursts */
  comic: 'Bangers',
  /** handwriting */
  hand: 'Caveat',
  /** geometric grotesk for titles */
  grotesk: 'Space Grotesk',
};

export type FontRole = keyof typeof fonts;
