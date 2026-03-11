import { Button } from "../ui/button";
import { AiOutlineArrowRight } from "react-icons/ai";

export default function ContactButton({ button_text }: { button_text: string }) {
  return (
    <a href="mailto:team@welbemo.com">
      <Button
        variant={"expandIcon"}
        size={"lg"}
        Icon={AiOutlineArrowRight}
        iconPlacement="right"
        className="rounded-sm bg-base-content px-6 py-3 text-[1.15rem] font-bold text-background duration-700 lg:px-8 lg:py-[1.4rem] lg:text-[1.2rem]"
      >
        {button_text}
      </Button>
    </a>
  );
}
