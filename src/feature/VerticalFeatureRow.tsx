import className from 'classnames';
import { ReactNode } from 'react';

type IVerticalFeatureRowProps = {
  kicker: string;
  title: string;
  description: string;
  visual: ReactNode;
  reverse?: boolean;
};

const VerticalFeatureRow = (props: IVerticalFeatureRowProps) => {
  const rowClass = className(
    'grid items-center gap-12 lg:grid-cols-2 lg:gap-20',
    { 'lg:[&>*:first-child]:order-last': props.reverse }
  );

  return (
    <div className={`${rowClass} mt-24 first:mt-16`}>
      <div className="max-w-md">
        <span className="text-sm font-semibold tracking-widest text-glow">
          {props.kicker}
        </span>
        <h3 className="mt-4 font-display text-3xl font-semibold text-mist">
          {props.title}
        </h3>
        <p className="mt-4 text-lg leading-8 text-slate">{props.description}</p>
      </div>

      <div>{props.visual}</div>
    </div>
  );
};

export { VerticalFeatureRow };
