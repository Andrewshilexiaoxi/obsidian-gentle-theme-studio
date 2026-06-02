const { Plugin, PluginSettingTab, Setting, Notice, normalizePath } = require('obsidian');

const STYLE_ID = 'gentle-theme-studio-style';
const BODY_CLASS = 'gts-enabled';
const FLOATING_BUTTON_ID = 'gentle-theme-studio-floating-button';
const DRAWER_ID = 'gentle-theme-studio-drawer';

const STYLE_PROFILES = {
  morningPorcelain: {
    label: '清晨白瓷',
    tone: '明亮 / 干净 / 通用',
    bestFor: '日常写作、课程笔记、知识整理',
    variant: 'porcelain',
    contentWidth: 820,
    background: '#FFFFFF',
    secondary: '#F7F8FA',
    surface: '#FFFFFF',
    text: '#242424',
    muted: '#6B7280',
    faint: '#9CA3AF',
    border: '#E5E7EB',
    accent: '#2563EB',
    accentSoft: '#EAF1FF',
    selection: '#DBEAFE',
    codeBg: '#F5F7FA',
    calloutBg: '#F7FAFF',
  },
  ricePaperStudy: {
    label: '宣纸书房',
    tone: '温润 / 长文 / 纸感',
    bestFor: '外刊精读、文学摘抄、深度文章',
    variant: 'paper',
    contentWidth: 760,
    background: '#FAF6EA',
    secondary: '#F3ECDC',
    surface: '#FFFDF6',
    text: '#1F1B16',
    muted: '#756B5A',
    faint: '#A69A86',
    border: '#DDD2BB',
    accent: '#8A5A2B',
    accentSoft: '#EFE3D0',
    selection: '#EADCC4',
    codeBg: '#F1E8D8',
    calloutBg: '#F4EBDC',
  },
  mistGreenLesson: {
    label: '雾绿备课',
    tone: '清新 / 舒缓 / 教学',
    bestFor: '备课、学生错题、长期阅读',
    variant: 'lesson',
    contentWidth: 880,
    background: '#F5FAF6',
    secondary: '#EDF5EF',
    surface: '#FFFFFF',
    text: '#26332D',
    muted: '#66746C',
    faint: '#98A69D',
    border: '#D9E7DD',
    accent: '#16856A',
    accentSoft: '#DDF2EA',
    selection: '#CFEDE3',
    codeBg: '#EEF6F1',
    calloutBg: '#EFF8F3',
  },
  cloudBlueKnowledge: {
    label: '云水蓝图',
    tone: '专业 / 冷静 / 清爽',
    bestFor: '知识库、技术文章、方法论',
    variant: 'blueprint',
    contentWidth: 900,
    background: '#F5F9FF',
    secondary: '#ECF3FC',
    surface: '#FFFFFF',
    text: '#1F2A3D',
    muted: '#617089',
    faint: '#94A3B8',
    border: '#D7E4F5',
    accent: '#2454FF',
    accentSoft: '#E6EDFF',
    selection: '#D8E4FF',
    codeBg: '#EEF4FF',
    calloutBg: '#F0F6FF',
  },
  moonGrayFocus: {
    label: '月白灰阶',
    tone: '克制 / 高级 / 专注',
    bestFor: '深度思考、任务管理、研究笔记',
    variant: 'focus',
    contentWidth: 720,
    background: '#F7F7F4',
    secondary: '#EFEFED',
    surface: '#FFFFFF',
    text: '#222222',
    muted: '#6B6E72',
    faint: '#A0A3A7',
    border: '#DEDFDA',
    accent: '#64748B',
    accentSoft: '#E8ECEF',
    selection: '#E1E7EC',
    codeBg: '#EFEFED',
    calloutBg: '#F3F4F1',
  },
  wisteriaJournal: {
    label: '紫藤札记',
    tone: '轻柔 / 文艺 / 札记',
    bestFor: '读书笔记、生活记录、灵感库',
    variant: 'journal',
    contentWidth: 800,
    background: '#FBF8FF',
    secondary: '#F3EDF9',
    surface: '#FFFFFF',
    text: '#292233',
    muted: '#766B82',
    faint: '#AA9EB7',
    border: '#E5D8EE',
    accent: '#7C4DCC',
    accentSoft: '#EFE7FA',
    selection: '#E6D8F8',
    codeBg: '#F5EFFA',
    calloutBg: '#F8F2FD',
  },
  pineInkNight: {
    label: '松烟墨色',
    tone: '夜读 / 沉稳 / 不刺眼',
    bestFor: '夜间写作、长时间编辑、暗色阅读',
    variant: 'night',
    contentWidth: 840,
    background: '#1F2320',
    secondary: '#252B27',
    surface: '#2B312D',
    text: '#D8D6CC',
    muted: '#A6ADA4',
    faint: '#747D75',
    border: '#3B443E',
    accent: '#9AC7A8',
    accentSoft: '#263C31',
    selection: '#344D3E',
    codeBg: '#181D1A',
    calloutBg: '#252F29',
  },
  deepBlueManuscript: {
    label: '深蓝稿纸',
    tone: '学术 / 深读 / 稳重',
    bestFor: '论文阅读、研究札记、严肃主题',
    variant: 'manuscript',
    contentWidth: 780,
    background: '#182033',
    secondary: '#202B43',
    surface: '#25314B',
    text: '#E8E3D2',
    muted: '#B8C2D4',
    faint: '#7F8DA5',
    border: '#33425F',
    accent: '#D6B25E',
    accentSoft: '#3A3324',
    selection: '#3E4B68',
    codeBg: '#111827',
    calloutBg: '#202C45',
  },
};

const FONT_PRESETS = {
  systemFresh: {
    label: '系统清爽',
    body: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans SC', 'PingFang SC', sans-serif",
    heading: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans SC', 'PingFang SC', sans-serif",
    mono: "'SF Mono', 'JetBrains Mono', Menlo, Consolas, monospace",
  },
  chineseLongform: {
    label: '中文长文',
    body: "'Noto Serif SC', 'Songti SC', 'STSong', 'SimSun', serif",
    heading: "'Noto Serif SC', 'Songti SC', 'STSong', serif",
    mono: "'SF Mono', 'JetBrains Mono', Menlo, Consolas, monospace",
  },
  editorialSerif: {
    label: '编辑部',
    body: "'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', Georgia, serif",
    heading: "'Cormorant Garamond', 'Noto Serif SC', 'Source Han Serif SC', Georgia, serif",
    mono: "'SF Mono', 'JetBrains Mono', Menlo, Consolas, monospace",
  },
  academic: {
    label: '学术理性',
    body: "'Source Han Sans SC', 'Noto Sans SC', 'PingFang SC', sans-serif",
    heading: "'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', serif",
    mono: "'SF Mono', 'JetBrains Mono', Menlo, Consolas, monospace",
  },
  codeFriendly: {
    label: '代码友好',
    body: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans SC', 'PingFang SC', sans-serif",
    heading: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans SC', 'PingFang SC', sans-serif",
    mono: "'JetBrains Mono', 'SF Mono', Menlo, Consolas, monospace",
  },
};

const BACKGROUND_PRESETS = {
  profile: { label: '随方案', color: null },
  none: { label: '无底色', color: 'transparent' },
  porcelain: { label: '白瓷', color: '#FFFFFF' },
  ivory: { label: '暖象牙', color: '#FFFDF6' },
  rice: { label: '宣纸米', color: '#FAF6EA' },
  mist: { label: '雾绿', color: '#F5FAF6' },
  cloud: { label: '云水蓝', color: '#F5F9FF' },
  moon: { label: '月白灰', color: '#F7F7F4' },
  pine: { label: '夜读墨', color: '#1F2320' },
  manuscript: { label: '深蓝稿纸', color: '#182033' },
};

