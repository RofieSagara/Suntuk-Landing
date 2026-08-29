import { ReactNode } from 'react';

import { Footer } from '../templates/Footer';
import { SiteNav } from './SiteNav';

type IPageShellProps = {
  children: ReactNode;
};

const PageShell = (props: IPageShellProps) => (
  <div className="night font-sans antialiased">
    <div className="night gridlines relative">
      <div className="orb orb-navy -top-24 -right-32 h-[24rem] w-[24rem]" />
      <SiteNav />
      <main>{props.children}</main>
    </div>
    <Footer />
  </div>
);

export { PageShell };
