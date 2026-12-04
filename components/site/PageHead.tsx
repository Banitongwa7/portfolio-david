import { HeadArt } from "./shapes";

// The sky header every inner page opens with: title, one paragraph, optional
// extra content under it, and the hexagon cluster on the right. The site's
// navigation sits on the same sky background just above it.
export default function PageHead({
  title,
  text,
  children,
  art = <HeadArt />,
  className = "",
}: {
  title: React.ReactNode;
  text?: React.ReactNode;
  children?: React.ReactNode;
  art?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`sky-head sky-lines ${className}`} aria-labelledby="page-title">
      <div className="wrap sky-head-in">
        <div className="sky-head-copy">
          <h1 id="page-title" className="h-display">
            {title}
          </h1>
          {text && <p className="lead">{text}</p>}
          {children}
        </div>
        {art}
      </div>
    </section>
  );
}
