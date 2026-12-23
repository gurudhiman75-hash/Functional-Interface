import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getLearningResource } from "@/lib/learning-resources";
import { LearningResourceMarkdown } from "@/components/LearningResourceMarkdown";
import { quickDay, parseDay } from "@/lib/current-affairs-day";
import { articleHref, headlineKey } from "@/lib/current-affairs-link";
import { StoryCard, StoryNav, StoryWithArrow } from "./current-affairs-story-card";
import "./current-affairs.css";

export default function PublicArticle({id, storyKey}: {id: string; storyKey?: string}) {
  const [notice, setNotice] = useState("");
  const query = useQuery({
    queryKey: ["published-current-affairs", id],
    queryFn: () => getLearningResource(id),
    retry: 1,
  });
  const item = query.data?.category === "current_affairs" ? query.data : undefined;
  const day = item && quickDay(item.publicCode);
  const stories = storyKey && day && !day.quiz ? parseDay(item?.bodyMarkdown ?? "") : [];
  const index = stories.findIndex(entry => headlineKey(entry.title) === storyKey);
  const story = stories[index];
  const navTo = (entry?: (typeof stories)[number]) => entry && { title: entry.title, href: articleHref(id, entry.title) };
  const title = story?.title ?? item?.title;
  useEffect(() => {
    if (title) document.title = title + " | ExamTree Current Affairs";
  }, [title]);

  if (query.isLoading) return <p role="status">Loading story…</p>;
  if (!item || (storyKey && !story) || day?.quiz) return (
    <main className="ca-page"><div className="ca-container">
      <p>This briefing is unavailable.</p>
      <a className="ca-link" href="/current-affairs">Browse daily current affairs</a>
    </div></main>
  );
  const params = new URLSearchParams({lang:item.languageCode});
  if (day) params.set("date",day.date);
  async function share() {
    try {
      if (navigator.share) await navigator.share({title, url:location.href});
      else {
        await navigator.clipboard.writeText(location.href);
        setNotice("Link copied.");
      }
    } catch (error) {
      if (!(error instanceof Error && error.name === "AbortError")) setNotice("Copy the link from your address bar.");
    }
  }
  return (
    <main className="ca-page"><div className="ca-container">
      <div className="ca-day-head">
        <a href={"/current-affairs?" + params} className="ca-link">← Daily Current Affairs</a>
        <button className="ca-chip" onClick={share}>Share</button>
      </div>
      <p role="status">{notice}</p>
      {story ? <StoryWithArrow language={item.languageCode} next={navTo(stories[index + 1])}><StoryCard story={story} language={item.languageCode} date={day?.date ?? ""} saved={false} /></StoryWithArrow> :
        <article className="ca-story">
          <h1 className="text-2xl font-bold">{item.title}</h1>
          {item.bodyMarkdown ? <LearningResourceMarkdown markdown={item.bodyMarkdown} /> : <p>{item.summary}</p>}
          {item.contentUrl && /^https?:\/\//i.test(item.contentUrl) &&
            <a className="ca-link" href={item.contentUrl} target="_blank" rel="noopener noreferrer">Open document ↗</a>}
        </article>}
      {story && <StoryNav language={item.languageCode} position={index + 1} total={stories.length}
        previous={navTo(stories[index - 1])} next={navTo(stories[index + 1])}
        quiz={{ href: "/current-affairs?" + params + "&tab=quiz" }} />}
    </div></main>
  );
}
