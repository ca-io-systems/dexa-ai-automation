"use client"

import React, { useRef } from "react"
import { ArrowRight } from "@phosphor-icons/react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { BOOK_ROUTE } from "../../booking-ab"

type MagneticCtaProps = {
  label: string
  href?: string
  sub?: string
}

/**
 * MagneticCta({ label, href, sub })
 * args: label, optional href (default /book), optional subcopy
 * returns: pine CTA that pulls toward the cursor outside React render
 */
export const MagneticCta: React.FC<MagneticCtaProps> = ({ label, href = BOOK_ROUTE, sub }) => {
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 100, damping: 20 })
  const sy = useSpring(y, { stiffness: 100, damping: 20 })
  const rotate = useTransform(sx, [-12, 12], [-1.2, 1.2])

  const onMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    x.set((event.clientX - rect.left - rect.width / 2) * 0.28)
    y.set((event.clientY - rect.top - rect.height / 2) * 0.28)
  }

  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <motion.a
        ref={ref}
        href={href}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ x: sx, y: sy, rotate }}
        className="group inline-flex items-center gap-2.5 rounded-full bg-pine px-7 py-3.5 text-sm font-semibold text-sheet transition-colors hover:bg-pine-ink active:scale-[0.98]"
      >
        {label}
        <ArrowRight weight="bold" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      </motion.a>
      {sub ? <p className="max-w-[42ch] text-sm leading-relaxed text-mist">{sub}</p> : null}
    </div>
  )
}
