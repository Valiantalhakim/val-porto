import { BatteryFull, Signal, Wifi } from "lucide-react";
import styles from "./DemoPhone.module.css";

export default function DemoPhone({ descriptionId }) {
  const demoUrl = process.env.MOBILE_DEMO_URL?.trim() || "https://schedule-chat-app-intern.vercel.app/";

  return (
    <div className={styles.phone}>
      <div className={styles.screen}>
        <div className={styles.statusBar} aria-hidden="true">
          <span>9:41</span>
          <span className={styles.cameraPill} />
          <span className={styles.statusIcons}>
            <Signal size={12} />
            <Wifi size={12} />
            <BatteryFull size={17} />
          </span>
        </div>
        <iframe
          className={`${styles.demoFrame} block border-0 bg-white`}
          src={demoUrl}
          title="Mobile project demo"
          aria-describedby={descriptionId}
          loading="lazy"
        />
        <div className={styles.homeIndicator} aria-hidden="true" />
      </div>
    </div>
  );
}
