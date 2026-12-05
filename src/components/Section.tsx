import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import type { Text } from '../data';
import { useT } from '../lang';

export function Section({ id, tag, title, children }: { id: string; tag: string; title: Text; children: ReactNode }) {
  const t = useT();
  return (
    <motion.section id={id} className="wrap" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.05 }} transition={{ duration: 0.6 }}>
      <p className="tag">{`// ${tag}`}</p>
      <h2>{t(title)}</h2>
      {children}
    </motion.section>
  );
}
