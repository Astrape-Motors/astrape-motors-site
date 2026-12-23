// Text-extraction spacing: items laid out side by side in a flex or grid row get a plain
// " " between them, so a crawler or any textContent reader sees "Explore E4 Explore Designer",
// not "Explore E4Explore Designer". Whitespace between flex/grid items is never rendered, so
// nothing changes on screen. Scoped to this bundle: window.React itself is untouched.
(function (React) {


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
  return /* @__PURE__ */ React.createElement(
    "span",
    {
      style: { display: "inline-flex", alignItems: "center", gap: 13, ...style },
      ...rest
    },
    showBolt && /* @__PURE__ */ React.createElement(__ds_scope.Bolt, { size: boltH, color: boltColor, glow }),
    /* @__PURE__ */ React.createElement(
      "span",
      {
        style: {
          fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
          fontWeight: 700,
          fontSize: size,
          letterSpacing: "var(--ls-wordmark, 0.2em)",
          color,
          whiteSpace: "nowrap",
          textTransform: "uppercase"
        }
      },
      "Astrap",
      /* @__PURE__ */ React.createElement("span", { style: { color: accentColor, textShadow: glow ? `0 0 5px color-mix(in srgb, ${accentColor} 22%, transparent)` : "none" } }, "\u0113"),
      " ",
      /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.45, fontWeight: 500 } }, "Motors")
    )
  );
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
  const inner = /* @__PURE__ */ React.createElement(
    "div",
    {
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
    },
    /* @__PURE__ */ React.createElement(
      "h3",
      {
        style: {
          fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
          fontWeight: 600,
          fontSize: titleSize,
          margin: size === "lg" ? "0 0 12px" : "0 0 10px",
          paddingRight: href ? 34 : 0,
          color: "var(--text-primary, #E7EAF0)"
        }
      },
      href ? /* @__PURE__ */ React.createElement("a", { href, className: "am-stretch" }, title) : title
    ),
    /* @__PURE__ */ React.createElement(
      "p",
      {
        style: {
          fontSize: "var(--fs-body-sm, 14.5px)",
          lineHeight: 1.6,
          color: "var(--text-tertiary, #9AA3AF)",
          margin: "0 0 20px",
          flex: 1
        }
      },
      body
    ),
    tagList.length > 0 && /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          display: "flex",
          gap: 16,
          flexWrap: "wrap",
          fontFamily: "var(--font-mono, monospace)",
          fontSize: 11,
          letterSpacing: ".04em",
          color: "var(--text-quaternary, #8c93a0)"
        }
      },
      tagList.map((t, i) => /* @__PURE__ */ React.createElement("span", { key: i }, t))
    )
  );
  if (href) {
    return /* @__PURE__ */ React.createElement("div", { className: "am-card", style, ...rest }, inner);
  }
  return /* @__PURE__ */ React.createElement("div", { style, ...rest }, inner);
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
function CapabilityCard({
  index,
  title,
  body,
  tag,
  accent = "var(--accent, #5BE0FF)",
  href,
  style = {},
  ...rest
}) {
  return /* @__PURE__ */ React.createElement(
    "div",
    {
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
      },
      ...rest
    },
    /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          width: "var(--keybar-w, 30px)",
          height: "var(--keybar-h, 3px)",
          background: accent,
          borderRadius: 2,
          marginBottom: 18
        }
      }
    ),
    index && /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          fontFamily: "var(--font-mono, monospace)",
          fontSize: 12,
          color: accent,
          marginBottom: 22
        }
      },
      index
    ),
    /* @__PURE__ */ React.createElement(
      "h3",
      {
        style: {
          fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
          fontWeight: 600,
          fontSize: "var(--fs-card-title, 21px)",
          margin: "0 0 12px",
          color: "var(--text-primary, #E7EAF0)"
        }
      },
      href ? /* @__PURE__ */ React.createElement("a", { href, className: "am-stretch" }, title) : title
    ),
    /* @__PURE__ */ React.createElement(
      "p",
      {
        style: {
          flex: 1,
          fontSize: "var(--fs-body-sm, 14.5px)",
          lineHeight: 1.6,
          color: "var(--text-tertiary, #9AA3AF)",
          margin: tag ? "0 0 18px" : 0
        }
      },
      body
    ),
    tag && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(__ds_scope.Tag, { color: accent }, tag))
  );
}
Object.assign(__ds_scope, { CapabilityCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/CapabilityCard.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
function SiteFooter({
  variant = "full",
  tagline = /* @__PURE__ */ React.createElement(React.Fragment, null, "Systems engineering \xB7 making things move", /* @__PURE__ */ React.createElement("br", null), "Electric motors & software \xB7 land, sea & lab"),
  locationLine,
  columns = [
    { head: "EXPLORE", links: [
      { label: "Capabilities", href: "/capabilities/" },
      { label: "Sectors", href: "/#sectors" },
      { label: "Process", href: "/#process" },
      { label: "Engagements", href: "/engagements/" },
      { label: "About", href: "/about/" }
    ] },
    { head: "EURYBIA", links: [
      { label: "The Eurybia family", href: "https://eurybia.astrapemotors.com/" },
      { label: "Designer", href: "https://designer.astrapemotors.com/" },
      { label: "E4 workbench", href: "https://e4.astrapemotors.com/" }
    ] },
    { head: "CONTACT", links: [
      { label: "hello@astrapemotors.com", href: "mailto:hello@astrapemotors.com" },
      { label: "projects@astrapemotors.com", href: "mailto:projects@astrapemotors.com" },
      { label: "Join the bench", href: "/bench/" }
    ] }
  ],
  year = 2026,
  location = "Athens, Ohio",
  domain = "astrapemotors.com",
  email = "hello@astrapemotors.com",
  homeHref = "/",
  maxWidth = 1180,
  style
}) {
  if (variant === "slim") {
    return /* @__PURE__ */ React.createElement("footer", { style: { padding: "30px 8vw", borderTop: "1px solid var(--line)", background: "var(--bg-footer)", ...style } }, /* @__PURE__ */ React.createElement("div", { style: { maxWidth, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14, fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--text-mono-muted)", letterSpacing: ".04em" } }, /* @__PURE__ */ React.createElement("a", { href: homeHref, style: { color: "var(--text-tertiary)", textDecoration: "none", letterSpacing: ".18em", textTransform: "uppercase" } }, "Astrap\u0113 Motors"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 22, flexWrap: "wrap", alignItems: "center" } }, location ? /* @__PURE__ */ React.createElement("span", null, location) : null, email ? /* @__PURE__ */ React.createElement("a", { href: `mailto:${email}`, style: { color: "var(--text-mono-muted)", textDecoration: "none" } }, email) : null, /* @__PURE__ */ React.createElement("span", null, "\xA9 ", year, " \xB7 ", domain))));
  }
  const col = { display: "flex", flexDirection: "column", gap: 10 };
  const head = { fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-mono-muted)", letterSpacing: ".16em", marginBottom: 4 };
  const link = { color: "var(--text-tertiary)", textDecoration: "none", fontSize: 14 };
  return /* @__PURE__ */ React.createElement("footer", { style: { padding: "54px 8vw", borderTop: "1px solid var(--line)", background: "var(--bg-footer)", ...style } }, /* @__PURE__ */ React.createElement("div", { style: { maxWidth, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 40, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("a", { href: homeHref, style: { display: "inline-flex", textDecoration: "none" }, "aria-label": "Astrap\u0113 Motors \u2014 home" }, /* @__PURE__ */ React.createElement(__ds_scope.Wordmark, { size: 14, glow: false })), /* @__PURE__ */ React.createElement("p", { style: { fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text-mono-muted)", lineHeight: 1.7, margin: "14px 0 0" } }, tagline), locationLine && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, marginTop: 16, fontFamily: "var(--font-mono)", fontSize: 12.5, letterSpacing: ".04em", color: "var(--text-tertiary)" } }, /* @__PURE__ */ React.createElement("span", { style: { width: 5, height: 5, borderRadius: "50%", background: "var(--brand-blue, #5BE0FF)", display: "inline-block", flex: "none" } }), locationLine)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 56, flexWrap: "wrap" } }, columns.map((c) => /* @__PURE__ */ React.createElement("div", { key: c.head, style: col }, /* @__PURE__ */ React.createElement("span", { style: head }, c.head), c.links.map((l) => /* @__PURE__ */ React.createElement("a", { key: l.label, href: l.href, style: link }, l.label)))))), /* @__PURE__ */ React.createElement("div", { style: { maxWidth, margin: "40px auto 0", fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--text-faint)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 } }, /* @__PURE__ */ React.createElement("span", { style: { textTransform: "uppercase" } }, "\xA9 ", year, " Astrap\u0113 Motors"), location ? /* @__PURE__ */ React.createElement("span", null, location) : null, /* @__PURE__ */ React.createElement("span", null, domain)));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteNav.jsx
try { (() => {
function SiteNav({
  links = [
    { label: "Capabilities", href: "#capabilities" },
    { label: "Sectors", href: "#sectors" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#team" }
  ],
  cta = { label: "Contact", href: "#contact" },
  onContact,
  current,
  homeHref = "/",
  wordmarkSize = 15,
  style
}) {
  const link = { color: "inherit", textDecoration: "none", transition: "color 120ms linear" };
  const here = (l) => current === l.label;
  const hereStyle = { color: "var(--text-primary)", textDecoration: "underline", textDecorationThickness: 2, textUnderlineOffset: 8, textDecorationColor: "var(--brand-blue, #5BE0FF)" };
  const dotStyle = {
    width: 6,
    height: 6,
    borderRadius: "50%",
    flex: "none",
    display: "inline-block",
    background: "var(--brand-blue, #5BE0FF)",
    boxShadow: "0 0 9px var(--brand-blue, #5BE0FF)"
  };
  return /* @__PURE__ */ React.createElement(
    "nav",
    {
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
    },
    /* @__PURE__ */ React.createElement("a", { href: homeHref, style: { display: "inline-flex", textDecoration: "none" }, "aria-label": "Astrap\u0113 Motors \u2014 home" }, /* @__PURE__ */ React.createElement(__ds_scope.Wordmark, { size: wordmarkSize })),
    /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 32, fontSize: 14, color: "var(--text-tertiary)" } }, links.map(
      (l) => l.dot ? (
        // A flagged link (e.g. "Engagements") — glow dot + primary text.
        /* @__PURE__ */ React.createElement(
          "a",
          {
            key: l.label,
            href: l.href,
            style: { ...link, display: "inline-flex", alignItems: "center", gap: 8, color: "var(--text-primary)", fontWeight: 500, whiteSpace: "nowrap", ...here(l) ? hereStyle : null },
            "aria-current": here(l) ? "page" : void 0
          },
          /* @__PURE__ */ React.createElement("span", { style: dotStyle }),
          l.label
        )
      ) : /* @__PURE__ */ React.createElement(
        "a",
        {
          key: l.label,
          href: l.href,
          style: { ...link, color: "inherit", whiteSpace: l.nowrap ? "nowrap" : void 0, ...here(l) ? hereStyle : null },
          "aria-current": here(l) ? "page" : void 0
        },
        l.label
      )
    ), cta && /* @__PURE__ */ React.createElement(__ds_scope.Button, { size: "sm", href: onContact ? void 0 : cta.href, onClick: onContact }, cta.label))
  );
}
Object.assign(__ds_scope, { SiteNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteNav.jsx", error: String((e && e.message) || e) }); }

// components/sections/ContactCTA.jsx
try { (() => {
function ContactCTA({
  heading = "Let's build something that moves.",
  body = "Tell us about the platform, the system, or the problem \u2014 sensor to actuator. We'll tell you straight whether we can help.",
  ctaLabel = "Start a project",
  ctaHref = "mailto:projects@astrapemotors.com",
  email,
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
  const shown = email !== void 0 ? email : ctaHref && ctaHref.startsWith("mailto:") ? ctaHref.slice(7).split("?")[0] : "hello@astrapemotors.com";
  return /* @__PURE__ */ React.createElement(
    "section",
    {
      id,
      style: { position: "relative", overflow: "hidden", padding, textAlign: "center", ...style },
      ...rest
    },
    glow && /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "am-glow",
        "data-parallax": parallax ? 0.15 : void 0,
        style: {
          position: "absolute",
          inset: "-15% 0",
          background: `radial-gradient(ellipse 60% 62% at 50% 58%, color-mix(in srgb, var(--brand-blue, #5BE0FF) ${glowStrength}%, transparent), transparent 62%)`,
          pointerEvents: "none"
        }
      }
    ),
    /* @__PURE__ */ React.createElement("div", { style: { position: "relative", maxWidth, margin: "0 auto" } }, bolt && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "center", marginBottom: 28 } }, /* @__PURE__ */ React.createElement(__ds_scope.Bolt, { size: 32, float: boltFloat, glowAmount: "30px" })), /* @__PURE__ */ React.createElement(
      __ds_scope.SectionHeading,
      {
        level: "contact",
        style: {
          margin: "0 0 22px",
          ...size === "md" ? { fontSize: "clamp(32px,6vw,52px)" } : {}
        }
      },
      heading
    ), /* @__PURE__ */ React.createElement(
      "p",
      {
        style: {
          fontSize: 18,
          lineHeight: 1.6,
          color: "var(--text-secondary, #A7AEB8)",
          margin: "0 0 36px"
        }
      },
      body
    ), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 14, justifyContent: "center", alignItems: "center", flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement(__ds_scope.Button, { size: "lg", href: ctaHref }, ctaLabel), shown && /* @__PURE__ */ React.createElement(
      "a",
      {
        href: `mailto:${shown}`,
        style: {
          fontFamily: "var(--font-mono, monospace)",
          color: "var(--text-primary, #E7EAF0)",
          fontSize: 15,
          padding: "16px 8px",
          textDecoration: "none"
        }
      },
      shown
    )))
  );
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

/* E4 product components — compiled from components/src/e4/*.jsx */
(function () {
  var ns = window.AstrapMotorsDesignSystem_547f1f;
  var Button = ns.Button, SectionHeading = ns.SectionHeading;
  // ---- ProductMark (components/src/e4/ProductMark.jsx)
const markSep = { position: "absolute", width: 1, height: 1, margin: -1, padding: 0, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap", border: 0 };
function ProductMark({ code = "E4", name, style = {}, ...rest }) {
  return /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", alignItems: "center", gap: 12, ...style }, ...rest }, /* @__PURE__ */ React.createElement(
    "span",
    {
      style: {
        fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
        fontSize: 13,
        letterSpacing: "0.2em",
        color: "var(--text-eyebrow, #7D8590)",
        border: "1px solid var(--line-strong, rgba(255,255,255,.1))",
        padding: "5px 9px",
        borderRadius: "var(--r-tag, 2px)"
      }
    },
    code
  ), name ? /* @__PURE__ */ React.createElement("span", { style: markSep }, " \xB7 ") : null, name ? /* @__PURE__ */ React.createElement(
    "span",
    {
      style: {
        fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
        fontSize: 11,
        letterSpacing: "0.16em",
        color: "var(--text-quaternary, #8C93A0)"
      }
    },
    name
  ) : null);
}
  ns.ProductMark = ProductMark;

  // ---- SpecBlock (components/src/e4/SpecBlock.jsx)
function SpecBlock({ items = [], footer, style = {}, ...rest }) {
  const line = "1px solid var(--line-strong, rgba(255,255,255,.1))";
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      style: {
        border: line,
        borderRadius: "var(--r-card, 4px)",
        background: "var(--bg, #0A0907)",
        fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)",
        fontSize: 11,
        letterSpacing: "0.08em",
        ...style
      },
      ...rest
    },
    /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))" } }, items.map((it, i) => /* @__PURE__ */ React.createElement(
      "div",
      {
        key: i,
        style: {
          padding: "12px 14px",
          borderRight: i % 2 === 0 ? line : "none",
          borderBottom: i < items.length - 2 || footer ? line : "none"
        }
      },
      /* @__PURE__ */ React.createElement("div", { style: { color: "var(--text-mono-muted, #5D6470)" } }, it.label),
      /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, marginTop: 4, color: "var(--text-primary, #E7EAF0)" } }, it.value)
    ))),
    footer ? /* @__PURE__ */ React.createElement("div", { style: { padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "baseline", color: "var(--text-primary, #E7EAF0)" } }, footer) : null
  );
}
  ns.SpecBlock = SpecBlock;
function StudyCard({ source, title, finding, href, linkLabel = "Read the study", image, imageW, imageH, imageAlt = "", imagePos = "50% 0%", style = {}, ...rest }) {
  const card = /* @__PURE__ */ React.createElement(
    "div",
    {
      style: {
        border: "1px solid var(--line, rgba(255,255,255,.07))",
        borderRadius: "var(--r-card-lg, 6px)",
        background: "var(--surface-card-sector, #0A0D11)",
        padding: 26,
        height: "100%",
        boxSizing: "border-box",
        ...style
      }
    },
    image ? /* @__PURE__ */ React.createElement("div", { style: { margin: "-26px -26px 22px", borderBottom: "1px solid var(--line, rgba(255,255,255,.07))", background: "#eef2f5", borderRadius: "6px 6px 0 0", overflow: "hidden" } }, /* @__PURE__ */ React.createElement(
      "img",
      {
        src: image,
        width: imageW,
        height: imageH,
        alt: imageAlt,
        loading: "lazy",
        decoding: "async",
        style: { display: "block", width: "100%", height: "auto", aspectRatio: "16 / 9", objectFit: "cover", objectPosition: imagePos }
      }
    )) : null,
    /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)", fontSize: 11, letterSpacing: "0.16em", color: "var(--text-mono-muted, #5D6470)", paddingRight: href ? 34 : 0 } }, source),
    /* @__PURE__ */ React.createElement("h3", { style: { margin: "10px 0", fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)", fontWeight: 600, fontSize: 21, lineHeight: 1.2, color: "var(--text-primary, #E7EAF0)" } }, title),
    /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontSize: "var(--fs-body-sm, 14.5px)", lineHeight: 1.6, color: "var(--text-tertiary, #9AA3AF)" } }, finding),
    href ? /* @__PURE__ */ React.createElement("div", { style: { marginTop: 18, fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)", fontSize: 13, color: "var(--text-eyebrow, #7D8590)" } }, linkLabel, " \u2192") : null
  );
  return href ? /* @__PURE__ */ React.createElement("a", { href, className: "am-card", ...rest }, card) : /* @__PURE__ */ React.createElement("div", { ...rest }, card);
}
  ns.StudyCard = StudyCard;

  // ---- WaveContours (components/src/e4/WaveContours.jsx)
function WaveContours({ lines = 4, height = 380, probe = 0.75, style = {}, ...rest }) {
  const ys = Array.from({ length: lines }, (_, i) => 0.5 * height + i * 38 - (lines - 1) * 19 + 20);
  const ops = [1, 0.8, 0.6, 0.45, 0.3, 0.2];
  const px = probe != null ? Math.round(1280 * probe) : null;
  return /* @__PURE__ */ React.createElement(
    "svg",
    {
      "aria-hidden": "true",
      viewBox: `0 0 1280 ${height}`,
      preserveAspectRatio: "none",
      style: { position: "absolute", left: 0, right: 0, bottom: 0, width: "100%", height, pointerEvents: "none", ...style },
      ...rest
    },
    ys.map((y, i) => {
      var _a;
      return /* @__PURE__ */ React.createElement(
        "path",
        {
          key: i,
          d: `M0 ${y} C160 ${y - 28} 320 ${y + 28} 480 ${y} S800 ${y - 28} 960 ${y} S1200 ${y + 28} 1280 ${y + 4}`,
          fill: "none",
          stroke: "var(--contour, #2E7E94)",
          strokeWidth: 1.2,
          opacity: (_a = ops[i]) != null ? _a : 0.2
        }
      );
    }),
    px != null ? /* @__PURE__ */ React.createElement("g", null, /* @__PURE__ */ React.createElement("line", { x1: px, y1: ys[0] - 76, x2: px, y2: ys[0], stroke: "var(--clay-300, #D98A52)", strokeWidth: 1 }), /* @__PURE__ */ React.createElement("circle", { cx: px, cy: ys[0], r: 5, fill: "var(--clay-300, #D98A52)" })) : null
  );
}
  ns.WaveContours = WaveContours;

  // ---- PathStrip (components/src/e4/PathStrip.jsx)
function PathStrip({ paths = [], cta, style = {}, ...rest }) {
  const cell = {
    padding: 24,
    background: "var(--surface-card, #0C0F14)",
    color: "var(--text-primary, #E7EAF0)",
    textDecoration: "none",
    display: "block"
  };
  const num = { fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)", fontSize: 11, color: "var(--text-eyebrow, #7D8590)" };
  const label = { fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)", fontWeight: 600, fontSize: 17, marginTop: 6 };
  const count = paths.length + (cta ? 1 : 0);
  return /* @__PURE__ */ React.createElement(
    "nav",
    {
      "aria-label": "Find your way in",
      style: {
        display: "grid",
        gridTemplateColumns: `repeat(auto-fit, minmax(${count > 4 ? 160 : 200}px, 1fr))`,
        gap: 1,
        background: "var(--line-strong, rgba(255,255,255,.1))",
        border: "1px solid var(--line-strong, rgba(255,255,255,.1))",
        borderRadius: "var(--r-card-lg, 6px)",
        overflow: "hidden",
        ...style
      },
      ...rest
    },
    paths.map((p, i) => /* @__PURE__ */ React.createElement("a", { key: i, href: p.href, style: cell }, /* @__PURE__ */ React.createElement("div", { style: num }, "C", i + 1), /* @__PURE__ */ React.createElement("div", { style: label }, p.label))),
    cta ? /* @__PURE__ */ React.createElement("a", { href: cta.href, style: { ...cell, background: "var(--cta-bg, #5BE0FF)", color: "var(--cta-text, #06222B)" } }, /* @__PURE__ */ React.createElement("div", { style: { ...num, color: "inherit" } }, "C", paths.length + 1), /* @__PURE__ */ React.createElement("div", { style: label }, cta.label, " \u2192")) : null
  );
}
  ns.PathStrip = PathStrip;
const featureSep = { position: "absolute", width: 1, height: 1, margin: -1, padding: 0, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap", border: 0 };
function Card({ href, children, style, ...rest }) {
  return /* @__PURE__ */ React.createElement("div", { style: href ? { position: "relative", ...style } : style, ...rest }, children);
}
function ProductFeature({
  index = "04",
  eyebrow = "OUR FIRST PRODUCT",
  code = "E4",
  name = "EURYBIA ENGINEERING ENVIRONMENT ENGINE",
  title = /* @__PURE__ */ React.createElement(React.Fragment, null, "One engine. Your engineers and your agents run the ", /* @__PURE__ */ React.createElement("span", { className: "am-grad-brand" }, "same case.")),
  body = "A watercraft engineering workbench. One TypeScript core drives the browser workbench, a local HTTP server and an MCP server \u2014 same inputs, same model version, same result, whoever asks.",
  exploreHref = "https://e4.astrapemotors.com/",
  exploreLabel = "Explore E4",
  accessHref = "https://e4.astrapemotors.com/early-access/",
  accessLabel = "Request early access",
  cards = [
    { kicker: "FOR PEOPLE", title: "Browser workbench", body: "Drag a mass in plan or profile, solve trim and heel, follow a CAD save. Works offline once installed." },
    { kicker: "FOR AGENTS", title: "MCP server", body: "The same studies as tools, with contracts an agent can read \u2014 and a case a person can reopen." },
    { kicker: "FOR THE RECORD", title: "Evidence archives", body: "Every save keeps inputs, assumptions, model version and an input hash. Reopen the exact study anywhere." }
  ],
  titleLead,
  titleAccent,
  link = { label: "See the studies E4 checks against the tank", href: "https://e4.astrapemotors.com/studies/" },
  compact = false,
  style = {},
  ...rest
}) {
  return /* @__PURE__ */ React.createElement("section", { style: { position: "relative", ...style }, ...rest }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14 } }, /* @__PURE__ */ React.createElement("span", { style: { fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)", fontSize: "var(--fs-mono, 12.5px)", letterSpacing: "var(--ls-mono, .28em)", color: "var(--text-eyebrow, #7D8590)" } }, index ? `${index} \u2014 ` : "", eyebrow), /* @__PURE__ */ React.createElement("span", { style: featureSep }, " \xB7 "), /* @__PURE__ */ React.createElement(ProductMark, { code, name })), /* @__PURE__ */ React.createElement(SectionHeading, { level: "contact", style: { marginTop: 24, maxWidth: 900 } }, titleLead || titleAccent ? /* @__PURE__ */ React.createElement(React.Fragment, null, titleLead, titleLead && titleAccent ? " " : "", titleAccent ? /* @__PURE__ */ React.createElement("span", { className: "am-grad-brand" }, titleAccent) : null) : title), /* @__PURE__ */ React.createElement("p", { style: { margin: "26px 0 0", fontSize: 18, lineHeight: 1.6, color: "var(--text-secondary, #A7AEB8)", maxWidth: 640 } }, body), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 14, marginTop: 34 } }, /* @__PURE__ */ React.createElement(Button, { href: exploreHref }, exploreLabel), accessHref ? /* @__PURE__ */ React.createElement(Button, { variant: "ghost", href: accessHref }, accessLabel) : null), !compact && cards && cards.length ? /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18, marginTop: 64 } }, cards.map((c, i) => /* @__PURE__ */ React.createElement(Card, { key: i, href: c.href, style: { display: "block", textDecoration: "none", color: "inherit", border: "var(--card-border, 1px solid rgba(255,255,255,.08))", borderRadius: "var(--r-card, 4px)", background: "var(--surface-card, #0C0F14)", padding: 26 } }, /* @__PURE__ */ React.createElement("div", { style: { width: "var(--keybar-w, 30px)", height: "var(--keybar-h, 3px)", background: "var(--text-tertiary, #9AA3AF)", marginBottom: 18 } }), /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)", fontSize: 11, letterSpacing: "0.16em", color: "var(--text-eyebrow, #7D8590)" } }, c.kicker), /* @__PURE__ */ React.createElement("h3", { style: { margin: "8px 0 10px", fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)", fontWeight: 600, fontSize: "var(--fs-card-title, 21px)", color: "var(--text-primary, #E7EAF0)" } }, c.href ? /* @__PURE__ */ React.createElement("a", { href: c.href, className: "am-stretch" }, c.title) : c.title), /* @__PURE__ */ React.createElement("p", { style: { margin: 0, fontSize: "var(--fs-body-sm, 14.5px)", lineHeight: 1.6, color: "var(--text-tertiary, #9AA3AF)" } }, c.body), c.href ? /* @__PURE__ */ React.createElement("div", { style: { marginTop: 18 } }, /* @__PURE__ */ React.createElement("span", { className: "am-arrow-link", "aria-hidden": "true" }, c.linkLabel || "Learn more", " ", /* @__PURE__ */ React.createElement("span", { className: "am-arr", "aria-hidden": "true" }, "\u2192"))) : null))) : null, link ? /* @__PURE__ */ React.createElement("div", { style: { marginTop: compact ? 28 : 40 } }, /* @__PURE__ */ React.createElement("a", { className: "am-arrow-link", href: link.href }, link.label, " ", /* @__PURE__ */ React.createElement("span", { className: "am-arr", "aria-hidden": "true" }, "\u2192"))) : null);
}
  ns.ProductFeature = ProductFeature;
function PanelHull({ height = 360, stations = 9, highlight = 4, labels = true, style = {}, ...rest }) {
  const n = Math.max(5, Math.min(16, Math.round(Number(stations) || 9)));
  const hl = Number(highlight);
  const showLabels = labels !== false && labels !== "false";
  const W = 1e3;
  const at = (t) => {
    const bow = Math.pow(Math.max(0, (t - 0.45) / 0.55), 1.5);
    const half = 1 - 0.94 * bow;
    return {
      keel: { y: 0, z: -0.55 + 0.42 * bow * bow },
      chine: { y: 0.82 * half, z: -0.14 + 0.26 * bow },
      sheer: { y: half, z: 0.34 + 0.16 * bow * bow }
    };
  };
  const P = (t, y, z) => [100 + 790 * t + 50 * y, 300 - 250 * z + 46 * y];
  const ts = Array.from({ length: n }, (_, i) => i / (n - 1));
  const pts = ts.map((t) => {
    const g = at(t);
    return { t, k: P(t, g.keel.y, g.keel.z), c: P(t, g.chine.y, g.chine.z), s: P(t, g.sheer.y, g.sheer.z) };
  });
  const line = (key) => pts.map((p, i) => `${i ? "L" : "M"}${p[key][0].toFixed(1)},${p[key][1].toFixed(1)}`).join(" ");
  const panel = (i, a, b) => {
    const p = pts[i], q = pts[i + 1];
    return `M${p[a]} L${q[a]} L${q[b]} L${p[b]} Z`;
  };
  const ys = pts.flatMap((p) => [p.k[1], p.c[1], p.s[1]]);
  const top = Math.min(...ys) - 48, bottom = Math.max(...ys) + 52;
  const hi = Number.isInteger(hl) && hl >= 0 && hl < n - 1 ? hl : -1;
  const mono = { fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)", fontSize: 13, letterSpacing: "0.18em" };
  const tag = (x, y, text, anchor = "start") => /* @__PURE__ */ React.createElement("text", { x, y, textAnchor: anchor, style: { ...mono, fill: "var(--text-mono-muted, #7495a0)" } }, text);
  const mid = pts[Math.floor(n / 2)];
  return /* @__PURE__ */ React.createElement(
    "svg",
    {
      viewBox: `0 ${top.toFixed(0)} ${W} ${(bottom - top).toFixed(0)}`,
      preserveAspectRatio: "xMidYMid meet",
      role: "img",
      "aria-label": "A faceted plate hull: every line is a keel, chine, sheer or station seam",
      style: { display: "block", width: "100%", height, ...style },
      ...rest
    },
    pts.slice(0, -1).map((_, i) => /* @__PURE__ */ React.createElement("g", { key: i }, /* @__PURE__ */ React.createElement("path", { d: panel(i, "k", "c"), fill: "var(--contour, #2e7e94)", fillOpacity: "0.10" }), /* @__PURE__ */ React.createElement("path", { d: panel(i, "c", "s"), fill: "var(--contour, #2e7e94)", fillOpacity: "0.05" }))),
    hi >= 0 && /* @__PURE__ */ React.createElement("path", { d: panel(hi, "c", "s"), fill: "var(--accent, #d9905f)", fillOpacity: "0.22", stroke: "var(--accent, #d9905f)", strokeWidth: "2" }),
    pts.map((p, i) => /* @__PURE__ */ React.createElement("path", { key: `s${i}`, d: `M${p.k} L${p.c} L${p.s}`, fill: "none", stroke: "var(--contour, #2e7e94)", strokeWidth: i === 0 || i === n - 1 ? 2 : 1.2 })),
    /* @__PURE__ */ React.createElement("path", { d: line("k"), fill: "none", stroke: "var(--text-eyebrow, #9cebff)", strokeWidth: "2" }),
    /* @__PURE__ */ React.createElement("path", { d: line("c"), fill: "none", stroke: "var(--text-eyebrow, #9cebff)", strokeWidth: "2" }),
    /* @__PURE__ */ React.createElement("path", { d: line("s"), fill: "none", stroke: "var(--text-eyebrow, #9cebff)", strokeWidth: "2" }),
    pts.flatMap((p, i) => ["k", "c", "s"].map((key) => /* @__PURE__ */ React.createElement("circle", { key: `${key}${i}`, cx: p[key][0], cy: p[key][1], r: "3", fill: "var(--bg, #07090c)", stroke: "var(--text-eyebrow, #9cebff)", strokeWidth: "1.5" }))),
    showLabels && /* @__PURE__ */ React.createElement("g", null, tag(pts[0].s[0] - 14, pts[0].s[1] + 4, "SHEER", "end"), tag(pts[0].c[0] - 14, pts[0].c[1] + 4, "CHINE", "end"), tag(pts[0].k[0] - 14, pts[0].k[1] + 4, "KEEL", "end"), tag(mid.k[0], mid.k[1] + 34, "SEAM", "middle"), hi >= 0 && tag((pts[hi].s[0] + pts[hi + 1].c[0]) / 2, Math.min(pts[hi].s[1], pts[hi + 1].s[1]) - 16, "PANEL", "middle"))
  );
}
  ns.PanelHull = PanelHull;
function FamilyMap({ here = "", height = 300, designerHref, e4Href, investigatorHref, style = {}, ...rest }) {
  const mono = { fontFamily: "var(--font-mono, 'IBM Plex Mono', monospace)", letterSpacing: "0.16em" };
  const disp = { fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)", fontWeight: 600 };
  const box = (x, y, w, h, key, code, name, sub, href, planned) => {
    const cur = here === key;
    const stroke = cur ? "var(--accent, #d9905f)" : "var(--line-strong, rgba(156,235,255,.25))";
    const inner = /* @__PURE__ */ React.createElement("g", null, /* @__PURE__ */ React.createElement(
      "rect",
      {
        x,
        y,
        width: w,
        height: h,
        rx: "6",
        fill: "var(--surface-card, #0e2a33)",
        stroke,
        strokeWidth: cur ? 2 : 1.2,
        strokeDasharray: planned ? "6 5" : void 0
      }
    ), /* @__PURE__ */ React.createElement("text", { x: x + 22, y: y + 32, style: { ...mono, fontSize: 12, fill: "var(--text-eyebrow, #9cebff)" } }, code, cur ? " \xB7 HERE" : ""), /* @__PURE__ */ React.createElement("text", { x: x + 22, y: y + 64, style: { ...disp, fontSize: 24, fill: "var(--text-primary, #dff7ff)" } }, name), /* @__PURE__ */ React.createElement("text", { x: x + 22, y: y + 90, style: { fontSize: 14, fill: "var(--text-quaternary, #9cebff)" } }, sub));
    return href ? /* @__PURE__ */ React.createElement("a", { href }, inner) : inner;
  };
  const label = (x, y, text, anchor = "middle") => /* @__PURE__ */ React.createElement("text", { x, y, textAnchor: anchor, style: { ...mono, fontSize: 11, fill: "var(--text-mono-muted, #7495a0)" } }, text);
  return /* @__PURE__ */ React.createElement(
    "svg",
    {
      viewBox: "0 0 1000 300",
      preserveAspectRatio: "xMidYMid meet",
      role: "img",
      "aria-label": "Designer sends sections and poses to E4 as files; E4 returns a report Designer can verify; Investigator, planned, takes versioned designs and studies from both",
      style: { display: "block", width: "100%", height, ...style },
      ...rest
    },
    /* @__PURE__ */ React.createElement("defs", null, /* @__PURE__ */ React.createElement("marker", { id: "fm-arr", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "8", markerHeight: "8", orient: "auto-start-reverse" }, /* @__PURE__ */ React.createElement("path", { d: "M0,0 L10,5 L0,10 Z", fill: "var(--text-eyebrow, #9cebff)" })), /* @__PURE__ */ React.createElement("marker", { id: "fm-arr-dim", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "8", markerHeight: "8", orient: "auto-start-reverse" }, /* @__PURE__ */ React.createElement("path", { d: "M0,0 L10,5 L0,10 Z", fill: "var(--text-mono-muted, #7495a0)" }))),
    box(20, 20, 300, 112, "designer", "EPD", "Designer", "Builds and validates geometry", designerHref),
    box(680, 20, 300, 112, "e4", "E4", "E4", "Runs the engineering studies", e4Href),
    box(350, 182, 300, 108, "investigator", "PLANNED", "Investigator", "Compares versioned designs", investigatorHref, true),
    /* @__PURE__ */ React.createElement("path", { d: "M330,58 L670,58", stroke: "var(--text-eyebrow, #9cebff)", strokeWidth: "1.6", fill: "none", markerEnd: "url(#fm-arr)" }),
    label(500, 46, "SECTIONS \xB7 POSES \xB7 JSON"),
    /* @__PURE__ */ React.createElement("path", { d: "M670,96 L330,96", stroke: "var(--text-eyebrow, #9cebff)", strokeWidth: "1.6", fill: "none", markerEnd: "url(#fm-arr)" }),
    label(500, 118, "REPORT \xB7 VERIFIED AGAINST SOURCE"),
    /* @__PURE__ */ React.createElement("path", { d: "M170,140 C170,236 250,236 340,236", stroke: "var(--text-mono-muted, #7495a0)", strokeWidth: "1.3", strokeDasharray: "5 5", fill: "none", markerEnd: "url(#fm-arr-dim)" }),
    label(150, 200, "VERSIONED DESIGNS", "end"),
    /* @__PURE__ */ React.createElement("path", { d: "M830,140 C830,236 750,236 660,236", stroke: "var(--text-mono-muted, #7495a0)", strokeWidth: "1.3", strokeDasharray: "5 5", fill: "none", markerEnd: "url(#fm-arr-dim)" }),
    label(850, 200, "STUDY RESULTS", "start")
  );
}
  ns.FamilyMap = FamilyMap;
const HB_VS = "attribute vec2 p;varying vec2 uv;void main(){uv=vec2((p.x+1.)*.5,1.-(p.y+1.)*.5);gl_Position=vec4(p,0.,1.);}";
const HB_FS = `#extension GL_OES_standard_derivatives : enable
precision highp float;
varying vec2 uv;
uniform sampler2D uSec, uAsm, uHull, uMF, uMA;
uniform float uS, uLine, uOverlay;
float dec(vec4 m){ float v = floor(m.r*255.+.5)*256. + floor(m.g*255.+.5); return v > 65000.5 ? 99. : v/65000.*12.; }
void main(){
  float tF = dec(texture2D(uMF, uv)), tA = dec(texture2D(uMA, uv));
  vec4 c;
  float tl;
  if (uOverlay > .5) {
    c = vec4(0.);
    tl = tF <= 5.001 ? tF : (tA <= 5.001 ? tA : 99.);
  } else {
    c = texture2D(uSec, uv);
    if (tA <= uS && tF > uS) c = texture2D(uAsm, uv);
    if (tF <= uS) c = texture2D(uHull, uv);
    tl = tF;
  }
  if (tl < 50. && uLine > 0.) {
    float w = fwidth(tl);
    if (w < .08) {
      float d = abs(tl - uS) / max(w, 1e-4);
      float a = (1. - smoothstep(.55, 1.7, d)) * uLine;
      float trail = uOverlay > .5 ? (1. - smoothstep(0., .45, uS - tl)) * step(tl, uS) * .10 * uLine : 0.;
      c = mix(c, vec4(.36, .86, 1., 1.), clamp(a * .92 + trail, 0., 1.));
    }
  }
  gl_FragColor = vec4(c.rgb * c.a, c.a);
}`;
function hbReducedMotion() {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {
    return false;
  }
}
function hbLoad(src) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.decoding = "async";
    im.onload = () => res(im);
    im.onerror = rej;
    im.src = src;
  });
}
function hbGL(canvas, imgs, overlay) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl || !gl.getExtension("OES_standard_derivatives")) return null;
  const sh = (t, s) => {
    const o = gl.createShader(t);
    gl.shaderSource(o, s);
    gl.compileShader(o);
    return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null;
  };
  const vs = sh(gl.VERTEX_SHADER, HB_VS), fs = sh(gl.FRAGMENT_SHADER, HB_FS);
  if (!vs || !fs) return null;
  const pr = gl.createProgram();
  gl.attachShader(pr, vs);
  gl.attachShader(pr, fs);
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  const names = ["uSec", "uAsm", "uHull", "uMF", "uMA"];
  names.forEach((n, i) => {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, t);
    const nearest = n === "uMF" || n === "uMA";
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, nearest ? gl.NEAREST : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, nearest ? gl.NEAREST : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgs[n] || imgs.uMF);
    gl.uniform1i(gl.getUniformLocation(pr, n), i);
  });
  const uS = gl.getUniformLocation(pr, "uS"), uLine = gl.getUniformLocation(pr, "uLine");
  gl.uniform1f(gl.getUniformLocation(pr, "uOverlay"), overlay ? 1 : 0);
  return {
    draw(s, line) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uS, s);
      gl.uniform1f(uLine, line);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    lost() {
      return gl.isContextLost();
    }
  };
}
function hbSet(canvas, base) {
  const big = (canvas.clientWidth || 0) * Math.min(window.devicePixelRatio || 1, 2) > 1700;
  return big ? "2400" : "1600";
}
const HB_EASE = (x) => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
function hbState(p) {
  if (p < 0.1) return { s: 0, stage: 0 };
  if (p < 0.4) return { s: 5 * HB_EASE((p - 0.1) / 0.3), stage: 1 };
  if (p < 0.5) return { s: 5, stage: 1 };
  if (p < 0.78) return { s: 5 + 7 * HB_EASE((p - 0.5) / 0.28), stage: 2 };
  return { s: 12, stage: 3 };
}
const HB_MONO = "var(--font-mono, ui-monospace, monospace)";
function HullBuild({ mode = "sequence", base = "", alt = "", stages = [], note = "" }) {
  const R = React;
  const wrap = R.useRef(null), canvas = R.useRef(null), img = R.useRef(null);
  const [motion, setMotion] = R.useState(true);
  const [stage, setStage] = R.useState(0);
  const [glOn, setGlOn] = R.useState(false);
  R.useEffect(() => {
    if (hbReducedMotion()) setMotion(false);
  }, []);
  R.useEffect(() => {
    if (mode !== "hero" || !motion) return;
    const c = canvas.current;
    if (!c) return;
    if (window.matchMedia && window.matchMedia("(max-width: 700px)").matches) return;
    let dead = false, raf = 0;
    const set = hbSet(c, base);
    Promise.all([hbLoad(`${base}map-front-${set}.webp`), hbLoad(`${base}map-aft-${set}.webp`)]).then(([mf, ma]) => {
      if (dead) return;
      const v = hbGL(c, { uMF: mf, uMA: ma }, true);
      if (!v) return;
      const t0 = performance.now() + 250, dur = 2100;
      const tick = (now) => {
        if (dead) return;
        const k = Math.min(1, Math.max(0, (now - t0) / dur));
        const s = 5.15 * HB_EASE(k);
        const line = k <= 0 ? 0 : k < 0.85 ? 1 : 1 - (k - 0.85) / 0.15;
        v.draw(s, line);
        if (k < 1) raf = requestAnimationFrame(tick);
        else v.draw(0, 0);
      };
      raf = requestAnimationFrame(tick);
    }).catch(() => {
    });
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
    };
  }, [mode, motion, base]);
  R.useEffect(() => {
    if (mode !== "sequence" || !motion) return;
    const w = wrap.current, c = canvas.current;
    if (!w || !c) return;
    let dead = false, view = null, raf = 0, last = -1, lastStage = -1, started = false;
    const progress = () => {
      const r = w.getBoundingClientRect(), vh = window.innerHeight;
      return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
    };
    const frame = () => {
      raf = 0;
      if (dead) return;
      const { s, stage: st2 } = hbState(progress());
      if (st2 !== lastStage) {
        lastStage = st2;
        setStage(st2);
      }
      if (view && Math.abs(s - last) > 1e-4) {
        const line = s <= 1e-3 || s >= 11.999 ? 0 : Math.min(1, s / 0.25, (12 - s) / 0.25);
        view.draw(s, line);
        last = s;
      }
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (started) return;
      started = true;
      const set = hbSet(c, base);
      Promise.all(["sections", "assembly", "hull", "map-front", "map-aft"].map((n) => hbLoad(`${base}${n}-${set}.webp`))).then(([sec, asm, hull, mf, ma]) => {
        if (dead) return;
        view = hbGL(c, { uSec: sec, uAsm: asm, uHull: hull, uMF: mf, uMA: ma }, false);
        if (!view) {
          if (!window.__dcPrerender) setMotion(false);
          return;
        }
        last = -1;
        frame();
        setGlOn(true);
      }).catch(() => {
        if (!window.__dcPrerender) setMotion(false);
      });
    };
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) start();
    }, { rootMargin: "150% 0px" });
    io.observe(w);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", () => {
      last = -1;
      kick();
    }, { passive: true });
    kick();
    return () => {
      dead = true;
      io.disconnect();
      window.removeEventListener("scroll", kick);
      cancelAnimationFrame(raf);
    };
  }, [mode, motion, base]);
  const figNote = note ? /* @__PURE__ */ React.createElement("div", { style: { fontFamily: HB_MONO, fontSize: 11, letterSpacing: ".14em", color: "var(--text-mono-muted)", marginTop: 14, lineHeight: 1.7 } }, note) : null;
  if (mode === "hero") {
    return /* @__PURE__ */ React.createElement("figure", { style: { margin: 0, position: "relative" } }, /* @__PURE__ */ React.createElement("picture", null, /* @__PURE__ */ React.createElement("source", { media: "(max-width: 700px)", srcSet: `${base}portrait-1200.webp`, width: "1200", height: "1573" }), /* @__PURE__ */ React.createElement(
      "img",
      {
        ref: img,
        src: `${base}assembly-2400.webp`,
        srcSet: `${base}assembly-1600.webp 1600w, ${base}assembly-2400.webp 2400w`,
        sizes: "(max-width: 1500px) 100vw, 1500px",
        width: "2400",
        height: "1350",
        alt,
        fetchpriority: "high",
        decoding: "async",
        style: { display: "block", width: "100%", height: "auto" }
      }
    )), /* @__PURE__ */ React.createElement("canvas", { ref: canvas, "aria-hidden": "true", style: { position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" } }), figNote);
  }
  const st = stages.length ? stages : [{ title: "", body: "" }];
  const stillCaps = [["01", "sections"], ["02", "assembly"], ["03", "hull"], ["04", "detail"]];
  if (!motion) {
    return /* @__PURE__ */ React.createElement("figure", { style: { margin: "0 auto", padding: "0 8vw", maxWidth: 1180, boxSizing: "content-box" }, "aria-label": alt }, /* @__PURE__ */ React.createElement(
      "img",
      {
        src: `${base}hull-2400.webp`,
        srcSet: `${base}hull-1600.webp 1600w, ${base}hull-2400.webp 2400w`,
        sizes: "(max-width: 1500px) 100vw, 1500px",
        width: "2400",
        height: "1350",
        alt,
        loading: "lazy",
        decoding: "async",
        style: { display: "block", width: "100%", height: "auto" }
      }
    ), /* @__PURE__ */ React.createElement("div", { className: "hb-steps", style: { display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 22, marginTop: 28 } }, st.map((x, i) => /* @__PURE__ */ React.createElement("div", { key: i, style: { borderTop: "1px solid var(--line-strong)", paddingTop: 16, minWidth: 0 } }, i < 4 ? /* @__PURE__ */ React.createElement(
      "img",
      {
        src: `${base}${stillCaps[i][1]}-1600.webp`,
        width: "1600",
        height: i === 3 ? 1200 : 900,
        alt: "",
        loading: "lazy",
        decoding: "async",
        style: { display: "block", width: "100%", height: "auto", aspectRatio: "16 / 9", objectFit: "contain", marginBottom: 12 }
      }
    ) : null, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: HB_MONO, fontSize: 11, letterSpacing: ".16em", color: "var(--accent)" } }, `0${i + 1}`), /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 19, lineHeight: 1.25, margin: "8px 0 6px" } }, x.title), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14.5, lineHeight: 1.6, color: "var(--text-quaternary)" } }, x.body)))), figNote);
  }
  return /* @__PURE__ */ React.createElement("div", { ref: wrap, className: "hb-seq", style: { position: "relative", height: "300vh" } }, /* @__PURE__ */ React.createElement("div", { style: { position: "sticky", top: 0, height: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", gap: "clamp(14px, 3vh, 30px)", padding: "0 8vw", boxSizing: "border-box" } }, /* @__PURE__ */ React.createElement(
    "div",
    {
      className: "hb-frame",
      role: "img",
      "aria-label": alt,
      style: { position: "relative", width: "100%", maxWidth: "min(1400px, calc((100vh - 230px) * 16 / 9))", aspectRatio: "16 / 9", margin: "0 auto" }
    },
    /* @__PURE__ */ React.createElement(
      "img",
      {
        src: `${base}sections-1600.webp`,
        width: "1600",
        height: "900",
        alt: "",
        decoding: "async",
        loading: "lazy",
        style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: glOn ? 0 : 1 }
      }
    ),
    /* @__PURE__ */ React.createElement("canvas", { ref: canvas, "aria-hidden": "true", style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: glOn ? 1 : 0 } })
  ), /* @__PURE__ */ React.createElement("ol", { className: "hb-stages", style: { listStyle: "none", margin: "0 auto", padding: 0, width: "100%", maxWidth: 1180, display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 22 } }, st.map((x, i) => /* @__PURE__ */ React.createElement(
    "li",
    {
      key: i,
      "aria-current": i === stage ? "step" : void 0,
      "data-on": i === stage ? "1" : "0",
      style: {
        borderTop: `1px solid ${i === stage ? "var(--accent)" : "var(--line-strong)"}`,
        paddingTop: 14,
        minWidth: 0,
        opacity: i === stage ? 1 : 0.38,
        transition: "opacity .35s ease, border-color .35s ease"
      }
    },
    /* @__PURE__ */ React.createElement("div", { style: { fontFamily: HB_MONO, fontSize: 11, letterSpacing: ".16em", color: i === stage ? "var(--accent)" : "var(--text-mono-muted)" } }, `0${i + 1}`),
    /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 18, lineHeight: 1.25, margin: "6px 0 4px" } }, x.title),
    /* @__PURE__ */ React.createElement("div", { className: "hb-body", style: { fontSize: 14, lineHeight: 1.55, color: "var(--text-quaternary)" } }, x.body)
  ))), note ? /* @__PURE__ */ React.createElement("div", { style: { fontFamily: HB_MONO, fontSize: 10.5, letterSpacing: ".14em", color: "var(--text-mono-muted)", textAlign: "center" } }, note) : null));
}
  ns.HullBuild = HullBuild;
