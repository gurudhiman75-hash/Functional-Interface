import { strict as assert } from "node:assert";
import { test } from "node:test";
import { editorialPriorityReason } from "./editorial-coverage-policy";
import { parsePibRegionalPriorityListing } from "./pib-historical-backfill";

// Source-backed, date-stratified sample (Dec 9–15, 2026), not a complete release census.
const cases = [
  [
    "2026-12-09",
    "national_decisions",
    "Cabinet approves Sagarmala 2.0 with a total outlay of Rs.8,872 crore for the period of 10 years (FY 2026-27 to FY 2035-36)",
    "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2347432&lang=1&reg=1",
    "The Union Cabinet approved the Sagarmala 2.0 Scheme."
  ],
  [
    "2026-12-10",
    "sports",
    "Javokhir Sindarov is the new World Champion",
    "https://worldchampionship.fide.com/news/javokhir-sindarov-is-the-new-world-champion-MCKH4C442N2JEGLJR22GGK6R3IJQ",
    "World Chess Championship, title decided in game 13 on Dec 10."
  ],
  [
    "2026-12-11",
    "awards",
    "PRESIDENT OF INDIA PRESENTS SHILP GURU AND NATIONAL HANDICRAFTS AWARDS FOR THE YEAR 2025",
    "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2348282&lang=1&reg=3",
    "Presented the Shilp Guru and National Handicrafts Awards for 2025 on December 11, 2026."
  ],
  [
    "2026-12-11",
    "reports",
    "Ashok Kumar Lahiri releases the report “Quantum Risk Assessment Framework” at NITI Aayog, in New Delhi on December 11, 2026.",
    "https://www.pib.gov.in/ShowAlbum.aspx?albumid=236052&lang=1&reg=3",
    "Official photo caption confirms actual release, distinct from media invitation."
  ],
  [
    "2026-12-11",
    "banking",
    "Government of India and ADB sign three loan agreements worth over $366 million for development projects in Karnataka, Nagaland and Sikkim",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348278&lang=1&reg=3",
    "Sikkim major district roads project loan was $90.47 million."
  ],
  [
    "2026-12-12",
    "banking",
    "NABARD and AIIB Inks USD 200 Million Loan Agreement to Power India's Green Transition",
    "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2348691&lang=1&reg=1",
    "The agreement is under AIIB's India Climate Mitigation On-Lending Program."
  ],
  [
    "2026-12-12",
    "national_decisions",
    "On ratification by State Legislatures and after assent of Hon’ble President, the Constitution (One Hundred and Thirty-Second Amendment) Bill, 2026 becomes the Constitution(One Hundred and Seventh Amendment) Act, 2026",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348852&lang=1&reg=3",
    "Rajya Sabha Secretariat confirms presidential assent."
  ],
  [
    "2026-12-13",
    "science",
    "CCRAS, in association with NCISM, launches PG-STAR Session 5.0 to strengthen postgraduate research in Ayurveda",
    "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2349112&lang=2&reg=48",
    "Fifth session of the Scheme for Training in Ayurveda Research for Postgraduate Scholars, launched in Bhubaneswar."
  ],
  [
    "2026-12-14",
    "reports",
    "PRESS RELEASE OF CONSUMER PRICE INDEX ON BASE 2024=100 FOR NOVEMBER, 2026",
    "https://www.mospi.gov.in/uploads/latestreleasesfiles/1797245162241-Press%20Release%20of%20CPI%20for%20November%202026.pdf",
    "National Statistics Office released November CPI, dated December 14."
  ],
  [
    "2026-12-14",
    "state_schemes",
    "Central Government Committed to Providing a Pucca House to Every Eligible Poor Family in Punjab: Union Minister Shri Shivraj Singh Chouhan",
    "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2349425&lang=1&reg=1",
    "37,000 homes approved for flood-affected families, with changed eligibility criteria under the rural housing scheme."
  ],
  [
    "2026-12-14",
    "state_schemes",
    "UP CM Yogi Adityanath launches portal for CM Kamal Yojana",
    "https://newsonair.gov.in/up-cm-yogi-adityanath-launches-portal-for-cm-kamal-yojana/",
    "The launch was reported on December 14. Applications opened December 15."
  ],
  [
    "2026-12-15",
    "appointments",
    "Justice Ravi Ranjan appointed as Chairperson of National Sports Tribunal",
    "https://newsonair.gov.in/justice-ravi-ranjan-appointed-as-first-chairperson-of-national-sports-tribunal/",
    "The government broadcaster reported the chair appointment December 15."
  ],
  [
    "2026-12-15",
    "science",
    "From Critical Vulnerability to Global Hub: India’s Rare Earth Push Takes Off",
    "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2349783&lang=1&reg=1",
    "The first commercial-scale sintered rare earth permanent magnet manufacturing facility was inaugurated near Hyderabad on December 14 and reported December 15."
  ],
  [
    "2026-12-15",
    null,
    "Aadhaar Seva Kendra inaugurated in Bhavnagar, Gujarat",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2349769&lang=1&reg=22",
    "Routine local service centre; online appointments are mentioned."
  ],
  [
    "2026-12-15",
    null,
    "ICMR invitation of EoI for Interventions for Prevention of Occupational Biohazards among Agricultural Allied Workers",
    "https://www.icmr.gov.in/post/invitation-of-eoi-for-interventions-for-prevention-of-occupational-biohazards-among-agricultural-allied-workers-last-date-extended-december-15-2026",
    "Expression of interest, not a research result or report."
  ]
] as const;

