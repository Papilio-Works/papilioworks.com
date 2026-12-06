// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Papilio Works Docs',
  tagline: 'FPGA retro gaming — documentation and guides',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://papilioworks.com',
  baseUrl: '/docs/',

  onBrokenLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: '/',
          editUrl: 'https://github.com/Papilio-Retrocade/papilioworks.com/tree/main/docs-src/',
        },
        blog: {
          routeBasePath: 'blog',
          blogTitle: 'Papilio Works Blog',
          blogDescription: 'New videos and development updates for the Papilio Retrocade',
          blogSidebarTitle: 'Recent posts',
          blogSidebarCount: 10,
          showReadingTime: false,
          onUntruncatedBlogPosts: 'ignore',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: 'Papilio Works',
        logo: {
          alt: 'Papilio Works',
          src: 'img/logo.svg',
          href: 'https://papilioworks.com',
          target: '_self',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'mainSidebar',
            position: 'left',
            label: 'Docs',
          },
          {
            to: '/learn/getting-started',
            label: 'Course',
            position: 'left',
          },
          {
            to: '/blog',
            label: 'Blog',
            position: 'left',
          },
          {
            href: 'https://community.papilioworks.com',
            label: 'Community',
            position: 'left',
          },
          {
            href: 'https://www.tindie.com/products/44523/',
            label: 'Buy',
            position: 'right',
          },
          {
            href: 'https://papilioworks.com',
            label: 'Back to papilioworks.com',
            position: 'right',
          },
          {
            href: 'https://github.com/Papilio-Retrocade',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Getting Started',
            items: [
              { label: "Retrocade Overview", to: '/getting-started' },
              { label: 'Flash Firmware', to: '/getting-started/flash-firmware' },
              { label: 'Load a Core', to: '/getting-started/load-a-core' },
              { label: 'SD Card Setup', to: '/getting-started/sd-card-setup' },
              { label: 'Pair Your Controller', to: '/getting-started/pair-your-controller' },
            ],
          },
          {
            title: 'Community',
            items: [
              { label: 'community.papilioworks.com', href: 'https://community.papilioworks.com' },
              { label: 'Blog', to: '/blog' },
              { label: 'GitHub', href: 'https://github.com/Papilio-Retrocade' },
            ],
          },
          {
            title: 'Papilio Works',
            items: [
              { label: 'papilioworks.com', href: 'https://papilioworks.com' },
              { label: 'Buy on Tindie', href: 'https://www.tindie.com/products/44523/' },
              { label: 'About', to: '/about/papilio-works' },
              { label: 'Roadmap', to: '/about/roadmap' },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Papilio Works`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
