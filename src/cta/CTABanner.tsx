import { ReactNode } from 'react';

type ICTABannerProps = {
  title: string;
  subtitle: string;
  button: ReactNode;
};

const CTABanner = (props: ICTABannerProps) => (
  <div className="cta-panel relative overflow-hidden rounded-3xl p-10 sm:p-14">
    <div className="orb orb-glow -bottom-24 -right-16 h-72 w-72" />
    <div className="relative flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="font-display text-3xl font-semibold text-mist sm:text-4xl">
          {props.title}
        </div>
        <div className="mt-2 text-lg font-medium text-glow">{props.subtitle}</div>
      </div>
      <div className="shrink-0">{props.button}</div>
    </div>

    <style jsx>
      {`
        .cta-panel {
          background: linear-gradient(135deg, #16273d 0%, #0e1c2e 60%);
          border: 1px solid #22374f;
          box-shadow: 0 0 80px -30px rgba(244, 195, 129, 0.35);
        }
      `}
    </style>
  </div>
);

export { CTABanner };
