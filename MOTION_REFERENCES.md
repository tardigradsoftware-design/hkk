# Opus Motion Library — selected design references

Source: [GovinduSasanka/opus-motion-library](https://github.com/GovinduSasanka/opus-motion-library), MIT-licensed.

Selected for the light, energetic VID_015 treatment:
- `word-slam-hook`: per-word kinetic emphasis and beat-led scale changes.
- `comic-burst`: starburst impact marks and radial speed-line accents.
- `stamp-slam`: brief, tilted warning/keyword labels.
- `chat-bubbles`: readable phone-message / family verification visual metaphor.
- `confetti-burst`: restrained celebratory motion for the comment CTA.

The upstream library was cloned and inspected. Its package peers target React 19 and Remotion 4.0.532+, while this project currently uses React 18 and Remotion 4.0.294. To avoid a risky toolchain upgrade and bringing in the full 154 MB source tree, no upstream implementation code is bundled. VID_015 uses original Remotion-native visuals inspired by these motion patterns. No upstream assets or code are copied.
