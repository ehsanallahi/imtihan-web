import katex from "katex";

import { T } from "./t";

const URDU = /[؀-ۿ]/;

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Question text to HTML: `$…$` and `$$…$$` become KaTeX at build time, the rest is escaped. */
function toHtml(text) {
  return text
    .split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g)
    .map((part) => {
      const display = part.startsWith("$$") && part.endsWith("$$") && part.length > 4;
      const inline = !display && part.startsWith("$") && part.endsWith("$") && part.length > 2;
      if (!display && !inline) return escapeHtml(part);
      const raw = display ? part.slice(2, -2) : part.slice(1, -1);
      // Some pack texts lost a backslash escape on the way in: `\text` arrived as a TAB + "ext",
      // `\rightarrow` as a CR + "ight". Inside math those control characters are never real, so restore them.
      // A few also carry a stray `\t` before `\text`, which KaTeX rejects.
      const tex = raw
        .replace(/\t/g, "\\t")
        .replace(/\r/g, "\\r")
        .replace(/\\t(?=\\text)/g, "")
        // Degrees were written as a superscript `\triangledown`; show a degree sign.
        .replace(/\^\s*\\triangledown/g, "^\\circ")
        // and one is missing its closing brace (`\text{ سیکنڈ`).
        .concat("}".repeat(Math.max(0, (raw.match(/(?<!\\)\{/g) || []).length - (raw.match(/(?<!\\)\}/g) || []).length)));
      try {
        return katex.renderToString(tex, { displayMode: display, throwOnError: true, output: "html", strict: false });
      } catch {
        return escapeHtml(part); // show the source rather than break the page
      }
    })
    .join("");
}

function Rich({ text, as: Tag = "span", className }) {
  const urdu = URDU.test(text);
  return (
    <Tag
      lang={urdu ? "ur" : "en"}
      dir={urdu ? "rtl" : "ltr"}
      className={className}
      dangerouslySetInnerHTML={{ __html: toHtml(text) }}
    />
  );
}

/**
 * A pack text ({ en, ur }). Urdu-subject questions carry the same text in both, so it
 * shows once; otherwise it follows the site's language switch like <T>.
 */
export function BiRich({ value, className }) {
  if (!value) return null;
  if (!value.ur || value.en === value.ur) return <Rich text={value.en} className={className} />;
  return <T en={<Rich text={value.en} className={className} />} ur={<Rich text={value.ur} className={className} />} />;
}
