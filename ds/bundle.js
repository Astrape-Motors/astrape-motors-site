(() => {

const __ds_ns = (window.AstrapMotorsDesignSystem_547f1f = window.AstrapMotorsDesignSystem_547f1f || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Bolt.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Astrapē Motors lightning mark. The brand's only logo glyph — a stylised
 * bolt built from the exact source clip-path. Electric blue with an optional
 * soft glow halo; floats gently when `float` is set (used on the contact CTA).
 */
function Bolt({
  size = 25,
  color = "var(--accent, #5BE0FF)",
  glow = true,
  glowAmount = "var(--glow, 10px)",
  float = false,
  style = {},
  ...rest
}) {
  const s = Number(size) || 25;
  const w = Math.round(s * 0.68);
  const showGlow = glow !== false && glow !== "false";
  const isFloat = float !== false && float !== "false";
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-hidden": "true",
    style: {
      display: "inline-block",
      width: w,
      height: s,
      background: color,
      clipPath: "polygon(52% 0,100% 0,48% 44%,84% 44%,16% 100%,46% 52%,4% 52%)",
      boxShadow: showGlow ? `0 0 ${glowAmount} color-mix(in srgb, ${color} 55%, transparent)` : "none",
      animation: isFloat ? "amFloat var(--dur-float, 5s) ease-in-out infinite" : "none",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Bolt });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Bolt.jsx", error: String((e && e.message) || e) }); }

// components/brand/Wordmark.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * The full Astrapē Motors wordmark lockup: lightning mark + "ASTRAPE MOTORS"
 * set in Space Grotesk 700 with wide tracking. "MOTORS" sits at reduced
 * opacity. Use in the nav, footer, and any brand header.
 */
function Wordmark({
  size = 15,
  showBolt = true,
  color = "var(--text-primary, #E7EAF0)",
  boltColor = "var(--accent, #5BE0FF)",
  accentColor = "var(--accent, #5BE0FF)",
  glow = true,
  style = {},
  ...rest
}) {
  const boltH = Math.round(size * 1.65);
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 13,
      ...style
    }
  }, rest), showBolt && /*#__PURE__*/React.createElement(__ds_scope.Bolt, {
    size: boltH,
    color: boltColor,
    glow: glow
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontWeight: 700,
      fontSize: size,
      letterSpacing: "var(--ls-wordmark, 0.2em)",
      color,
      whiteSpace: "nowrap"
    }
  }, "ASTRAP", /*#__PURE__*/React.createElement("span", {
    style: {
      color: accentColor,
      textShadow: glow ? `0 0 5px color-mix(in srgb, ${accentColor} 22%, transparent)` : "none"
    }
  }, "\u0112"), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: 0.45,
      fontWeight: 500
    }
  }, "MOTORS")));
}
Object.assign(__ds_scope, { Wordmark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Wordmark.jsx", error: String((e && e.message) || e) }); }

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Astrapē Motors pill button / CTA. Renders an <a> when `href` is given,
 * otherwise a <button>. Three variants and two sizes. The primary variant
 * carries the discipline accent + a soft glow; ghost is a hairline outline;
 * cream is the warm pill used only on the aubergine people panel.
 */
function Button({
  variant = "primary",
  size = "md",
  href,
  glow = true,
  children,
  style = {},
  ...rest
}) {
  const pad = size === "sm" ? "10px 20px" : size === "lg" ? "16px 32px" : "16px 30px";
  const fontSize = size === "sm" ? 14 : 16;
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    fontFamily: "var(--font-body, 'IBM Plex Sans', sans-serif)",
    fontWeight: 600,
    fontSize,
    lineHeight: 1,
    padding: pad,
    borderRadius: "var(--r-pill, 40px)",
    textDecoration: "none",
    cursor: "pointer",
    border: "1px solid transparent",
    transition: "filter .18s var(--ease, ease), background .18s var(--ease, ease)",
    whiteSpace: "nowrap"
  };
  const variants = {
    primary: {
      background: "var(--accent, #5BE0FF)",
      color: "var(--accent-ink, #06222B)",
      boxShadow: glow ? "0 0 var(--glow, 10px) color-mix(in srgb, var(--accent, #5BE0FF) 40%, transparent)" : "none"
    },
    ghost: {
      background: "transparent",
      color: "var(--text-primary, #E7EAF0)",
      border: "1px solid rgba(255,255,255,.22)"
    },
    cream: {
      background: "var(--people-cream, #EFE2D8)",
      color: "var(--people-espresso, #33231A)"
    }
  };
  const merged = {
    ...base,
    ...(variants[variant] || variants.primary),
    ...style
  };
  const onEnter = e => e.currentTarget.style.filter = "brightness(1.08)";
  const onLeave = e => e.currentTarget.style.filter = "none";
  if (href) {
    return /*#__PURE__*/React.createElement("a", _extends({
      href: href,
      style: merged,
      onMouseEnter: onEnter,
      onMouseLeave: onLeave
    }, rest), children);
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    style: merged,
    onMouseEnter: onEnter,
    onMouseLeave: onLeave
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/content/DeliverableItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Deliverable / artifact row — a small square key-dot beside a tight
 * title + one line of supporting copy, inside a hairline card. Used in the
 * "what you walk away with" grid on the service-detail pages. Key the dot to
 * the page's discipline `accent`. Group several in a 2–3 column grid.
 */
function DeliverableItem({
  title,
  body,
  accent = "var(--accent, #5BE0FF)",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      gap: 13,
      alignItems: "flex-start",
      border: "1px solid rgba(255,255,255,.08)",
      borderRadius: "var(--r-card-lg, 6px)",
      background: "var(--surface-card, #0C0F14)",
      padding: "18px",
      minWidth: 0,
      boxSizing: "border-box",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "none",
      width: 7,
      height: 7,
      borderRadius: 2,
      background: accent,
      marginTop: 6
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontWeight: 600,
      fontSize: 15.5,
      lineHeight: 1.25,
      marginBottom: 5,
      color: "var(--text-primary, #E7EAF0)"
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      lineHeight: 1.5,
      color: "var(--text-tertiary, #9AA3AF)"
    }
  }, body)));
}
Object.assign(__ds_scope, { DeliverableItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/DeliverableItem.jsx", error: String((e && e.message) || e) }); }

// components/content/EngagementCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Engagement card — one concrete, hireable way to work with the firm
 * (feasibility sprint, validation rig, …). A hairline card with a keyed mono
 * index + rule + mono meta header, display title, one-line pitch, labelled
 * FOR / YOU GET rows, and a keyed arrow link pinned to the bottom. Use in a
 * 2-up grid on the Engagements page.
 */
function EngagementCard({
  index = "/01",
  accent = "var(--brand-blue, #5BE0FF)",
  meta,
  title,
  body,
  forLabel = "FOR",
  forText,
  getLabel = "YOU GET",
  getText,
  linkLabel,
  linkHref,
  style = {},
  ...rest
}) {
  const rowLabel = {
    fontFamily: "var(--font-mono, monospace)",
    fontSize: 11,
    letterSpacing: ".16em",
    color: "var(--text-eyebrow, #7d8590)",
    marginBottom: 5
  };
  const rowText = {
    fontSize: 14,
    lineHeight: 1.55,
    color: "var(--text-body, #C4CAD4)"
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      border: "var(--card-border, 1px solid rgba(255,255,255,.08))",
      borderRadius: 8,
      background: "var(--surface-card, #0C0F14)",
      padding: "32px 30px",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      boxSizing: "border-box",
      minWidth: 0,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 13,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 12.5,
      letterSpacing: ".2em",
      color: accent
    }
  }, index), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      height: 1,
      background: "rgba(255,255,255,.08)"
    }
  }), meta && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 11,
      letterSpacing: ".14em",
      color: "var(--text-mono-muted, #5d6470)"
    }
  }, meta)), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontWeight: 700,
      fontSize: 24,
      letterSpacing: "-0.01em",
      margin: "0 0 10px",
      color: "var(--text-primary, #E7EAF0)"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15.5,
      lineHeight: 1.6,
      color: "var(--text-secondary, #A7AEB8)",
      margin: "0 0 22px"
    }
  }, body), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14,
      marginBottom: 24
    }
  }, forText && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: rowLabel
  }, forLabel), /*#__PURE__*/React.createElement("div", {
    style: rowText
  }, forText)), getText && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: rowLabel
  }, getLabel), /*#__PURE__*/React.createElement("div", {
    style: rowText
  }, getText))), linkHref && /*#__PURE__*/React.createElement("a", {
    href: linkHref,
    style: {
      marginTop: "auto",
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 12,
      letterSpacing: ".08em",
      color: accent,
      textDecoration: "none",
      display: "inline-flex",
      alignItems: "center",
      gap: 7
    }
  }, linkLabel, " ", /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "\u2192")));
}
Object.assign(__ds_scope, { EngagementCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/EngagementCard.jsx", error: String((e && e.message) || e) }); }

// components/content/FeaturePanel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Glow-bordered feature panel — the "what we do most" Systems Integration
 * moment on the homepage and the capabilities index. An accent-tinted hairline
 * frame on a raised dark gradient with a corner glow; key-bar, mono eyebrow
 * and display title on the left; body copy, a mono tag row and an arrow link
 * on the right. Defaults carry the canonical Systems Integration content —
 * override any slot for a different feature moment.
 */
function FeaturePanel({
  accent = "var(--brand-blue, #5BE0FF)",
  eyebrow = "WHAT WE DO MOST",
  title = "Systems Integration",
  body,
  tags = ["REQUIREMENTS", "INTERFACES", "ARCHITECTURE", "BRING-UP", "V&V"],
  linkLabel = "Systems integration, in depth",
  linkHref,
  as = "h3",
  style = {},
  children,
  ...rest
}) {
  const H = as;
  const tagList = Array.isArray(tags) ? tags : String(tags).split(/[|,]/).map(t => t.trim()).filter(Boolean);
  const bodyNode = body ?? children ?? /*#__PURE__*/React.createElement(React.Fragment, null, "Whatever else a project gets called \u2014 electrification, controls, a test rig \u2014 underneath it's mostly this: taking subsystems that were never meant to work together \u2014 motors, inverters, controllers, sensors, software \u2014 and making them behave like", " ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "var(--text-primary, #E7EAF0)",
      fontWeight: 600
    }
  }, "one machine"), ". Requirements, interfaces, architecture, bring-up and V&V. It's the work we do more than any other.");
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      border: `1px solid color-mix(in srgb, ${accent} 26%, transparent)`,
      borderRadius: 8,
      background: "linear-gradient(180deg, #0C1117, #0A0D11)",
      padding: "34px 32px",
      position: "relative",
      overflow: "hidden",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: -120,
      right: -80,
      width: 360,
      height: 360,
      background: `radial-gradient(circle, color-mix(in srgb, ${accent} 10%, transparent), transparent 64%)`,
      pointerEvents: "none"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexWrap: "wrap",
      gap: 40,
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "1 1 240px",
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "var(--keybar-w, 30px)",
      height: "var(--keybar-h, 3px)",
      background: accent,
      borderRadius: 2,
      marginBottom: 18
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 12,
      letterSpacing: ".24em",
      color: accent,
      marginBottom: 14
    }
  }, eyebrow), /*#__PURE__*/React.createElement(H, {
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontWeight: 700,
      fontSize: "clamp(26px, 3.4vw, 36px)",
      lineHeight: 1.03,
      letterSpacing: "-0.02em",
      margin: 0,
      color: "var(--text-primary, #E7EAF0)"
    }
  }, title)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "1.6 1 340px",
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16.5,
      lineHeight: 1.62,
      color: "var(--text-body, #C4CAD4)",
      margin: "0 0 18px"
    }
  }, bodyNode), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16,
      flexWrap: "wrap",
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 11.5,
      letterSpacing: ".04em",
      color: "var(--text-mono, #8c93a0)"
    }
  }, tagList.map(t => /*#__PURE__*/React.createElement("span", {
    key: String(t)
  }, t))), linkHref && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: linkHref,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 9,
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 12.5,
      letterSpacing: ".06em",
      color: accent,
      textDecoration: "none"
    }
  }, linkLabel, " ", /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "\u2192"))))));
}
Object.assign(__ds_scope, { FeaturePanel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/FeaturePanel.jsx", error: String((e && e.message) || e) }); }

// components/content/Marquee.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Infinite capability marquee — a mono ticker of terms separated by accent
 * slashes, scrolling left over the dark marquee surface with hairlines top &
 * bottom. The list is duplicated internally so the loop is seamless.
 */
function Marquee({
  items = [],
  separatorColor = "var(--accent, #5BE0FF)",
  duration = "var(--dur-marquee, 24s)",
  style = {},
  ...rest
}) {
  const list = Array.isArray(items) ? items : items ? String(items).split("|") : [];
  const run = keyPrefix => list.map((t, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: `${keyPrefix}-${i}`
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      padding: "0 28px"
    }
  }, t), /*#__PURE__*/React.createElement("span", {
    style: {
      color: separatorColor
    }
  }, "/")));
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      borderTop: "1px solid var(--line, rgba(255,255,255,.07))",
      borderBottom: "1px solid var(--line, rgba(255,255,255,.07))",
      padding: "18px 0",
      overflow: "hidden",
      background: "var(--surface-marquee, #090C10)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      width: "max-content",
      animation: `amMarq ${duration} linear infinite`,
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 14,
      letterSpacing: "var(--ls-mono-tag, 0.16em)",
      color: "var(--text-mono-muted, #6b7280)"
    }
  }, run("a"), run("b")));
}
Object.assign(__ds_scope, { Marquee });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Marquee.jsx", error: String((e && e.message) || e) }); }

