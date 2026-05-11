import { motion } from 'framer-motion';

export default function SectionHeading({ kicker, title, sub }) {
  return (
    <div className="max-w-3xl mb-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        className="font-mono text-xs tracking-[.4em] text-mint-400 mb-4"
      >
        {kicker}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ delay: 0.05 }}
        className="font-display text-4xl md:text-6xl font-bold leading-tight"
      >
        {title}
      </motion.h2>
      {sub && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-cream/70 mt-5 text-lg"
        >
          {sub}
        </motion.p>
      )}
    </div>
  );
}
