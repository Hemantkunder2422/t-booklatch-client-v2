import { createCn } from "cn/config"

/**
 * Class merger for the whole app (shadcn, Magic UI and our own components).
 *
 * The custom type scale (`text-h1`, `text-body`, …, defined in app/globals.css)
 * must be registered as font sizes here. Otherwise `cn` treats `text-h1` as a
 * text *color* and silently drops `text-foreground` when both are present.
 * Keep this list in sync with the `--text-*` tokens in globals.css.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["display", "h1", "h2", "h3", "lead", "body", "label", "caption"] },
      ],
    },
  },
})