// components/content/ProcessStepper.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Process stepper — a row of equal phases inside a single hairline-bordered
 * frame, divided by 1px lines. Each phase is keyed to the discipline that
 * leads it via its mono number color. Used in the recessed "method" band.
 */
function ProcessStepper({
  phases = [],
  style = {},
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["am-stepper", className].filter(Boolean).join(" "),
    style: {
      display: "grid",
      gridTemplateColumns: `repeat(${phases.length || 5}, 1fr)`,
      gap: 0,
      border: "1px solid var(--line-strong, rgba(255,255,255,.1))",
      borderRadius: "var(--r-card-lg, 5px)",
      overflow: "hidden",
      ...style
    }
  }, rest), phases.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      padding: "26px 22px",
      borderRight: i < phases.length - 1 ? "1px solid var(--line-strong, rgba(255,255,255,.1))" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 13,
      color: p.color || "var(--text-eyebrow, #7d8590)",
      marginBottom: 18
    }
  }, p.num), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontWeight: 600,
      fontSize: 17,
      marginBottom: 8,
      color: "var(--text-primary, #E7EAF0)"
    }
  }, p.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-meta, 13.5px)",
      lineHeight: 1.55,
      color: "var(--text-quaternary, #8c93a0)",
      margin: 0
    }
  }, p.body))));
}
Object.assign(__ds_scope, { ProcessStepper });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ProcessStepper.jsx", error: String((e && e.message) || e) }); }

// components/content/RecruitPanel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Recruit panel — the inset, accent-topped CTA card used on the aubergine
 * PEOPLE surface (the "Enjoy engineering again." bench pitch on the homepage
 * team band). A self-contained recruiting moment: mono eyebrow, display
 * heading, one line of body, and a single cream pill. Keyed to a discipline
 * accent (plum by default) carried in the top rule + corner glow.
 *
 * Sits beside the client-facing column in a two-up; also works standalone in
 * any narrow slot that needs a "come work with us" beat.
 */
function RecruitPanel({
  eyebrow = "FOR LICENSED PES",
  heading = /*#__PURE__*/React.createElement(React.Fragment, null, "Enjoy engineering", /*#__PURE__*/React.createElement("br", null), "again."),
  body = "The hard problems, none of the bureaucracy. Bring your stamp to real systems — and work with engineers who still love the part where it powers on.",
  ctaLabel = "Join the bench →",
  ctaHref = "#",
  accent = "var(--disc-rnd, #C79AD6)",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      alignSelf: "stretch",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      background: "linear-gradient(168deg, rgba(0,0,0,0.30), rgba(0,0,0,0.14))",
      border: "1px solid var(--line, rgba(255,255,255,.08))",
      borderRadius: "var(--r-panel, 16px)",
      padding: "48px 44px",
      position: "relative",
      overflow: "hidden",
      minWidth: 0,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 3,
      background: `linear-gradient(90deg, ${accent}, var(--brand-violet, #9B8CFF))`
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: -90,
      right: -70,
      width: 300,
      height: 300,
      background: `radial-gradient(circle, color-mix(in srgb, ${accent} 16%, transparent), transparent 66%)`,
      pointerEvents: "none"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
      fontSize: 12,
      letterSpacing: ".26em",
      color: accent,
      marginBottom: 20
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontWeight: 700,
      fontSize: "clamp(28px, 3.6vw, 40px)",
      lineHeight: 1.02,
      letterSpacing: "-0.02em",
      margin: "0 0 18px",
      color: "var(--people-heading, #F0E8EC)"
    }
  }, heading), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      lineHeight: 1.62,
      color: "var(--people-text, #BFB2BA)",
      margin: "0 0 30px",
      maxWidth: 380
    }
  }, body), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "cream",
    href: ctaHref
  }, ctaLabel)));
}
Object.assign(__ds_scope, { RecruitPanel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/RecruitPanel.jsx", error: String((e && e.message) || e) }); }

// components/content/SectorCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Neutral market / sector card. A bordered dark card naming a market we work
 * in (Automotive, Marine, …) with a short blurb and a mono spec row. Markets
 * stay NEUTRAL — never key a sector card to a discipline color. When `href` is
 * set it becomes a link via the shared `.am-card` affordance (corner arrow
 * chip + hover lift, neutral blue key); without `href` it is a flat container.
 *
 * `size="lg"` is the wide 2-up treatment (Automotive / Marine), default is the
 * 4-up grid card.
 */
function SectorCard({
  title,
  body,
  tags = [],
  href,
  size = "md",
  style = {},
  ...rest
}) {
  const tagList = Array.isArray(tags) ? tags : tags ? String(tags).split(/\s*[|,]\s*/) : [];
  const titleSize = size === "lg" ? 25 : 22;
  const inner = /*#__PURE__*/React.createElement("div", {
    style: {
      border: "1px solid rgba(255,255,255,.08)",
      borderRadius: "var(--r-card-lg, 6px)",
      background: "var(--surface-card-sector, #0A0D11)",
      padding: "28px 26px",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      minWidth: 0,
      boxSizing: "border-box"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontWeight: 600,
      fontSize: titleSize,
      margin: size === "lg" ? "0 0 12px" : "0 0 10px",
      paddingRight: href ? 34 : 0,
      color: "var(--text-primary, #E7EAF0)"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-body-sm, 14.5px)",
      lineHeight: 1.6,
      color: "var(--text-tertiary, #9AA3AF)",
      margin: "0 0 20px",
      flex: 1
    }
  }, body), tagList.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16,
      flexWrap: "wrap",
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 11,
      letterSpacing: ".04em",
      color: "var(--text-quaternary, #8c93a0)"
    }
  }, tagList.map((t, i) => /*#__PURE__*/React.createElement("span", {
    key: i
  }, t))));
  if (href) {
    return /*#__PURE__*/React.createElement("a", _extends({
      href: href,
      className: "am-card",
      style: style
    }, rest), inner);
  }
  return /*#__PURE__*/React.createElement("div", _extends({
    style: style
  }, rest), inner);
}
Object.assign(__ds_scope, { SectorCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/SectorCard.jsx", error: String((e && e.message) || e) }); }

// components/content/ServiceCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Neutral static feature card — the dark, un-keyed card used for the
 * "Software / Data / Automation" service trio and for a sector page's
 * "what we do here" focus areas. Title + body + an optional mono tag row,
 * plus an optional `keyBar` (a 30×3 rule on top). Unlike `CapabilityCard`
 * this is NOT discipline-keyed and carries no affordance — it is a flat
 * container, not a link. Set `keyBar` to a NEUTRAL grey for focus cards;
 * reach for `CapabilityCard` whenever the card actually represents a
 * discipline.
 */
function ServiceCard({
  title,
  body,
  tags = [],
  keyBar,
  titleSize = 20,
  style = {},
  ...rest
}) {
  const tagList = Array.isArray(tags) ? tags : tags ? String(tags).split(/\s*[|,]\s*/) : [];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      border: "1px solid var(--line, rgba(255,255,255,.07))",
      borderRadius: "var(--r-card-lg, 6px)",
      background: "var(--surface-card, #0C0F14)",
      padding: "28px 26px",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      minWidth: 0,
      boxSizing: "border-box",
      ...style
    }
  }, rest), keyBar && /*#__PURE__*/React.createElement("div", {
    style: {
      width: "var(--keybar-w, 30px)",
      height: "var(--keybar-h, 3px)",
      background: keyBar,
      borderRadius: 2,
      marginBottom: 18
    }
  }), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontWeight: 600,
      fontSize: titleSize,
      margin: "0 0 10px",
      color: "var(--text-primary, #E7EAF0)"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-body-sm, 14.5px)",
      lineHeight: 1.6,
      color: "var(--text-tertiary, #9AA3AF)",
      margin: tagList.length > 0 ? "0 0 18px" : 0,
      flex: 1
    }
  }, body), tagList.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16,
      flexWrap: "wrap",
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 11.5,
      color: "var(--text-quaternary, #8c93a0)"
    }
  }, tagList.map((t, i) => /*#__PURE__*/React.createElement("span", {
    key: i
  }, t))));
}
Object.assign(__ds_scope, { ServiceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ServiceCard.jsx", error: String((e && e.message) || e) }); }

// components/content/StatRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Hero stat row — mono labels over Space Grotesk values, separated by 1px
 * vertical dividers. Used under the hero CTA (DOMAINS / METHOD / VALIDATION)
 * and as the service-page spec strip. Each item may add a mono `sub` caption
 * line (the homepage hero stats).
 */
function StatRow({
  items = [],
  gap = 40,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      gap,
      flexWrap: "wrap",
      alignItems: "stretch",
      ...style
    }
  }, rest), items.map((it, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1,
      background: "var(--line-strong, rgba(255,255,255,.1))"
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 12,
      color: "var(--text-mono-muted, #5D6470)",
      letterSpacing: "var(--ls-mono-tight, 0.14em)",
      marginBottom: 6
    }
  }, it.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontWeight: 600,
      fontSize: 17,
      color: "var(--text-primary, #E7EAF0)"
    }
  }, it.value), it.sub && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 11.5,
      color: "var(--text-quaternary, #8c93a0)",
      letterSpacing: ".04em",
      marginTop: 4
    }
  }, it.sub)))));
}
Object.assign(__ds_scope, { StatRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/StatRow.jsx", error: String((e && e.message) || e) }); }

// components/content/TestimonialCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Testimonial quote card — open-quote mark, italic body, avatar circle +
 * name/org. Text is intentionally left neutral (body text color, not accent)
 * so the client's words don't compete with the discipline palette. Used in
 * groups of 2–4, never solo.
 */
function TestimonialCard({
  quote,
  name,
  role,
  org,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      border: "1px solid rgba(255,255,255,.07)",
      borderRadius: "var(--r-card-lg, 6px)",
      background: "var(--surface-card, #0C0F14)",
      padding: "28px 26px",
      display: "flex",
      flexDirection: "column",
      minWidth: 0,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontSize: 34,
      lineHeight: 1,
      color: "var(--brand-blue, #5BE0FF)",
      marginBottom: 14,
      userSelect: "none"
    }
  }, "\u201C"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-body-sm, 14.5px)",
      lineHeight: 1.65,
      color: "var(--text-quaternary, #8C93A0)",
      fontStyle: "italic",
      margin: "0 0 22px",
      flex: 1
    }
  }, quote || "Client testimonial goes here — a sentence or two on the outcome we delivered and what it was like to work together."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: "50%",
      background: "var(--surface-well, #10141A)",
      border: "1px solid rgba(255,255,255,.1)",
      flexShrink: 0,
      overflow: "hidden"
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--fs-body-sm, 14.5px)",
      color: "var(--text-secondary, #A7AEB8)",
      fontWeight: 500
    }
  }, name || "Name", role ? `, ${role}` : ""), org && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 11.5,
      color: "var(--text-mono-muted, #5D6470)"
    }
  }, org))));
}
Object.assign(__ds_scope, { TestimonialCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/TestimonialCard.jsx", error: String((e && e.message) || e) }); }

// components/documents/Callout.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Key-bar callout — the print sub-system's pull-aside. A colored left bar on a
 * --paper-edge fill, a small mono label, then the body (passed as `children`,
 * so it stays editable in the template). `accent` keys the bar + label; use a
 * --print-key-* token to color it by discipline.
 */
function Callout({
  children,
  label = "NOTE",
  accent = "var(--print-brand, #2E7E94)",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      borderLeft: `2px solid ${accent}`,
      background: "var(--paper-edge, #F2EEE2)",
      padding: "13px 16px",
      ...style
    }
  }, rest), label ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
      fontSize: 8,
      letterSpacing: ".16em",
      color: accent,
      marginBottom: 6
    }
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-sans, 'IBM Plex Sans', sans-serif)",
      fontSize: 11.5,
      lineHeight: 1.5,
      color: "var(--ink-2, #4C4840)"
    }
  }, children));
}
Object.assign(__ds_scope, { Callout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/documents/Callout.jsx", error: String((e && e.message) || e) }); }

// components/documents/ContactBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Contact block — the firm's mono address lines (domain · email · place). The
 * single source of truth for the printed contact details: Masthead, the
 * envelope, business card and compliment slip all compose this, so changing
 * the address here cascades across the whole stationery suite. Right-aligned
 * by default (its position in the masthead); pass `align="left"` for lockups.
 */
function ContactBlock({
  site = "astrapemotors.com",
  email = "projects@astrapemotors.com",
  place = "Athens, Ohio",
  align = "right",
  size = 9.5,
  lineHeight = 1.85,
  color = "var(--ink-2, #4C4840)",
  placeColor = "var(--ink-3, #7C766A)",
  placeInline = false,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      textAlign: align,
      fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
      fontSize: typeof size === "number" ? size : `${parseFloat(size)}px`,
      lineHeight,
      letterSpacing: ".04em",
      color,
      ...style
    }
  }, rest), placeInline === true || placeInline === "true" ? /*#__PURE__*/React.createElement(React.Fragment, null, email ? /*#__PURE__*/React.createElement(React.Fragment, null, email, /*#__PURE__*/React.createElement("br", null)) : null, site || place ? /*#__PURE__*/React.createElement("span", null, site, place ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: placeColor
    }
  }, site ? "  \u00B7  " : "", place) : null) : null) : /*#__PURE__*/React.createElement(React.Fragment, null, site ? /*#__PURE__*/React.createElement(React.Fragment, null, site, /*#__PURE__*/React.createElement("br", null)) : null, email ? /*#__PURE__*/React.createElement(React.Fragment, null, email, /*#__PURE__*/React.createElement("br", null)) : null, place ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: placeColor
    }
  }, place) : null));
}
Object.assign(__ds_scope, { ContactBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/documents/ContactBlock.jsx", error: String((e && e.message) || e) }); }

// components/documents/AddressLockup.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Address lockup — the wordmark stacked over the contact block. The return-
 * address / identity unit used on the envelope and compliment slip. Composes
 * Wordmark + ContactBlock, so brand or address changes cascade. Left-aligned
 * by default; pass `align="right"` to mirror it.
 */
function AddressLockup({
  wordmarkSize = 15,
  align = "left",
  gap = 12,
  site,
  email,
  place,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: align === "right" ? "flex-end" : "flex-start",
      gap,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Wordmark, {
    size: wordmarkSize,
    color: "var(--ink, #1C1A15)",
    boltColor: "var(--ink, #1C1A15)",
    accentColor: "var(--print-brand, #2E7E94)",
    glow: false
  }), /*#__PURE__*/React.createElement(__ds_scope.ContactBlock, {
    align: align,
    site: site,
    email: email,
    place: place
  }));
}
Object.assign(__ds_scope, { AddressLockup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/documents/AddressLockup.jsx", error: String((e && e.message) || e) }); }

// components/documents/Masthead.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Letterhead masthead — the head of every page-1 in the print sub-system.
 * Wordmark on the left, a mono contact block on the right, and (by default)
 * the brand rule beneath: a short --print-brand tick running into a full
 * ink rule. Ink-on-paper colors; pass `rule={false}` to drop the rule.
 */
function Masthead({
  site = "astrapemotors.com",
  email = "projects@astrapemotors.com",
  place = "Athens, Ohio",
  wordmarkSize = 23,
  rule = true,
  ruleMargin = "18px 0 30px",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: style
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Wordmark, {
    size: wordmarkSize,
    color: "var(--ink, #1C1A15)",
    boltColor: "var(--ink, #1C1A15)",
    accentColor: "var(--print-brand, #2E7E94)",
    glow: false
  }), /*#__PURE__*/React.createElement(__ds_scope.ContactBlock, {
    site: site,
    email: email,
    place: place
  })), rule ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      margin: ruleMargin
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 46,
      height: 2,
      background: "var(--print-brand, #2E7E94)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 2,
      background: "var(--ink, #1C1A15)"
    }
  })) : null);
}
Object.assign(__ds_scope, { Masthead });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/documents/Masthead.jsx", error: String((e && e.message) || e) }); }

