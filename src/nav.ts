export interface NavItem { to: string; label: string; }
export interface NavSection { title: string; items: NavItem[]; }

export const NAV: NavSection[] = [
  {
    title: 'Introdução',
    items: [
      { to: '/', label: 'Visão geral' },
      { to: '/instalacao', label: 'Instalação' },
    ],
  },
  {
    title: 'Fundamentos',
    items: [
      { to: '/cores', label: 'Cores & tokens' },
      { to: '/tipografia', label: 'Tipografia' },
      { to: '/acentos', label: 'Acentos' },
    ],
  },
  {
    title: 'Componentes',
    items: [
      { to: '/componentes/buttons', label: 'Buttons' },
      { to: '/componentes/forms', label: 'Formulários' },
      { to: '/componentes/data', label: 'Dados' },
      { to: '/componentes/feedback', label: 'Feedback' },
      { to: '/componentes/overlays', label: 'Overlays' },
    ],
  },
];
