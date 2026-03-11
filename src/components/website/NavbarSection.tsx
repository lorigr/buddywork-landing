"use client";
import { Book, Menu, Sunset, Trees, Zap } from "lucide-react";
import { useEffect, useState } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { Button, buttonVariants } from "../ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "../ui/navigation-menu";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { GiOrganigram } from "react-icons/gi";
import { FaChalkboardTeacher } from "react-icons/fa";
import { RiPsychotherapyLine } from "react-icons/ri";
import {
  Menubar,
  MenubarContent,
  MenubarMenu,
  MenubarTrigger,
} from "../ui/menubar";
import Image from "next/image";

const Navbar1 = () => {
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="fixed top-1 z-50 w-full px-2 lg:top-2">
      <div
        className={`navbar-bg container rounded-full py-4 backdrop-blur-lg transition-all duration-700 motion-scale-in-[0.5] motion-blur-in-[200px] motion-opacity-in-[0%] motion-duration-[1100ms] motion-delay-[1200ms] motion-ease-in-out ${scrollPosition > 20 ? "max-w-[65rem]" : "max-w-[100rem]"}`}
      >
        <nav className="hidden justify-between lg:flex">
          <div className="flex flex-1 items-center">
            <div className="flex items-center gap-2">
              <a href="/" className="flex flex-shrink-0 items-start">
                <Image
                  src={
                    scrollPosition > 22 ? "/pittogramma.svg" : "/logo_big.svg"
                  }
                  alt="Welbemo"
                  width={120}
                  height={40}
                  className="h-5 w-auto transition-all duration-2000"
                />
              </a>
            </div>
          </div>
          <div className="flex flex-1 items-center justify-center">
            <a
              className={cn(
                navigationMenuTriggerStyle,
                buttonVariants({
                  variant: "ghost",
                }),
                "text-md mr-2 font-semibold ",
              )}
              href="/about"
            >
              Chi siamo
            </a>
            <a
              className={cn(
                navigationMenuTriggerStyle,
                buttonVariants({
                  variant: "ghost",
                }),
                "text-md mr-2 font-semibold ",
              )}
              href="/#platform"
            >
              La piattaforma
            </a>
            <a
              className={cn(
                navigationMenuTriggerStyle,
                buttonVariants({
                  variant: "ghost",
                }),
                "text-md mr-2 font-semibold ",
              )}
              href="/#after"
            >
              La Soluzione
            </a>

            <a
              className={cn(
                navigationMenuTriggerStyle,
                buttonVariants({
                  variant: "ghost",
                }),
                "text-md ml-0 font-semibold ",
              )}
              href="/#faq"
            >
              FAQ
            </a>
          </div>
          <div className="flex flex-1 items-center justify-end gap-2">
            <Link href="/#contact_us">
              <Button
                variant={"outline"}
                className="font-bold text-base-content"
              >
                Contattaci
              </Button>
            </Link>
          </div>
        </nav>

        <div className="block lg:hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <a href="/" className="flex flex-shrink-0 items-start">
                <Image
                  src="/pittogramma.svg"
                  alt="Welbemo"
                  width={120}
                  height={40}
                  className="h-4 w-auto transition-all duration-700"
                />
              </a>
            </div>
            <Menubar className="justify-end border-none bg-transparent">
              <MenubarMenu>
                <MenubarTrigger asChild>
                  <Button
                    className="border-white/[0.6] bg-transparent text-white/[0.8]"
                    variant={"outline"}
                    size={"icon"}
                  >
                    <Menu className="size-4" />
                  </Button>
                </MenubarTrigger>
                <MenubarContent className="navbar-bg mr-1 mt-0 max-w-sm overflow-y-auto rounded-3xl rounded-tr-none border-none px-5 py-3 text-gray-200 backdrop-blur-xl md:mr-10">
                  <div className="my-8 flex flex-col gap-4">
                    <a href="/about" className="font-semibold">
                      Chi siamo
                    </a>
                    <a href="/#platform" className="font-semibold">
                      La piattaforma
                    </a>
                    <a href="/#after" className="font-semibold">
                      La Soluzione
                    </a>
                    <a href="/#faq" className="font-semibold">
                      FAQ
                    </a>
                  </div>
                  <div className="border-t pt-4">
                    <div className="grid grid-cols-2 justify-start">
                      <a
                        className={cn(
                          buttonVariants({
                            variant: "ghost",
                          }),
                          "justify-start ",
                        )}
                        href="mailto:team@welbemo.com"
                      >
                        Contattaci
                      </a>
                      <a
                        className={cn(
                          buttonVariants({
                            variant: "ghost",
                          }),
                          "justify-start ",
                        )}
                        target="_blank"
                        href="/legal/terms_and_conditions.pdf"
                      >
                        Termini e condizioni
                      </a>
                      <a
                        className={cn(
                          buttonVariants({
                            variant: "ghost",
                          }),
                          "justify-start ",
                        )}
                        target="_blank"
                        href="/privacy"
                      >
                        Privacy Policy
                      </a>
                      <a
                        className={cn(
                          buttonVariants({
                            variant: "ghost",
                          }),
                          "justify-start ",
                        )}
                        target="_blank"
                        href="/cookies"
                      >
                        Cookie Policy
                      </a>
                    </div>
                    <div className="mt-8 flex flex-col gap-3 px-4">
                      <Link href="/#contact_us" className="w-full">
                        <Button
                          variant={"outline"}
                          size={"lg"}
                          className="w-full text-white"
                        >
                          Contattaci
                        </Button>
                      </Link>
                    </div>
                  </div>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Navbar1;