// components/documents/RecipientBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Recipient block — the mail-to address on an envelope or letter. Renders a
 * stack of address lines in faint guide ink so it reads as a fill-in. Pass the
 * real address as `children` (kept editable in the template) or override the
 * placeholder `lines`.
 */
function RecipientBlock({
  children,
  lines = ["[Recipient name]", "[Title]", "[Organization]", "[Street address]", "[City, State ZIP]"],
  size = 13,
  color = "var(--ink-4, #ABA596)",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: "var(--font-sans, 'IBM Plex Sans', sans-serif)",
      fontSize: size,
      lineHeight: 1.55,
      color,
      ...style
    }
  }, rest), children ?? lines.map((l, i) => /*#__PURE__*/React.createElement("div", {
    key: i
  }, l)));
}
Object.assign(__ds_scope, { RecipientBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/documents/RecipientBlock.jsx", error: String((e && e.message) || e) }); }

// components/documents/RunningFooter.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Running footer — the foot of every page in the print sub-system. Three mono
 * zones over an ink hairline: an org line (left), a confidential / client line
 * (center), and a revision badge + page number (right). Page numbers are
 * zero-padded automatically. Center text is passed as `center` so it stays
 * editable in the template.
 */
function RunningFooter({
  left = "ASTRAPĒ MOTORS · astrapemotors.com",
  center = "CONFIDENTIAL",
  rev = "REV v1.0.0",
  page,
  pages,
  style = {},
  ...rest
}) {
  const pad = n => n == null ? null : String(n).padStart(2, "0");
  const pageStr = page != null && pages != null ? `${pad(page)} / ${pad(pages)}` : null;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      flex: "0 0 auto",
      marginTop: 24,
      paddingTop: 11,
      borderTop: "1px solid var(--paper-rule, rgba(28,26,21,.16))",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 14,
      fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
      fontSize: 8.5,
      letterSpacing: ".13em",
      color: "var(--ink-3, #7C766A)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", null, left), /*#__PURE__*/React.createElement("span", null, center), /*#__PURE__*/React.createElement("span", null, rev ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--print-brand, #2E7E94)",
      fontWeight: 600,
      border: "1px solid var(--print-brand, #2E7E94)",
      borderRadius: 2,
      padding: "1px 5px",
      letterSpacing: ".1em"
    }
  }, rev) : null, rev && pageStr ? "\u00A0\u00A0" : null, pageStr));
}
Object.assign(__ds_scope, { RunningFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/documents/RunningFooter.jsx", error: String((e && e.message) || e) }); }

// components/documents/RunningHeader.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Continuation running header — sits at the top of pages 2..n in a multi-page
 * document. A small wordmark on the left, a wide-tracked mono running label on
 * the right, over an ink hairline. Pass the document's name as `children` (kept
 * editable in the template) or via the `label` prop.
 */
function RunningHeader({
  children,
  label,
  wordmarkSize = 11,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      flex: "0 0 auto",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 14,
      paddingBottom: 11,
      marginBottom: 26,
      borderBottom: "1px solid var(--paper-rule, rgba(28,26,21,.16))",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Wordmark, {
    size: wordmarkSize,
    color: "var(--ink, #1C1A15)",
    boltColor: "var(--ink, #1C1A15)",
    accentColor: "var(--print-brand, #2E7E94)",
    glow: false
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
      fontSize: 8.5,
      letterSpacing: ".2em",
      color: "var(--ink-3, #7C766A)"
    }
  }, children ?? label));
}
Object.assign(__ds_scope, { RunningHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/documents/RunningHeader.jsx", error: String((e && e.message) || e) }); }

// components/documents/SignOff.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Sign-off block — the close of a printed document. A bordered --paper-edge
 * panel with a --print-brand top edge: on the left, a bolt + mono eyebrow and
 * then the closing copy (passed as `children`, kept editable); on the right, a
 * signature line and the preparer's name / title / email (Astrapē by default).
 */
function SignOff({
  children,
  eyebrow = "NEXT STEP",
  name = "[Full name]",
  title = "[Title], Astrapē Motors",
  email = "projects@astrapemotors.com",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      border: "1px solid var(--paper-rule, rgba(28,26,21,.16))",
      borderTop: "3px solid var(--print-brand, #2E7E94)",
      borderRadius: 4,
      background: "var(--paper-edge, #F2EEE2)",
      padding: "24px 26px",
      display: "grid",
      gridTemplateColumns: "1.18fr 1fr",
      gap: 30,
      alignItems: "end",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", null, eyebrow ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 13
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Bolt, {
    size: 13,
    color: "var(--print-brand, #2E7E94)",
    glow: false
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
      fontSize: 8,
      letterSpacing: ".22em",
      color: "var(--print-brand, #2E7E94)"
    }
  }, eyebrow)) : null, children), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
      fontSize: 8,
      letterSpacing: ".18em",
      color: "var(--ink-3, #7C766A)",
      marginBottom: 13
    }
  }, "PREPARED BY"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 26,
      borderBottom: "1px solid var(--ink, #1C1A15)",
      marginBottom: 10
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontWeight: 600,
      fontSize: 13,
      color: "var(--ink, #1C1A15)"
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-sans, 'IBM Plex Sans', sans-serif)",
      fontSize: 11,
      lineHeight: 1.5,
      color: "var(--ink-2, #4C4840)"
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
      fontSize: 9.5,
      letterSpacing: ".02em",
      color: "var(--print-brand, #2E7E94)",
      marginTop: 6
    }
  }, email)));
}
Object.assign(__ds_scope, { SignOff });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/documents/SignOff.jsx", error: String((e && e.message) || e) }); }

// components/labels/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mono section eyebrow — the wide-tracked label that sits above a heading,
 * e.g. "01 — WHAT WE DO". Neutral grey by default; pass a discipline key to
 * tint it (the eyebrow is where the key lives when the heading stays solid).
 */
