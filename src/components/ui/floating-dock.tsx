import { cn } from "@/lib/utils";

import { IconLayoutNavbarCollapse } from "@tabler/icons-react";
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Fade } from "react-awesome-reveal";

export const FloatingDock = ({
  items,
  desktopClassName,
  mobileClassName,
}: {
  items: { title: string; icon: React.ReactNode; href: string }[];
  desktopClassName?: string;
  mobileClassName?: string;
}) => {
  return (
    <>
      <FloatingDockDesktop items={items} className={desktopClassName} />
      <FloatingDockMobile items={items} className={mobileClassName} />
    </>
  );
};

const FloatingDockMobile = ({
  items,
  className,
}: {
  items: { title: string; icon: React.ReactNode; href: string }[];
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "mx-auto flex h-[4.8rem] items-end justify-center gap-4 rounded-full bg-card/[0.5] px-6 pb-[0.4rem] text-center backdrop-blur-sm md:hidden lg:hidden",
        className,
      )}
    >
      <IconMobileNavigation items={items} />
    </div>
  );
};

function IconMobileContainer({
  icon,
  href,
}: {
  icon: React.ReactNode;
  href: string;
}) {
  const pathname = usePathname();

  return (
    <Link href={href}>
      <div className="relative flex aspect-square items-center justify-center rounded-full bg-transparent">
        <div className="flex items-center justify-center">
          <div
            className={cn(
              pathname === href
                ? "rounded-full bg-primary/[0.8] p-1 text-base-content"
                : "text-base-content/[0.6]",
              "h-[4.2rem] w-[4.2rem] p-3.5 ",
            )}
          >
            {icon}
          </div>
        </div>
      </div>
    </Link>
  );
}

function IconMobileNavigation({
  items,
}: {
  items: Array<{ icon: React.ReactNode; href: string }>;
}) {
  const visibleItems = items.length <= 4 ? items : items.slice(0, 3);
  const moreItems = items.length <= 4 ? [] : items.slice(3);
  const showMore = items.length > 4;

  return (
    <div className="flex items-center justify-around space-x-3">
      {visibleItems.map((item, index) => (
        <IconMobileContainer key={index} {...item} />
      ))}

      {showMore && (
        <Popover>
          <PopoverTrigger>
            <div className="relative flex aspect-square items-center justify-center rounded-full bg-transparent">
              <div className="flex items-center justify-center">
                <div className="h-[4.2rem] w-[4.2rem] p-3.5 pt-5 text-base-content/[0.6]">
                  <MoreHorizontal />
                </div>
              </div>
            </div>
          </PopoverTrigger>
          <PopoverContent
            className="w-auto border-none bg-transparent p-2"
            align="end"
          >
            <Fade
              cascade
              direction="up"
              triggerOnce
              damping={0.01}
              className="flex flex-col gap-2 border-none bg-transparent"
            >
              {moreItems.reverse().map((item, index) => (
                <div key={index} className="my-1 rounded-full bg-card">
                  <IconMobileContainer {...item} />
                </div>
              ))}
            </Fade>
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
}

const FloatingDockDesktop = ({
  items,
  className,
}: {
  items: { title: string; icon: React.ReactNode; href: string }[];
  className?: string;
}) => {
  let mouseX = useMotionValue(Infinity);
  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "mx-auto hidden h-20 items-end gap-4 rounded-2xl bg-card/[0.5] px-4 pb-2 backdrop-blur-sm  md:flex",
        className,
      )}
    >
      {items.map((item) => (
        <IconContainer key={item.title} {...item} mouseX={mouseX} />
      ))}
    </motion.div>
  );
};

function IconContainer({
  mouseX,
  title,
  icon,
  href,
}: {
  mouseX: MotionValue;
  title: string;
  icon: React.ReactNode;
  href: string;
}) {
  const pathname = usePathname();

  let ref = useRef<HTMLDivElement>(null);

  let distance = useTransform(mouseX, (val) => {
    let bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  let widthTransform = useTransform(distance, [-150, 0, 150], [60, 120, 60]);
  let heightTransform = useTransform(distance, [-150, 0, 150], [60, 120, 60]);
  let widthTransformIcon = useTransform(
    distance,
    [-150, 0, 150],
    [50, 100, 50],
  );
  let heightTransformIcon = useTransform(
    distance,
    [-150, 0, 150],
    [20, 40, 20],
  );

  let width = useSpring(widthTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });
  let height = useSpring(heightTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  let widthIcon = useSpring(widthTransformIcon, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });
  let heightIcon = useSpring(heightTransformIcon, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const [hovered, setHovered] = useState(false);

  return (
    <Link href={href}>
      <motion.div
        ref={ref}
        style={{ width, height }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative flex aspect-square items-center justify-center rounded-full bg-base-200/[0.5] backdrop-blur-md"
      >
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 10, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: 2, x: "-50%" }}
              className="text-md absolute -top-8 left-1/2 w-fit -translate-x-1/2 whitespace-pre rounded-md border border-gray-200 bg-gray-100 px-2 py-0.5 text-neutral-700 dark:border-neutral-900 dark:bg-neutral-800 dark:text-white"
            >
              {title}
            </motion.div>
          )}
        </AnimatePresence>
        <motion.div
          style={{ width: widthIcon, height: heightIcon }}
          className="flex items-center justify-center"
        >
          <div
            className={cn(
              pathname === href ? "text-primary" : "text-base-content/[0.6]",
            )}
          >
            {icon}
          </div>
        </motion.div>
      </motion.div>
    </Link>
  );
}
