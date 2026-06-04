import { motion } from 'framer-motion';

export default function ScrollReveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} // Pleacă de mai jos și invizibil
      whileInView={{ opacity: 1, y: 0 }} // Devine vizibil și urcă la locul lui
      viewport={{ once: true, margin: "-50px" }} // Animația are loc o singură dată
      transition={{ duration: 0.6, delay: delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}