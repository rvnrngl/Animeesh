import { Text } from "./Typography/Text";

const EMBED_URL = {
  youtube: "https://www.youtube-nocookie.com/embed/",
  dailymotion: "https://www.dailymotion.com/embed/video/",
};

export const Trailer = ({ trailer, title }) => {
  const embedUrl = EMBED_URL[trailer?.site];

  if (!embedUrl) {
    return (
      <div className="aspect-video bg-zinc-900 flex items-center justify-center">
        <Text>No trailer available.</Text>
      </div>
    );
  }

  return (
    <iframe
      src={embedUrl + encodeURIComponent(trailer.id)}
      title={`${title} trailer`}
      className="w-full aspect-video"
      allow="encrypted-media; picture-in-picture; fullscreen"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
};