const ACCENT_PRESETS = {
  profile: { label: '随方案', color: null },
  ocean: { label: '深海蓝', color: '#2563EB' },
  pine: { label: '松石绿', color: '#0F9F7A' },
  grape: { label: '葡萄紫', color: '#7C4DCC' },
  maple: { label: '枫叶橙', color: '#D97706' },
  rose: { label: '玫瑰红', color: '#E11D48' },
  slate: { label: '石板灰', color: '#64748B' },
  ink: { label: '墨黑', color: '#111827' },
};

function hexToRgb(color) {
  if (!color || typeof color !== 'string') return null;
  const hex = color.trim().replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(hex)) return null;
  return {
    r: parseInt(hex.slice(0, 2), 16),
    g: parseInt(hex.slice(2, 4), 16),
    b: parseInt(hex.slice(4, 6), 16),
  };
}

function getRelativeLuminance(color) {
  const rgb = hexToRgb(color);
  if (!rgb) return null;
  const channels = [rgb.r, rgb.g, rgb.b].map((value) => {
    const normalized = value / 255;
    return normalized <= 0.03928
      ? normalized / 12.92
      : Math.pow((normalized + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function isDarkColor(color) {
  const luminance = getRelativeLuminance(color);
  return luminance !== null && luminance < 0.36;
}

function getReadablePalette(background, accent, profile) {
  const darkBackground = isDarkColor(background);
  const readable = {
    secondary: profile.secondary,
    surface: profile.surface,
    text: profile.text,
    muted: profile.muted,
    faint: profile.faint,
    border: profile.border,
    accentSoft: profile.accentSoft,
    selection: profile.selection,
    codeBg: profile.codeBg,
    calloutBg: profile.calloutBg,
  };

  if (darkBackground) {
    return {
      secondary: `color-mix(in srgb, ${background} 86%, white)`,
      surface: `color-mix(in srgb, ${background} 78%, white)`,
      text: '#F4F1E8',
      muted: '#C7CDD8',
      faint: '#8D98AA',
      border: `color-mix(in srgb, ${background} 58%, white)`,
      accentSoft: `color-mix(in srgb, ${accent} 20%, ${background})`,
      selection: `color-mix(in srgb, ${accent} 36%, ${background})`,
      codeBg: `color-mix(in srgb, ${background} 88%, black)`,
      calloutBg: `color-mix(in srgb, ${accent} 10%, ${background})`,
    };
  }

  if (isDarkColor(profile.background)) {
    return {
      secondary: `color-mix(in srgb, ${background} 94%, #111827)`,
      surface: '#FFFFFF',
      text: '#1F2933',
      muted: '#667085',
      faint: '#98A2B3',
      border: `color-mix(in srgb, ${background} 72%, #64748B)`,
      accentSoft: `color-mix(in srgb, ${accent} 12%, ${background})`,
      selection: `color-mix(in srgb, ${accent} 24%, ${background})`,
      codeBg: `color-mix(in srgb, ${background} 88%, #E5E7EB)`,
      calloutBg: `color-mix(in srgb, ${accent} 8%, ${background})`,
    };
  }

  return readable;
}

const DEFAULT_SETTINGS = {
  enabled: true,
  profile: 'ricePaperStudy',
  fontPreset: 'systemFresh',
  backgroundPreset: 'profile',
  accentPreset: 'profile',
  customBackground: '#FFFDF6',
  customAccent: '#2563EB',
  fontSize: 17,
  lineHeight: 1.85,
  paragraphGap: 0.9,
  headingWeight: 720,
  softenSidebars: true,
  styleScope: 'all',
  drawerOpen: false,
  floatingButton: {
    top: 82,
    right: 22,
  },
};

module.exports = class GentleThemeStudioPlugin extends Plugin {
  async onload() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
    this.addSettingTab(new GentleThemeStudioSettingTab(this.app, this));

    this.addRibbonIcon('palette', 'Gentle Theme Studio', () => {
      this.openSettings();
    });

    this.addCommand({
      id: 'open-gentle-theme-studio',
      name: 'Open Gentle Theme Studio settings',
      callback: () => this.openSettings(),
    });

    this.addCommand({
      id: 'toggle-gentle-theme-studio',
      name: 'Toggle Gentle Theme Studio',
      callback: async () => {
        this.settings.enabled = !this.settings.enabled;
        await this.saveSettings();
        new Notice(this.settings.enabled ? 'Gentle Theme Studio 已启用' : 'Gentle Theme Studio 已关闭');
      },
    });

    this.addCommand({
      id: 'export-gentle-theme-css-snippet',
      name: 'Export current style as CSS snippet',
      callback: () => this.exportSnippet(),
    });

    this.applyTheme();
    this.renderFloatingControls();
  }

  onunload() {
    this.removeFloatingControls();
    this.removeTheme();
  }

  async saveSettings() {
    await this.saveData(this.settings);
    this.applyTheme();
    this.refreshDrawer();
  }

  getResolvedTokens() {
    const profile = STYLE_PROFILES[this.settings.profile] || STYLE_PROFILES.ricePaperStudy;
    const fonts = FONT_PRESETS[this.settings.fontPreset] || FONT_PRESETS.systemFresh;
    const bgOption = BACKGROUND_PRESETS[this.settings.backgroundPreset] || BACKGROUND_PRESETS.profile;
    const accentOption = ACCENT_PRESETS[this.settings.accentPreset] || ACCENT_PRESETS.profile;
    const background = this.settings.backgroundPreset === 'custom'
      ? this.settings.customBackground
      : (bgOption.color || profile.background);
    const accent = this.settings.accentPreset === 'custom'
      ? this.settings.customAccent
      : (accentOption.color || profile.accent);
    const readablePalette = getReadablePalette(background, accent, profile);

    return {
      profile,
      fonts,
      background,
      secondary: readablePalette.secondary,
      surface: readablePalette.surface,
      text: readablePalette.text,
      muted: readablePalette.muted,
      faint: readablePalette.faint,
      border: readablePalette.border,
      accent,
      accentSoft: readablePalette.accentSoft,
      selection: readablePalette.selection,
      codeBg: readablePalette.codeBg,
      calloutBg: readablePalette.calloutBg,
      contentWidth: profile.contentWidth || 860,
      variant: profile.variant || 'porcelain',
      fontSize: this.settings.fontSize,
      lineHeight: this.settings.lineHeight,
      paragraphGap: this.settings.paragraphGap,
      headingWeight: this.settings.headingWeight,
    };
  }

  buildThemeCss(selector = `body.${BODY_CLASS}`) {
    const t = this.getResolvedTokens();
    const sidebarCss = this.settings.softenSidebars ? `
${selector} .workspace-ribbon,
${selector} .workspace-split.mod-left-split,
${selector} .workspace-split.mod-right-split,
${selector} .mod-root .workspace-tab-header-container {
  background: var(--gts-secondary) !important;
}
${selector} .nav-file-title.is-active,
${selector} .nav-folder-title.is-active {
  background: var(--gts-accent-soft) !important;
  color: var(--gts-text) !important;
}
` : '';

    const editorOnly = this.settings.styleScope === 'editor';
    const profileCss = this.buildProfileCss(selector, t);
    const headingLevelCss = this.buildHeadingLevelCss(selector);
    const rootVars = `
${selector} {
  --gts-bg: ${t.background};
  --gts-secondary: ${t.secondary};
  --gts-surface: ${t.surface};
  --gts-text: ${t.text};
  --gts-muted: ${t.muted};
  --gts-faint: ${t.faint};
  --gts-border: ${t.border};
  --gts-accent: ${t.accent};
  --gts-accent-soft: ${t.accentSoft};
  --gts-selection: ${t.selection};
  --gts-code-bg: ${t.codeBg};
  --gts-callout-bg: ${t.calloutBg};
  --gts-content-width: ${t.contentWidth}px;
  --gts-heading-marker: ${t.accent};
  --gts-font-text: ${t.fonts.body};
  --gts-font-heading: ${t.fonts.heading};
  --gts-font-mono: ${t.fonts.mono};
  --gts-font-size: ${t.fontSize}px;
  --gts-line-height: ${t.lineHeight};
  --gts-paragraph-gap: ${t.paragraphGap}em;
  --gts-heading-weight: ${t.headingWeight};
  --background-primary: var(--gts-bg);
  --background-secondary: var(--gts-secondary);
  --background-primary-alt: var(--gts-surface);
  --background-secondary-alt: var(--gts-secondary);
  --background-modifier-border: var(--gts-border);
  --background-modifier-hover: var(--gts-accent-soft);
  --background-modifier-active: var(--gts-accent-soft);
  --text-normal: var(--gts-text);
  --text-muted: var(--gts-muted);
  --text-faint: var(--gts-faint);
  --text-accent: var(--gts-accent);
  --text-accent-hover: var(--gts-accent);
  --interactive-accent: var(--gts-accent);
  --interactive-accent-hover: var(--gts-accent);
  --link-color: var(--gts-accent);
  --link-color-hover: var(--gts-accent);
  --tag-background: var(--gts-accent-soft);
  --tag-color: var(--gts-accent);
  --bold-color: color-mix(in srgb, var(--gts-accent) 82%, var(--gts-text));
  --h1-color: color-mix(in srgb, var(--gts-accent) 68%, var(--gts-text));
  --h2-color: color-mix(in srgb, var(--gts-accent) 76%, var(--gts-text));
  --h3-color: color-mix(in srgb, var(--gts-accent) 70%, var(--gts-text));
  --h4-color: color-mix(in srgb, var(--gts-accent) 58%, var(--gts-text));
  --h5-color: color-mix(in srgb, var(--gts-accent) 48%, var(--gts-text));
  --h6-color: color-mix(in srgb, var(--gts-accent) 40%, var(--gts-muted));
  --gts-h1-size: calc(var(--gts-font-size) * 2.05);
  --gts-h2-size: calc(var(--gts-font-size) * 1.68);
  --gts-h3-size: calc(var(--gts-font-size) * 1.38);
  --gts-h4-size: calc(var(--gts-font-size) * 1.18);
  --gts-h5-size: calc(var(--gts-font-size) * 1.04);
  --gts-h6-size: calc(var(--gts-font-size) * 0.94);
  --font-text-theme: var(--gts-font-text);
  --font-interface-theme: var(--gts-font-text);
  --font-monospace-theme: var(--gts-font-mono);
}
`;

    return `${rootVars}
${editorOnly ? '' : sidebarCss}
${selector} .markdown-source-view,
${selector} .markdown-preview-view,
${selector} .markdown-preview-view.markdown-rendered,
${selector} .cm-editor,
${selector} .cm-scroller {
  background: var(--gts-bg) !important;
  color: var(--gts-text) !important;
  font-family: var(--gts-font-text) !important;
  font-size: var(--gts-font-size);
  line-height: var(--gts-line-height);
}
${selector} .markdown-preview-view,
${selector} .cm-content {
  max-width: var(--gts-content-width);
  margin-inline: auto;
}
${selector} .markdown-preview-view p,
${selector} .markdown-preview-view li,
${selector} .cm-line {
  line-height: var(--gts-line-height);
}
${selector} .markdown-preview-view p {
  margin-bottom: var(--gts-paragraph-gap);
}
${selector} .markdown-preview-view h1,
${selector} .markdown-preview-view h2,
${selector} .markdown-preview-view h3,
${selector} .markdown-preview-view h4,
${selector} .markdown-preview-view h5,
${selector} .markdown-preview-view h6,
${selector} .cm-header {
  font-family: var(--gts-font-heading) !important;
  font-weight: var(--gts-heading-weight);
  letter-spacing: 0;
  position: relative;
  padding-left: 0;
}
${selector} .markdown-preview-view h1,
${selector} .cm-header-1 {
  color: var(--h1-color) !important;
  font-size: var(--gts-h1-size) !important;
  line-height: 1.22;
}
${selector} .markdown-preview-view h2,
${selector} .cm-header-2 {
  color: var(--h2-color) !important;
  font-size: var(--gts-h2-size) !important;
  line-height: 1.28;
}
${selector} .markdown-preview-view h3,
${selector} .cm-header-3 {
  color: var(--h3-color) !important;
  font-size: var(--gts-h3-size) !important;
  line-height: 1.34;
}
${selector} .markdown-preview-view h4,
${selector} .cm-header-4 {
  color: var(--h4-color) !important;
  font-size: var(--gts-h4-size) !important;
  line-height: 1.4;
}
${selector} .markdown-preview-view h5,
${selector} .cm-header-5 {
  color: var(--h5-color) !important;
  font-size: var(--gts-h5-size) !important;
  line-height: 1.45;
}
${selector} .markdown-preview-view h6,
${selector} .cm-header-6 {
  color: var(--h6-color) !important;
  font-size: var(--gts-h6-size) !important;
  line-height: 1.5;
  text-transform: uppercase;
}
${selector} .markdown-preview-view h2 {
  border-bottom: 1px solid var(--gts-border);
  padding-bottom: 0.35em;
}
${selector} .markdown-preview-view strong,
${selector} .cm-strong,
${selector} .cm-formatting-strong {
  color: var(--bold-color) !important;
  font-weight: 760;
}
${selector} .markdown-preview-view em,
${selector} .cm-em {
  color: color-mix(in srgb, var(--gts-accent) 46%, var(--gts-text));
}
${selector} .markdown-preview-view mark,
${selector} .cm-highlight {
  background: color-mix(in srgb, var(--gts-accent) 22%, transparent);
  color: var(--gts-text);
}
${selector} .markdown-preview-view li::marker,
${selector} .cm-formatting-list {
  color: var(--gts-accent);
}
${selector} .markdown-preview-view blockquote {
  background: var(--gts-callout-bg);
  border-left: 4px solid var(--gts-accent);
  border-radius: 6px;
  color: var(--gts-text);
  padding: 0.75em 1em;
}
${selector} .callout {
  background: var(--gts-callout-bg);
  border-color: var(--gts-border);
  border-radius: 8px;
}
${selector} .callout-title,
${selector} .callout-icon {
  color: var(--gts-accent);
}
${selector} a,
${selector} .cm-link,
${selector} .cm-url,
${selector} .internal-link {
  color: var(--gts-accent) !important;
}
${selector} code,
${selector} .cm-inline-code {
  background: var(--gts-code-bg) !important;
  color: var(--gts-text) !important;
  border-radius: 4px;
  font-family: var(--gts-font-mono) !important;
}
${selector} pre,
${selector} .HyperMD-codeblock,
${selector} .markdown-preview-view pre {
  background: var(--gts-code-bg) !important;
  border: 1px solid var(--gts-border);
  border-radius: 8px;
}
${selector} .tag {
  background: var(--gts-accent-soft);
  color: var(--gts-accent);
  border: 1px solid var(--gts-border);
}
${selector} .markdown-preview-view hr {
  border: 0;
  border-top: 1px solid var(--gts-border);
}
${selector} input[type='checkbox'] {
  accent-color: var(--gts-accent);
}
${selector} ::selection,
${selector} .cm-selectionBackground {
  background: var(--gts-selection) !important;
}
${selector} table {
  border-color: var(--gts-border);
}
${selector} th {
  background: var(--gts-accent-soft);
}
${selector} td,
${selector} th {
  border-color: var(--gts-border);
}
${profileCss}
${headingLevelCss}
`;
  }

  buildHeadingLevelCss(selector) {
    return `
${selector} .markdown-preview-view h1,
${selector} .cm-header-1 {
  font-size: var(--gts-h1-size) !important;
  line-height: 1.22 !important;
}
${selector} .markdown-preview-view h2,
${selector} .cm-header-2 {
  font-size: var(--gts-h2-size) !important;
  line-height: 1.28 !important;
}
${selector} .markdown-preview-view h3,
${selector} .cm-header-3 {
  font-size: var(--gts-h3-size) !important;
  line-height: 1.34 !important;
}
${selector} .markdown-preview-view h4,
${selector} .cm-header-4 {
  font-size: var(--gts-h4-size) !important;
  line-height: 1.4 !important;
}
${selector} .markdown-preview-view h5,
${selector} .cm-header-5 {
  font-size: var(--gts-h5-size) !important;
  line-height: 1.45 !important;
}
${selector} .markdown-preview-view h6,
${selector} .cm-header-6 {
  font-size: var(--gts-h6-size) !important;
  line-height: 1.5 !important;
}
${selector} .markdown-preview-view h1,
${selector} .markdown-preview-view h2,
${selector} .markdown-preview-view h3,
${selector} .markdown-preview-view h4,
${selector} .markdown-preview-view h5,
${selector} .markdown-preview-view h6 {
  overflow: visible !important;
}
${selector} .markdown-preview-view h1::before,
${selector} .markdown-preview-view h2::before,
${selector} .markdown-preview-view h3::before,
${selector} .markdown-preview-view h4::before,
${selector} .markdown-preview-view h5::before,
${selector} .markdown-preview-view h6::before {
  position: absolute !important;
  top: 0.12em !important;
  left: 0 !important;
  right: auto !important;
  display: inline-block !important;
  width: auto !important;
  min-width: 2.2rem !important;
  height: auto !important;
  margin: 0 !important;
  padding: 0.16em 0.42em !important;
  border: 1px solid color-mix(in srgb, var(--gts-accent) 38%, var(--gts-border)) !important;
  border-radius: 999px !important;
  background: color-mix(in srgb, var(--gts-accent-soft) 72%, var(--gts-bg)) !important;
  color: var(--gts-accent) !important;
  font-family: var(--gts-font-mono) !important;
  font-size: 0.52rem !important;
  font-weight: 760 !important;
  letter-spacing: 0 !important;
  line-height: 1.25 !important;
  text-align: center !important;
  text-transform: uppercase !important;
  float: none !important;
  opacity: 1 !important;
  transform: translateX(calc(-100% - 0.55rem)) !important;
  box-shadow: none !important;
  pointer-events: none !important;
  z-index: 2 !important;
}
${selector} .markdown-preview-view h1::before {
  content: "H1" !important;
}
${selector} .markdown-preview-view h2::before {
  content: "H2" !important;
}
${selector} .markdown-preview-view h3::before {
  content: "H3" !important;
}
${selector} .markdown-preview-view h4::before {
  content: "H4" !important;
}
${selector} .markdown-preview-view h5::before {
  content: "H5" !important;
}
${selector} .markdown-preview-view h6::before {
  content: "H6" !important;
}
${selector} .cm-line:has(.cm-header) {
  position: relative !important;
  overflow: visible !important;
}
${selector} .cm-line:has(.cm-header)::before {
  position: absolute !important;
  top: 0.18em !important;
  left: 0 !important;
  right: auto !important;
  display: inline-block !important;
  width: auto !important;
  min-width: 2.2rem !important;
  height: auto !important;
  margin: 0 !important;
  padding: 0.16em 0.42em !important;
  border: 1px solid color-mix(in srgb, var(--gts-accent) 38%, var(--gts-border)) !important;
  border-radius: 999px !important;
  background: color-mix(in srgb, var(--gts-accent-soft) 72%, var(--gts-bg)) !important;
  color: var(--gts-accent) !important;
  font-family: var(--gts-font-mono) !important;
  font-size: 0.52rem !important;
  font-weight: 760 !important;
  letter-spacing: 0 !important;
  line-height: 1.25 !important;
  text-align: center !important;
  text-transform: uppercase !important;
  transform: translateX(calc(-100% - 0.55rem)) !important;
  pointer-events: none !important;
  z-index: 2 !important;
}
${selector} .cm-line:has(.cm-header-1)::before {
  content: "H1" !important;
}
${selector} .cm-line:has(.cm-header-2)::before {
  content: "H2" !important;
}
${selector} .cm-line:has(.cm-header-3)::before {
  content: "H3" !important;
}
${selector} .cm-line:has(.cm-header-4)::before {
  content: "H4" !important;
}
${selector} .cm-line:has(.cm-header-5)::before {
  content: "H5" !important;
}
${selector} .cm-line:has(.cm-header-6)::before {
  content: "H6" !important;
}
`;
  }

  buildProfileCss(selector, tokens) {
    const baseReset = `
${selector} .markdown-preview-view h1,
${selector} .markdown-preview-view h2,
${selector} .markdown-preview-view h3 {
  position: relative;
}
${selector} .markdown-preview-view table {
  width: 100%;
}
${selector} .markdown-preview-view img,
${selector} .markdown-preview-view .internal-embed {
  border-color: var(--gts-border);
}
`;

    const variants = {
      porcelain: `
${selector} .markdown-preview-view {
  padding-top: 34px;
}
${selector} .markdown-preview-view h1 {
  margin: 0 0 1.1em;
  padding-bottom: 0.38em;
  border-bottom: 1px solid var(--gts-border);
  font-size: 2.05em;
}
${selector} .markdown-preview-view h2 {
  margin-top: 2.1em;
  border-bottom: none;
}
${selector} .markdown-preview-view h2::before {
  content: "";
  display: inline-block;
  width: 0.7em;
  height: 0.7em;
  margin-right: 0.5em;
  border-radius: 50%;
  background: var(--gts-accent);
}
${selector} .markdown-preview-view blockquote {
  border-left: 0;
  border-top: 1px solid var(--gts-border);
  border-bottom: 1px solid var(--gts-border);
  background: transparent;
}
${selector} .markdown-preview-view hr {
  background: linear-gradient(to right, transparent, var(--gts-accent), transparent);
  height: 1px;
  border: 0;
}
${selector} .markdown-preview-view table {
  border-collapse: collapse;
}
${selector} .markdown-preview-view th {
  font-weight: 720;
}
${selector} .markdown-preview-view .task-list-item-checkbox {
  border-radius: 50%;
}
`,
      paper: `
${selector} .markdown-preview-view,
${selector} .cm-content {
  font-family: 'Noto Serif SC', 'Songti SC', Georgia, serif !important;
}
${selector} .markdown-preview-view {
  padding: 38px 42px;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--gts-border) 80%, transparent);
}
${selector} .markdown-preview-view h1 {
  text-align: center;
  font-size: 2.25em;
  margin-bottom: 1.2em;
}
${selector} .markdown-preview-view h1::after {
  content: "";
  display: block;
  width: 88px;
  height: 2px;
  margin: 0.55em auto 0;
  background: var(--gts-accent);
}
${selector} .markdown-preview-view h2 {
  border-bottom: 1px solid var(--gts-accent);
  width: fit-content;
}
${selector} .markdown-preview-view p:first-of-type::first-letter {
  float: left;
  padding: 0.08em 0.12em 0 0;
  color: var(--gts-accent);
  font-size: 3.1em;
  line-height: 0.88;
}
${selector} .markdown-preview-view blockquote {
  border-left: 2px solid var(--gts-accent);
  font-style: italic;
}
${selector} .markdown-preview-view ul {
  list-style-type: circle;
}
${selector} .markdown-preview-view table {
  border-top: 2px solid var(--gts-accent);
  border-bottom: 2px solid var(--gts-accent);
}
${selector} .markdown-preview-view th {
  background: transparent;
  color: var(--gts-accent);
}
${selector} .markdown-preview-view pre {
  border-radius: 2px;
}
${selector} .markdown-preview-view hr {
  width: 42%;
  margin: 2.6em auto;
  border-top: 1px solid var(--gts-accent);
}
${selector} .tag {
  border-radius: 0;
  border-width: 0 0 1px;
  background: transparent;
}
`,
      lesson: `
${selector} .markdown-preview-view h1 {
  padding: 0.45em 0.65em;
  border-left: 8px solid var(--gts-accent);
  border-radius: 8px;
  background: var(--gts-callout-bg);
}
${selector} .markdown-preview-view h2 {
  border-bottom: none;
  color: var(--gts-accent);
}
${selector} .markdown-preview-view h2::after {
  content: "";
  display: block;
  height: 1px;
  margin-top: 0.35em;
  background: linear-gradient(to right, var(--gts-accent), transparent);
}
${selector} .markdown-preview-view ul,
${selector} .markdown-preview-view ol {
  background: color-mix(in srgb, var(--gts-callout-bg) 70%, transparent);
  border-radius: 8px;
  padding-top: 0.7em;
  padding-bottom: 0.7em;
}
${selector} .markdown-preview-view li::marker {
  color: var(--gts-accent);
  font-weight: 700;
}
${selector} .callout,
${selector} .markdown-preview-view blockquote {
  border-left-width: 6px;
  box-shadow: 0 8px 18px rgba(15, 23, 42, 0.06);
}
${selector} .markdown-preview-view table {
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
  border-radius: 8px;
}
${selector} .markdown-preview-view th {
  color: var(--gts-accent);
}
${selector} .markdown-preview-view tr:nth-child(even) td {
  background: color-mix(in srgb, var(--gts-callout-bg) 54%, transparent);
}
${selector} .markdown-preview-view pre {
  border-left: 6px solid var(--gts-accent);
}
${selector} .markdown-preview-view hr {
  height: 6px;
  border: 0;
  border-radius: 999px;
  background: linear-gradient(to right, var(--gts-accent), var(--gts-accent-soft));
}
${selector} .tag {
  border-radius: 6px;
  font-weight: 650;
}
`,
      blueprint: `
${selector} .markdown-preview-view {
  background-image:
    linear-gradient(90deg, color-mix(in srgb, var(--gts-accent) 7%, transparent) 0 1px, transparent 1px 100%),
    linear-gradient(color-mix(in srgb, var(--gts-border) 34%, transparent) 0 1px, transparent 1px 100%);
  background-size: 72px 100%, 100% 34px;
}
${selector} .markdown-preview-view h1 {
  padding: 0.7em 0.9em;
  border: 1px solid color-mix(in srgb, var(--gts-accent) 48%, var(--gts-border));
  border-left: 9px solid var(--gts-accent);
  border-radius: 3px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--gts-accent-soft) 84%, var(--gts-bg)), transparent);
  text-transform: none;
}
${selector} .markdown-preview-view h1::after {
  content: "结构分析";
  float: right;
  margin-top: 0.25em;
  color: var(--gts-accent);
  font-size: 0.42em;
  font-weight: 700;
  letter-spacing: 0.08em;
}
${selector} .markdown-preview-view h2 {
  display: block;
  padding: 0.42em 0.75em;
  border: 0;
  border-bottom: 2px solid var(--gts-accent);
  border-left: 5px solid var(--gts-accent);
  border-radius: 2px;
  background: color-mix(in srgb, var(--gts-accent-soft) 72%, var(--gts-bg));
  color: var(--gts-accent);
}
${selector} .markdown-preview-view h2::before {
  content: "分析 / ";
  color: var(--gts-muted);
  font-size: 0.72em;
  letter-spacing: 0.08em;
}
${selector} .markdown-preview-view h3 {
  padding-left: 0.75em;
  border-left: 3px solid var(--gts-accent);
  border-bottom: 1px solid color-mix(in srgb, var(--gts-accent) 20%, transparent);
  color: var(--gts-accent) !important;
}
${selector} .markdown-preview-view blockquote {
  border: 1px solid color-mix(in srgb, var(--gts-accent) 38%, var(--gts-border));
  border-left: 8px solid var(--gts-accent);
  border-radius: 4px;
  background: color-mix(in srgb, var(--gts-accent-soft) 66%, var(--gts-bg));
}
${selector} .markdown-preview-view blockquote::before {
  content: "原文引用";
  display: block;
  margin-bottom: 0.45em;
  color: var(--gts-accent);
  font-size: 0.82em;
  font-weight: 700;
  letter-spacing: 0.06em;
}
${selector} .callout {
  border-left: 8px solid var(--gts-accent);
  border-radius: 4px;
  background: color-mix(in srgb, var(--gts-callout-bg) 78%, var(--gts-bg));
  box-shadow: none;
}
${selector} .callout-title {
  border-bottom: 1px solid color-mix(in srgb, var(--gts-accent) 22%, transparent);
  padding-bottom: 0.35em;
}
${selector} .markdown-preview-view th {
  border-bottom: 3px solid var(--gts-accent);
  background: color-mix(in srgb, var(--gts-accent-soft) 86%, var(--gts-bg));
  color: var(--gts-accent);
}
${selector} .markdown-preview-view td,
${selector} .markdown-preview-view th {
  border-style: solid;
  padding: 0.72em 0.85em;
}
${selector} .markdown-preview-view tr:nth-child(even) td {
  background: color-mix(in srgb, var(--gts-accent-soft) 32%, transparent);
}
${selector} .markdown-preview-view hr {
  height: 2px;
  border: 0;
  background: linear-gradient(to right, var(--gts-accent), transparent);
}
${selector} .tag {
  border-radius: 4px;
  font-weight: 650;
}
${selector} .markdown-preview-view .task-list-item-checkbox {
  border-radius: 2px;
}
${selector} .markdown-preview-view .internal-embed {
  border: 1px solid color-mix(in srgb, var(--gts-accent) 34%, var(--gts-border));
  border-left: 6px solid var(--gts-accent);
}
`,
      focus: `
${selector} .markdown-preview-view,
${selector} .cm-content {
  max-width: 720px;
}
${selector} .markdown-preview-view h1 {
  font-size: 1.75em;
  letter-spacing: 0;
}
${selector} .markdown-preview-view h2 {
  margin-top: 2.3em;
  padding-left: 0;
  border-bottom: 1px solid var(--gts-border);
  color: var(--gts-muted);
  font-size: 1.1em;
  text-transform: uppercase;
}
${selector} .markdown-preview-view p {
  margin-bottom: 0.65em;
}
${selector} .markdown-preview-view blockquote {
  border-left: 1px solid var(--gts-border);
  background: transparent;
  color: var(--gts-muted);
}
${selector} .tag {
  border-radius: 3px;
}
${selector} .markdown-preview-view strong {
  color: var(--gts-text) !important;
  text-decoration: underline;
  text-decoration-color: var(--gts-accent);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.16em;
}
${selector} .markdown-preview-view table {
  font-size: 0.92em;
}
${selector} .markdown-preview-view th {
  background: transparent;
  color: var(--gts-muted);
}
${selector} .markdown-preview-view td,
${selector} .markdown-preview-view th {
  padding-top: 0.45em;
  padding-bottom: 0.45em;
}
${selector} .markdown-preview-view pre {
  border-radius: 0;
  border-left: 0;
  border-right: 0;
}
${selector} .markdown-preview-view hr {
  width: 96px;
  margin-left: 0;
  border-top: 2px solid var(--gts-accent);
}
`,
      journal: `
${selector} .markdown-preview-view {
  background-image:
    radial-gradient(circle at 22px 22px, color-mix(in srgb, var(--gts-accent) 14%, transparent) 2px, transparent 2.4px),
    linear-gradient(to bottom, transparent 36px, color-mix(in srgb, var(--gts-border) 28%, transparent) 37px);
  background-size: 44px 44px, 100% 37px;
}
${selector} .markdown-preview-view h1 {
  display: block;
  width: fit-content;
  padding: 0.42em 1em;
  border: 1px solid color-mix(in srgb, var(--gts-accent) 24%, var(--gts-border));
  border-radius: 18px 18px 18px 4px;
  background: linear-gradient(135deg, var(--gts-accent-soft), color-mix(in srgb, var(--gts-bg) 74%, white));
  color: var(--gts-accent);
  box-shadow: 0 10px 24px rgba(124, 77, 204, 0.12);
}
${selector} .markdown-preview-view h1::before {
  content: "";
  position: absolute;
  top: -10px;
  left: 1.2em;
  width: 76px;
  height: 18px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--gts-accent) 18%, white);
  transform: rotate(-2deg);
}
${selector} .markdown-preview-view h2 {
  width: fit-content;
  padding: 0.42em 0.9em;
  border: 0;
  border-radius: 999px;
  background: color-mix(in srgb, var(--gts-callout-bg) 86%, white);
  box-shadow: 0 4px 12px rgba(124, 77, 204, 0.08);
}
${selector} .markdown-preview-view h2::before {
  content: "摘记 ";
  color: var(--gts-accent);
  font-size: 0.78em;
  font-weight: 700;
}
${selector} .markdown-preview-view h3 {
  color: color-mix(in srgb, var(--gts-accent) 78%, var(--gts-text)) !important;
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, var(--gts-accent) 35%, transparent);
  text-decoration-thickness: 6px;
  text-underline-offset: -0.16em;
}
${selector} .markdown-preview-view mark {
  border-radius: 4px;
  background: color-mix(in srgb, var(--gts-accent) 22%, var(--gts-bg));
  color: var(--gts-text);
}
${selector} .markdown-preview-view blockquote {
  border-left: 0;
  border-radius: 18px 18px 18px 4px;
  background: color-mix(in srgb, var(--gts-callout-bg) 82%, var(--gts-bg));
  box-shadow: 0 10px 24px rgba(124, 77, 204, 0.1);
}
${selector} .markdown-preview-view blockquote::before {
  content: "“";
  color: var(--gts-accent);
  float: left;
  padding-right: 0.18em;
  font-size: 2.2em;
  line-height: 0.9;
}
${selector} .callout {
  border: 1px solid color-mix(in srgb, var(--gts-accent) 18%, var(--gts-border));
  border-radius: 18px;
  background: color-mix(in srgb, var(--gts-callout-bg) 88%, var(--gts-bg));
  box-shadow: 0 10px 24px rgba(124, 77, 204, 0.1);
}
${selector} .callout-title {
  color: var(--gts-accent);
}
${selector} .tag {
  border-radius: 999px;
  box-shadow: 0 3px 8px rgba(124, 77, 204, 0.1);
}
${selector} .markdown-preview-view ul {
  list-style-type: disc;
}
${selector} .markdown-preview-view table {
  overflow: hidden;
  border-radius: 16px;
  box-shadow: 0 8px 18px rgba(124, 77, 204, 0.08);
  border-collapse: separate;
  border-spacing: 0;
}
${selector} .markdown-preview-view th {
  color: var(--gts-accent);
  background: color-mix(in srgb, var(--gts-accent-soft) 76%, var(--gts-bg));
}
${selector} .markdown-preview-view td {
  background: color-mix(in srgb, var(--gts-bg) 88%, white);
}
${selector} .markdown-preview-view tr:nth-child(even) td {
  background: color-mix(in srgb, var(--gts-accent-soft) 34%, var(--gts-bg));
}
${selector} .markdown-preview-view pre {
  border-radius: 16px;
  border-style: solid;
  box-shadow: 0 8px 18px rgba(124, 77, 204, 0.08);
}
${selector} .markdown-preview-view hr {
  height: 10px;
  border: 0;
  border-radius: 999px;
  background: repeating-linear-gradient(90deg, var(--gts-accent), var(--gts-accent) 10px, transparent 10px, transparent 18px);
  opacity: 0.45;
}
${selector} .markdown-preview-view .task-list-item-checkbox {
  border-radius: 999px;
}
`,
      night: `
${selector} .markdown-preview-view h1 {
  color: var(--gts-accent);
  text-shadow: 0 0 18px color-mix(in srgb, var(--gts-accent) 24%, transparent);
}
${selector} .markdown-preview-view h2 {
  border-bottom: 0;
  padding-left: 0.75em;
  border-left: 3px solid var(--gts-accent);
}
${selector} .markdown-preview-view pre,
${selector} code,
${selector} .cm-inline-code {
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--gts-accent) 16%, transparent);
}
${selector} .markdown-preview-view blockquote {
  border-left-color: var(--gts-accent);
  background: color-mix(in srgb, var(--gts-callout-bg) 84%, black);
}
${selector} .tag {
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--gts-accent) 34%, transparent);
}
${selector} .markdown-preview-view strong {
  text-shadow: 0 0 12px color-mix(in srgb, var(--gts-accent) 20%, transparent);
}
${selector} .markdown-preview-view table {
  background: color-mix(in srgb, var(--gts-surface) 70%, black);
}
${selector} .markdown-preview-view th {
  color: var(--gts-accent);
  background: color-mix(in srgb, var(--gts-accent-soft) 72%, black);
}
${selector} .markdown-preview-view hr {
  border-top: 1px solid var(--gts-accent);
  box-shadow: 0 0 14px color-mix(in srgb, var(--gts-accent) 32%, transparent);
}
${selector} .markdown-preview-view .task-list-item-checkbox {
  box-shadow: 0 0 0 1px var(--gts-accent);
}
`,
      manuscript: `
${selector} .markdown-preview-view {
  counter-reset: gts-h2;
}
${selector} .markdown-preview-view h1 {
  text-align: center;
  font-family: 'Source Han Serif SC', 'Noto Serif SC', Georgia, serif !important;
  font-size: 2.15em;
}
${selector} .markdown-preview-view h2 {
  counter-increment: gts-h2;
  border-bottom: 1px double var(--gts-border);
  font-family: 'Source Han Serif SC', 'Noto Serif SC', Georgia, serif !important;
}
${selector} .markdown-preview-view h2::before {
  content: "§ " counter(gts-h2) " ";
  color: var(--gts-accent);
}
${selector} .markdown-preview-view table {
  border-collapse: separate;
  border-spacing: 0;
}
${selector} .callout,
${selector} .markdown-preview-view blockquote {
  border: 1px solid var(--gts-border);
  border-left: 5px solid var(--gts-accent);
  border-radius: 4px;
}
${selector} .markdown-preview-view strong {
  font-variant: small-caps;
}
${selector} .markdown-preview-view th {
  background: transparent;
  color: var(--gts-accent);
  border-bottom: 3px double var(--gts-border);
}
${selector} .markdown-preview-view hr {
  border-top: 3px double var(--gts-accent);
}
${selector} .tag {
  border-radius: 2px;
  font-family: var(--gts-font-mono);
}
${selector} .markdown-preview-view pre {
  border-radius: 3px;
}
`,
    };

    return `${baseReset}${variants[tokens.variant] || variants.porcelain}`;
  }

  applyTheme() {
    this.removeTheme(false);
    if (!this.settings.enabled) {
      document.body.classList.remove(BODY_CLASS);
      return;
    }

    document.body.classList.add(BODY_CLASS);
    const styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = this.buildThemeCss();
    document.head.appendChild(styleEl);
  }

  removeTheme(removeClass = true) {
    const existing = document.getElementById(STYLE_ID);
    if (existing) existing.remove();
    if (removeClass) document.body.classList.remove(BODY_CLASS);
  }

  renderFloatingControls() {
    this.removeFloatingControls();

    const button = document.createElement('button');
    button.id = FLOATING_BUTTON_ID;
    button.className = 'gts-floating-button';
    button.type = 'button';
    button.setAttribute('aria-label', 'Gentle Theme Studio');
    button.title = 'Gentle Theme Studio';
    button.innerHTML = '<span>🎨</span>';
    button.style.top = `${this.settings.floatingButton?.top ?? 82}px`;
    button.style.right = `${this.settings.floatingButton?.right ?? 22}px`;
    document.body.appendChild(button);

    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let startTop = 0;
    let startRight = 0;

    const moveButton = (event) => {
      if (!dragging) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;

      const width = window.innerWidth;
      const height = window.innerHeight;
      const nextTop = Math.max(12, Math.min(height - 58, startTop + dy));
      const nextRight = Math.max(12, Math.min(width - 58, startRight - dx));
      button.style.top = `${nextTop}px`;
      button.style.right = `${nextRight}px`;
    };

    const endDrag = async () => {
      if (!dragging) return;
      dragging = false;
      button.classList.remove('is-dragging');
      document.removeEventListener('pointermove', moveButton);
      document.removeEventListener('pointerup', endDrag);
      this.settings.floatingButton = {
        top: Math.round(parseFloat(button.style.top) || 82),
        right: Math.round(parseFloat(button.style.right) || 22),
      };
      await this.saveData(this.settings);
    };

    button.addEventListener('pointerdown', (event) => {
      dragging = true;
      moved = false;
      startX = event.clientX;
      startY = event.clientY;
      startTop = parseFloat(button.style.top) || 82;
      startRight = parseFloat(button.style.right) || 22;
      button.classList.add('is-dragging');
      document.addEventListener('pointermove', moveButton);
      document.addEventListener('pointerup', endDrag);
    });

    button.addEventListener('click', async () => {
      if (moved) return;
      this.settings.drawerOpen = !this.settings.drawerOpen;
      await this.saveData(this.settings);
      this.renderDrawer();
    });

    if (this.settings.drawerOpen) {
      this.renderDrawer();
    }
  }

  removeFloatingControls() {
    const button = document.getElementById(FLOATING_BUTTON_ID);
    if (button) button.remove();
    const drawer = document.getElementById(DRAWER_ID);
    if (drawer) drawer.remove();
  }

  renderDrawer() {
    const existing = document.getElementById(DRAWER_ID);
    if (existing) existing.remove();
    if (!this.settings.drawerOpen) return;

    const drawer = document.createElement('aside');
    drawer.id = DRAWER_ID;
    drawer.className = 'gts-drawer';
    document.body.appendChild(drawer);

    const header = drawer.createDiv({ cls: 'gts-drawer-header' });
    const title = header.createDiv();
    title.createDiv({ cls: 'gts-drawer-eyebrow', text: 'Obsidian 视觉工坊' });
    title.createEl('h2', { text: 'Gentle Theme Studio' });
    const close = header.createEl('button', {
      cls: 'gts-drawer-close',
      text: '×',
      attr: { type: 'button', 'aria-label': '关闭' },
    });
    close.addEventListener('click', async () => {
      this.settings.drawerOpen = false;
      await this.saveData(this.settings);
      this.renderDrawer();
    });

    const body = drawer.createDiv({ cls: 'gts-drawer-body' });
    this.renderDrawerProfiles(body);
    this.renderDrawerChoiceGroup(body, '字体', FONT_PRESETS, 'fontPreset');
    this.renderDrawerChoiceGroup(body, '底色', BACKGROUND_PRESETS, 'backgroundPreset', { includeCustom: true, colorKey: 'customBackground' });
    this.renderDrawerChoiceGroup(body, '主题色', ACCENT_PRESETS, 'accentPreset', { includeCustom: true, colorKey: 'customAccent' });
    this.renderDrawerSliders(body);

    const footer = drawer.createDiv({ cls: 'gts-drawer-footer' });
    footer.createEl('button', { text: '打开完整设置', attr: { type: 'button' } })
      .addEventListener('click', () => this.openSettings());
    footer.createEl('button', { text: '导出 CSS', attr: { type: 'button' } })
      .addEventListener('click', () => this.exportSnippet());
  }

  refreshDrawer() {
    if (this.settings.drawerOpen) this.renderDrawer();
  }

  renderDrawerProfiles(parent) {
    parent.createEl('h3', { text: '风格' });
    const grid = parent.createDiv({ cls: 'gts-drawer-profile-grid' });
    Object.entries(STYLE_PROFILES).forEach(([key, profile]) => {
      const btn = grid.createEl('button', {
        cls: `gts-drawer-profile ${this.settings.profile === key ? 'is-active' : ''}`,
        attr: { type: 'button' },
      });
      btn.style.setProperty('--item-bg', profile.background);
      btn.style.setProperty('--item-text', profile.text);
      btn.style.setProperty('--item-accent', profile.accent);
      btn.createSpan({ cls: 'gts-drawer-swatch' });
      btn.createSpan({ text: profile.label });
      btn.addEventListener('click', async () => {
        this.settings.profile = key;
        await this.saveSettings();
      });
    });
  }

  renderDrawerChoiceGroup(parent, title, options, settingKey, config = {}) {
    parent.createEl('h3', { text: title });
    const grid = parent.createDiv({ cls: 'gts-drawer-choice-grid' });
    Object.entries(options).forEach(([key, option]) => {
      const btn = grid.createEl('button', {
        cls: `gts-drawer-choice ${this.settings[settingKey] === key ? 'is-active' : ''}`,
        text: option.label,
        attr: { type: 'button' },
      });
      btn.addEventListener('click', async () => {
        this.settings[settingKey] = key;
        await this.saveSettings();
      });
    });

    if (config.includeCustom) {
      const customWrap = parent.createDiv({ cls: 'gts-drawer-custom' });
      const customBtn = customWrap.createEl('button', {
        cls: `gts-drawer-choice ${this.settings[settingKey] === 'custom' ? 'is-active' : ''}`,
        text: '自定义',
        attr: { type: 'button' },
      });
      customBtn.addEventListener('click', async () => {
        this.settings[settingKey] = 'custom';
        await this.saveSettings();
      });
      customWrap.createEl('input', {
        type: 'color',
        value: this.settings[config.colorKey],
      }).addEventListener('input', async (event) => {
        this.settings[config.colorKey] = event.target.value;
        this.settings[settingKey] = 'custom';
        await this.saveData(this.settings);
        this.applyTheme();
      });
    }
  }

  renderDrawerSliders(parent) {
    parent.createEl('h3', { text: '阅读' });
    const sliders = parent.createDiv({ cls: 'gts-drawer-sliders' });
    this.renderDrawerSlider(sliders, '字号', 'fontSize', 14, 22, 1, 'px');
    this.renderDrawerSlider(sliders, '行高', 'lineHeight', 1.45, 2.1, 0.05, '');
    this.renderDrawerSlider(sliders, '段距', 'paragraphGap', 0.2, 1.6, 0.1, 'em');
  }

  renderDrawerSlider(parent, label, key, min, max, step, unit) {
    const row = parent.createDiv({ cls: 'gts-drawer-slider' });
    const heading = row.createDiv({ cls: 'gts-drawer-slider-head' });
    heading.createSpan({ text: label });
    const value = heading.createSpan({ text: `${this.settings[key]}${unit}` });
    const input = row.createEl('input', {
      type: 'range',
      attr: { min: String(min), max: String(max), step: String(step) },
    });
    input.value = String(this.settings[key]);
    input.addEventListener('input', async (event) => {
      const next = Number(event.target.value);
      this.settings[key] = next;
      value.textContent = `${next}${unit}`;
      await this.saveData(this.settings);
      this.applyTheme();
    });
  }

  openSettings() {
    this.app.setting.open();
    this.app.setting.openTabById(this.manifest.id);
  }

  async exportSnippet() {
    const snippetsDir = normalizePath(`${this.app.vault.configDir}/snippets`);
    const snippetPath = normalizePath(`${snippetsDir}/gentle-theme-studio-current.css`);
    const css = `/* Gentle Theme Studio exported profile: ${this.getResolvedTokens().profile.label} */\n${this.buildThemeCss('body')}`;

    if (!await this.app.vault.adapter.exists(snippetsDir)) {
      await this.app.vault.adapter.mkdir(snippetsDir);
    }
    await this.app.vault.adapter.write(snippetPath, css);
    new Notice('已导出到 .obsidian/snippets/gentle-theme-studio-current.css');
  }
};

class GentleThemeStudioSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.addClass('gts-settings');

    containerEl.createEl('h1', { text: 'Gentle Theme Studio' });
    containerEl.createEl('p', {
      cls: 'gts-lead',
      text: '选择一组适合 Obsidian 长期阅读与写作的视觉组合。所有方案都偏低干扰、高可读、可撤销。',
    });

    new Setting(containerEl)
      .setName('启用 Gentle Theme Studio')
      .setDesc('关闭后会移除插件注入的视觉样式，恢复当前 Obsidian 主题。')
      .addToggle(toggle => toggle
        .setValue(this.plugin.settings.enabled)
        .onChange(async value => {
          this.plugin.settings.enabled = value;
          await this.plugin.saveSettings();
          this.display();
        }));

    this.renderProfileGrid(containerEl);
    this.renderSelects(containerEl);
    this.renderTuning(containerEl);
    this.renderPreview(containerEl);
    this.renderActions(containerEl);
  }

  renderProfileGrid(containerEl) {
    containerEl.createEl('h2', { text: '风格方案' });
    const grid = containerEl.createDiv({ cls: 'gts-profile-grid' });
    Object.entries(STYLE_PROFILES).forEach(([key, profile]) => {
      const card = grid.createEl('button', {
        cls: `gts-profile-card ${this.plugin.settings.profile === key ? 'is-active' : ''}`,
        attr: { type: 'button' },
      });
      card.style.setProperty('--card-bg', profile.background);
      card.style.setProperty('--card-text', profile.text);
      card.style.setProperty('--card-accent', profile.accent);
      card.createDiv({ cls: 'gts-profile-strip' });
      card.createDiv({ cls: 'gts-profile-title', text: profile.label });
      card.createDiv({ cls: 'gts-profile-tone', text: profile.tone });
      card.createDiv({ cls: 'gts-profile-best', text: profile.bestFor });
      card.addEventListener('click', async () => {
        this.plugin.settings.profile = key;
        await this.plugin.saveSettings();
        this.display();
      });
    });
  }

  renderSelects(containerEl) {
    containerEl.createEl('h2', { text: '组合选择' });

    new Setting(containerEl)
      .setName('字体组合')
      .setDesc('正文、标题和代码字体会作为一组一起应用。')
      .addDropdown(dropdown => {
        Object.entries(FONT_PRESETS).forEach(([key, preset]) => dropdown.addOption(key, preset.label));
        dropdown.setValue(this.plugin.settings.fontPreset);
        dropdown.onChange(async value => {
          this.plugin.settings.fontPreset = value;
          await this.plugin.saveSettings();
          this.display();
        });
      });

    new Setting(containerEl)
      .setName('底色')
      .setDesc('可以跟随风格方案，也可以单独覆盖。')
      .addDropdown(dropdown => {
        Object.entries(BACKGROUND_PRESETS).forEach(([key, preset]) => dropdown.addOption(key, preset.label));
        dropdown.addOption('custom', '自定义');
        dropdown.setValue(this.plugin.settings.backgroundPreset);
        dropdown.onChange(async value => {
          this.plugin.settings.backgroundPreset = value;
          await this.plugin.saveSettings();
          this.display();
        });
      })
      .addColorPicker(picker => picker
        .setValue(this.plugin.settings.customBackground)
        .onChange(async value => {
          this.plugin.settings.customBackground = value;
          if (this.plugin.settings.backgroundPreset === 'custom') await this.plugin.saveSettings();
        }));

    new Setting(containerEl)
      .setName('强调色')
      .setDesc('用于链接、当前选中项、标签、Callout 边线和交互元素。')
      .addDropdown(dropdown => {
        Object.entries(ACCENT_PRESETS).forEach(([key, preset]) => dropdown.addOption(key, preset.label));
        dropdown.addOption('custom', '自定义');
        dropdown.setValue(this.plugin.settings.accentPreset);
        dropdown.onChange(async value => {
          this.plugin.settings.accentPreset = value;
          await this.plugin.saveSettings();
          this.display();
        });
      })
      .addColorPicker(picker => picker
        .setValue(this.plugin.settings.customAccent)
        .onChange(async value => {
          this.plugin.settings.customAccent = value;
          if (this.plugin.settings.accentPreset === 'custom') await this.plugin.saveSettings();
        }));

    new Setting(containerEl)
      .setName('作用范围')
      .setDesc('只想美化编辑/阅读区时，可以避免影响侧边栏。')
      .addDropdown(dropdown => dropdown
        .addOption('all', '编辑区 + Obsidian 界面')
        .addOption('editor', '只作用于编辑/阅读区')
        .setValue(this.plugin.settings.styleScope)
        .onChange(async value => {
          this.plugin.settings.styleScope = value;
          await this.plugin.saveSettings();
        }));
  }

  renderTuning(containerEl) {
    containerEl.createEl('h2', { text: '阅读微调' });

    this.addSlider(containerEl, '正文字号', 'px', 14, 22, 1, 'fontSize');
    this.addSlider(containerEl, '行高', '', 1.45, 2.1, 0.05, 'lineHeight');
    this.addSlider(containerEl, '段落间距', 'em', 0.2, 1.6, 0.1, 'paragraphGap');
    this.addSlider(containerEl, '标题粗细', '', 500, 850, 10, 'headingWeight');

    new Setting(containerEl)
      .setName('柔化侧边栏')
      .setDesc('让文件列表、标签页等区域跟随当前风格方案。')
      .addToggle(toggle => toggle
        .setValue(this.plugin.settings.softenSidebars)
        .onChange(async value => {
          this.plugin.settings.softenSidebars = value;
          await this.plugin.saveSettings();
        }));
  }

  addSlider(containerEl, name, unit, min, max, step, key) {
    const desc = document.createDocumentFragment();
    const valueLabel = document.createElement('span');
    valueLabel.addClass('gts-value-label');
    valueLabel.textContent = `${this.plugin.settings[key]}${unit}`;
    desc.appendChild(valueLabel);

    new Setting(containerEl)
      .setName(name)
      .setDesc(desc)
      .addSlider(slider => slider
        .setLimits(min, max, step)
        .setValue(this.plugin.settings[key])
        .onChange(async value => {
          this.plugin.settings[key] = value;
          valueLabel.textContent = `${value}${unit}`;
          await this.plugin.saveSettings();
        }));
  }

  renderPreview(containerEl) {
    containerEl.createEl('h2', { text: '实时预览' });
    const t = this.plugin.getResolvedTokens();
    const preview = containerEl.createDiv({ cls: 'gts-preview' });
    preview.style.setProperty('--pv-bg', t.background);
    preview.style.setProperty('--pv-surface', t.surface);
    preview.style.setProperty('--pv-text', t.text);
    preview.style.setProperty('--pv-muted', t.muted);
    preview.style.setProperty('--pv-accent', t.accent);
    preview.style.setProperty('--pv-border', t.border);
    preview.style.setProperty('--pv-code', t.codeBg);
    preview.style.setProperty('--pv-callout', t.calloutBg);
    preview.style.setProperty('--pv-font', t.fonts.body);
    preview.style.setProperty('--pv-heading', t.fonts.heading);

    preview.createDiv({ cls: 'gts-preview-kicker', text: t.profile.tone });
    preview.createEl('h1', { text: '一篇可以长期阅读的 Obsidian 笔记' });
    preview.createEl('p', { text: '这是一段正文预览。好的主题不会抢走内容的注意力，它只是在长时间阅读和写作时，轻轻把眼睛托住。' });
    preview.createEl('a', { text: '内部链接 / 外部链接', href: '#' });
    const callout = preview.createDiv({ cls: 'gts-preview-callout' });
    callout.createDiv({ cls: 'gts-preview-callout-title', text: '教学提示' });
    callout.createDiv({ text: 'Callout 应该清楚，但不刺眼；强调色负责引导，而不是装饰过度。' });
    preview.createEl('pre', { text: 'const note = \"comfortable\";\nrender(note);' });
    const tags = preview.createDiv({ cls: 'gts-preview-tags' });
    tags.createSpan({ text: '#外刊精读' });
    tags.createSpan({ text: '#备课' });
    tags.createSpan({ text: '#知识库' });
  }

  renderActions(containerEl) {
    containerEl.createEl('h2', { text: '操作' });
    const actions = containerEl.createDiv({ cls: 'gts-actions' });

    const exportBtn = actions.createEl('button', {
      cls: 'mod-cta',
      text: '导出为 CSS snippet',
    });
    exportBtn.addEventListener('click', () => this.plugin.exportSnippet());

    const resetBtn = actions.createEl('button', { text: '恢复默认组合' });
    resetBtn.addEventListener('click', async () => {
      this.plugin.settings = Object.assign({}, DEFAULT_SETTINGS);
      await this.plugin.saveSettings();
      this.display();
      new Notice('已恢复 Gentle Theme Studio 默认组合');
    });
  }
}