function Eyebrow({
  children,
  color = "var(--text-eyebrow, #7D8590)",
  spacing = "var(--ls-mono, 0.28em)",
  size = "var(--fs-mono, 12.5px)",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
      fontSize: size,
      letterSpacing: spacing,
      color,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/labels/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/labels/LoopEyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * The cybernetic-loop mono kicker — "SENSE → COMPUTE → ACTUATE" with the
 * arrows carried in the brand blue, and an optional muted suffix after a
 * mid-dot ("· SYSTEMS ENGINEERING"). This is the recurring hero/section
 * eyebrow that names the loop; it also backs the LoopBlock header. Reach for
 * the neutral `Eyebrow` for any other section label — this one is reserved for
 * the sense→compute→actuate beat so the loop reads the same everywhere.
 */
function LoopEyebrow({
  steps = ["SENSE", "COMPUTE", "ACTUATE"],
  arrow = "\u2192",
  arrowColor = "var(--brand-blue, #5BE0FF)",
  suffix,
  color = "var(--text-secondary, #A7AEB8)",
  size = "var(--fs-mono, 12.5px)",
  spacing = "0.3em",
  as: Tag = "div",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
      fontSize: size,
      letterSpacing: spacing,
      color,
      ...style
    }
  }, rest), steps.map((s, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      color: arrowColor,
      padding: "0 0.45em"
    }
  }, arrow), s)), suffix && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-mono-muted, #5d6470)"
    }
  }, " \xB7 ", suffix));
}
Object.assign(__ds_scope, { LoopEyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/labels/LoopEyebrow.jsx", error: String((e && e.message) || e) }); }

// components/content/LoopBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * The sense → compute → actuate loop block — a bordered 3-column widget that
 * frames the cybernetic loop at the top of any capabilities or about section.
 * Each cell is keyed to its role color (blue · clay · sage) and separated by
 * 1px hairlines inside a single hairline-bordered frame.
 */
function LoopBlock({
  steps = [{
    label: "SENSE",
    color: "var(--disc-electrification, #5BE0FF)",
    title: "Sense",
    body: "Sensors, instrumentation and telemetry — the true state of the machine."
  }, {
    label: "COMPUTE",
    color: "var(--disc-controls, #E8924E)",
    title: "Compute",
    body: "Control systems and software — deciding what should happen next."
  }, {
    label: "ACTUATE",
    color: "var(--disc-automation, #A8BE6E)",
    title: "Actuate",
    body: "Electric motors and power electronics — making it move."
  }],
  headerLabel = /*#__PURE__*/React.createElement(__ds_scope.LoopEyebrow, {
    spacing: ".22em"
  }),
  footerLabel = "↺ CLOSED LOOP · MEASURED EVERY CYCLE",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      border: "1px solid rgba(255,255,255,.1)",
      borderRadius: "var(--r-card-lg, 6px)",
      background: "var(--surface-card, #0C0F14)",
      overflow: "hidden",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: 14,
      flexWrap: "wrap",
      padding: "14px 22px",
      borderBottom: "1px solid rgba(255,255,255,.07)"
    }
  }, typeof headerLabel === "string" ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 12.5,
      letterSpacing: ".22em",
      color: "var(--text-secondary, #A7AEB8)"
    }
  }, headerLabel) : headerLabel, footerLabel && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 11.5,
      letterSpacing: ".16em",
      color: "var(--text-mono-muted, #5d6470)"
    }
  }, footerLabel)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: `repeat(${steps.length}, 1fr)`
    }
  }, steps.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: s.label,
    style: {
      padding: "24px 22px",
      borderRight: i < steps.length - 1 ? "1px solid rgba(255,255,255,.07)" : "none",
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 12,
      letterSpacing: ".16em",
      color: s.color,
      marginBottom: 14
    }
  }, s.label), /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontWeight: 600,
      fontSize: 20,
      margin: "0 0 10px",
      color: "var(--text-primary, #E7EAF0)"
    }
  }, s.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--fs-body-sm, 14.5px)",
      lineHeight: 1.6,
      color: "var(--text-tertiary, #9AA3AF)",
      margin: 0
    }
  }, s.body)))));
}
Object.assign(__ds_scope, { LoopBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/LoopBlock.jsx", error: String((e && e.message) || e) }); }

// components/labels/SectionHeading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const GRADS = {
  brand: "var(--grad-brand, linear-gradient(95deg,#5BE0FF,#9B8CFF))",
  controls: "var(--grad-controls, linear-gradient(100deg,#F4BE54 8%,#DC5A26 92%))",
  rnd: "var(--grad-rnd, linear-gradient(100deg,#DA98EA 8%,#8597FF 92%))"
};

/**
 * Space Grotesk display heading. `level` sets the fluid size (h1 hero, h2
 * section, contact). Per the brand's "heading stack" rule, a gradient is
 * emphasis with a level: apply `gradient` ONLY when the heading is the single
 * subject of its view and the only gradient on screen — otherwise keep it
 * solid and let the eyebrow/bar carry the discipline key. When `gradient` is
 * set, wrap the emphasised words in {`<span data-grad>…</span>`} or pass
 * `gradientWord` to gradient just the trailing word.
 */
function SectionHeading({
  children,
  level = "h2",
  gradient = "none",
  as,
  style = {},
  ...rest
}) {
  const sizes = {
    h1: {
      fontSize: "var(--fs-h1, clamp(38px,8vw,88px))",
      lineHeight: 0.98,
      letterSpacing: "-0.035em"
    },
    h2: {
      fontSize: "var(--fs-h2, clamp(30px,5vw,46px))",
      lineHeight: 1.05,
      letterSpacing: "-0.02em"
    },
    contact: {
      fontSize: "var(--fs-h2-contact, clamp(34px,6.5vw,58px))",
      lineHeight: 1.0,
      letterSpacing: "-0.03em"
    }
  };
  const Tag = as || (level === "h1" ? "h1" : "h2");
  const gradFill = gradient !== "none" ? {
    background: GRADS[gradient] || GRADS.brand,
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent"
  } : {};
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontWeight: 700,
      margin: 0,
      color: "var(--text-primary, #E7EAF0)",
      ...(sizes[level] || sizes.h2),
      ...gradFill,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/labels/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/labels/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mono spec tag — a small wide-tracked chip used for readouts and discipline
 * keys, e.g. "EV · HEV", "HIL · SIL". Two looks: `outline` (key-color text +
 * color-mixed border, the default) and `plain` (muted text, no border).
 */
function Tag({
  children,
  color = "var(--accent, #5BE0FF)",
  variant = "outline",
  style = {},
  ...rest
}) {
  const base = {
    display: "inline-block",
    fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
    fontSize: "var(--fs-mono-xs, 11px)",
    letterSpacing: "0.06em",
    padding: "5px 9px",
    borderRadius: "var(--r-tag, 2px)",
    whiteSpace: "nowrap"
  };
  const looks = {
    outline: {
      color,
      border: `1px solid color-mix(in srgb, ${color} 32%, transparent)`
    },
    plain: {
      color: "var(--text-quaternary, #8C93A0)"
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      ...base,
      ...(looks[variant] || looks.outline),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/labels/Tag.jsx", error: String((e && e.message) || e) }); }

// components/content/CapabilityCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Color-keyed capability card. Each card is keyed to one discipline via
 * `accent` (blue / clay / sage / plum) — a key bar, a mono /0N index, a solid
 * Space Grotesk title, body copy, and a discipline tag. Flat (4px radius),
 * 1px hairline border. Color = discipline; the card itself stays dark.
 */
function CapabilityCard({
  index,
  title,
  body,
  tag,
  accent = "var(--accent, #5BE0FF)",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      // Flex column so the card splits into header / body / footer: the body
      // grows and the tag pins to the bottom, keeping tags aligned across a
      // row of cards no matter how long each body runs. Needs the card to
      // fill its grid cell — height:100% + a stretching grid (the default).
      display: "flex",
      flexDirection: "column",
      height: "100%",
      boxSizing: "border-box",
      background: "var(--surface-card, #0C0F14)",
      border: "var(--card-border, 1px solid rgba(255,255,255,.08))",
      borderRadius: "var(--r-card, 4px)",
      padding: "28px 24px",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      width: "var(--keybar-w, 30px)",
      height: "var(--keybar-h, 3px)",
      background: accent,
      borderRadius: 2,
      marginBottom: 18
    }
  }), index && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 12,
      color: accent,
      marginBottom: 22
    }
  }, index), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontWeight: 600,
      fontSize: "var(--fs-card-title, 21px)",
      margin: "0 0 12px",
      color: "var(--text-primary, #E7EAF0)"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      flex: 1,
      fontSize: "var(--fs-body-sm, 14.5px)",
      lineHeight: 1.6,
      color: "var(--text-tertiary, #9AA3AF)",
      margin: tag ? "0 0 18px" : 0
    }
  }, body), tag && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    color: accent
  }, tag)));
}
Object.assign(__ds_scope, { CapabilityCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/CapabilityCard.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
/**
 * Astrapē site footer — the canonical page foot. Two variants:
 *   • "full" (default) — wordmark + mono tagline (and an optional location
 *     line) on the left, link columns on the right, mono baseline below.
 *   • "slim" — a single mono line (wordmark text + location · email · ©),
 *     for detail / service pages that don't need the columns.
 * Prop-driven so pages adjust the columns; defaults match the homepage.
 * Replaces the inlined <footer> that used to live in every template.
 */
function SiteFooter({
  variant = "full",
  tagline = /*#__PURE__*/React.createElement(React.Fragment, null, "Systems engineering \xB7 making things move", /*#__PURE__*/React.createElement("br", null), "Electric motors & software \xB7 land, sea & lab"),
  locationLine,
  columns = [{
    head: "EXPLORE",
    links: [{
      label: "Capabilities",
      href: "#capabilities"
    }, {
      label: "Sectors",
      href: "#sectors"
    }, {
      label: "Process",
      href: "#process"
    }]
  }, {
    head: "CONTACT",
    links: [{
      label: "hello@astrapemotors.com",
      href: "mailto:hello@astrapemotors.com"
    }, {
      label: "Start a project",
      href: "#contact"
    }]
  }],
  year = 2026,
  location = "Athens, Ohio",
  domain = "astrapemotors.com",
  email = "hello@astrapemotors.com",
  homeHref = "/",
  maxWidth = 1180,
  style
}) {
  if (variant === "slim") {
    return /*#__PURE__*/React.createElement("footer", {
      style: {
        padding: "30px 8vw",
        borderTop: "1px solid var(--line)",
        background: "var(--bg-footer)",
        ...style
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth,
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 14,
        fontFamily: "var(--font-mono)",
        fontSize: 11.5,
        color: "var(--text-mono-muted)",
        letterSpacing: ".04em"
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: homeHref,
      style: {
        color: "var(--text-tertiary)",
        textDecoration: "none",
        letterSpacing: ".18em"
      }
    }, "ASTRAP\u0112 MOTORS"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 22,
        flexWrap: "wrap",
        alignItems: "center"
      }
    }, location ? /*#__PURE__*/React.createElement("span", null, location) : null, email ? /*#__PURE__*/React.createElement("a", {
      href: `mailto:${email}`,
      style: {
        color: "var(--text-mono-muted)",
        textDecoration: "none"
      }
    }, email) : null, /*#__PURE__*/React.createElement("span", null, "\xA9 ", year, " \xB7 ", domain))));
  }
  const col = {
    display: "flex",
    flexDirection: "column",
    gap: 10
  };
  const head = {
    fontFamily: "var(--font-mono)",
    fontSize: 11,
    color: "var(--text-mono-muted)",
    letterSpacing: ".16em",
    marginBottom: 4
  };
  const link = {
    color: "var(--text-tertiary)",
    textDecoration: "none",
    fontSize: 14
  };
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      padding: "54px 8vw",
      borderTop: "1px solid var(--line)",
      background: "var(--bg-footer)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth,
      margin: "0 auto",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: 40,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("a", {
    href: homeHref,
    style: {
      display: "inline-flex",
      textDecoration: "none"
    },
    "aria-label": "Astrap\u0113 Motors \u2014 home"
  }, /*#__PURE__*/React.createElement(__ds_scope.Wordmark, {
    size: 14,
    glow: false
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 12,
      color: "var(--text-mono-muted)",
      lineHeight: 1.7,
      margin: "14px 0 0"
    }
  }, tagline), locationLine && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginTop: 16,
      fontFamily: "var(--font-mono)",
      fontSize: 12.5,
      letterSpacing: ".04em",
      color: "var(--text-tertiary)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 5,
      height: 5,
      borderRadius: "50%",
      background: "var(--brand-blue, #5BE0FF)",
      display: "inline-block",
      flex: "none"
    }
  }), locationLine)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 56,
      flexWrap: "wrap"
    }
  }, columns.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.head,
    style: col
  }, /*#__PURE__*/React.createElement("span", {
    style: head
  }, c.head), c.links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.label,
    href: l.href,
    style: link
  }, l.label)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth,
      margin: "40px auto 0",
      fontFamily: "var(--font-mono)",
      fontSize: 11.5,
      color: "var(--text-faint)",
      display: "flex",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 ", year, " ASTRAP\u0112 MOTORS"), location ? /*#__PURE__*/React.createElement("span", null, location) : null, /*#__PURE__*/React.createElement("span", null, domain)));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteNav.jsx
