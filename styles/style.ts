import { StyleSheet, Platform } from 'react-native';

// ── Token system ─────────────────────────────────────
export const colors = {
  void: '#050811',      // background
  surface: '#0F1626',   // panels
  surfaceLine: '#1E293B', // hairlines
  cyan: '#00F0FF',       // system / primary
  green: '#39FF14',      // education
  pink: '#FF007F',       // contact
  slate: '#64748B',      // muted labels
  slateLight: '#94A3B8', // body text
  white: '#E6F6FF',
};

const cornerBase = {
  position: 'absolute' as const,
  width: 16,
  height: 16,
};

export const mainStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.void,
    padding: 20,
    justifyContent: 'center',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
  },

  // ── Header / system bar ──
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
    paddingHorizontal: 4,
  },
  systemText: {
    color: colors.slate,
    fontWeight: '700',
    fontSize: 11,
    letterSpacing: 2,
    fontFamily: Platform.select({ ios: 'Courier', android: 'monospace', web: 'monospace' }),
  },
  versionText: {
    color: colors.cyan,
    fontWeight: '700',
    fontSize: 11,
    letterSpacing: 2,
    fontFamily: Platform.select({ ios: 'Courier', android: 'monospace', web: 'monospace' }),
  },

  // ── Divider (two-tone hairline, simulates gradient fade) ──
  divider: {
    flexDirection: 'row',
    height: 1,
    marginVertical: 24,
  },
  dividerSegment: {
    flex: 1,
    height: 1,
    backgroundColor: colors.surfaceLine,
  },

  // ── Eyebrow label (terminal-style tag above a heading) ──
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 3,
    textTransform: 'uppercase',
    fontFamily: Platform.select({ ios: 'Courier', android: 'monospace', web: 'monospace' }),
    marginBottom: 8,
    textAlign: 'center',
  },

  title: {
    fontSize: 34,
    fontWeight: '800',
    color: colors.cyan,
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 4,
    marginBottom: 6,
    ...Platform.select({
      ios: { shadowColor: colors.cyan, shadowOpacity: 0.9, shadowRadius: 16, shadowOffset: { width: 0, height: 0 } },
      android: { elevation: 5 },
      web: { textShadowColor: colors.cyan, textShadowRadius: 18, textShadowOffset: { width: 0, height: 0 } } as any,
    }),
  },
  subtitle: {
    fontSize: 13,
    color: colors.slate,
    textAlign: 'center',
    letterSpacing: 1,
    marginBottom: 36,
  },

  // ── Avatar (neon ring frame) ──
  avatarOuter: {
    alignSelf: 'center',
    width: 132,
    height: 132,
    borderRadius: 66,
    borderWidth: 2,
    borderColor: colors.cyan,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
    backgroundColor: 'rgba(0, 240, 255, 0.05)',
    ...Platform.select({
      ios: { shadowColor: colors.cyan, shadowOpacity: 0.6, shadowRadius: 20, shadowOffset: { width: 0, height: 0 } },
      android: { elevation: 10 },
      web: { boxShadow: `0 0 30px rgba(0, 240, 255, 0.35)` } as any,
    }),
  },
  avatarRing: {
    position: 'absolute',
    width: 144,
    height: 144,
    borderRadius: 72,
    borderWidth: 1,
    borderColor: 'rgba(0, 240, 255, 0.25)',
    borderStyle: 'dashed',
  },
  avatarImage: {
    width: 116,
    height: 116,
    borderRadius: 58,
  },
  avatarScanline: {
    position: 'absolute',
    left: 6,
    right: 6,
    height: 2,
    backgroundColor: 'rgba(0, 240, 255, 0.45)',
  },

  // ── Buttons ──
  neonButton: {
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    marginVertical: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    ...Platform.select({
      ios: { shadowOpacity: 0.3, shadowRadius: 8, shadowOffset: { width: 0, height: 0 } },
      android: { elevation: 5 },
      web: {},
    }),
  },
  neonButtonPressed: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 2.5,
  },
  buttonHint: {
    fontSize: 10,
    color: colors.slate,
    letterSpacing: 1.5,
    marginTop: 4,
  },

  // ── Card (with HUD corner brackets) ──
  card: {
    backgroundColor: colors.surface,
    borderRadius: 4,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.surfaceLine,
    position: 'relative',
    ...Platform.select({
      ios: { shadowOpacity: 0.4, shadowRadius: 12, shadowOffset: { width: 0, height: 0 } },
      android: { elevation: 8 },
    }),
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 14,
    letterSpacing: 1,
  },
  bodyText: {
    color: colors.slateLight,
    fontSize: 15,
    lineHeight: 24,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
    gap: 8,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    borderWidth: 1,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    fontFamily: Platform.select({ ios: 'Courier', android: 'monospace', web: 'monospace' }),
  },

  // HUD corner brackets — apply alongside `card` (card needs position:'relative', already set)
  cornerTL: { ...cornerBase, top: -1, left: -1, borderTopWidth: 2, borderLeftWidth: 2 },
  cornerTR: { ...cornerBase, top: -1, right: -1, borderTopWidth: 2, borderRightWidth: 2 },
  cornerBL: { ...cornerBase, bottom: -1, left: -1, borderBottomWidth: 2, borderLeftWidth: 2 },
  cornerBR: { ...cornerBase, bottom: -1, right: -1, borderBottomWidth: 2, borderRightWidth: 2 },
});