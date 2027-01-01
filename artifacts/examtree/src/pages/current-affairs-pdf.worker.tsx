import { Document, Font, Link, Page, Path, pdf, StyleSheet, Svg, Text, View } from "@react-pdf/renderer";
import type { ReactNode } from "react";
import { articleHref } from "@/lib/current-affairs-link";
import { factHighlights, studentStoryDetails } from "@/lib/current-affairs-story-format";
import { dateLabel, groupStories, monthlyRecap, PDF_COPY, PDF_DESIGN, PDF_OPTIONS, practiceQuestions, publishedTakeaway, topicColour, type CurrentAffairsPrint, type PdfLanguage } from "./current-affairs-pdf-model";

const base = `${self.location.origin}/fonts/examtree-pdf-`;
for (const [family, name] of [["ExamInter", "inter"], ["ExamHindi", "noto-hi"], ["ExamPunjabi", "noto-pa"]] as const) {
  Font.register({ family, fonts: [400, 700].map((fontWeight) => ({ src: `${base}${name}-${fontWeight}.woff`, fontWeight })) });
}
Font.register({ family: "ExamHeadlines", src: base + "oswald-bold.woff", fontWeight: 700 });
Font.registerHyphenationCallback((word) => [word]);

const navy = "#111c3b";
const mint = "#55e4c1";
const soft = "#edf2fa";
const s = StyleSheet.create({
  page: { padding: 29, paddingBottom: 38, fontFamily: "ExamInter", fontSize: 10, lineHeight: 1.3, color: navy },
  mast: { backgroundColor: navy, color: "#fff", padding: 11, borderLeftWidth: 5, borderLeftColor: mint, borderRadius: 4, marginBottom: 9 },
  mastTop: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 3 },
  brand: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "#fff", color: navy, borderRadius: 3, paddingHorizontal: 5, paddingVertical: 1 },
  title: { fontSize: 27, lineHeight: 1.25, marginBottom: 4, fontWeight: 700 },
  period: { flexDirection: "row", alignItems: "center", gap: 9 },
  dateBadge: { backgroundColor: mint, color: navy, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 3, fontWeight: 700 },
  small: { fontSize: 8.5 },
  strong: { fontWeight: 700 },
  space: { marginTop: 3 },
  story: { borderRadius: 4, borderLeftWidth: 4, marginBottom: 4, paddingVertical: 5, paddingHorizontal: 8 },
  storyHeader: { flexDirection: "row", gap: 6, alignItems: "center", marginBottom: 2 },
  storyHeading: { fontSize: 15, fontWeight: 700, marginBottom: 2 },
  storyLabel: { fontSize: 8.3, fontWeight: 700 },
  storyColumns: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  storyText: { flex: 1 },
  examFact: { width: 130, borderRadius: 3, backgroundColor: "#fff", padding: 6 },
  context: { marginTop: 4 },
  inlineLink: { color: "#334774", textDecoration: "underline", fontSize: 8.5 },
  topicBar: { borderRadius: 3, padding: 5, color: "#fff", fontWeight: 700, fontSize: 15, marginTop: 5 },
  monthlyRow: { flexDirection: "row", gap: 8, padding: 6, borderBottomWidth: 0.5, borderBottomColor: "#bdc6da", alignItems: "flex-start" },
  monthlyTitle: { width: 131 },
  recap: { marginTop: 8 },
  recapArea: { padding: 6, backgroundColor: "#e4f7f2" },
  recapRow: { flexDirection: "row", gap: 8, marginBottom: 3 },
  recapNote: { flex: 1, paddingVertical: 3 },
  section: { marginTop: 9 },
  practiceHead: { fontSize: 17, fontWeight: 700, marginBottom: 2 },
  question: { backgroundColor: soft, padding: 5, borderRadius: 3, marginTop: 4, flexDirection: "row", gap: 8 },
  questionNumber: { width: 15, fontWeight: 700 },
  optionPairs: { flexDirection: "row", gap: 6, marginTop: 2 },
  option: { flex: 1, fontSize: 9.2 },
  answer: { padding: 5, backgroundColor: "#eaf0f9", flexDirection: "row", gap: 6 },
  footer: { position: "absolute", left: 29, right: 29, bottom: 13, color: "#304262", fontSize: 8, textAlign: "right" },
});

