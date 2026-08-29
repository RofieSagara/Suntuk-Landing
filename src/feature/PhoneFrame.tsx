import { useRouter } from 'next/router';

type IPhoneFrameProps = {
  image: string;
  imageAlt: string;
};

const PhoneFrame = (props: IPhoneFrameProps) => {
  const router = useRouter();

  return (
    <div className="mx-auto w-full max-w-[16rem] sm:max-w-[17rem]">
      <div className="device">
        <img
          src={`${router.basePath}${props.image}`}
          alt={props.imageAlt}
          loading="lazy"
        />
      </div>
    </div>
  );
};

export { PhoneFrame };
