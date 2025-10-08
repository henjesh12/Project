import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: '#000',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      color: 'white'
    }}>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1, rotate: 360 }}
        transition={{ 
          scale: { duration: 0.5 },
          rotate: { duration: 1, repeat: Infinity, ease: "linear" }
        }}
        style={{
          width: '80px',
          height: '80px',
          border: '4px solid #333',
          borderTop: '4px solid #6366f1',
          borderRadius: '50%',
          marginBottom: '20px'
        }}
      />
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Loading Solar System...
      </motion.h2>
    </div>
  );
}