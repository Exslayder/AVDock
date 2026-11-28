import { AnimatePresence, motion } from "motion/react";

import { useI18n } from "../lib/i18n";
import type { AppUpdateStatus } from "../lib/types";

const WIDTH = 348;
const HEIGHT = 66;
const RING = 94.25; // 2 * PI * 15

/**
 * App update indicator. Lives in the same bottom-right stack as the download
 * engine island, so the two never cover each other.
 */
export function AppUpdateToast({ appUpdate }: { appUpdate: AppUpdateStatus | null }) {
  const { t } = useI18n();

  const downloading = appUpdate?.phase === "downloading";
  const installing = appUpdate?.phase === "installing";
  const active = downloading || installing;

  const percent = installing
    ? 100
    : Math.max(0, Math.min(100, Math.round(appUpdate?.percent ?? 0)));
  const subtitle = installing
    ? t("update.installing")
    : appUpdate?.version
      ? `v${appUpdate.version}`
      : t("update.downloading");

  return (
    <div className="yt-toast" aria-live="polite">
      <AnimatePresence>
        {active && (
          <motion.div
            key="app-update-island"
            className="yt-island is-update"
            initial={{ opacity: 0, y: 14, scale: 0.86, width: WIDTH, height: HEIGHT }}
            animate={{ opacity: 1, y: 0, scale: 1, width: WIDTH, height: HEIGHT }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ default: { duration: 0.22, ease: [0.2, 0, 0, 1] } }}
          >
            <div className="yt-layer on">
              <svg className="yt-ring" viewBox="0 0 36 36" aria-hidden="true">
                <circle className="yt-ring-bg" cx="18" cy="18" r="15" />
                <circle
                  className="yt-ring-fg"
                  cx="18"
                  cy="18"
                  r="15"
                  style={{ strokeDashoffset: RING * (1 - percent / 100) }}
                />
              </svg>
              <span className="yt-copy">
                <b>{t("update.title")}</b>
                <span>{subtitle}</span>
              </span>
              <span className="yt-pct">{percent}%</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
