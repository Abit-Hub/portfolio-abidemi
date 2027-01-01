"use client";

import { motion } from "motion/react";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="flex min-h-[90vh] items-center pt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-3xl"
      >
        <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">Hi, I&apos;m Abidemi.</h1>
        <p className="mt-6 text-xl leading-relaxed md:text-2xl">
          I build web and mobile products with React and React Native, and I lead GDG Ibadan.
        </p>
        <p className="mt-4 text-muted">
          Founder of AbitHub. Based in Ibadan, working with teams anywhere (UTC+1).
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="#work">See my work</Button>
          <Button href="#speaking" variant="ghost">
            Book me to speak
          </Button>
          <Button href="#contact" variant="ghost">
            Get in touch
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
