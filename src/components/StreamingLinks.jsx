import { FaExternalLinkAlt } from "react-icons/fa";

import { Text } from "./Typography/Text";

export const StreamingLinks = ({ links }) => {
  return (
    <section className="rounded-md bg-zinc-900 p-4">
      <h2 className="mb-3 text-lg font-semibold text-zinc-200">
        Where to watch
      </h2>
      {links.length > 0 ? (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-1 gap-2">
          {links.map((link) => {
            const note = [link.language, link.notes].filter(Boolean).join(", ");
            return (
              <li key={link.id}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-md bg-zinc-800 p-2 pr-3 text-sm lg:text-base text-zinc-200 hover:bg-zinc-700"
                >
                  <span
                    className="h-8 w-8 flex-shrink-0 rounded bg-zinc-700 p-1.5"
                    style={{ backgroundColor: link.color }}
                  >
                    {link.icon && <img src={link.icon} alt="" />}
                  </span>
                  <span className="flex-grow line-clamp-1">
                    {link.site}
                    {note && (
                      <span className="text-xs text-zinc-400"> ({note})</span>
                    )}
                  </span>
                  <FaExternalLinkAlt className="text-xs text-zinc-500 flex-shrink-0" />
                </a>
              </li>
            );
          })}
        </ul>
      ) : (
        <Text>No official streaming links found.</Text>
      )}
    </section>
  );
};
