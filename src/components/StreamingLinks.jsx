import { FaExternalLinkAlt, FaThList } from "react-icons/fa";

import { Container } from "./Container";
import { Text } from "./Typography/Text";

export const StreamingLinks = ({ links }) => {
  return (
    <>
      <Container styles="bg-orange-400/70 py-1 px-3 lg:px-5 mb-2">
        <Text styles="text-zinc-800 inline-flex items-center gap-x-3 uppercase">
          <FaThList />
          <span>Where to watch</span>
        </Text>
      </Container>
      {links.length > 0 ? (
        <ul className="max-h-[295px] lg:max-h-[400px] overflow-y-auto">
          {links.map((link) => (
            <li key={link.id} className="odd:bg-zinc-900">
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 px-3 lg:px-5 py-2 text-sm lg:text-base text-zinc-300 hover:bg-zinc-800 hover:text-orange-400"
              >
                <span>
                  {link.site}
                  {link.language && ` (${link.language})`}
                </span>
                <FaExternalLinkAlt className="text-xs flex-shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <Text styles="px-3 lg:px-5">No official streaming links found.</Text>
      )}
    </>
  );
};
