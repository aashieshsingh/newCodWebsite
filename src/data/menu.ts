// src/data/menu.ts

interface MenuItem {
    name: string;
    link: string;
    target?: string;
    showArrow?: boolean;
    children?: MenuItem[];
}

export const headerMenu: MenuItem[] = [
    { name: 'Home', link: '/' },
    { name: 'About', link: '/about' },
    { name: 'Team', link: '/team' },
    { name: 'Register', link: 'https://training.causeofdeathindia.com/join-us-as-va-coder/', target: '_blank'},
    { name: 'Process', link: '/process' },
    { name: 'DigitVA', link: '/digitva' },
    { name: 'Gallery', link: '/gallery' },
    { name: 'Data & Insights', link: '/insights' },
    { name: 'Resources', link: '#', showArrow: false,
        children: [
            { name: 'Guidelines & Policy Documents', link: '/guidelines' },
            { name: 'Research Papers', link: '/researchpapers' },
            { name: 'Videos', link: '/videos' },
    
        ]
    },
    { name: 'Login', link: 'https://training.causeofdeathindia.com/login/', target: '_blank'},
];

export const footerMenu = [
    { name: 'Contact Us', link: '/contact' },
    
];

export const legalMenu = [
    { name: 'Copyright', link: '/copyright' },
    { name: 'Disclaimer', link: '/disclaimer' },
    { name: 'Privacy Policy', link: '/privacy-policy' },
    { name: 'Sitemap', link: '/sitemap' },
    

];

