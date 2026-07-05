import { motion } from 'framer-motion';

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
}

const WhatsAppButton = ({
  phoneNumber = '1234567890',
  message = "Hi! I'm interested in your luxury watches. Can you help me?",
}: WhatsAppButtonProps) => {
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 200, damping: 15 }}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-[0_8px_30px_rgba(37,211,102,0.35)] hover:shadow-[0_12px_40px_rgba(37,211,102,0.5)] transition-shadow duration-300"
      style={{ backgroundColor: '#25D366' }}
    >
      {/* Ping ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />

      {/* WhatsApp SVG icon */}
      <svg
        viewBox="0 0 32 32"
        fill="white"
        xmlns="http://www.w3.org/2000/svg"
        className="w-7 h-7 relative z-10"
      >
        <path d="M16.004 2C8.28 2 2 8.28 2 16.004c0 2.47.65 4.787 1.785 6.79L2 30l7.392-1.74A13.96 13.96 0 0016.004 30C23.72 30 30 23.72 30 16.004 30 8.28 23.72 2 16.004 2zm0 25.52a11.46 11.46 0 01-5.84-1.597l-.418-.25-4.388 1.032 1.064-4.276-.272-.44A11.48 11.48 0 014.48 16.004c0-6.357 5.168-11.524 11.524-11.524 6.357 0 11.524 5.167 11.524 11.524 0 6.356-5.167 11.516-11.524 11.516zm6.313-8.628c-.346-.173-2.046-1.008-2.363-1.123-.316-.115-.546-.173-.776.173-.23.347-.892 1.123-1.093 1.354-.2.23-.4.26-.747.086-.346-.173-1.461-.538-2.784-1.718-1.029-.917-1.724-2.05-1.926-2.397-.2-.347-.02-.535.152-.707.155-.155.346-.404.52-.606.173-.2.23-.346.346-.576.115-.23.058-.433-.029-.606-.086-.173-.776-1.87-1.063-2.562-.28-.672-.564-.58-.776-.59l-.66-.01c-.23 0-.605.086-.922.432-.317.346-1.21 1.182-1.21 2.88s1.238 3.34 1.411 3.571c.173.23 2.437 3.72 5.906 5.214.826.356 1.47.569 1.97.728.828.263 1.582.226 2.178.137.664-.1 2.046-.836 2.334-1.643.288-.807.288-1.498.202-1.643-.086-.144-.317-.23-.664-.404z" />
      </svg>
    </motion.a>
  );
};

export default WhatsAppButton;
