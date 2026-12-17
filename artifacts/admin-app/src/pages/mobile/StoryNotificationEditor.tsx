import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { languages, renderText, type Language, type StoryAlert } from "../../../../api-server/src/shared/notification-copy";

const labels = { en: "English", hi: "Hindi", pa: "Punjabi" };
type Story = { id: string; title: string };

export function StoryNotificationEditor({alert, onChange, load}: {
  alert: StoryAlert;
  onChange: (alert: StoryAlert) => void;
  load: (date: string) => Promise<{stories: Story[]}>;
}) {
  const [language, setLanguage] = useState<Language>("en");
  const [stories, setStories] = useState<Story[]>([]);
  const [status, setStatus] = useState("");
  const titleRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const field = useRef<"title"|"body">("title");
  useEffect(() => {
    let active = true;
    setStories([]);
    if (!alert.date) { setStatus("Choose an edition date."); return; }
    setStatus("Loading published stories…");
    load(alert.date).then(({stories: result}) => {
      if (active) { setStories(result); setStatus(result.length ? "" : "No stories published in all three languages for this date."); }
    }).catch((error: Error) => { if (active) setStatus(error.message); });
    return () => { active = false; };
  }, [alert.date, load]);
  const copy = alert.copy[language];
  function change(field: "title"|"body", value: string) {
    onChange({...alert, copy:{...alert.copy,[language]:{...copy,[field]:value}}});
  }
  function insertName() {
    const key = field.current;
    const input = key === "title" ? titleRef.current : bodyRef.current;
    if (!input) return;
    const start = input.selectionStart ?? 0;
    const end = input.selectionEnd ?? start;
    change(key, copy[key].slice(0,start) + "{firstName}" + copy[key].slice(end));
    requestAnimationFrame(() => { input.focus(); input.setSelectionRange(start+11,start+11); });
  }
  return <section className="md:col-span-2 space-y-3 rounded-lg border p-4">
    <label className="block">Edition date<input className="block rounded border p-2" type="date" value={alert.date}
      onChange={e=>onChange({...alert,date:e.target.value,storyId:""})}/></label>
    <label className="block">Published story<select className="block w-full rounded border p-2" value={alert.storyId}
      onChange={e=>onChange({...alert,storyId:e.target.value})}>
      <option value="">Choose a story</option>{stories.map(item=><option key={item.id} value={item.id}>{item.title}</option>)}
    </select></label>
    {status && <p role="status">{status}</p>}
    <div className="flex gap-2">{languages.map(code=><Button key={code} type="button" aria-pressed={language===code}
      variant={language===code?"default":"outline"} onClick={()=>setLanguage(code)}>{labels[code]}</Button>)}</div>
    <label className="block">{labels[language]} title<input ref={titleRef} className="block w-full rounded border p-2"
      value={copy.title} maxLength={120} onFocus={()=>field.current="title"} onChange={e=>change("title",e.target.value)}/></label>
    <label className="block">{labels[language]} message<textarea ref={bodyRef} className="block w-full rounded border p-2"
      value={copy.body} maxLength={500} onFocus={()=>field.current="body"} onChange={e=>change("body",e.target.value)}/></label>
    <Button type="button" variant="outline" onClick={insertName}>Insert first name</Button>
    <div className="grid gap-3 sm:grid-cols-2">{["Guru",""].map(name=><div key={name} className="rounded border p-3">
      <small>{name?"Preview with a name":"Preview without a name"}</small>
      <p className="font-semibold">{renderText(copy.title,name)}</p><p>{renderText(copy.body,name)}</p>
    </div>)}</div>
  </section>;
}
