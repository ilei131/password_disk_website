import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Password Disk",
  description: "A secure password management tool",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Download', link: '/download' },
      { text: 'About', link: '/about' }
    ],

    sidebar: [
      {
        text: 'Pages',
        items: [
          { text: 'Home', link: '/' },
          { text: 'Download', link: '/download' },
          { text: 'About', link: '/about' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/ilei131/password_disk' }
    ],

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 Password Disk'
    }
  }
})