try { (() => {
/**
 * Astrapē sticky site navigation — the canonical header for every page.
 * Blurred near-black bar, wordmark lockup left, text links + one Contact
 * button right. Prop-driven so service/detail pages can swap the link set or
 * point the CTA at a mailto. Replaces the hand-inlined <nav> that used to live
 * in each template.
 */
function SiteNav({
  links = [{
    label: "Capabilities",
    href: "#capabilities"
  }, {
    label: "Sectors",
    href: "#sectors"
  }, {
    label: "Process",
    href: "#process"
  }, {
    label: "About",
    href: "#team"
  }],
  cta = {
    label: "Contact",
    href: "#contact"
  },
  onContact,
  current,
  homeHref = "/",
  wordmarkSize = 15,
  style
}) {
  const link = {
    color: "inherit",
    textDecoration: "none",
    transition: "color 120ms linear"
  };
  const dotStyle = {
    width: 6,
    height: 6,
    borderRadius: "50%",
    flex: "none",
    display: "inline-block",
    background: "var(--brand-blue, #5BE0FF)",
    boxShadow: "0 0 9px var(--brand-blue, #5BE0FF)"
  };
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 50,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "20px 8vw",
      background: "rgba(10,9,7,0.72)",
      backdropFilter: "blur(14px)",
      WebkitBackdropFilter: "blur(14px)",
      borderBottom: "1px solid var(--line)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: homeHref,
    style: {
      display: "inline-flex",
      textDecoration: "none"
    },
    "aria-label": "Astrap\u0113 Motors \u2014 home"
  }, /*#__PURE__*/React.createElement(__ds_scope.Wordmark, {
    size: wordmarkSize
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 32,
      fontSize: 14,
      color: "var(--text-tertiary)"
    }
  }, links.map(l => l.dot ?
  /*#__PURE__*/
  // A flagged link (e.g. "Engagements") — glow dot + primary text.
  React.createElement("a", {
    key: l.label,
    href: l.href,
    style: {
      ...link,
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      color: "var(--text-primary)",
      fontWeight: 500,
      whiteSpace: "nowrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: dotStyle
  }), l.label) : /*#__PURE__*/React.createElement("a", {
    key: l.label,
    href: l.href,
    style: {
      ...link,
      color: current === l.label ? "var(--text-primary)" : "inherit",
      whiteSpace: l.nowrap ? "nowrap" : undefined
    }
  }, l.label)), cta && /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    href: onContact ? undefined : cta.href,
    onClick: onContact
  }, cta.label)));
}
Object.assign(__ds_scope, { SiteNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteNav.jsx", error: String((e && e.message) || e) }); }

// components/sections/ContactCTA.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Closing contact moment — the FOCAL "let's build something that moves" beat
 * that ends nearly every page. Centered: a glowing bolt, a contact-scale
 * heading, one line of copy, and a single primary CTA (optionally beside a
 * mono mailto). Composes Bolt + SectionHeading + Button so the moment stays
 * identical everywhere instead of being re-inlined per page.
 */
function ContactCTA({
  heading = "Let's build something that moves.",
  body = "Tell us about the platform, the system, or the problem — sensor to actuator. We'll tell you straight whether we can help.",
  ctaLabel = "Start a project",
  ctaHref = "mailto:projects@astrapemotors.com",
  email = "hello@astrapemotors.com",
  bolt = true,
  boltFloat = true,
  glow = true,
  glowStrength = 12,
  parallax = false,
  size = "lg",
  id = "contact",
  padding = "110px 8vw",
  maxWidth = 760,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("section", _extends({
    id: id,
    style: {
      position: "relative",
      overflow: "hidden",
      padding,
      textAlign: "center",
      ...style
    }
  }, rest), glow && /*#__PURE__*/React.createElement("div", {
    className: "am-glow",
    "data-parallax": parallax ? 0.15 : undefined,
    style: {
      position: "absolute",
      inset: "-15% 0",
      background: `radial-gradient(ellipse 60% 62% at 50% 58%, color-mix(in srgb, var(--brand-blue, #5BE0FF) ${glowStrength}%, transparent), transparent 62%)`,
      pointerEvents: "none"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      maxWidth,
      margin: "0 auto"
    }
  }, bolt && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Bolt, {
    size: 32,
    float: boltFloat,
    glowAmount: "30px"
  })), /*#__PURE__*/React.createElement(__ds_scope.SectionHeading, {
    level: "contact",
    style: {
      margin: "0 0 22px",
      ...(size === "md" ? {
        fontSize: "clamp(32px,6vw,52px)"
      } : {})
    }
  }, heading), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: 1.6,
      color: "var(--text-secondary, #A7AEB8)",
      margin: "0 0 36px"
    }
  }, body), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14,
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "lg",
    href: ctaHref
  }, ctaLabel), email && /*#__PURE__*/React.createElement("a", {
    href: `mailto:${email}`,
    style: {
      fontFamily: "var(--font-mono, monospace)",
      color: "var(--text-primary, #E7EAF0)",
      fontSize: 15,
      padding: "16px 8px",
      textDecoration: "none"
    }
  }, email))));
}
Object.assign(__ds_scope, { ContactCTA });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sections/ContactCTA.jsx", error: String((e && e.message) || e) }); }

// components/sections/Epigraph.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const RULES = {
  brand: "var(--grad-brand, linear-gradient(95deg,#5BE0FF,#9B8CFF))",
  controls: "var(--grad-controls, linear-gradient(100deg,#F4BE54 8%,#DC5A26 92%))",
  rnd: "var(--grad-rnd, linear-gradient(100deg,#DA98EA 8%,#8597FF 92%))",
  automation: "var(--grad-automation, linear-gradient(100deg,#C7DE8E 8%,#7FA84E 92%))"
};

/**
 * Cybernetics epigraph — the centered pull-quote that closes a content page
 * (a Wiener / Ashby line on control & communication). Mono eyebrow, a short
 * brand-gradient rule, then a Space Grotesk blockquote and a mono citation.
 * Highlight a phrase by wrapping it in a blue `<span>` inside `quote`. The
 * single soft violet glow keeps it on the FOCAL surface. `size="lg"` is the
 * homepage's large epigraph; "md" is the detail-page scale.
 */
function Epigraph({
  eyebrow = "ON CONTROL & COMMUNICATION",
  quote,
  cite,
  rule = "brand",
  size = "md",
  glow = true,
  maxWidth = 900,
  padding = "88px 8vw",
  style = {},
  children,
  ...rest
}) {
  const quoteSize = size === "lg" ? "clamp(28px,4.4vw,46px)" : "clamp(23px,3.2vw,34px)";
  return /*#__PURE__*/React.createElement("section", _extends({
    style: {
      position: "relative",
      overflow: "hidden",
      padding,
      ...style
    }
  }, rest), glow && /*#__PURE__*/React.createElement("div", {
    className: "am-glow",
    style: {
      position: "absolute",
      inset: "-30% 0",
      background: "radial-gradient(ellipse 46% 60% at 50% 50%, color-mix(in srgb, var(--brand-violet, #9B8CFF) 8%, transparent), transparent 66%)",
      pointerEvents: "none"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      maxWidth,
      margin: "0 auto",
      textAlign: "center"
    }
  }, eyebrow && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono, monospace)",
      fontSize: 12,
      letterSpacing: ".3em",
      color: "var(--text-eyebrow, #7d8590)",
      marginBottom: 22
    }
  }, eyebrow), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 2,
      background: RULES[rule] || RULES.brand,
      margin: "0 auto 30px"
    }
  }), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontWeight: 600,
      fontSize: quoteSize,
      lineHeight: size === "lg" ? 1.15 : 1.24,
      letterSpacing: "-0.02em",
      color: "var(--text-primary, #E7EAF0)",
      margin: "0 auto 22px",
      maxWidth: 820
    }
  }, quote ?? children), cite && /*#__PURE__*/React.createElement("cite", {
    style: {
      fontFamily: "var(--font-mono, monospace)",
      fontStyle: "normal",
      fontSize: 12.5,
      letterSpacing: ".18em",
      color: "var(--text-tertiary, #9AA3AF)"
    }
  }, cite))));
}
Object.assign(__ds_scope, { Epigraph });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sections/Epigraph.jsx", error: String((e && e.message) || e) }); }

// components/sections/Hero.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const GRADS = {
  brand: "var(--grad-brand, linear-gradient(95deg,#5BE0FF,#9B8CFF))",
  controls: "var(--grad-controls, linear-gradient(100deg,#F4BE54 8%,#DC5A26 92%))",
  rnd: "var(--grad-rnd, linear-gradient(100deg,#DA98EA 8%,#8597FF 92%))",
  automation: "var(--grad-automation, linear-gradient(100deg,#C7DE8E 8%,#7FA84E 92%))"
};
const SIZES = {
  xl: {
    fontSize: "clamp(40px,8vw,88px)",
    lineHeight: 0.98,
    letterSpacing: "-0.035em"
  },
  xxl: {
    fontSize: "clamp(52px,11vw,120px)",
    lineHeight: 0.94,
    letterSpacing: "-0.035em"
  },
  lg: {
    fontSize: "clamp(40px,8vw,84px)",
    lineHeight: 0.98,
    letterSpacing: "-0.03em"
  }
};

/**
 * Page hero scaffold. Owns the FOCAL section shell — the radial glow layer,
 * the centered 1180px container, and the vertical rhythm — while every piece
 * of content arrives through a slot so the hero never hard-codes copy:
 *
 *   eyebrow → title → lede → body → actions → stats
 *
 * Heading-stack rule lives here: pass `gradient` ONLY on a dedicated view
 * whose headline IS the subject (a discipline page) to gradient the WHOLE
 * title; on the homepage keep `gradient="none"` and gradient a single trailing
 * word inside `title` with `<span className="am-grad-brand">`. One gradient per
 * view, always.
 *
 * `keyBar` draws a discipline rule before the eyebrow (service pages). `glow`
 * is "blue" (one) or "brand" (blue + violet, the homepage L1). `fullHeight`
 * vertically centers a viewport-tall hero (homepage).
 */