const SH_MONO = "var(--font-mono, ui-monospace, monospace)";
const SH_FRAME = {
  display: "block",
  width: "100%",
  padding: 0,
  margin: 0,
  border: "1px solid rgba(214,232,246,.14)",
  borderRadius: 10,
  background: "#eef2f5",
  overflow: "hidden",
  cursor: "zoom-in",
  font: "inherit",
  color: "inherit",
  boxShadow: "0 28px 70px -34px rgba(0,0,0,.75)"
};
const SH_GLOW = "0 0 0 1px rgba(91,224,255,.10), 0 40px 140px -40px rgba(91,224,255,.30), 0 28px 70px -34px rgba(0,0,0,.75)";
function shNum(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}
function shParse(v) {
  if (typeof v !== "string") return v;
  try {
    return JSON.parse(v);
  } catch (e) {
    return null;
  }
}
let shBox = null;
function shLightbox() {
  if (shBox) return shBox;
  const d = document, el = d.createElement("div");
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-modal", "true");
  el.setAttribute("aria-label", "Enlarged screenshot");
  el.style.cssText = "position:fixed;inset:0;z-index:2147483000;display:none;flex-direction:column;background:rgba(5,7,10,.94);color:#e7eaf0;font-family:var(--font-body,system-ui,sans-serif);";
  el.innerHTML = '<div style="display:flex;align-items:center;gap:14px;padding:14px 18px;border-bottom:1px solid rgba(255,255,255,.08);"><div data-r="count" style="font-family:' + SH_MONO + ';font-size:12px;letter-spacing:.14em;color:#8ea1b3;min-width:64px;"></div><div data-r="title" style="flex:1;min-width:0;font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></div><button data-r="zoom" type="button" style="all:unset;cursor:pointer;font-family:' + SH_MONO + ';font-size:12px;letter-spacing:.12em;padding:8px 12px;border:1px solid rgba(255,255,255,.18);border-radius:999px;">ACTUAL PIXELS</button><button data-r="prev" type="button" aria-label="Previous screenshot" style="all:unset;cursor:pointer;width:38px;height:38px;display:grid;place-items:center;border:1px solid rgba(255,255,255,.18);border-radius:999px;">\u2190</button><button data-r="next" type="button" aria-label="Next screenshot" style="all:unset;cursor:pointer;width:38px;height:38px;display:grid;place-items:center;border:1px solid rgba(255,255,255,.18);border-radius:999px;">\u2192</button><button data-r="close" type="button" aria-label="Close" style="all:unset;cursor:pointer;width:38px;height:38px;display:grid;place-items:center;border:1px solid rgba(255,255,255,.18);border-radius:999px;">\u2715</button></div><div data-r="stage" style="flex:1;min-height:0;overflow:auto;display:grid;place-items:center;padding:18px;touch-action:pan-x pan-y pinch-zoom;"><img data-r="img" alt="" style="display:block;max-width:100%;max-height:100%;width:auto;height:auto;border-radius:6px;background:#eef2f5;"></div><div data-r="cap" style="padding:12px 18px 18px;font-size:14px;line-height:1.55;color:#a9b4c0;max-width:980px;"></div>';
  d.body.appendChild(el);
  const q = (r) => el.querySelector('[data-r="' + r + '"]');
  const st = { list: [], i: 0, last: null, actual: false };
  const show = () => {
    const b = st.list[st.i];
    if (!b) return;
    const img = q("img");
    img.src = b.dataset.shotFull;
    img.alt = b.dataset.shotAlt || "";
    img.width = shNum(b.dataset.shotW);
    img.height = shNum(b.dataset.shotH);
    q("title").textContent = b.dataset.shotTitle || "";
    q("cap").textContent = b.dataset.shotCaption || "";
    q("count").textContent = st.list.length > 1 ? st.i + 1 + " / " + st.list.length : "";
    q("prev").style.visibility = q("next").style.visibility = st.list.length > 1 ? "visible" : "hidden";
    setActual(false);
  };
  const setActual = (on) => {
    st.actual = on;
    const img = q("img");
    img.style.maxWidth = on ? "none" : "100%";
    img.style.maxHeight = on ? "none" : "100%";
    q("stage").style.placeItems = on ? "start" : "center";
    q("zoom").textContent = on ? "FIT TO SCREEN" : "ACTUAL PIXELS";
  };
  const close = () => {
    el.style.display = "none";
    d.documentElement.style.overflow = st.overflow || "";
    d.removeEventListener("keydown", key, true);
    if (st.last && st.last.focus) st.last.focus();
  };
  const step = (k) => {
    if (st.list.length > 1) {
      st.i = (st.i + k + st.list.length) % st.list.length;
      show();
    }
  };
  const key = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "Tab") {
      const f = [...el.querySelectorAll("button")].filter((b) => b.style.visibility !== "hidden");
      const i = f.indexOf(d.activeElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        f[f.length - 1].focus();
      } else if (!e.shiftKey && i === f.length - 1) {
        e.preventDefault();
        f[0].focus();
      }
    }
  };
  q("close").onclick = close;
  q("prev").onclick = () => step(-1);
  q("next").onclick = () => step(1);
  q("zoom").onclick = () => setActual(!st.actual);
  q("stage").onclick = (e) => {
    if (e.target === q("stage")) close();
  };
  shBox = {
    open(btn) {
      st.list = [...d.querySelectorAll("[data-shot-full]")].filter((b) => b.checkVisibility ? b.checkVisibility({ visibilityProperty: true }) : b.offsetParent !== null);
      st.i = Math.max(0, st.list.indexOf(btn));
      st.last = btn;
      st.overflow = d.documentElement.style.overflow;
      d.documentElement.style.overflow = "hidden";
      el.style.display = "flex";
      show();
      d.addEventListener("keydown", key, true);
      q("close").focus();
    }
  };
  return shBox;
}
function Shot({
  base = "",
  file,
  src: srcProp,
  w,
  h,
  alt = "",
  title = "",
  caption = "",
  kind = "",
  crop,
  mobile,
  glow = false,
  priority = false,
  sizes = "(max-width: 1240px) 92vw, 1180px",
  bare = false,
  maxH,
  style = {}
}) {
  const src = file || srcProp;
  const W = shNum(w), H = shNum(h);
  const c = shParse(crop), m = shParse(mobile);
  const shown = c && c.src ? { src: c.src, w: shNum(c.w), h: shNum(c.h) } : { src, w: W, h: H };
  const full = `${base}${src}.webp`;
  const set = (s) => [s.w > 800 ? `${base}${s.src}-800.webp 800w` : null, s.w > 1400 ? `${base}${s.src}-1400.webp 1400w` : null, `${base}${s.src}.webp ${s.w}w`].filter(Boolean).join(", ");
  const fit = maxH ? { maxHeight: maxH, objectFit: "contain", background: "#eef2f5" } : {};
  const g = glow === true || glow === "true";
  const p = priority === true || priority === "true";
  return /* @__PURE__ */ React.createElement("figure", { "data-shot": "", style: { margin: 0, minWidth: 0, ...shParse(style) || {} } }, /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      "data-shot-full": full,
      "data-shot-w": W,
      "data-shot-h": H,
      "data-shot-title": title,
      "data-shot-caption": caption,
      "data-shot-alt": alt,
      "aria-label": `Enlarge: ${title || alt}`,
      onClick: (e) => shLightbox().open(e.currentTarget),
      style: { ...SH_FRAME, boxShadow: g ? SH_GLOW : SH_FRAME.boxShadow }
    },
    /* @__PURE__ */ React.createElement("picture", null, m && m.src ? /* @__PURE__ */ React.createElement("source", { media: "(max-width: 700px)", srcSet: `${base}${m.src}.webp`, width: shNum(m.w), height: shNum(m.h) }) : null, /* @__PURE__ */ React.createElement(
      "img",
      {
        src: `${base}${shown.src}${shown.w > 1400 ? "-1400" : ""}.webp`,
        srcSet: set(shown),
        sizes,
        width: shown.w,
        height: shown.h,
        alt,
        loading: p ? "eager" : "lazy",
        decoding: "async",
        fetchpriority: p ? "high" : void 0,
        style: { display: "block", width: "100%", height: "auto", ...fit }
      }
    ))
  ), bare ? null : /* @__PURE__ */ React.createElement("figcaption", { style: { marginTop: 14, display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "6px 12px" } }, kind ? /* @__PURE__ */ React.createElement("span", { style: { fontFamily: SH_MONO, fontSize: 10.5, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--text-mono-muted)" } }, kind) : null, title ? /* @__PURE__ */ React.createElement("span", { style: { fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 15.5, color: "var(--text-primary)" } }, title) : null, caption ? /* @__PURE__ */ React.createElement("span", { style: { fontSize: 14, lineHeight: 1.55, color: "var(--text-quaternary)", flexBasis: "100%" } }, caption) : null));
}
function ShotSwitch({ base = "", items = [], label = "View", note = "", glow = false, priority = false, sizes }) {
  const R = React;
  const list = shParse(items) || [];
  const [on, setOn] = R.useState(0);
  const tabs = R.useRef([]);
  const key = (e, i) => {
    const n = list.length;
    let j = null;
    if (e.key === "ArrowRight") j = (i + 1) % n;
    else if (e.key === "ArrowLeft") j = (i - 1 + n) % n;
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = n - 1;
    if (j !== null) {
      e.preventDefault();
      setOn(j);
      tabs.current[j] && tabs.current[j].focus();
    }
  };
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { role: "tablist", "aria-label": label, style: { display: "inline-flex", gap: 4, padding: 4, marginBottom: 18, border: "1px solid var(--line-strong)", borderRadius: 999, background: "var(--surface-card)" } }, list.map((x, i) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: i,
      ref: (el) => tabs.current[i] = el,
      type: "button",
      role: "tab",
      "aria-selected": i === on,
      tabIndex: i === on ? 0 : -1,
      onClick: () => setOn(i),
      onKeyDown: (e) => key(e, i),
      style: {
        all: "unset",
        cursor: "pointer",
        padding: "9px 16px",
        borderRadius: 999,
        fontSize: 14,
        fontWeight: 600,
        background: i === on ? "var(--accent)" : "transparent",
        color: i === on ? "var(--on-accent, #06222B)" : "var(--text-secondary)"
      }
    },
    x.label
  ))), list.map((x, i) => /* @__PURE__ */ React.createElement("div", { key: i, role: "tabpanel", hidden: i !== on, "aria-label": x.label }, /* @__PURE__ */ React.createElement(Shot, { base, ...x, glow, priority: priority && i === 0, sizes }))), note ? /* @__PURE__ */ React.createElement("p", { style: { margin: "16px 0 0", fontSize: 14, lineHeight: 1.6, color: "var(--text-quaternary)", maxWidth: 820 } }, note) : null);
}
function FeatureExplorer({ base = "", items = [], label = "What E4 covers" }) {
  const R = React;
  const list = shParse(items) || [];
  const [on, setOn] = R.useState(0);
  const tabs = R.useRef([]);
  const key = (e, i) => {
    const n = list.length;
    let j = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") j = (i + 1) % n;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") j = (i - 1 + n) % n;
    if (j !== null) {
      e.preventDefault();
      setOn(j);
      tabs.current[j] && tabs.current[j].focus();
    }
  };
  return /* @__PURE__ */ React.createElement("div", { className: "fx", style: { display: "grid", gridTemplateColumns: "minmax(0, 4fr) minmax(0, 8fr)", gap: 32, alignItems: "start" } }, /* @__PURE__ */ React.createElement("div", { role: "tablist", "aria-orientation": "vertical", "aria-label": label, className: "fx-tabs", style: { display: "flex", flexDirection: "column", borderTop: "1px solid var(--line-strong)" } }, list.map((x, i) => /* @__PURE__ */ React.createElement(
    "button",
    {
      key: i,
      ref: (el) => tabs.current[i] = el,
      type: "button",
      role: "tab",
      "aria-selected": i === on,
      tabIndex: i === on ? 0 : -1,
      onClick: () => setOn(i),
      onKeyDown: (e) => key(e, i),
      style: {
        all: "unset",
        cursor: "pointer",
        display: "block",
        padding: "16px 14px 16px 16px",
        borderBottom: "1px solid var(--line-strong)",
        borderLeft: `2px solid ${i === on ? "var(--accent)" : "transparent"}`,
        background: i === on ? "var(--surface-card)" : "transparent"
      }
    },
    /* @__PURE__ */ React.createElement("span", { style: { display: "block", fontFamily: SH_MONO, fontSize: 11, letterSpacing: ".14em", color: i === on ? "var(--accent)" : "var(--text-mono-muted)" } }, `A${i + 1}`),
    /* @__PURE__ */ React.createElement("span", { style: { display: "block", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 17, marginTop: 4, color: i === on ? "var(--text-primary)" : "var(--text-secondary)" } }, x.title)
  ))), /* @__PURE__ */ React.createElement("div", { style: { minWidth: 0 } }, list.map((x, i) => /* @__PURE__ */ React.createElement("div", { key: i, role: "tabpanel", hidden: i !== on, "aria-label": x.title }, /* @__PURE__ */ React.createElement("p", { style: { margin: x.href ? "0 0 10px" : "0 0 20px", fontSize: 17, lineHeight: 1.6, color: "var(--text-secondary)", maxWidth: 720 } }, x.body), x.href ? /* @__PURE__ */ React.createElement("p", { style: { margin: "0 0 20px" } }, /* @__PURE__ */ React.createElement("a", { href: x.href, style: { color: "var(--accent)", fontWeight: 600, fontSize: 15, textDecoration: "none" } }, (x.linkLabel || "Read more") + " \u2192")) : null, /* @__PURE__ */ React.createElement(Shot, { base, ...x.shot, sizes: "(max-width: 860px) 92vw, 760px", maxH: "620px" })))));
}
  ns.Shot = Shot;
  ns.ShotSwitch = ShotSwitch;
  ns.FeatureExplorer = FeatureExplorer;
})();

})((function () {
  // React is looked up when an element is made, not when the bundle loads: the page
  // may run this file before React has arrived.
  var ROW = /^(inline-)?(flex|grid)$/;
  var isNode = function (k) { return k != null && typeof k === "object"; };
  function space(kids) {
    var out = [], prevNode = false;
    for (var i = 0; i < kids.length; i++) {
      var k = Array.isArray(kids[i]) ? space(kids[i]) : kids[i];
      if (k == null || k === false || k === true || k === "") { out.push(k); continue; }
      var node = isNode(k);
      if (node && prevNode) out.push(" ");
      out.push(k); prevNode = node;
    }
    return out;
  }
  function createElement(type, props) {
    var R = window.React;
    var kids = Array.prototype.slice.call(arguments, 2);
    var d = typeof type === "string" && props && props.style && props.style.display;
    if (d && ROW.test(d) && (kids.length > 1 || Array.isArray(kids[0]))) kids = space(kids);
    return R.createElement.apply(R, [type, props].concat(kids));
  }
  return new Proxy({}, { get: function (_, k) { return k === "createElement" ? createElement : window.React[k]; } });
})());
