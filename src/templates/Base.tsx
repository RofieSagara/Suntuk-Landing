import { Meta } from '../layout/Meta';
import { AppConfig } from '../utils/AppConfig';
import { Banner } from './Banner';
import { FAQ } from './FAQ';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { HowItWorks } from './HowItWorks';
import { VerticalFeatures } from './VerticalFeatures';

const Base = () => (
  <div className="night font-sans antialiased">
    <Meta title={AppConfig.title} description={AppConfig.description} />
    <Hero />
    <HowItWorks />
    <VerticalFeatures />
    <FAQ />
    <Banner />
    <Footer />
  </div>
);

export { Base };
