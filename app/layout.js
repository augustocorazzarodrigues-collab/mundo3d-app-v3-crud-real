import './globals.css';
import Sidebar from '@/components/Sidebar';
export const metadata={title:'Mundo 3D Gestão V3',description:'App com CRUD real em localStorage'};
export default function RootLayout({children}){return <html lang="pt-BR"><body><div className="layout"><Sidebar/><main className="main"><div className="container">{children}</div></main></div></body></html>}
