import test from 'node:test'
import assert from 'node:assert/strict'
import sitemap from '../app/sitemap'
import { capabilities, github, linkedin, profile } from '../lib/profile'
import { origin, pageMetadata, structuredData } from '../lib/seo'

test('the homepage describes the same professional profile across search and social previews', () => {
  const meta = pageMetadata()
  const graph = JSON.parse(structuredData())['@graph']
  const person = graph.find((item: {'@type':string}) => item['@type'] === 'Person')
  const page = graph.find((item: {'@type':string}) => item['@type'] === 'ProfilePage')
  assert.equal(page.mainEntity['@id'], person['@id'])
  assert.equal(person.name, profile.name)
  assert.equal(person.jobTitle, profile.role)
  assert.equal(person.hasOccupation.alternateName, profile.headline)
  assert.equal(person.worksFor.name, profile.company)
  assert.equal(person.alumniOf.name, profile.education.university)
  assert.equal(person.hasCredential.name, profile.education.degree)
  assert.deepEqual(person.sameAs, [github, linkedin])
  assert.deepEqual(new Set(person.knowsAbout), new Set(capabilities.flatMap(c => [c.title, ...c.skills])))
  assert.equal(page.name, meta.title)
  assert.equal(meta.openGraph?.title, meta.title)
  assert.equal(meta.twitter?.description, meta.description)
  assert.equal(page.description, meta.description)
  assert.equal(page.url, meta.alternates?.canonical)
  assert.equal(page.url, origin + '/')
  assert.match(page.dateModified, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/)
  assert.deepEqual(sitemap(), [{url:page.url, lastModified:page.dateModified}])
  assert.doesNotMatch(structuredData(), /\/work\//)
})