for (const [edition, expected, title, url, summary] of cases) {
  test(`${edition} ${expected ?? "noise"}: ${title.slice(0, 75)}`, () => {
    assert.equal(editorialPriorityReason(title, summary, url)?.category ?? null, expected);
    assert.equal(editorialPriorityReason(title, "", url)?.category ?? null, expected);
  });
}

test("Dec 11 archive recovers both Shilp Guru releases, not the advance notice or another edition", () => {
  const archive = [
    '<a href="/PressReleseDetailm.aspx?PRID=2348282&amp;lang=1&amp;reg=3">President presents Shilp Guru and National Handicrafts Awards 2025</a> Posted on: 11 Dec 2026',
    '<a href="/PressReleasePage.aspx?PRID=2348461&amp;lang=1&amp;reg=3">Droupadi Murmu Confers Shilp Guru and National Handicrafts Awards for the year 2025</a> Posted on: 11 Dec 2026',
    '<a href="/PressReleasePage.aspx?PRID=2346671&amp;lang=1&amp;reg=3">Droupadi Murmu to confer Shilp Guru and National Handicrafts Awards 2025</a> Posted on: 07 Dec 2026',
  ].join("\n");
  assert.deepEqual(parsePibRegionalPriorityListing(archive, "2026-12-11").map((item) => item.externalId), ["2348282", "2348461"]);
  assert.deepEqual(parsePibRegionalPriorityListing(archive, "2026-12-07"), []);
  assert.deepEqual(parsePibRegionalPriorityListing(archive, "2025-12-11"), []);
});

test("formal RBI circular titles are priority without a headline verb", () => {
  const title = "Reserve Bank of India (Regional Rural Banks - Branch Authorisation) Amendment Directions, 2026";
  const circular = "https://rbi.org.in/SCRIPTs/BS_CircularIndexDisplay.aspx?Id=13791";
  assert.equal(editorialPriorityReason(title, "", circular)?.category, "banking");
  assert.equal(editorialPriorityReason(title, "", "https://www.rbi.org.in/scripts/NotificationUser.aspx?id=13791&Mode=0")?.category, "banking");
  assert.equal(editorialPriorityReason(title, "", "https://rbi.org.in/SCRIPTS/BS_CircularIndexDisplay.aspx"), null);
  assert.equal(editorialPriorityReason("RBI imposes monetary penalty on a bank", "", circular), null);
});
