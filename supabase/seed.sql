-- Optional: run once to migrate the two current starter projects into Supabase.
insert into public.projects (
  id, title, category, summary, description, goal, status, version, supervisor,
  contributors, tools, updated, diagram, image, "imageName", "modelNotes", "datasetNotes",
  links, accent, visual
) values
(
  'project-name', 'Project Name', 'AI experiment', 'A short project summary.',
  'What the project does.', 'The problem it addresses.', 'In Progress', 'v0.1.0',
  'Supervisor Name', array['Team Member'], array['React', 'Python'], current_date,
  null, '/screenshots/madara.jpg', 'madara.jpg', '', '',
  '{"repo":"","demo":"","docs":"","modelCard":""}'::jsonb, 'blue', 'atlas'
),
(
  'test 1', 'Test ', 'AI test', 'Suggest a first-pass label and owner for incoming engineering issues.',
  'Orbit reads an incoming issue, finds similar resolved reports, and recommends a category and likely owner with a confidence explanation.',
  'Help maintainers route incoming bug reports without hiding the reasoning behind each suggestion.',
  'Archived', 'v1.2.3', 'Dr. Maya Chen', array['Theo Martin', 'Noor Haddad'],
  array['TypeScript', 'Embeddings', 'Supabase', 'React'], date '2026-10-30',
  '/diagrams/orbit-flow.svg', null, null,
  'Embedding similarity with a lightweight classifier. Recommendations always require maintainer review.',
  'Anonymized public issue metadata from selected open-source projects.',
  '{"repo":"https://github.com/","demo":"","docs":"https://github.com/","modelCard":""}'::jsonb,
  'blue', 'orbit'
)
on conflict (id) do nothing;
