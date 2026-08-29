import { AppConfig } from '../utils/AppConfig';

type ILogoProps = {
  xl?: boolean;
};

const Logo = (props: ILogoProps) => {
  const size = props.xl ? 40 : 32;
  const textSize = props.xl ? 'text-2xl' : 'text-xl';

  return (
    <span
      className={`inline-flex items-center gap-2 font-extrabold tracking-tight ${textSize}`}
      style={{ color: 'currentColor' }}
    >
      <img
        src="/assets/images/icons.svg"
        alt=""
        width={size}
        height={size}
        className="rounded-lg"
      />
      {AppConfig.site_name}
    </span>
  );
};

export { Logo };
