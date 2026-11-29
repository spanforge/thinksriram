# thinksriram
Think Sriram Website

Start the site with `npm run dev -- --hostname localhost --port 3000`.
Open the [local Essay Studio](http://localhost:3000/studio) to draft, preview,
publish an essay to the workspace archive, and prepare sharing copy.
See [publishing instructions](HOW_TO_PUBLISH.txt) for deployment.

## Understand the World

Open http://localhost:3000/world from the main navigation. For production,
run `npm run build` and deploy the existing Next.js project on Vercel.
The World routes are prerendered and share the main site's navigation.
The full site uses server routes for its existing features.

To publish a lesson, copy a Markdown file from `content/world/lessons`.
Pick an unused stable ID and a unique lowercase URL slug. Keep a published
slug stable. Set the category, publication date, description, related IDs
and official sources in the frontmatter. Write an original explanation,
an example, a limitation and a reasoning question. Put the feedback under
`## Knowledge check` to make it expandable. Add `reviewedAt` after review.
Run the build, preview the lesson and test its links before deployment.

For a Question of the Week, add a dated Markdown file in
`content/world/questions`. The most recently published question is featured on the home page. Older questions remain available at /world/questions. The question
goes in the body. Use optional `answer` and `relatedLesson` frontmatter for
expandable feedback and a link to a stable lesson ID.
Run `node scripts/verify-world.cjs` to check lesson metadata and simulator calculations.
