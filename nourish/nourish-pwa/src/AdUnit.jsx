import { useEffect, useRef, useState } from "react";

// ─── CONFIG ──────────────────────────────────────────────────────────────────
// Replace with your actual Publisher ID and Ad Slot IDs from AdSense dashboard
export const ADSENSE_CONFIG = {
  publisherId: "ca-pub-XXXXXXXXXXXXXXXXX", // ← Replace with your Publisher ID
  slots: {
    bottomBanner:   "1234567890", // ← Replace with your Ad Slot ID (horizontal banner)
    recipeInFeed:   "0987654321", // ← Replace with your Ad Slot ID (in-feed / native)
    shoppingBanner: "1122334455", // ← Replace with your Ad Slot ID (horizontal banner)
  },
};

// ─── AdUnit Component ─────────────────────────────────────────────────────────
/**
 * Renders a Google AdSense ad unit.
 *
 * Props:
 *   slot        — Ad slot ID from AdSense dashboard
 *   format      — "auto" | "fluid" | "rectangle" | "horizontal" | "vertical"
 *   layout      — optional, use "in-article" or "in-feed" for native ads
 *   style       — optional wrapper style overrides
 *   className   — optional wrapper class
 *   label       — show "Advertisement" label above (default true)
 */
export default function AdUnit({
  slot,
  format = "auto",
  layout,
  style = {},
  className = "",
  label = true,
}) {
  const adRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    // Don't try to push ads if adsbygoogle isn't loaded yet
    try {
      if (window.adsbygoogle && adRef.current) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        setLoaded(true);
      }
    } catch (err) {
      console.warn("[AdUnit] Failed to push ad:", err);
      setFailed(true);
    }
  }, []);

  // In development / when AdSense script isn't loaded, show a styled placeholder
  const isDevMode = !window.adsbygoogle || failed;

  return (
    <div
      className={`ad-wrapper ${className}`}
      style={{
        width: "100%",
        overflow: "hidden",
        ...style,
      }}
    >
      {label && (
        <div className="ad-label">Advertisement</div>
      )}

      {isDevMode ? (
        // ── Dev placeholder ──
        <div className="ad-placeholder">
          <span className="ad-placeholder-icon">📢</span>
          <div>
            <div className="ad-placeholder-title">Ad Slot: {slot}</div>
            <div className="ad-placeholder-sub">
              Replace <code>ca-pub-XXXXXXXXXXXXXXXXX</code> with your Publisher ID
            </div>
          </div>
        </div>
      ) : (
        // ── Real AdSense unit ──
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client={ADSENSE_CONFIG.publisherId}
          data-ad-slot={slot}
          data-ad-format={format}
          data-ad-layout={layout || undefined}
          data-full-width-responsive="true"
        />
      )}
    </div>
  );
}

// ─── Convenience wrappers for each placement ─────────────────────────────────

/** Sticky bottom banner — shown on all pages */
export function BottomBannerAd() {
  return (
    <AdUnit
      slot={ADSENSE_CONFIG.slots.bottomBanner}
      format="horizontal"
      className="ad-bottom-banner"
      style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 40 }}
    />
  );
}

/** In-feed native ad — shown between recipe cards */
export function RecipeInFeedAd() {
  return (
    <AdUnit
      slot={ADSENSE_CONFIG.slots.recipeInFeed}
      format="fluid"
      layout="in-feed"
      className="ad-recipe-infeed"
    />
  );
}

/** Shopping page horizontal banner */
export function ShoppingBannerAd() {
  return (
    <AdUnit
      slot={ADSENSE_CONFIG.slots.shoppingBanner}
      format="auto"
      className="ad-shopping-banner"
      style={{ margin: "0 0 20px 0" }}
    />
  );
}
