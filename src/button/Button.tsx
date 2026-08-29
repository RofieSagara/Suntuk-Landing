import className from 'classnames';
import { ReactNode } from 'react';

type IButtonProps = {
  xl?: boolean;
  variant?: 'primary' | 'outline';
  children: ReactNode;
};

const Button = (props: IButtonProps) => {
  const variant = props.variant ?? 'primary';
  const btnClass = className('btn', {
    'btn-xl': props.xl,
    'btn-base': !props.xl,
    'btn-primary': variant === 'primary',
    'btn-outline': variant === 'outline',
  });

  return (
    <span className={btnClass}>
      {props.children}

      <style jsx>
        {`
          .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.55rem;
            border-radius: 9999px;
            font-weight: 700;
            letter-spacing: -0.01em;
            text-align: center;
            transition: transform 0.2s ease, box-shadow 0.25s ease,
              background 0.25s ease, border-color 0.25s ease;
          }

          .btn-base {
            font-size: 1rem;
            padding: 0.7rem 1.4rem;
          }

          .btn-xl {
            font-size: 1.1rem;
            padding: 0.95rem 1.8rem;
          }

          .btn-primary {
            color: #0b1522;
            background: linear-gradient(120deg, #f4c381, #eaa662);
            box-shadow: 0 12px 30px -12px rgba(244, 195, 129, 0.6);
          }

          .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 18px 38px -12px rgba(244, 195, 129, 0.75);
          }

          .btn-outline {
            color: #eaf1fb;
            background: transparent;
            border: 1px solid #22374f;
          }

          .btn-outline:hover {
            border-color: #3c62a4;
            background: rgba(60, 98, 164, 0.14);
          }
        `}
      </style>
    </span>
  );
};

export { Button };
