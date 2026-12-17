import { useId } from "react";
import { Bookmark, ChevronDown } from "lucide-react";
import type { DayStory } from "../lib/current-affairs-day";
import { factHighlights, storySectionKind, studentStoryDetails } from "../lib/current-affairs-story-format";

const LABELS = {
  en: { facts: "Key facts", revision: "What to remember", background: "Background", more: "Read more", profile: "Quick facts", save: "Save", saved: "Saved", remove: "Remove from saved" },
  hi: { facts: "मुख्य तथ्य", revision: "क्या याद रखें", background: "पृष्ठभूमि", more: "और पढ़ें", profile: "संक्षिप्त जानकारी", save: "सहेजें", saved: "सहेजा गया", remove: "सहेजी गई सूची से हटाएँ" },
  pa: { facts: "ਮੁੱਖ ਤੱਥ", revision: "ਕੀ ਯਾਦ ਰੱਖਣਾ ਹੈ", background: "ਪਿਛੋਕੜ", more: "ਹੋਰ ਪੜ੍ਹੋ", profile: "ਸੰਖੇਪ ਜਾਣਕਾਰੀ", save: "ਸੰਭਾਲੋ", saved: "ਸੰਭਾਲਿਆ", remove: "ਸੰਭਾਲੀ ਸੂਚੀ ਵਿੱਚੋਂ ਹਟਾਓ" },
} as const;

function FactText({ text, auto = true }: { text: string; auto?: boolean }) {
  return factHighlights(text, auto).map((part, index) => part.bold ? <strong key={index}>{part.text}</strong> : part.text);
}

export function StoryCard({ story, date, language, saved, onSave, href }: { story: DayStory; date: string; language: string; saved: boolean; onSave?: () => void; href?: string }) {
  const locale = language === "hi" || language === "pa" ? language : "en";
  const labels = LABELS[locale];
  const profileId = useId();
  const { revision, background } = studentStoryDetails(story.more ?? []);
  const onlyBackground = background.length === 1 && storySectionKind(background[0]!.label) === "background";
  return (
    <article className="ca-story" lang={locale}>
      {story.topics.length > 0 && (
        <p className="ca-topics">{story.topics.map((key) => <span key={key}>{story.topicLabels[key] ?? key}</span>)}</p>
      )}
      <h3>{href ? <a href={href} className="hover:underline">{story.title}</a> : story.title}</h3>
      {story.image && (
        <figure className="ca-figure">
          <img src={story.image.url} alt={story.image.caption || story.title} loading="lazy" decoding="async" />
          {(story.image.caption || story.image.credit) && (
            <figcaption>{story.image.caption}{story.image.caption && story.image.credit ? " · " : ""}{story.image.credit}</figcaption>
          )}
        </figure>
      )}
      {story.summary && <p className="ca-summary">{story.summary}</p>}
      {story.points.length > 0 && (
        <>
          <h4 className="ca-story-label ca-facts-heading">{labels.facts}</h4>
          <ul className="ca-points">{story.points.map((point, index) => <li key={index}><FactText text={point} /></li>)}</ul>
        </>
      )}
      {revision && (
        <div className="ca-revision">
          <h4 className="ca-story-label">{labels.revision}</h4>
          <p><FactText text={revision} /></p>
        </div>
      )}
      {background.length > 0 && (
        <details className="ca-more">
          <summary>{onlyBackground ? labels.background : labels.more} <ChevronDown size={16} aria-hidden="true" /></summary>
          {background.map((item, index) => (
            <p key={index}>{!onlyBackground && <strong>{item.label}: </strong>}<FactText text={item.text} auto={false} /></p>
          ))}
        </details>
      )}
      {story.profile && story.profile.rows.length > 0 && (
        <section className="ca-profile" aria-labelledby={profileId}>
          <h4 className="ca-story-label" id={profileId}>{labels.profile}</h4>
          <p className="ca-profile-name">{story.profile.name}</p>
          <dl>
            {story.profile.rows.map((row, index) => <div key={index}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}
          </dl>
        </section>
      )}
      {onSave && <div className="ca-story-footer">
        {href && <a className="ca-link" href={href}>Open story →</a>}
        {/* Keep the existing source-visibility policy; the saved data still retains the source. */}
        <button type="button" className="ca-save" aria-pressed={saved} onClick={onSave} aria-label={`${saved ? labels.remove : labels.save}: ${story.title}`} data-date={date} data-lang={language}>
          <Bookmark size={19} fill={saved ? "currentColor" : "none"} aria-hidden="true" /> {saved ? labels.saved : labels.save}
        </button>
      </div>}
    </article>
  );
}
