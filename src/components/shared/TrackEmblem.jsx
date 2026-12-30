/**
 * Emblems for "Program Tracks" (Al-Tamayyuz Al-Jami'i) and "From Nest to Summit" (Suqoor Asil).
 * Duotone icons (stroke + translucent fill + bright accent) using currentColor,
 * giving more visual presence than generic line icons. Used only in these two sections;
 * Icon.jsx remains in use across the rest of the site.
 */
import Icon from "./Icon";

const SOFT = { fill: "currentColor", fillOpacity: 0.16 };
const HI = { fill: "var(--emb-hi, currentColor)", stroke: "none" };

export default function TrackEmblem({ name }) {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    className: "icon emblem",
    focusable: "false",
  };

  switch (name) {
    /* Faith & Purification: open Quran on a stand with a crescent above */
    case "quran":
      return (
        <svg {...common}>
          <path d="M24 18C19 15 12 15 7 17v18c5-2 12-2 17 1z" {...SOFT} />
          <path d="M24 18c5-3 12-3 17-1v18c-5-2-12-2-17 1z" {...SOFT} />
          <path d="M24 18v18" />
          <path d="M11 22c3-.6 6-.3 9 1M11 27c3-.6 6-.3 9 1M28 23c3-1.3 6-1.6 9-1M28 28c3-1.3 6-1.6 9-1" strokeWidth="1.2" opacity=".7" />
          <path d="M10 41l14-4 14 4" />
          <path d="M28 5.2A6 6 0 1 0 28 14.8 4.9 4.9 0 0 1 28 5.2z" {...HI} />
          <path d="M33.5 6.5l.7 1.6 1.7.2-1.3 1.1.4 1.7-1.5-.9-1.5.9.4-1.7-1.3-1.1 1.7-.2z" {...HI} />
        </svg>
      );

    /* Intellectual & Cultural: glowing idea above stacked volumes */
    case "library":
      return (
        <svg {...common}>
          <path d="M16.5 27.5c-3.5-2.2-5.5-5.2-5.5-9C11 12 16.8 7.5 24 7.5S37 12 37 18.5c0 3.8-2 6.8-5.5 9z" {...SOFT} />
          <path d="M18.5 27.5h11M19.5 31h9" />
          <path d="M24 2v2.2M8 10l1.7 1.5M40 10l-1.7 1.5M3.5 19.5h2.5M42 19.5h2.5" strokeWidth="1.5" opacity=".85" />
          <path d="M7 35.5h34v4.5H7z" {...SOFT} />
          <path d="M10 40.5h28v4H10z" {...SOFT} />
          <path d="M12 35.5v4.5M36 40.5v4" strokeWidth="1.2" opacity=".7" />
          <path d="M24 11.5l1.6 3.6 3.6 1.6-3.6 1.6L24 22l-1.6-3.700-3.6-1.6 3.6-1.6z" {...HI} />
        </svg>
      );

    /* Skills & Leadership: flag planted on a peak */
    case "flag":
      return (
        <svg {...common}>
          <path d="M3 41L18 19l8 10 5-7 14 19z" {...SOFT} />
          <path d="M18 19V5" />
          <path d="M18 5.5h12l-3.5 3.8L30 13H18z" {...HI} />
          <path d="M3 41h42" />
        </svg>
      );

    /* Social & Initiatives: group centered around a leader */
    case "people":
      return (
        <svg {...common}>
          <circle cx="24" cy="14.5" r="5.2" {...SOFT} />
          <path d="M14 38v-5.5a10 8.5 0 0 1 20 0V38z" {...SOFT} />
          <circle cx="10" cy="21.5" r="3.6" />
          <path d="M3.5 36v-3a6.5 6 0 0 1 8-5.7" />
          <circle cx="38" cy="21.5" r="3.6" />
          <path d="M44.5 36v-3a6.5 6 0 0 0-8-5.7" />
          <path d="M5 41.5h38" />
          <circle cx="24" cy="14.5" r="1.4" {...HI} />
        </svg>
      );

    /* Academic: graduation cap with tassel and laurel arc */
    case "cap":
      return (
        <svg {...common}>
          <path d="M24 8L45 18 24 28 3 18z" {...SOFT} />
          <path d="M13 23.5V32c0 4.5 22 4.5 22 0v-8.5" />
          <path d="M41 20.5V32" />
          <circle cx="41" cy="34.5" r="2.2" {...HI} />
          <path d="M9 41c4 2.2 8 2.8 12 2.4M39 41c-4 2.2-8 2.8-12 2.4" strokeWidth="1.3" opacity=".7" />
        </svg>
      );

    /* Activities & Recreation: boxing glove with motion lines */
    case "ball":
      return (
        <svg {...common}>
          <path d="M14 22c0-8 5-14 13-14 7.5 0 12 5 12 12v7c0 3.5-2.5 6-6 6H21c-4.5 0-7-3.5-7-8z" {...SOFT} />
          <path d="M18 25c-3.5-3-9-1.5-8.500 3 .5 3.5 4.5 4.5 8 3.5" {...SOFT} />
          <path d="M18 34h18v8c0 1.1-.9 2-2 2H20c-1.1 0-2-.9-2-2z" {...SOFT} />
          <path d="M18 38h18" strokeWidth="1.3" opacity=".7" />
          <path d="M21 15c2-2.5 5-3.5 8.500-3.200" strokeWidth="1.6" opacity=".85" />
          <path d="M27 24v6M33 24v6" strokeWidth="1.2" opacity=".55" />
          <path d="M42 9l3.5-3.5M44 17h3.5M37 3.5V1" strokeWidth="1.6" opacity=".85" />
          <path d="M6 10l.9 2.3 2.3.9-2.3.9L6 16.4l-.9-2.3-2.3-.9 2.3-.9z" {...HI} />
          <circle cx="26" cy="38" r="1.6" {...HI} />
        </svg>
      );

    /* Nest: woven nest with two eggs, one hatching */
    case "nest":
      return (
        <svg {...common}>
          <ellipse cx="18.5" cy="23" rx="4.8" ry="6.4" {...SOFT} />
          <ellipse cx="29.5" cy="22" rx="4.8" ry="6.4" {...SOFT} />
          <path d="M26 19.5l1.9 2 1.7-2 1.9 2 1.4-1.4" strokeWidth="1.3" />
          <path d="M4 28c1 12 39 12 40 0z" {...SOFT} />
          <path d="M7.5 32.5c9 4 24 4 33 0M12 37c7 2.4 17 2.4 24 0" strokeWidth="1.3" opacity=".75" />
          <path d="M24 5v5M21.5 7.5h5" strokeWidth="1.5" />
          <circle cx="38" cy="9" r="1.3" {...HI} />
        </svg>
      );

    /* Branch: upward-reaching branch with growing leaves */
    case "branch":
      return (
        <svg {...common}>
          <path d="M4 41c13-1 26-9 40-29" />
          <path d="M13 37C8.5 29.5 12 24 19.5 24c.8 7-1.5 11.5-6.5 13z" {...SOFT} />
          <path d="M25 31c-.5-8 5.5-11.5 13-9.5.5 7.5-4 11.5-13 9.5z" {...SOFT} />
          <path d="M34 19c-2-8 4-13 11-12 .6 7-3.5 11.5-11 12z" {...HI} />
          <path d="M13 37l6.5-12M25 31l11-8" strokeWidth="1.2" opacity=".7" />
        </svg>
      );

    /* Summit: falcon soaring above a mountain peak */
    case "summit":
      return (
        <svg {...common}>
          <path d="M3 43l15-12 7 6 6-6 14 12z" {...SOFT} />
          <path d="M3 43h42" />
          <g transform="translate(0 -1)">
            <path d="M3 13c7-1 14 1.5 18.5 7.500.7-2.6 1.5-3.6 2.5-3.6s1.8 1 2.5 3.6C31 14.5 38 12 45 13c-5 3-8.5 7-10 12.5-3-3-7-4.5-11-4.5S16 22.5 13 25.5C11.5 20 8 16 3 13z" {...HI} />
            <path d="M21.5 21.5L24 33l2.5-11.5z" {...HI} />
          </g>
        </svg>
      );

    /* Spiritual: dome and twin minarets with a crescent */
    case "moon":
      return (
        <svg {...common}>
          <path d="M12 38v-6c0-7 5-12 12-12s12 5 12 12v6z" {...SOFT} />
          <path d="M24 20v-5" />
          <path d="M26.6 5.4A5.2 5.2 0 1 0 26.6 14.6 4.2 4.2 0 0 1 26.6 5.4z" {...HI} />
          <path d="M7 38V23l1.8-3.5L10.6 23v15M37.4 38V23l1.8-3.5L41 23v15" />
          <path d="M20.5 38v-4.5a3.5 3.5 0 0 1 7 0V38" />
          <path d="M4 41.5h40" />
          <path d="M8.8 14v3M39.2 14v3" strokeWidth="1.5" opacity=".85" />
        </svg>
      );

    /* Psychological & Personal Growth: heart cradled by hands with sprouting leaves */
    case "heart":
      return (
        <svg {...common}>
          <path d="M24 34C11 26 9 16.5 14.5 12c4-3 7.5-.5 9.5 3.5 2-4 5.5-6.5 9.5-3.5C39 16.5 37 26 24 34z" {...SOFT} />
          <path d="M24 15.5V9.5" />
          <path d="M24 11.5c-3.5-.3-5.5-2.3-5.5-5 3.200.1 5.5 1.8 5.5 5z" {...HI} />
          <path d="M24 9.5c.5-2.7 2.5-4.3 5.5-4.2-.1 2.8-2.2 4.3-5.5 4.2z" {...HI} />
          <path d="M3.5 31c2.5 7 8.5 11.5 15.5 11.5M44.5 31c-2.5 7-8.5 11.5-15.5 11.5" />
          <path d="M19 42.5h10" />
        </svg>
      );

    /* Mental: symmetrical brain with a bright spark of thought */
    case "mind":
      return (
        <svg {...common}>
          <g {...SOFT}>
            <path d="M24 10.5c-3-3.5-9.5-2.5-11.5 2-4 0-7 4-5 8.5-3 3-2 8.5 2.5 10.500.3 4.5 4.5 6.5 8 5 1.5 2 4 2.5 6 1.5z" />
            <path d="M24 10.5c3-3.5 9.5-2.5 11.5 2 4 0 7 4 5 8.5 3 3 2 8.5-2.5 10.5-.3 4.5-4.5 6.5-8 5-1.5 2-4 2.5-6 1.5z" />
          </g>
          <path d="M24 10.5v27M24 19c-3-.5-5.5-2.5-6-5.5M24 27c-3.500.5-6.5-1-8-4M24 19c3-.5 5.5-2.5 6-5.5M24 27c3.500.5 6.5-1 8-4" strokeWidth="1.3" opacity=".75" />
          <path d="M24 2.5l1.2 3 3 1.2-3 1.2L24 11l-1.2-3.1-3-1.2 3-1.2z" {...HI} />
          <path d="M24 37.5V42M19 43h10" />
        </svg>
      );

    /* Sports: sprinting runner with speed lines and a spark */
    case "sport":
      return (
        <svg {...common}>
          <circle cx="31" cy="9" r="3.8" {...HI} />
          <path d="M29 14.5L24 25.5" strokeWidth="2.2" />
          <path d="M28.5 17l-7.5 2.5-4 5.5M28.5 17l6.5 3.5 4.5-2" strokeWidth="2" />
          <path d="M24 25.5l7 5-1 9.5M24 25.5l-8 3-5.5 8.5" strokeWidth="2.2" />
          <path d="M3 13h9M1.5 20H9M4.5 27h6" strokeWidth="1.5" opacity=".8" />
          <path d="M8 42.5h34" />
          <path d="M40 5l.8 2 2 .8-2 .8L40 10.6l-.8-2-2-.8 2-.8z" {...HI} />
        </svg>
      );

    /* ——— "Al-Qudwah" emblems: more stately (dome, scales, Quran stand, scroll, lamp, 8-point star) ——— */

    /* Creed & Faith: dome with crescent and twin minarets */
    case "dome":
      return (
        <svg {...common}>
          <path d="M10 28c0-9.500 6-15 14-15s14 5.500 14 15z" {...SOFT} />
          <path d="M8 28h32v12H8z" {...SOFT} />
          <path d="M24 13V9" />
          <path d="M27.400 2.600A4.200 4.200 0 1 0 27.400 9.400 3.500 3.500 0 0 1 27.400 2.600z" {...HI} />
          <path d="M20 40v-5.500a4 4 0 0 1 8 0V40" />
          <path d="M4 40V23M44 40V23" />
          <path d="M2.500 23h3M42.500 23h3" strokeWidth="1.4" />
          <circle cx="4" cy="20.500" r="1.500" {...HI} />
          <circle cx="44" cy="20.500" r="1.500" {...HI} />
          <path d="M12 33h5M31 33h5" strokeWidth="1.2" opacity=".6" />
          <path d="M2 40h44" />
        </svg>
      );

    /* Jurisprudence & Foundations: scales of justice */
    case "scales":
      return (
        <svg {...common}>
          <path d="M24 9v31" />
          <path d="M15 41c2-2 5-3 9-3s7 1 9 3z" {...SOFT} />
          <path d="M8 13.500c5-2 11-2.500 16-1 5-1.500 11-1 16 1" />
          <circle cx="24" cy="8" r="2.600" {...HI} />
          <path d="M8 13.500L2.500 28M8 13.500L13.500 28M40 13.500L34.500 28M40 13.500L45.500 28" strokeWidth="1.3" opacity=".85" />
          <path d="M2 28h12c0 3.500-2.700 6.200-6 6.200S2 31.500 2 28z" {...SOFT} />
          <path d="M34 28h12c0 3.500-2.700 6.200-6 6.200S34 31.500 34 28z" {...SOFT} />
        </svg>
      );

    /* Quranic: open Quran on a wooden stand radiating light */
    case "rehal":
      return (
        <svg {...common}>
          <path d="M24 24c-4-2.500-9-2.800-13-1.500v13c4-1.300 9-1 13 1.500z" {...SOFT} />
          <path d="M24 24c4-2.500 9-2.800 13-1.500v13c-4-1.300-9-1-13 1.500z" {...SOFT} />
          <path d="M24 24v13.500" />
          <path d="M14 28c2-.5 4.500-.4 7 .5M14 32c2-.5 4.500-.4 7 .5M27 28.500c2.500-.9 5-1 7-.5M27 32.500c2.500-.9 5-1 7-.5" strokeWidth="1.1" opacity=".65" />
          <path d="M17 39l14 6.500M31 39l-14 6.500" />
          <path d="M24 8.500l1.500 3.200 3.200 1.500-3.200 1.500L24 18l-1.500-3.300-3.200-1.500 3.200-1.500z" {...HI} />
          <path d="M24 2.500v2.200M12.500 7l1.700 1.600M35.500 7l-1.700 1.600M7 15h2.300M38.700 15H41" strokeWidth="1.5" opacity=".85" />
        </svg>
      );

    /* Hadith & Biography: rolled manuscript with wax seal */
    case "scroll":
      return (
        <svg {...common}>
          <path d="M13 13h22v24H13z" {...SOFT} />
          <path d="M10 7h28a3 3 0 0 1 0 6H10a3 3 0 0 1 0-6z" {...SOFT} />
          <path d="M10 37h28a3 3 0 0 1 0 6H10a3 3 0 0 1 0-6z" {...SOFT} />
          <path d="M18 19h12M18 24h12M18 29h6" strokeWidth="1.3" opacity=".8" />
          <circle cx="31.500" cy="30" r="3" {...HI} />
          <path d="M30 32.500l-1 4 2.500-1.200 2.500 1.200-1-4" strokeWidth="1.2" />
          <path d="M42 9.500l3-2.500M44.500 14.500h2.500M5.500 9.500L3 7" strokeWidth="1.5" opacity=".7" />
        </svg>
      );

    /* Methodology & Research: hanging lamp with the flame of knowledge */
    case "lamp":
      return (
        <svg {...common}>
          <path d="M24 2v6" />
          <path d="M17 12.500c0-2.500 3-4.500 7-4.500s7 2 7 4.500z" {...SOFT} />
          <path d="M16.500 12.500h15l3.500 13c0 6.500-5 10.500-11 10.500S13 32 13 25.500z" {...SOFT} />
          <path d="M24 16.500c3.500 4 4.500 7 0 11.500-4.500-4.500-3.500-7.500 0-11.500z" {...HI} />
          <path d="M18 36.500V40h12v-3.500M20.500 43.500h7" />
          <path d="M4 18l4 1.500M44 18l-4 1.500M3 27h4.500M44.500 27H41" strokeWidth="1.5" opacity=".75" />
        </svg>
      );

    /* Practice & Role Model: stately eight-pointed star */
    case "star8":
      return (
        <svg {...common}>
          <rect x="11" y="11" width="26" height="26" {...SOFT} />
          <rect x="11" y="11" width="26" height="26" transform="rotate(45 24 24)" {...SOFT} />
          <circle cx="24" cy="24" r="8.500" strokeWidth="1.2" opacity=".8" />
          <circle cx="24" cy="24" r="3.300" {...HI} />
          <path d="M24 1.500v3M24 43.500v3M1.500 24h3M43.500 24h3" strokeWidth="1.5" opacity=".75" />
        </svg>
      );

    /* Any other name (e.g. Suqoor Asil tracks) falls back to its standard icon */
    default:
      return <Icon name={name} />;
  }
}
