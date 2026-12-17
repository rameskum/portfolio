// Lays out content/resume.json as the resume PDF.
#let r = json("/content/resume.json")
// lib/profile.ts strips a surrounding pair of quotes from a value; so must this.
#let unquote(v) = v.replace(regex("^\"(.*)\"$"), m => m.captures.first()).replace(regex("^'(.*)'$"), m => m.captures.first())
#let profile(key) = unquote(read("/content/profile.md").match(regex("(?m)^" + key + ": (.*)$")).captures.first().trim())
#let social(id) = json("/content/socials.json").find(s => s.id == id).href
#let name = profile("name")
#let blue = rgb(2, 64, 115)

#set document(title: name + " - CV", author: name, date: none)
#set page(
  paper: "us-letter",
  margin: 0.6in,
  footer-descent: 0.3in - 0.6em,
  footer: context align(center, text(0.9em, rgb(128, 128, 128), emph[#name -- #here().page()/#counter(page).final().first()])),
)
#set text(font: "Source Sans 3", size: 10pt, lang: "en", hyphenate: false)
#set par(justify: true, leading: 0.6em, spacing: 0.6em)
#set list(marker: text(13pt, baseline: -2pt)[•], body-indent: 0.3em, spacing: 0.6em + 0.08cm + 1.8pt)
// Keep "Catalog-managed" whole: a line break inside it reads as "Catalogmanaged"
// to some programs that read resumes.
#show regex("\w+([-/]\w+)+"): box

#show heading.where(level: 1): it => block(below: 0.4cm, text(22pt, blue, weight: 700, smallcaps(it.body)))
#show heading.where(level: 2): it => block(above: 0.5cm, below: 0.3cm + 1.9pt, width: 100%, breakable: false, sticky: true, {
  text(14pt, blue, weight: 700, smallcaps(it.body))
  v(3pt, weak: true)
  line(length: 100%, stroke: 0.5pt + blue)
})

#let entry(title, rest, dates, body) = block(breakable: false, width: 100%, spacing: 0pt, {
  grid(columns: (1fr, 4.15cm), align: (left, right), column-gutter: 0.1cm, [*#title*#rest], dates)
  body
})
#let entries(list) = list.join(v(0.42cm + 0.6em, weak: true))
#let points(items) = { v(0.08cm + 2pt); list(..items) }
#let contact(icon, body) = box[#box(height: 0.9em, baseline: 12%, image("/assets/icons/" + icon + ".svg", alt: "")) #h(0.05cm)#body]

= #name
#block(below: 0.4cm, text(blue, weight: 700, profile("headline")))
#block(below: 0.6cm, text(blue, (
  contact("location-dot", r.location),
  contact("envelope", link(social("email"), social("email").slice(7))),
  contact("phone", link("tel:" + r.phone, r.phone.replace(regex("^\+1(\d{3})(\d{3})(\d{4})$"), m => "(" + m.captures.at(0) + ") " + m.captures.slice(1).join("-")))),
  contact("linkedin", link(social("linkedin"), social("linkedin").split("/").last())),
  contact("github", link(social("github"), social("github").split("/").last())),
).join(h(0.2cm) + "|" + h(0.2cm))))

== Summary
#r.summary

== Skills
#for s in r.skills { block(spacing: 0.15cm + 0.6em)[*#s.label:* #s.details] }

== Experience
#entries(r.experience.map(e => entry(e.title, [, #e.org -- #e.place], e.dates, points(e.points))))

== Infrastructure and Personal Projects
#entries(r.projects.map(p => entry(p.title, none, p.dates, { block(above: 0.6em + 0.08cm, p.stack); points(p.points) })))

== Education
#entries(r.education.map(s => entry(s.school, [, #s.degree -- #s.place], s.dates, none)))
