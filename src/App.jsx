import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import NavBar from "./NavBar.jsx";
import ResumeBuilder from "./ResumeBuilder.jsx";
import PortfolioBuilder from "./PortfolioBuilder.jsx";
import LoadingScreen from "./LoadingScreen.jsx";

export default function App() {
  const [page, setPage] = useState("resume");
  const [loading, setLoading] = useState(true);

  return (
    <>
      <div className="mesh-bg" aria-hidden="true" />

      <AnimatePresence>
        {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <NavBar page={page} setPage={setPage} />
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, y: 14, scale: 0.995 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.995 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {page === "resume" ? <ResumeBuilder /> : <PortfolioBuilder />}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}
    </>
  );
}
