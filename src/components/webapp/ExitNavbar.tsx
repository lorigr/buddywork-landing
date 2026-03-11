import { BiInfoCircle } from "react-icons/bi";
import { AiOutlineInfo } from "react-icons/ai";
import { BiLeftArrow } from "react-icons/bi";
import Link from "next/link";
import { toast } from "sonner";

export default function InfoNavbar({
  title,
  link,
  msg,
}: Readonly<{ title: string | undefined; link: string; msg: string }>) {
  const showInfo = () => {
    toast.info(msg);
  };

  return (
    <div className="mx-auto flex max-w-6xl items-center px-8 py-4">
      <Link
        className="border-1 base-content flex -translate-x-2 items-center rounded-full border-2 p-2"
        href={link}
      >
        <BiLeftArrow className="text-base-color" />
        <span className="sr-only">Back</span>
      </Link>
      <h1 className="flex flex-1 items-center justify-center text-3xl font-bold text-primary lg:text-5xl">
        {title}
      </h1>
      <div
        onClick={showInfo}
        className="border-1 base-content flex translate-x-2 items-center rounded-full border-2 p-2"
      >
        <AiOutlineInfo className="text-base-color" />
      </div>
    </div>
  );
}