function Hero({
  eyebrow,
  keyBar,
  title,
  gradient = "none",
  size = "xl",
  lede,
  body,
  actions,
  stats,
  statsGap = 56,
  bodyMaxWidth = 620,
  ledeMaxWidth = 760,
  glow = "blue",
  glowStrength = 14,
  parallax = false,
  fullHeight = false,
  padding,
  maxWidth = 1180,
  style = {},
  ...rest
}) {
  const pad = padding || (fullHeight ? "48px 8vw" : "104px 8vw 80px");
  const gradFill = gradient !== "none" ? {
    background: GRADS[gradient] || GRADS.brand,
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent"
  } : {};
  return /*#__PURE__*/React.createElement("section", _extends({
    style: {
      position: "relative",
      overflow: "hidden",
      padding: pad,
      ...(fullHeight ? {
        display: "flex",
        alignItems: "center",
        minHeight: "calc(100svh - 124px)"
      } : {}),
      ...style
    }
  }, rest), glow !== "none" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "am-glow",
    "data-parallax": parallax ? 0.18 : undefined,
    style: {
      position: "absolute",
      top: -220,
      right: -120,
      width: 720,
      height: 720,
      background: `radial-gradient(circle, color-mix(in srgb, var(--brand-blue, #5BE0FF) ${glowStrength}%, transparent), transparent 62%)`,
      pointerEvents: "none"
    }
  }), glow === "brand" && /*#__PURE__*/React.createElement("div", {
    className: "am-glow",
    "data-parallax": parallax ? 0.28 : undefined,
    style: {
      position: "absolute",
      bottom: -260,
      left: -160,
      width: 620,
      height: 620,
      background: "radial-gradient(circle, color-mix(in srgb, var(--brand-violet, #9B8CFF) 16%, transparent), transparent 62%)",
      pointerEvents: "none"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      maxWidth,
      margin: "0 auto",
      width: "100%"
    }
  }, (eyebrow || keyBar) && (keyBar ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      flexWrap: "wrap",
      marginBottom: 26
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 3,
      background: keyBar,
      borderRadius: 2
    }
  }), eyebrow) : /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 26
    }
  }, eyebrow)), title && /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontWeight: 700,
      margin: lede ? "0 0 20px" : "0 0 28px",
      color: "var(--text-primary, #E7EAF0)",
      ...(SIZES[size] || SIZES.xl),
      ...gradFill
    }
  }, title), lede && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
      fontWeight: 500,
      fontSize: "clamp(20px,3vw,28px)",
      lineHeight: 1.2,
      letterSpacing: "-0.01em",
      color: "var(--text-lede, #C4CAD4)",
      margin: "0 0 26px",
      maxWidth: ledeMaxWidth
    }
  }, lede), body && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 20,
      lineHeight: 1.6,
      color: "var(--text-secondary, #A7AEB8)",
      margin: actions || stats ? "0 0 40px" : 0,
      maxWidth: bodyMaxWidth
    }
  }, body), actions && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14,
      alignItems: "center",
      flexWrap: "wrap"
    }
  }, actions), stats && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: statsGap
    }
  }, stats)));
}
Object.assign(__ds_scope, { Hero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sections/Hero.jsx", error: String((e && e.message) || e) }); }

// site/ds/bundle.js
try { (() => {
(() => {
  const __ds_ns = window.AstrapMotorsDesignSystem_547f1f = window.AstrapMotorsDesignSystem_547f1f || {};
  const __ds_scope = {};
  __ds_ns.__errors = __ds_ns.__errors || [];

  // components/brand/Bolt.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Astrapē Motors lightning mark. The brand's only logo glyph — a stylised
       * bolt built from the exact source clip-path. Electric blue with an optional
       * soft glow halo; floats gently when `float` is set (used on the contact CTA).
       */
      function Bolt({
        size = 25,
        color = "var(--accent, #5BE0FF)",
        glow = true,
        glowAmount = "var(--glow, 10px)",
        float = false,
        style = {},
        ...rest
      }) {
        const w = Math.round(size * 0.68);
        return /*#__PURE__*/React.createElement("span", _extends({
          "aria-hidden": "true",
          style: {
            display: "inline-block",
            width: w,
            height: size,
            background: color,
            clipPath: "polygon(52% 0,100% 0,48% 44%,84% 44%,16% 100%,46% 52%,4% 52%)",
            boxShadow: glow ? `0 0 ${glowAmount} color-mix(in srgb, ${color} 55%, transparent)` : "none",
            animation: float ? "amFloat var(--dur-float, 5s) ease-in-out infinite" : "none",
            ...style
          }
        }, rest));
      }
      Object.assign(__ds_scope, {
        Bolt
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/brand/Bolt.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/brand/Wordmark.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * The full Astrapē Motors wordmark lockup: lightning mark + "ASTRAPE MOTORS"
       * set in Space Grotesk 700 with wide tracking. "MOTORS" sits at reduced
       * opacity. Use in the nav, footer, and any brand header.
       */
      function Wordmark({
        size = 15,
        showBolt = true,
        color = "var(--text-primary, #E7EAF0)",
        boltColor = "var(--accent, #5BE0FF)",
        accentColor = "var(--accent, #5BE0FF)",
        glow = true,
        style = {},
        ...rest
      }) {
        const boltH = Math.round(size * 1.65);
        return /*#__PURE__*/React.createElement("span", _extends({
          style: {
            display: "inline-flex",
            alignItems: "center",
            gap: 13,
            ...style
          }
        }, rest), showBolt && /*#__PURE__*/React.createElement(__ds_scope.Bolt, {
          size: boltH,
          color: boltColor,
          glow: glow
        }), /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
            fontWeight: 700,
            fontSize: size,
            letterSpacing: "var(--ls-wordmark, 0.2em)",
            color,
            whiteSpace: "nowrap"
          }
        }, "ASTRAP", /*#__PURE__*/React.createElement("span", {
          style: {
            color: accentColor,
            textShadow: glow ? `0 0 5px color-mix(in srgb, ${accentColor} 22%, transparent)` : "none"
          }
        }, "\u0112"), " ", /*#__PURE__*/React.createElement("span", {
          style: {
            opacity: 0.45,
            fontWeight: 500
          }
        }, "MOTORS")));
      }
      Object.assign(__ds_scope, {
        Wordmark
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/brand/Wordmark.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/buttons/Button.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Astrapē Motors pill button / CTA. Renders an <a> when `href` is given,
       * otherwise a <button>. Three variants and two sizes. The primary variant
       * carries the discipline accent + a soft glow; ghost is a hairline outline;
       * cream is the warm pill used only on the aubergine people panel.
       */
      function Button({
        variant = "primary",
        size = "md",
        href,
        glow = true,
        children,
        style = {},
        ...rest
      }) {
        const pad = size === "sm" ? "10px 20px" : size === "lg" ? "16px 32px" : "16px 30px";
        const fontSize = size === "sm" ? 14 : 16;
        const base = {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 9,
          fontFamily: "var(--font-body, 'IBM Plex Sans', sans-serif)",
          fontWeight: 600,
          fontSize,
          lineHeight: 1,
          padding: pad,
          borderRadius: "var(--r-pill, 40px)",
          textDecoration: "none",
          cursor: "pointer",
          border: "1px solid transparent",
          transition: "filter .18s var(--ease, ease), background .18s var(--ease, ease)",
          whiteSpace: "nowrap"
        };
        const variants = {
          primary: {
            background: "var(--accent, #5BE0FF)",
            color: "var(--accent-ink, #06222B)",
            boxShadow: glow ? "0 0 var(--glow, 10px) color-mix(in srgb, var(--accent, #5BE0FF) 40%, transparent)" : "none"
          },
          ghost: {
            background: "transparent",
            color: "var(--text-primary, #E7EAF0)",
            border: "1px solid rgba(255,255,255,.22)"
          },
          cream: {
            background: "var(--people-cream, #EFE2D8)",
            color: "var(--people-espresso, #33231A)"
          }
        };
        const merged = {
          ...base,
          ...(variants[variant] || variants.primary),
          ...style
        };
        const onEnter = e => e.currentTarget.style.filter = "brightness(1.08)";
        const onLeave = e => e.currentTarget.style.filter = "none";
        if (href) {
          return /*#__PURE__*/React.createElement("a", _extends({
            href: href,
            style: merged,
            onMouseEnter: onEnter,
            onMouseLeave: onLeave
          }, rest), children);
        }
        return /*#__PURE__*/React.createElement("button", _extends({
          type: "button",
          style: merged,
          onMouseEnter: onEnter,
          onMouseLeave: onLeave
        }, rest), children);
      }
      Object.assign(__ds_scope, {
        Button
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/buttons/Button.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/content/LoopBlock.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * The sense → compute → actuate loop block — a bordered 3-column widget that
       * frames the cybernetic loop at the top of any capabilities or about section.
       * Each cell is keyed to its role color (blue · clay · sage) and separated by
       * 1px hairlines inside a single hairline-bordered frame.
       */
      function LoopBlock({
        steps = [{
          label: "SENSE",
          color: "var(--disc-electrification, #5BE0FF)",
          title: "Sense",
          body: "Sensors, instrumentation and telemetry — the true state of the machine."
        }, {
          label: "COMPUTE",
          color: "var(--disc-controls, #E8924E)",
          title: "Compute",
          body: "Control systems and software — deciding what should happen next."
        }, {
          label: "ACTUATE",
          color: "var(--disc-automation, #A8BE6E)",
          title: "Actuate",
          body: "Electric motors and power electronics — making it move."
        }],
        headerLabel = "SENSE → COMPUTE → ACTUATE",
        footerLabel = "↺ CLOSED LOOP · MEASURED EVERY CYCLE",
        style = {},
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("div", _extends({
          style: {
            border: "1px solid rgba(255,255,255,.1)",
            borderRadius: "var(--r-card-lg, 6px)",
            background: "var(--surface-card, #0C0F14)",
            overflow: "hidden",
            ...style
          }
        }, rest), /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 14,
            flexWrap: "wrap",
            padding: "14px 22px",
            borderBottom: "1px solid rgba(255,255,255,.07)"
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: "var(--font-mono, monospace)",
            fontSize: 12.5,
            letterSpacing: ".22em",
            color: "var(--text-secondary, #A7AEB8)"
          }
        }, headerLabel), footerLabel && /*#__PURE__*/React.createElement("span", {
          style: {
            fontFamily: "var(--font-mono, monospace)",
            fontSize: 11.5,
            letterSpacing: ".16em",
            color: "var(--text-mono-muted, #5d6470)"
          }
        }, footerLabel)), /*#__PURE__*/React.createElement("div", {
          style: {
            display: "grid",
            gridTemplateColumns: `repeat(${steps.length}, 1fr)`
          }
        }, steps.map((s, i) => /*#__PURE__*/React.createElement("div", {
          key: s.label,
          style: {
            padding: "24px 22px",
            borderRight: i < steps.length - 1 ? "1px solid rgba(255,255,255,.07)" : "none",
            minWidth: 0
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "var(--font-mono, monospace)",
            fontSize: 12,
            letterSpacing: ".16em",
            color: s.color,
            marginBottom: 14
          }
        }, s.label), /*#__PURE__*/React.createElement("h4", {
          style: {
            fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
            fontWeight: 600,
            fontSize: 20,
            margin: "0 0 10px",
            color: "var(--text-primary, #E7EAF0)"
          }
        }, s.title), /*#__PURE__*/React.createElement("p", {
          style: {
            fontSize: "var(--fs-body-sm, 14.5px)",
            lineHeight: 1.6,
            color: "var(--text-tertiary, #9AA3AF)",
            margin: 0
          }
        }, s.body)))));
      }
      Object.assign(__ds_scope, {
        LoopBlock
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/content/LoopBlock.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/content/Marquee.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Infinite capability marquee — a mono ticker of terms separated by accent
       * slashes, scrolling left over the dark marquee surface with hairlines top &
       * bottom. The list is duplicated internally so the loop is seamless.
       */
      function Marquee({
        items = [],
        separatorColor = "var(--accent, #5BE0FF)",
        duration = "var(--dur-marquee, 24s)",
        style = {},
        ...rest
      }) {
        const run = keyPrefix => items.map((t, i) => /*#__PURE__*/React.createElement(React.Fragment, {
          key: `${keyPrefix}-${i}`
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            padding: "0 28px"
          }
        }, t), /*#__PURE__*/React.createElement("span", {
          style: {
            color: separatorColor
          }
        }, "/")));
        return /*#__PURE__*/React.createElement("div", _extends({
          style: {
            borderTop: "1px solid var(--line, rgba(255,255,255,.07))",
            borderBottom: "1px solid var(--line, rgba(255,255,255,.07))",
            padding: "18px 0",
            overflow: "hidden",
            background: "var(--surface-marquee, #090C10)",
            ...style
          }
        }, rest), /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            width: "max-content",
            animation: `amMarq ${duration} linear infinite`,
            fontFamily: "var(--font-mono, monospace)",
            fontSize: 14,
            letterSpacing: "var(--ls-mono-tag, 0.16em)",
            color: "var(--text-mono-muted, #6b7280)"
          }
        }, run("a"), run("b")));
      }
      Object.assign(__ds_scope, {
        Marquee
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/content/Marquee.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/content/ProcessStepper.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Process stepper — a row of equal phases inside a single hairline-bordered
       * frame, divided by 1px lines. Each phase is keyed to the discipline that
       * leads it via its mono number color. Used in the recessed "method" band.
       */
      function ProcessStepper({
        phases = [],
        style = {},
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("div", _extends({
          style: {
            display: "grid",
            gridTemplateColumns: `repeat(${phases.length || 5}, 1fr)`,
            gap: 0,
            border: "1px solid var(--line-strong, rgba(255,255,255,.1))",
            borderRadius: "var(--r-card-lg, 5px)",
            overflow: "hidden",
            ...style
          }
        }, rest), phases.map((p, i) => /*#__PURE__*/React.createElement("div", {
          key: i,
          style: {
            padding: "26px 22px",
            borderRight: i < phases.length - 1 ? "1px solid var(--line-strong, rgba(255,255,255,.1))" : "none"
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "var(--font-mono, monospace)",
            fontSize: 13,
            color: p.color || "var(--text-eyebrow, #7d8590)",
            marginBottom: 18
          }
        }, p.num), /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
            fontWeight: 600,
            fontSize: 17,
            marginBottom: 8,
            color: "var(--text-primary, #E7EAF0)"
          }
        }, p.title), /*#__PURE__*/React.createElement("p", {
          style: {
            fontSize: "var(--fs-meta, 13.5px)",
            lineHeight: 1.55,
            color: "var(--text-quaternary, #8c93a0)",
            margin: 0
          }
        }, p.body))));
      }
      Object.assign(__ds_scope, {
        ProcessStepper
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/content/ProcessStepper.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/content/RecruitPanel.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Recruit panel — the inset, accent-topped CTA card used on the aubergine
       * PEOPLE surface (the "Enjoy engineering again." bench pitch on the homepage
       * team band). A self-contained recruiting moment: mono eyebrow, display
       * heading, one line of body, and a single cream pill. Keyed to a discipline
       * accent (plum by default) carried in the top rule + corner glow.
       *
       * Sits beside the client-facing column in a two-up; also works standalone in
       * any narrow slot that needs a "come work with us" beat.
       */
      function RecruitPanel({
        eyebrow = "FOR LICENSED PES",
        heading = /*#__PURE__*/React.createElement(React.Fragment, null, "Enjoy engineering", /*#__PURE__*/React.createElement("br", null), "again."),
        body = "The hard problems, none of the bureaucracy. Bring your stamp to real systems — and work with engineers who still love the part where it powers on.",
        ctaLabel = "Join the bench →",
        ctaHref = "#",
        accent = "var(--disc-rnd, #C79AD6)",
        style = {},
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("div", _extends({
          style: {
            alignSelf: "stretch",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            background: "linear-gradient(168deg, rgba(0,0,0,0.30), rgba(0,0,0,0.14))",
            border: "1px solid var(--line, rgba(255,255,255,.08))",
            borderRadius: "var(--r-panel, 16px)",
            padding: "48px 44px",
            position: "relative",
            overflow: "hidden",
            minWidth: 0,
            ...style
          }
        }, rest), /*#__PURE__*/React.createElement("div", {
          style: {
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: `linear-gradient(90deg, ${accent}, var(--brand-violet, #9B8CFF))`
          }
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            position: "absolute",
            top: -90,
            right: -70,
            width: 300,
            height: 300,
            background: `radial-gradient(circle, color-mix(in srgb, ${accent} 16%, transparent), transparent 66%)`,
            pointerEvents: "none"
          }
        }), /*#__PURE__*/React.createElement("div", {
          style: {
            position: "relative"
          }
        }, /*#__PURE__*/React.createElement("span", {
          style: {
            display: "block",
            fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
            fontSize: 12,
            letterSpacing: ".26em",
            color: accent,
            marginBottom: 20
          }
        }, eyebrow), /*#__PURE__*/React.createElement("h3", {
          style: {
            fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
            fontWeight: 700,
            fontSize: "clamp(28px, 3.6vw, 40px)",
            lineHeight: 1.02,
            letterSpacing: "-0.02em",
            margin: "0 0 18px",
            color: "var(--people-heading, #F0E8EC)"
          }
        }, heading), /*#__PURE__*/React.createElement("p", {
          style: {
            fontSize: 16,
            lineHeight: 1.62,
            color: "var(--people-text, #BFB2BA)",
            margin: "0 0 30px",
            maxWidth: 380
          }
        }, body), /*#__PURE__*/React.createElement(__ds_scope.Button, {
          variant: "cream",
          href: ctaHref
        }, ctaLabel)));
      }
      Object.assign(__ds_scope, {
        RecruitPanel
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/content/RecruitPanel.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/content/StatRow.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Hero stat row — mono labels over Space Grotesk values, separated by 1px
       * vertical dividers. Used under the hero CTA (DOMAINS / METHOD / VALIDATION).
       */
      function StatRow({
        items = [],
        gap = 40,
        style = {},
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("div", _extends({
          style: {
            display: "flex",
            gap,
            flexWrap: "wrap",
            alignItems: "stretch",
            ...style
          }
        }, rest), items.map((it, i) => /*#__PURE__*/React.createElement(React.Fragment, {
          key: i
        }, i > 0 && /*#__PURE__*/React.createElement("div", {
          style: {
            width: 1,
            background: "var(--line-strong, rgba(255,255,255,.1))"
          }
        }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "var(--font-mono, monospace)",
            fontSize: 12,
            color: "var(--text-mono-muted, #5D6470)",
            letterSpacing: "var(--ls-mono-tight, 0.14em)",
            marginBottom: 6
          }
        }, it.label), /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
            fontWeight: 600,
            fontSize: 17,
            color: "var(--text-primary, #E7EAF0)"
          }
        }, it.value)))));
      }
      Object.assign(__ds_scope, {
        StatRow
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/content/StatRow.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/content/TestimonialCard.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Testimonial quote card — open-quote mark, italic body, avatar circle +
       * name/org. Text is intentionally left neutral (body text color, not accent)
       * so the client's words don't compete with the discipline palette. Used in
       * groups of 2–4, never solo.
       */
      function TestimonialCard({
        quote,
        name,
        role,
        org,
        style = {},
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("div", _extends({
          style: {
            border: "1px solid rgba(255,255,255,.07)",
            borderRadius: "var(--r-card-lg, 6px)",
            background: "var(--surface-card, #0C0F14)",
            padding: "28px 26px",
            display: "flex",
            flexDirection: "column",
            minWidth: 0,
            ...style
          }
        }, rest), /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
            fontSize: 34,
            lineHeight: 1,
            color: "var(--brand-blue, #5BE0FF)",
            marginBottom: 14,
            userSelect: "none"
          }
        }, "\u201C"), /*#__PURE__*/React.createElement("p", {
          style: {
            fontSize: "var(--fs-body-sm, 14.5px)",
            lineHeight: 1.65,
            color: "var(--text-quaternary, #8C93A0)",
            fontStyle: "italic",
            margin: "0 0 22px",
            flex: 1
          }
        }, quote || "Client testimonial goes here — a sentence or two on the outcome we delivered and what it was like to work together."), /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 12
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            width: 38,
            height: 38,
            borderRadius: "50%",
            background: "var(--surface-well, #10141A)",
            border: "1px solid rgba(255,255,255,.1)",
            flexShrink: 0,
            overflow: "hidden"
          }
        }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
          style: {
            fontSize: "var(--fs-body-sm, 14.5px)",
            color: "var(--text-secondary, #A7AEB8)",
            fontWeight: 500
          }
        }, name || "Name", role ? `, ${role}` : ""), org && /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "var(--font-mono, monospace)",
            fontSize: 11.5,
            color: "var(--text-mono-muted, #5D6470)"
          }
        }, org))));
      }
      Object.assign(__ds_scope, {
        TestimonialCard
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/content/TestimonialCard.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/labels/Eyebrow.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Mono section eyebrow — the wide-tracked label that sits above a heading,
       * e.g. "01 — WHAT WE DO". Neutral grey by default; pass a discipline key to
       * tint it (the eyebrow is where the key lives when the heading stays solid).
       */
      function Eyebrow({
        children,
        color = "var(--text-eyebrow, #7D8590)",
        spacing = "var(--ls-mono, 0.28em)",
        size = "var(--fs-mono, 12.5px)",
        style = {},
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("div", _extends({
          style: {
            fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
            fontSize: size,
            letterSpacing: spacing,
            color,
            ...style
          }
        }, rest), children);
      }
      Object.assign(__ds_scope, {
        Eyebrow
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/labels/Eyebrow.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/labels/SectionHeading.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      const GRADS = {
        brand: "var(--grad-brand, linear-gradient(95deg,#5BE0FF,#9B8CFF))",
        controls: "var(--grad-controls, linear-gradient(100deg,#F4BE54 8%,#DC5A26 92%))",
        rnd: "var(--grad-rnd, linear-gradient(100deg,#DA98EA 8%,#8597FF 92%))"
      };

      /**
       * Space Grotesk display heading. `level` sets the fluid size (h1 hero, h2
       * section, contact). Per the brand's "heading stack" rule, a gradient is
       * emphasis with a level: apply `gradient` ONLY when the heading is the single
       * subject of its view and the only gradient on screen — otherwise keep it
       * solid and let the eyebrow/bar carry the discipline key. When `gradient` is
       * set, wrap the emphasised words in {`<span data-grad>…</span>`} or pass
       * `gradientWord` to gradient just the trailing word.
       */
      function SectionHeading({
        children,
        level = "h2",
        gradient = "none",
        as,
        style = {},
        ...rest
      }) {
        const sizes = {
          h1: {
            fontSize: "var(--fs-h1, clamp(38px,8vw,88px))",
            lineHeight: 0.98,
            letterSpacing: "-0.035em"
          },
          h2: {
            fontSize: "var(--fs-h2, clamp(30px,5vw,46px))",
            lineHeight: 1.05,
            letterSpacing: "-0.02em"
          },
          contact: {
            fontSize: "var(--fs-h2-contact, clamp(34px,6.5vw,58px))",
            lineHeight: 1.0,
            letterSpacing: "-0.03em"
          }
        };
        const Tag = as || (level === "h1" ? "h1" : "h2");
        const gradFill = gradient !== "none" ? {
          background: GRADS[gradient] || GRADS.brand,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent"
        } : {};
        return /*#__PURE__*/React.createElement(Tag, _extends({
          style: {
            fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
            fontWeight: 700,
            margin: 0,
            color: "var(--text-primary, #E7EAF0)",
            ...(sizes[level] || sizes.h2),
            ...gradFill,
            ...style
          }
        }, rest), children);
      }
      Object.assign(__ds_scope, {
        SectionHeading
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/labels/SectionHeading.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/labels/Tag.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Mono spec tag — a small wide-tracked chip used for readouts and discipline
       * keys, e.g. "EV · HEV", "HIL · SIL". Two looks: `outline` (key-color text +
       * color-mixed border, the default) and `plain` (muted text, no border).
       */
      function Tag({
        children,
        color = "var(--accent, #5BE0FF)",
        variant = "outline",
        style = {},
        ...rest
      }) {
        const base = {
          display: "inline-block",
          fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
          fontSize: "var(--fs-mono-xs, 11px)",
          letterSpacing: "0.06em",
          padding: "5px 9px",
          borderRadius: "var(--r-tag, 2px)",
          whiteSpace: "nowrap"
        };
        const looks = {
          outline: {
            color,
            border: `1px solid color-mix(in srgb, ${color} 32%, transparent)`
          },
          plain: {
            color: "var(--text-quaternary, #8C93A0)"
          }
        };
        return /*#__PURE__*/React.createElement("span", _extends({
          style: {
            ...base,
            ...(looks[variant] || looks.outline),
            ...style
          }
        }, rest), children);
      }
      Object.assign(__ds_scope, {
        Tag
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/labels/Tag.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/content/CapabilityCard.jsx
  try {
    (() => {
      function _extends() {
        return _extends = Object.assign ? Object.assign.bind() : function (n) {
          for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
          }
          return n;
        }, _extends.apply(null, arguments);
      }
      /**
       * Color-keyed capability card. Each card is keyed to one discipline via
       * `accent` (blue / clay / sage / plum) — a key bar, a mono /0N index, a solid
       * Space Grotesk title, body copy, and a discipline tag. Flat (4px radius),
       * 1px hairline border. Color = discipline; the card itself stays dark.
       */
      function CapabilityCard({
        index,
        title,
        body,
        tag,
        accent = "var(--accent, #5BE0FF)",
        style = {},
        ...rest
      }) {
        return /*#__PURE__*/React.createElement("div", _extends({
          style: {
            // Flex column so the card splits into header / body / footer: the body
            // grows and the tag pins to the bottom, keeping tags aligned across a
            // row of cards no matter how long each body runs. Needs the card to
            // fill its grid cell — height:100% + a stretching grid (the default).
            display: "flex",
            flexDirection: "column",
            height: "100%",
            boxSizing: "border-box",
            background: "var(--surface-card, #0C0F14)",
            border: "var(--card-border, 1px solid rgba(255,255,255,.08))",
            borderRadius: "var(--r-card, 4px)",
            padding: "28px 24px",
            ...style
          }
        }, rest), /*#__PURE__*/React.createElement("div", {
          style: {
            width: "var(--keybar-w, 30px)",
            height: "var(--keybar-h, 3px)",
            background: accent,
            borderRadius: 2,
            marginBottom: 18
          }
        }), index && /*#__PURE__*/React.createElement("div", {
          style: {
            fontFamily: "var(--font-mono, monospace)",
            fontSize: 12,
            color: accent,
            marginBottom: 22
          }
        }, index), /*#__PURE__*/React.createElement("h3", {
          style: {
            fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
            fontWeight: 600,
            fontSize: "var(--fs-card-title, 21px)",
            margin: "0 0 12px",
            color: "var(--text-primary, #E7EAF0)"
          }
        }, title), /*#__PURE__*/React.createElement("p", {
          style: {
            flex: 1,
            fontSize: "var(--fs-body-sm, 14.5px)",
            lineHeight: 1.6,
            color: "var(--text-tertiary, #9AA3AF)",
            margin: tag ? "0 0 18px" : 0
          }
        }, body), tag && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(__ds_scope.Tag, {
          color: accent
        }, tag)));
      }
      Object.assign(__ds_scope, {
        CapabilityCard
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/content/CapabilityCard.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/navigation/SiteFooter.jsx
  try {
    (() => {
      /**
       * Astrapē site footer — the canonical page foot. Wordmark + one-line mono
       * descriptor on the left, two link columns (Explore / Contact) on the right,
       * and a mono baseline (© year · domain). Prop-driven so pages can adjust the
       * columns; defaults match the homepage. Replaces the inlined <footer>.
       */
      function SiteFooter({
        tagline = /*#__PURE__*/React.createElement(React.Fragment, null, "Systems engineering \xB7 making things move", /*#__PURE__*/React.createElement("br", null), "Electric motors & software \xB7 land, sea & lab"),
        columns = [{
          head: "EXPLORE",
          links: [{
            label: "Capabilities",
            href: "#capabilities"
          }, {
            label: "Sectors",
            href: "#sectors"
          }, {
            label: "R&D",
            href: "#process"
          }]
        }, {
          head: "CONTACT",
          links: [{
            label: "hello@astrapemotors.com",
            href: "mailto:hello@astrapemotors.com"
          }, {
            label: "Start a project",
            href: "#contact"
          }]
        }],
        year = 2026,
        domain = "astrapemotors.com",
        maxWidth = 1180,
        style
      }) {
        const col = {
          display: "flex",
          flexDirection: "column",
          gap: 10
        };
        const head = {
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color: "var(--text-mono-muted)",
          letterSpacing: ".16em",
          marginBottom: 4
        };
        const link = {
          color: "var(--text-tertiary)",
          textDecoration: "none",
          fontSize: 14
        };
        return /*#__PURE__*/React.createElement("footer", {
          style: {
            padding: "54px 8vw",
            borderTop: "1px solid var(--line)",
            background: "var(--bg-footer)",
            ...style
          }
        }, /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 40,
            flexWrap: "wrap"
          }
        }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(__ds_scope.Wordmark, {
          size: 14,
          glow: false,
          style: {
            marginBottom: 14
          }
        }), /*#__PURE__*/React.createElement("p", {
          style: {
            fontFamily: "var(--font-mono)",
            fontSize: 12,
            color: "var(--text-mono-muted)",
            lineHeight: 1.7,
            margin: 0
          }
        }, tagline)), /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            gap: 56,
            flexWrap: "wrap"
          }
        }, columns.map(c => /*#__PURE__*/React.createElement("div", {
          key: c.head,
          style: col
        }, /*#__PURE__*/React.createElement("span", {
          style: head
        }, c.head), c.links.map(l => /*#__PURE__*/React.createElement("a", {
          key: l.label,
          href: l.href,
          style: link
        }, l.label)))))), /*#__PURE__*/React.createElement("div", {
          style: {
            maxWidth,
            margin: "40px auto 0",
            fontFamily: "var(--font-mono)",
            fontSize: 11.5,
            color: "var(--text-faint)",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10
          }
        }, /*#__PURE__*/React.createElement("span", null, "\xA9 ", year, " ASTRAP\u0112 MOTORS"), /*#__PURE__*/React.createElement("span", null, domain)));
      }
      Object.assign(__ds_scope, {
        SiteFooter
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/navigation/SiteFooter.jsx",
      error: String(e && e.message || e)
    });
  }

  // components/navigation/SiteNav.jsx
  try {
    (() => {
      /**
       * Astrapē sticky site navigation — the canonical header for every page.
       * Blurred near-black bar, wordmark lockup left, text links + one Contact
       * button right. Prop-driven so service/detail pages can swap the link set or
       * point the CTA at a mailto. Replaces the hand-inlined <nav> that used to live
       * in each template.
       */
      function SiteNav({
        links = [{
          label: "Capabilities",
          href: "#capabilities"
        }, {
          label: "Sectors",
          href: "#sectors"
        }, {
          label: "Process",
          href: "#process"
        }, {
          label: "About",
          href: "#team"
        }],
        cta = {
          label: "Contact",
          href: "#contact"
        },
        onContact,
        current,
        wordmarkSize = 15,
        style
      }) {
        const link = {
          color: "inherit",
          textDecoration: "none",
          transition: "color 120ms linear"
        };
        return /*#__PURE__*/React.createElement("nav", {
          style: {
            position: "sticky",
            top: 0,
            zIndex: 50,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 8vw",
            background: "rgba(10,9,7,0.72)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            borderBottom: "1px solid var(--line)",
            ...style
          }
        }, /*#__PURE__*/React.createElement("a", {
          href: "/",
          style: {
            display: "inline-flex",
            textDecoration: "none"
          },
          "aria-label": "Astrap\u0113 Motors \u2014 home"
        }, /*#__PURE__*/React.createElement(__ds_scope.Wordmark, {
          size: wordmarkSize
        })), /*#__PURE__*/React.createElement("div", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 32,
            fontSize: 14,
            color: "var(--text-tertiary)"
          }
        }, links.map(l => /*#__PURE__*/React.createElement("a", {
          key: l.label,
          href: l.href,
          style: {
            ...link,
            color: current === l.label ? "var(--text-primary)" : "inherit"
          }
        }, l.label)), cta && /*#__PURE__*/React.createElement(__ds_scope.Button, {
          size: "sm",
          href: onContact ? undefined : cta.href,
          onClick: onContact
        }, cta.label)));
      }
      Object.assign(__ds_scope, {
        SiteNav
      });
    })();
  } catch (e) {
    __ds_ns.__errors.push({
      path: "components/navigation/SiteNav.jsx",
      error: String(e && e.message || e)
    });
  }
  __ds_ns.Bolt = __ds_scope.Bolt;
  __ds_ns.Wordmark = __ds_scope.Wordmark;
  __ds_ns.Button = __ds_scope.Button;
  __ds_ns.CapabilityCard = __ds_scope.CapabilityCard;
  __ds_ns.LoopBlock = __ds_scope.LoopBlock;
  __ds_ns.Marquee = __ds_scope.Marquee;
  __ds_ns.ProcessStepper = __ds_scope.ProcessStepper;
  __ds_ns.RecruitPanel = __ds_scope.RecruitPanel;
  __ds_ns.StatRow = __ds_scope.StatRow;
  __ds_ns.TestimonialCard = __ds_scope.TestimonialCard;
  __ds_ns.Eyebrow = __ds_scope.Eyebrow;
  __ds_ns.SectionHeading = __ds_scope.SectionHeading;
  __ds_ns.Tag = __ds_scope.Tag;
  __ds_ns.SiteFooter = __ds_scope.SiteFooter;
  __ds_ns.SiteNav = __ds_scope.SiteNav;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "site/ds/bundle.js", error: String((e && e.message) || e) }); }

__ds_ns.Bolt = __ds_scope.Bolt;

__ds_ns.Wordmark = __ds_scope.Wordmark;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.CapabilityCard = __ds_scope.CapabilityCard;

__ds_ns.DeliverableItem = __ds_scope.DeliverableItem;

__ds_ns.EngagementCard = __ds_scope.EngagementCard;

__ds_ns.FeaturePanel = __ds_scope.FeaturePanel;

__ds_ns.LoopBlock = __ds_scope.LoopBlock;

__ds_ns.Marquee = __ds_scope.Marquee;

__ds_ns.ProcessStepper = __ds_scope.ProcessStepper;

__ds_ns.RecruitPanel = __ds_scope.RecruitPanel;

__ds_ns.SectorCard = __ds_scope.SectorCard;

__ds_ns.ServiceCard = __ds_scope.ServiceCard;

__ds_ns.StatRow = __ds_scope.StatRow;

__ds_ns.TestimonialCard = __ds_scope.TestimonialCard;

__ds_ns.AddressLockup = __ds_scope.AddressLockup;

__ds_ns.Callout = __ds_scope.Callout;

__ds_ns.ContactBlock = __ds_scope.ContactBlock;

__ds_ns.Masthead = __ds_scope.Masthead;

__ds_ns.RecipientBlock = __ds_scope.RecipientBlock;

__ds_ns.RunningFooter = __ds_scope.RunningFooter;

__ds_ns.RunningHeader = __ds_scope.RunningHeader;

__ds_ns.SignOff = __ds_scope.SignOff;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.LoopEyebrow = __ds_scope.LoopEyebrow;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteNav = __ds_scope.SiteNav;

__ds_ns.ContactCTA = __ds_scope.ContactCTA;

__ds_ns.Epigraph = __ds_scope.Epigraph;

__ds_ns.Hero = __ds_scope.Hero;

})();
