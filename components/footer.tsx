"use client";
import { IMAGES } from "@/assets/images";

import { footerRoutes } from "@/lib/constant";

import { MdOutlineStar } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import CustomButton from "@/components/custom-btn";
import { BRAND } from "@/lib/brand";

const PHONE_DISPLAY = "+91 90015 86400";
const PHONE_TEL = "tel:+919001586400";
const WHATSAPP_URL =
  "https://wa.me/919001586400?text=" +
  encodeURIComponent("Hi Ritik, I'd like to talk about a project.");

function Footer() {
  const { push } = useRouter();
  return (
    <footer className="w-full  relative bg-white pt-16 ">
      <div
        className="absolute inset-0 bg-cover bg-no-repeat bg-top opacity-90"
        style={{
          backgroundImage: `url(${IMAGES.ellipse_footer.src})`,
        }}
      />
      {/* Navigation */}
      <div className="z-10 relative overflow-hidden">
        <div className="px-6 sm:px-10 w-full">
          <div className="w-full text-center space-y-4 ">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              viewport={{
                once: true,
              }}
              className="text-4xl sm:text-4xl md:text-6xl text-gray-900 lg:text-7xl font-dm-sans font-normal"
            >
              Let’s make it happen
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{
                once: true,
              }}
              className="font-dm-sans mx-auto max-w-lg w-full text-gray-700"
            >
              Always open to new projects and collaborations. Tell us what
              you&apos;re building and let&apos;s bring it to life.
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{
                once: true,
              }}
              className="flex flex-wrap items-center justify-center gap-3 pt-6"
            >
              <CustomButton
                onClick={() => push("/contact")}
                label="Book a Call"
              />
              <CustomButton
                inverted
                label="WhatsApp"
                icon={FaWhatsapp}
                onClick={() =>
                  window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer")
                }
              />
              <CustomButton
                inverted
                label={PHONE_DISPLAY}
                icon={FiPhone}
                onClick={() => {
                  window.location.href = PHONE_TEL;
                }}
              />
            </motion.div>

            {/* Trust */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{
                once: true,
              }}
              className="flex items-center justify-center gap-5 pt-6 pb-14"
            >
              <span className="font-dm-sans text-xs uppercase tracking-[0.16em] text-gray-600">
                Trusted on
              </span>
              <span className="h-6 w-px bg-gray-900/15" />
              <Link
                href="https://www.upwork.com/freelancers/~01567a14a1df3e84cd"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ritik Chhipa on Upwork — Top Rated"
                className="shrink-0 transition-opacity hover:opacity-80"
              >
                <Image
                  src="/upwork-top-rated.png"
                  alt="Upwork Top Rated"
                  width={64}
                  height={64}
                  className="h-12 w-auto"
                />
              </Link>
              <Link
                href="https://www.linkedin.com/services/page/228515310a152784a0/?viewAsBuyer=true"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ritik Chhipa on LinkedIn — 5.0 rating"
                className="flex shrink-0 flex-col items-center gap-1.5 transition-opacity hover:opacity-80"
              >
                <Image
                  src="/linkedin-logo.png"
                  alt="LinkedIn"
                  width={100}
                  height={25}
                  className="h-5 w-auto"
                />
                <span className="flex items-center gap-1">
                  <MdOutlineStar size={14} className="text-[#c37d16]" />
                  <span className="text-xs font-dm-sans font-semibold text-gray-900">
                    5.0
                  </span>
                </span>
              </Link>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{
              once: true,
            }}
            className="flex mb-16 gap-8 border-t border-gray-900/10 pt-8 md:flex-row flex-col items-center justify-between"
          >
            <nav className="flex gap-8 flex-wrap justify-center    text-sm font-dm-sans text-gray-700 ">
              {footerRoutes.map((route, index) => (
                <Link
                  key={index}
                  href={route.link}
                  className="hover:text-lime-500 hover:underline delay-100 ease-in-out transition "
                >
                  {route.label}
                </Link>
              ))}
            </nav>
            <p className="text-xs font-dm-sans text-black/50">
              © {new Date().getFullYear()} {BRAND.teamName}. All rights reserved.
            </p>
          </motion.div>
        </div>
      </div>
      <motion.p
        aria-hidden="true"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        viewport={{
          once: true,
        }}
        className=" block font-newsreader text-center bottom-0 relative   italic  text-[14vw]  leading-[0.9]  text-black  font-light
    "
      >
        {BRAND.name}
      </motion.p>
    </footer>
  );
}

export default Footer;