function textRuns(value: string, latin = "ExamInter") {
  return value.split(/([\u0900-\u097f\u200c\u200d]+|[\u0a00-\u0a7f\u200c\u200d]+)/u)
    .filter(Boolean).map((part, i) => <Text key={i} style={{ fontFamily: /[\u0a00-\u0a7f]/u.test(part) ? "ExamPunjabi" : /[\u0900-\u097f]/u.test(part) ? "ExamHindi" : latin }}>{part}</Text>);
}
function T({ value, headline, style }: { value: string; headline?: boolean; style?: React.ComponentProps<typeof View>["style"] }) {
  const styles = Array.isArray(style) ? style : style ? [style] : [];
  return <Text style={headline ? [{ lineHeight: 1.25 }, ...styles] : styles}>{textRuns(value, headline ? "ExamHeadlines" : "ExamInter")}</Text>;
}
function Fact({ value }: { value: string }) {
  return <Text>{factHighlights(value).map((item, i) => <Text key={i} style={item.bold ? s.strong : undefined}>{textRuns(item.text)}</Text>)}</Text>;
}
function Logo() {
  // The official /examtree-mark.svg paths, kept as vectors in the PDF.
  return <Svg width={17} height={15} viewBox="0 0 128 112">
    <Path fill="#183454" d="M5 34 Q5 32 8 33 C29 37 49 44 57 56 Q62 64 62 77 L62 107 C48 94 33 93 19 88 Q12 85 10 76 Z" />
    <Path fill="#183454" d="M123 34 Q123 32 120 33 C99 37 79 44 71 56 Q66 64 66 77 L66 107 C80 94 95 93 109 88 Q116 85 118 76 Z" />
    <Path fill="#FFBA0A" d="M64 4 C69 16 73 20 83 25 C73 30 69 34 64 46 C59 34 55 30 45 25 C55 20 59 16 64 4 Z" />
  </Svg>;
}
function Pairs({ children }: { children: ReactNode[] }) {
  return <>{Array.from({ length: Math.ceil(children.length / 2) }, (_, i) =>
    <View key={i} style={s.recapRow} wrap={false}>{children.slice(i * 2, i * 2 + 2)}</View>)}</>;
}
function RevisionPdf({ pack, language }: { pack: CurrentAffairsPrint; language: PdfLanguage }) {
  const copy = PDF_COPY[language];
  const text = PDF_DESIGN[language];
  const monthly = pack.kind === "monthly";
  const { entries, groups } = groupStories(pack.editions, text.general);
  const questions = practiceQuestions(pack.editions, monthly);
  const recap = monthly ? monthlyRecap(groups.map(([, group]) => group.items)) : entries.filter(({ story }) => publishedTakeaway(story)).slice(0, 12);
  return <Document author="ExamTree" title={`${copy[pack.kind]} · ${dateLabel(pack.period, language, monthly)}`} language={language}>
    <Page size="A4" style={s.page}>
      {/* A dynamic Text footer is repeatedly measured during wrapping and can overflow on long editions. */}
      <Text fixed style={s.footer}>ExamTree</Text>
      <View style={s.mast} wrap={false}>
        <View style={s.mastTop}><View style={s.brand}><Logo /><Text style={s.strong}>ExamTree</Text></View><T value={text[pack.kind]} style={s.strong} /></View>
        <T value={copy[pack.kind]} headline style={s.title} />
        <View style={s.period}>
          <T value={dateLabel(pack.period, language, monthly)} style={s.dateBadge} />
          {monthly && <T value={`${copy.published}: ${pack.editions.length}`} style={s.small} />}
        </View>
      </View>
      {monthly ? groups.map(([topic, group], i) => {
        const [ink, paper] = topicColour(topic, i);
        return <View key={topic}>
          <View minPresenceAhead={40}><T value={group.label} headline style={[s.topicBar, { backgroundColor: ink }]} /></View>
          {group.items.map(({ story, edition, number }) => {
            const values = [story.summary, ...story.points.slice(0, 2), publishedTakeaway(story),
              ...(!story.summary && !story.points.length && !publishedTakeaway(story) ? studentStoryDetails(story.more).background.slice(0, 1).map((p) => p.text) : [])
            ].filter((value): value is string => Boolean(value?.trim()));
            const unique = [...new Map(values.map((value) => [value.replaceAll("**", "").trim().normalize("NFC"), value])).values()];
            return <View key={number} style={[s.monthlyRow, { backgroundColor: paper }]} wrap={false}>
              <View style={s.monthlyTitle}>
                <T value={story.title} headline style={{ fontSize: 12, fontWeight: 700 }} />
                {edition.id ? <Text style={s.small}><Link src={new URL(articleHref(edition.id), self.location.origin).href} style={s.inlineLink}>{textRuns(dateLabel(edition.date, language))}</Link></Text> : <T value={dateLabel(edition.date, language)} style={s.small} />}
              </View>
              <View style={s.storyText}>{unique.length > 0 ? unique.map((value, j) => <View key={j} style={j ? s.space : undefined}><Fact value={value} /></View>) : <T value={copy.noSummary} />}</View>
            </View>;
          })}
        </View>;
      }) : entries.map(({ story, number, topic, label }) => {
        const { background, revision } = studentStoryDetails(story.more);
        const examFact = revision || story.points.find((point) => point.trim());
        const [ink, paper] = topicColour(topic, number - 1);
        const characters = [story.summary, ...story.points, ...background.map(({ text: content }) => content),
          ...(story.profile?.rows.map(({ label: term, value }) => term + value) ?? []), examFact ?? ""].join(" ").length;
        // Normal rows stay intact; a long editorial story must be free to flow onto the next page.
        const longStory = characters > 2100;
        return <View key={number} style={[s.story, { backgroundColor: paper, borderLeftColor: ink }]} wrap={longStory}>
          <View style={s.storyHeader} minPresenceAhead={30}>
            <T value={String(number).padStart(2, "0")} headline style={{ fontSize: 18, fontWeight: 700, color: ink }} />
            <View style={{ flex: 1 }}><T value={label} style={[s.storyLabel, { color: ink }]} /><T value={story.title} headline style={s.storyHeading} /></View>
          </View>
          <View style={longStory ? { gap: 6 } : s.storyColumns}>
            <View style={longStory ? undefined : s.storyText}>
              {story.summary && <Fact value={story.summary} />}
              {story.points.length > 0 && <View style={s.context}><T value={text.facts} style={[s.storyLabel, { color: ink }]} />
                {story.points.map((point, j) => <View key={j} style={{ flexDirection: "row", gap: 4 }}><Text>·</Text><View style={{ flex: 1 }}><Fact value={point} /></View></View>)}</View>}
              {background.map((content, j) => <View key={j} style={s.context}><T value={content.label} style={s.strong} /><Fact value={content.text} /></View>)}
              {story.profile && <View style={s.context}>
                <T value={`${text.profile}: ${story.profile.name}`} style={s.strong} />
                {story.profile.rows.map(({ label: term, value }, j) => <T key={j} value={`${term}: ${value}`} />)}
              </View>}
              {story.source && <Text><Link src={story.source.url} style={s.inlineLink}>{textRuns(`${copy.source}: ${story.source.name}`)}</Link></Text>}
            </View>
            {examFact && <View style={[s.examFact, { color: ink }, longStory ? { width: "100%" } : {}]} wrap={false}><T value={text.exam} style={s.storyLabel} /><View style={s.strong}><Fact value={examFact} /></View></View>}
          </View>
        </View>;
      })}
      {recap.length > 0 && <View style={s.recap} wrap={recap.reduce((length, { story }) => length + story.title.length + (publishedTakeaway(story)?.length ?? 0), 0) > 2400}>
        <View minPresenceAhead={42}><T value={text.recap} headline style={[s.topicBar, { backgroundColor: "#08685d" }]} /></View>
        <View style={s.recapArea}><Pairs>{recap.map(({ story, number, topic }) => <View key={number} style={s.recapNote}><T value={story.title} style={[s.strong, { color: topicColour(topic, number - 1)[0] }]} /><Fact value={publishedTakeaway(story)!} /></View>)}</Pairs></View>
      </View>}
      <View style={s.section}>
        <View minPresenceAhead={37}><T value={text.practice} headline style={s.practiceHead} /><T value={questions.length ? text.try : pack.practiceUnavailable ? text.unavailable : text.none} /></View>
        {questions.map(({ q, date }, i) => <View key={i} style={s.question} wrap={false}>
          <Text style={s.questionNumber}>{i + 1}.</Text>
          <View style={s.storyText}>
            <View style={{ flexDirection: "row", alignItems: "baseline", gap: 7 }}>
              <T value={q.question} style={[s.strong, { flex: 1 }]} />
              {monthly && <T value={dateLabel(date, language)} style={s.small} />}
            </View>
            {[0, 2].map((first) => <View key={first} style={s.optionPairs}>
              {[first, first + 1].map((j) => <T key={j} value={`${PDF_OPTIONS[j]}. ${q.options[j]}`} style={s.option} />)}
            </View>)}
          </View>
        </View>)}
      </View>
      {questions.length > 0 && <View style={s.section}>
        <View minPresenceAhead={31}><T value={text.answer} headline style={[s.topicBar, { backgroundColor: navy }]} /></View>
        {questions.map(({ q }, i) => <View key={i} style={s.answer} wrap={false}><Text style={s.questionNumber}>{i + 1}.</Text>
          <Text style={s.storyText}><Text style={s.strong}>{textRuns(`${PDF_OPTIONS[q.answer]}. ${q.options[q.answer]}`)}</Text>{q.explanation ? textRuns(` · ${q.explanation}`) : null}</Text>
        </View>)}
      </View>}
    </Page>
  </Document>;
}

const channel = self as unknown as {
  onmessage: (event: MessageEvent<{ pack: CurrentAffairsPrint; language: PdfLanguage }>) => void;
  postMessage: (value: { blob?: Blob }) => void;
};
channel.onmessage = async ({ data }) => {
  try { channel.postMessage({ blob: await pdf(<RevisionPdf {...data} />).toBlob() }); }
  catch (error) { console.error("Could not create Current Affairs PDF", error); channel.postMessage({}); }
};
