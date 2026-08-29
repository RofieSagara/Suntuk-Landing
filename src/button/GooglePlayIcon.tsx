type IIconProps = {
  className?: string;
};

const GooglePlayIcon = (props: IIconProps) => (
  <svg
    viewBox="0 0 512 512"
    aria-hidden="true"
    className={props.className}
    width="18"
    height="18"
  >
    <path
      fill="#0b1522"
      d="M47 24.8c-4.3 4.5-6.8 11.5-6.8 20.6v421.2c0 9.1 2.5 16.1 6.8 20.6l1.4 1.4 236-236v-5.6l-236-236-1.4 1.4z"
    />
    <path
      fill="#0b1522"
      d="M362.9 335.1l-78.6-78.7v-5.6l78.7-78.7 1.8 1 93.2 52.9c26.6 15.1 26.6 39.8 0 55l-93.2 52.9-1.9 1.2z"
    />
    <path
      fill="#0b1522"
      d="M364.8 333.9L284.3 253.4 47 490.8c8.8 9.3 23.2 10.4 39.5 1.2l278.3-158.1"
    />
    <path
      fill="#0b1522"
      d="M364.8 172.9L86.5 14.9C70.2 5.6 55.8 6.8 47 16.1l237.3 237.3 80.5-80.5z"
    />
  </svg>
);

export { GooglePlayIcon };
