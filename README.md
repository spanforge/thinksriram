# Think Sriram

The bilingual relaunch uses Next.js App Router, TypeScript and a separate file-based edition. Use Node 24 and npm ci. Run `npm run dev` for development and `npm run studio` for local editorial work. See [publishing instructions](HOW_TO_PUBLISH.txt).

Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Serve that build with `npm start -- -H 127.0.0.1 -p 3421` and run `npm run verify:site` in a second terminal. Set TEST_ORIGIN to test another local address.

- [Design system](release/Design-System-V1.0.txt)
- [Architecture, publishing, analytics and recovery](release/Technical-Specification-V1.0.txt)
- [Release gates, operating budget and maintenance](release/Implementation-Plan-V1.0.txt)
- [Local verification and limitations](release/Verification.txt)

Only edition/ feeds the public site. Legacy files in content/, components/, lib/ and older scripts are outside the relaunch. Keep backups, exports, credentials and private drafts off public hosting. Vercel production requires explicit founder approval. Do not set RELAUNCH_APPROVED in preview or by default.
