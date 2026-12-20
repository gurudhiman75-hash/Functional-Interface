import { useId } from "react";
import { ArrowRight, Bookmark } from "lucide-react";
import type { DayStory } from "../lib/current-affairs-day";
import { factHighlights, storySectionKind, studentStoryDetails } from "../lib/current-affairs-story-format";

const LABELS = {
  en: { facts: "Key facts", revision: "What to remember", background: "Background", more: "Read more", profile: "Quick facts", save: "Save", saved: "Saved", remove: "Remove from saved", read: "Read", remember: "Remember" },
  hi: { facts: "मुख्य तथ्य", revision: "क्या याद रखें", background: "पृष्ठभूमि", more: "और पढ़ें", profile: "संक्षिप्त जानकारी", save: "सहेजें", saved: "सहेजा गया", remove: "सहेजी गई सूची से हटाएँ", read: "पढ़ें", remember: "याद रखें" },
  pa: { facts: "ਮੁੱਖ ਤੱਥ", revision: "ਕੀ ਯਾਦ ਰੱਖਣਾ ਹੈ", background: "ਪਿਛੋਕੜ", more: "ਹੋਰ ਪੜ੍ਹੋ", profile: "ਸੰਖੇਪ ਜਾਣਕਾਰੀ", save: "ਸੰਭਾਲੋ", saved: "ਸੰਭਾਲਿਆ", remove: "ਸੰਭਾਲੀ ਸੂਚੀ ਵਿੱਚੋਂ ਹਟਾਓ", read: "ਪੜ੍ਹੋ", remember: "ਯਾਦ ਰੱਖੋ" },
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
    <article className="ca-story" lang={locale} data-topic={story.topics[0]}>
      {onSave && (
        <button type="button" className="ca-save" aria-pressed={saved} onClick={onSave} aria-label={`${saved ? labels.remove : labels.save}: ${story.title}`} data-date={date} data-lang={language}>
          <Bookmark size={19} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
        </button>
      )}
      {story.topics.length > 0 && (
        <p className="ca-topics">{story.topics.map((key) => <span key={key} data-topic={key}>{story.topicLabels[key] ?? key}</span>)}</p>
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
        <section className="ca-more">
          {onlyBackground && <h4 className="ca-story-label">{labels.background}</h4>}
          {background.map((item, index) => (
            <p key={index}>{!onlyBackground && <strong>{item.label}: </strong>}<FactText text={item.text} auto={false} /></p>
          ))}
        </section>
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
    </article>
  );
}

/** A short card for the day's list: topic, headline and one line worth remembering. The full story opens on demand. */
export function StoryPreview({ story, date, language, saved, onSave, onOpen, href }: { story: DayStory; date: string; language: string; saved: boolean; onSave?: () => void; onOpen?: () => void; href?: string }) {
  const locale = language === "hi" || language === "pa" ? language : "en";
  const labels = LABELS[locale];
  const { revision } = studentStoryDetails(story.more ?? []);
  const remember = revision || story.points.find((point) => point.trim()) || "";
  const readLabel = `${labels.read}: ${story.title}`;
  return (
    <article className="ca-story ca-preview" lang={locale} data-topic={story.topics[0]}>
      {onSave && (
        <button type="button" className="ca-save" aria-pressed={saved} onClick={onSave} aria-label={`${saved ? labels.remove : labels.save}: ${story.title}`} data-date={date} data-lang={language}>
          <Bookmark size={19} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
        </button>
      )}
      {story.topics.length > 0 && (
        <p className="ca-topics">{story.topics.map((key) => <span key={key} data-topic={key}>{story.topicLabels[key] ?? key}</span>)}</p>
      )}
      <h3>{href ? <a href={href}>{story.title}</a> : story.title}</h3>
      {remember && <p className="ca-remember"><strong>{labels.remember}:</strong> <FactText text={remember} /></p>}
      <div className="ca-preview-foot">
        {href
          ? <a className="ca-read" href={href} aria-label={readLabel}>{labels.read}<ArrowRight size={16} aria-hidden="true" /></a>
          : <button type="button" className="ca-read" onClick={onOpen} aria-label={readLabel}>{labels.read}<ArrowRight size={16} aria-hidden="true" /></button>}
      </div>
    </article>
  );
}
