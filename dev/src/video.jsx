/**
 * A YouTube video as its picture. YouTube's player does not run inside Hermes: it stops with error 153 on the phone and
 * stays black on the desktop. A tap hands over the link instead.
 */
export function YouTube({ video, title = "YouTube video" }) {
  const address = video.trim();
  const id = (/^[\w-]{11}$/.exec(address) ?? /(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/.exec(address))?.at(-1);
  if (!id) return null;
  return (
    <a className="oui-video" href={`https://www.youtube.com/watch?v=${id}`}>
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" />
      <svg width="64" height="45" viewBox="0 0 64 45" aria-hidden="true">
        <rect width="64" height="45" rx="12" fill="#f00" />
        <path d="M26 13v19l17-9.5z" fill="#fff" />
      </svg>
      <span>{title}</span>
    </a>
  );
}
