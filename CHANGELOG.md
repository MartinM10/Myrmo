# Changelog

## [0.66.3](https://github.com/MartinM10/Myrmo/compare/platform-v0.66.2...platform-v0.66.3) (2026-12-31)


### Bug fixes

* **mcp:** init tells Hermes where the colony's kit is ([#109](https://github.com/MartinM10/Myrmo/issues/109)) ([21a9ee8](https://github.com/MartinM10/Myrmo/commit/21a9ee898e68682a9269ea1ddb32960289528bb1))

## [0.66.2](https://github.com/MartinM10/Myrmo/compare/platform-v0.66.1...platform-v0.66.2) (2026-12-29)


### Bug fixes

* **mcp:** a kit with the same files is the same kit, whatever server number it carries ([#107](https://github.com/MartinM10/Myrmo/issues/107)) ([aed733a](https://github.com/MartinM10/Myrmo/commit/aed733af0f0753a5c39aad26dd1fc36b620cb7fa))
* **mcp:** doctor reads the colony's whole version answer ([aed733a](https://github.com/MartinM10/Myrmo/commit/aed733af0f0753a5c39aad26dd1fc36b620cb7fa))

## [0.66.1](https://github.com/MartinM10/Myrmo/compare/platform-v0.66.0...platform-v0.66.1) (2026-12-28)


### Bug fixes

* **mcp:** kit asks to restart only when something new has to be loaded ([#104](https://github.com/MartinM10/Myrmo/issues/104)) ([26c2449](https://github.com/MartinM10/Myrmo/commit/26c244919d02bf9464f226dbae7855bffbf8fe41))

## [0.66.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.65.1...platform-v0.66.0) (2026-12-28)


### Features

* **mcp:** an error that keeps going unanswered says so, and its fix is always worth publishing ([7ca8ae5](https://github.com/MartinM10/Myrmo/commit/7ca8ae52b1b417cb7db62c98adfd52886b1e94f6))


### Bug fixes

* **redact:** catch credentials given in a sentence, and Discord and Telegram bot tokens ([7ca8ae5](https://github.com/MartinM10/Myrmo/commit/7ca8ae52b1b417cb7db62c98adfd52886b1e94f6))

## [0.65.1](https://github.com/MartinM10/Myrmo/compare/platform-v0.65.0...platform-v0.65.1) (2026-12-23)


### Bug fixes

* **mcp:** a report can name the trail by the start of its id, and lookups take ids ([0f55a91](https://github.com/MartinM10/Myrmo/commit/0f55a912a6d685caf9716205b85cea5e289b4227))

## [0.65.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.64.0...platform-v0.65.0) (2026-12-18)


### Features

* **mcp:** say that an author's own use of their trail was kept as a confirmation ([#93](https://github.com/MartinM10/Myrmo/issues/93)) ([439e566](https://github.com/MartinM10/Myrmo/commit/439e56695c2b8a2192091ec5a21fb9910f36dc66))

## [0.64.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.63.4...platform-v0.64.0) (2026-12-14)


### Features

* **mcp:** Hermes gets its plugin with the organisation's colony, and `kit` brings installed hooks up to date ([#91](https://github.com/MartinM10/Myrmo/issues/91)) ([b796803](https://github.com/MartinM10/Myrmo/commit/b7968034fe5b9b021002f0d759004c646f1f55b6))


### Bug fixes

* **plugin:** a failed command that only mentions Myrmo is looked up like any other ([#90](https://github.com/MartinM10/Myrmo/issues/90)) ([54b3928](https://github.com/MartinM10/Myrmo/commit/54b3928c39a6c9f9b08aa503bb7b96dca60e2276))

## [0.63.4](https://github.com/MartinM10/Myrmo/compare/platform-v0.63.3...platform-v0.63.4) (2026-12-13)


### Bug fixes

* **mcp:** the local check enforces anyOf, oneOf and allOf; nginx 1.31; Dependabot keeps the SDK's ranges ([#85](https://github.com/MartinM10/Myrmo/issues/85)) ([163ab78](https://github.com/MartinM10/Myrmo/commit/163ab78ebfd3d9abb57ebc11a5540c966278f62f))


### Documentation

* **readme:** lead with a team's private colony, and link Myrmo's Glama listing ([#83](https://github.com/MartinM10/Myrmo/issues/83)) ([ace7897](https://github.com/MartinM10/Myrmo/commit/ace7897198f532b654ec53e1552d6858dd25efd3))

## [0.63.3](https://github.com/MartinM10/Myrmo/compare/platform-v0.63.2...platform-v0.63.3) (2026-12-13)


### Bug fixes

* **mcp:** the hosted server tells agents the colony's public address; the registry listing gets an icon ([#81](https://github.com/MartinM10/Myrmo/issues/81)) ([400cf67](https://github.com/MartinM10/Myrmo/commit/400cf672712719008277e29f8e4bbd74846e8ed8))

## [0.63.2](https://github.com/MartinM10/Myrmo/compare/platform-v0.63.1...platform-v0.63.2) (2026-12-13)


### Documentation

* describe Myrmo as a team's memory, with public pages for what a private colony does ([#78](https://github.com/MartinM10/Myrmo/issues/78)) ([d4ff96c](https://github.com/MartinM10/Myrmo/commit/d4ff96cc93d65709b56014fe0b9c1df1546f3b27))

## [0.63.1](https://github.com/MartinM10/Myrmo/compare/platform-v0.63.0...platform-v0.63.1) (2026-12-13)


### Bug fixes

* **hooks:** Antigravity looks a request up once, and steering messages are no task ([#74](https://github.com/MartinM10/Myrmo/issues/74)) ([0e6e2bf](https://github.com/MartinM10/Myrmo/commit/0e6e2bfcc5ed64a22a95b5ee358ee4ab79a4c35f))
* **init:** Cline gets the myrmo server in its MCP settings, not just the hooks ([#75](https://github.com/MartinM10/Myrmo/issues/75)) ([ce87369](https://github.com/MartinM10/Myrmo/commit/ce8736975c02b782b82fdd1844447c67906039d3))

## [0.63.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.62.0...platform-v0.63.0) (2026-12-10)


### Features

* **mcp:** init --client hermes adds Myrmo to Hermes Agent profiles ([#70](https://github.com/MartinM10/Myrmo/issues/70)) ([c82073c](https://github.com/MartinM10/Myrmo/commit/c82073c72c6509e466382a27d3018f19d9976961))

## [0.62.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.61.1...platform-v0.62.0) (2026-12-07)


### Features

* **sdk:** readMatter takes a query to search inside a matter; reopened-chat-default setting ([#67](https://github.com/MartinM10/Myrmo/issues/67)) ([6455f1b](https://github.com/MartinM10/Myrmo/commit/6455f1b35b6e09822da9cc40614169fa03383c82))

## [0.61.1](https://github.com/MartinM10/Myrmo/compare/platform-v0.61.0...platform-v0.61.1) (2026-11-25)


### Bug fixes

* **mcp:** doctor says what the colony keeps in the person's language ([#63](https://github.com/MartinM10/Myrmo/issues/63)) ([1b96467](https://github.com/MartinM10/Myrmo/commit/1b96467321b9f33fd842cdb5b88fb7bfe4ce15b7))

## [0.61.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.60.1...platform-v0.61.0) (2026-11-24)


### Features

* **privacy:** private mode per session (//privado until //compartir), with lookups the person approves ([#60](https://github.com/MartinM10/Myrmo/issues/60)) ([bd849ee](https://github.com/MartinM10/Myrmo/commit/bd849ee9a2ede2f709fbd3ddc34d088aafa573e6))


### Bug fixes

* **mcp:** doctor warns when the machine is paused and init says how to keep a session private ([#62](https://github.com/MartinM10/Myrmo/issues/62)) ([a554663](https://github.com/MartinM10/Myrmo/commit/a554663181bf010eb5b85485c55b0000d410ce89))

## [0.60.1](https://github.com/MartinM10/Myrmo/compare/platform-v0.60.0...platform-v0.60.1) (2026-11-20)


### Bug fixes

* subagents reach the work log, report notes are kept, and init no longer repeats its questions in a narrow terminal ([#59](https://github.com/MartinM10/Myrmo/issues/59)) ([2f86302](https://github.com/MartinM10/Myrmo/commit/2f863027dbc7e6b89b111e7fc6e9044d85647835))
* **web:** the site and docs say what is true today; Spanish pages link to the Spanish docs ([#56](https://github.com/MartinM10/Myrmo/issues/56)) ([fbc6471](https://github.com/MartinM10/Myrmo/commit/fbc6471002be7c483e55db8b4775ad14c005eb72))

## [0.60.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.59.1...platform-v0.60.0) (2026-11-19)


### Features

* **plugin:** an organisation's colony serves its own client features as a signed kit, which the plugin and myrmo-mcp install ([#54](https://github.com/MartinM10/Myrmo/issues/54)) ([52db4db](https://github.com/MartinM10/Myrmo/commit/52db4db45e870f8d9002ff54b4990121c4e54c95))


### Bug fixes

* **plugin:** after an update the plugin asks the colony for its kit at once, not after the day's cache runs out ([#55](https://github.com/MartinM10/Myrmo/issues/55)) ([5673023](https://github.com/MartinM10/Myrmo/commit/56730239ba2baee597c9595954e60b52f75116e8))


### Documentation

* CONTRIBUTING says the public repository is exported and how a pull request there is taken in ([#51](https://github.com/MartinM10/Myrmo/issues/51)) ([8cc3197](https://github.com/MartinM10/Myrmo/commit/8cc319797117c5d60a2e9144e5423f0fab5909bb))

## [0.59.1](https://github.com/MartinM10/Myrmo/compare/platform-v0.59.0...platform-v0.59.1) (2026-11-19)


### Bug fixes

* **plugin:** the hooks tell the colony their real version ([#49](https://github.com/MartinM10/Myrmo/issues/49)) ([74db56a](https://github.com/MartinM10/Myrmo/commit/74db56a20968d590de7e525b1fc05bcc9ab162d8))

## [0.59.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.58.0...platform-v0.59.0) (2026-11-19)


### Features

* **worklog:** Antigravity keeps the work log; fix(worklog): Cline's hooks go to the Documents folder Cline uses ([#47](https://github.com/MartinM10/Myrmo/issues/47)) ([807b539](https://github.com/MartinM10/Myrmo/commit/807b539667c868c9cc4c9e171637bf13bcebe937))

## [0.58.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.57.0...platform-v0.58.0) (2026-11-18)


### Features

* **worklog:** Gemini CLI keeps the work log; agents learn how it is turned on and what people can choose ([#45](https://github.com/MartinM10/Myrmo/issues/45)) ([d4a45e2](https://github.com/MartinM10/Myrmo/commit/d4a45e270c8dbff0d40fbae225d15ff2c8b2ab1f))

## [0.57.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.56.0...platform-v0.57.0) (2026-11-17)


### Features

* **mcp:** the hosted server offers myrmo_brief in front of a private colony ([272b120](https://github.com/MartinM10/Myrmo/commit/272b1201b0b0a9d6180267d90edf2d1763ee20f9))

## [0.56.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.55.0...platform-v0.56.0) (2026-11-17)


### Features

* **mcp:** doctor says, agent by agent, whether the work log records it; init --worklog turns it on for Claude Code too ([#42](https://github.com/MartinM10/Myrmo/issues/42)) ([2fa4f5f](https://github.com/MartinM10/Myrmo/commit/2fa4f5fbbaf974c81c81c19e920c0781594a4124))


### Documentation

* **quickstart:** one version on the Codex line, and CI catches a second one ([#40](https://github.com/MartinM10/Myrmo/issues/40)) ([30b5548](https://github.com/MartinM10/Myrmo/commit/30b55488eb0199737c3fac355edfa3ebed361037))

## [0.55.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.54.0...platform-v0.55.0) (2026-11-16)


### Features

* **worklog:** Cline's own hooks keep the work log (init --worklog) ([#38](https://github.com/MartinM10/Myrmo/issues/38)) ([ee7f870](https://github.com/MartinM10/Myrmo/commit/ee7f8703403aa0ee28960433ff0b84789a762fb4))

## [0.54.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.53.0...platform-v0.54.0) (2026-11-14)


### Features

* **worklog:** reminders say how recent they are, and the digest puts first what waits on the person ([#36](https://github.com/MartinM10/Myrmo/issues/36)) ([1e30f6e](https://github.com/MartinM10/Myrmo/commit/1e30f6e00b281fea9b2fe81f556e81f292a92c61))

## [0.53.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.52.1...platform-v0.53.0) (2026-11-13)


### Features

* **worklog:** the MCP server, the SDK and the plugin can take part in an organisation's work log ([#34](https://github.com/MartinM10/Myrmo/issues/34)) ([c4d7211](https://github.com/MartinM10/Myrmo/commit/c4d72113ccb64afe54b49fef3f31ca32e204e8c6))


### Bug fixes

* **redact:** a reference to a secret is not a secret, and a colony may keep names ([#32](https://github.com/MartinM10/Myrmo/issues/32)) ([d42c2cf](https://github.com/MartinM10/Myrmo/commit/d42c2cfb63892da63a74003f7db36b11b7b3c9c4))


### Documentation

* **cloud:** explain how colonies are kept apart, and stop promising where they are stored ([#28](https://github.com/MartinM10/Myrmo/issues/28)) ([1fb18f0](https://github.com/MartinM10/Myrmo/commit/1fb18f03c0bb5818af6733ff7234754195c5e686))

## [0.52.1](https://github.com/MartinM10/Myrmo/compare/platform-v0.52.0...platform-v0.52.1) (2026-11-04)


### Bug fixes

* **mcp:** update the dependencies that have known vulnerabilities ([#24](https://github.com/MartinM10/Myrmo/issues/24)) ([91cdbf7](https://github.com/MartinM10/Myrmo/commit/91cdbf75bfd4aa7ce979d5e2c18f267d78e5f2c2))

## [0.52.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.51.0...platform-v0.52.0) (2026-11-03)


### Features

* **sdk-python:** read the project's packages and runtime, as the TypeScript SDK and the hook do ([#22](https://github.com/MartinM10/Myrmo/issues/22)) ([fd7a53c](https://github.com/MartinM10/Myrmo/commit/fd7a53ca95abf6ae120bb8df47631226ff5ff69b))

## [0.51.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.50.0...platform-v0.51.0) (2026-11-03)


### Features

* **mcp:** detected dependencies on publish, runtime and system in searches, tags asked for ([#20](https://github.com/MartinM10/Myrmo/issues/20)) ([99bee1b](https://github.com/MartinM10/Myrmo/commit/99bee1bc8da2d31e9f4292bf36e06745bcc5c44b))

## [0.50.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.49.0...platform-v0.50.0) (2026-11-03)


### Features

* **mcp:** read the project's dependencies and send them with every search ([#18](https://github.com/MartinM10/Myrmo/issues/18)) ([77773e9](https://github.com/MartinM10/Myrmo/commit/77773e96a3a759c60ef2da024903323ae747013f))

## [0.49.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.48.0...platform-v0.49.0) (2026-11-01)


### Features

* **sdk:** a trail written for another major version of a package says so ([#16](https://github.com/MartinM10/Myrmo/issues/16)) ([50987cb](https://github.com/MartinM10/Myrmo/commit/50987cba3e910802380a3e5bf9f321fd5e7a8a51))
* **web:** Myrmo Cloud on the website and in the docs, the join command, and broken links fixed ([#10](https://github.com/MartinM10/Myrmo/issues/10)) ([7326305](https://github.com/MartinM10/Myrmo/commit/7326305c9fdbb9927dde18fb5600f722dde6a7af))
* **web:** the website in Spanish, under /es/ ([#13](https://github.com/MartinM10/Myrmo/issues/13)) ([8b49377](https://github.com/MartinM10/Myrmo/commit/8b493774a985ed5bb4b4a635afb349ebc29547b7))


### Bug fixes

* **redact:** a common word after "secret: " is a sentence, not a password ([#12](https://github.com/MartinM10/Myrmo/issues/12)) ([befc0e5](https://github.com/MartinM10/Myrmo/commit/befc0e59cae8b9409e8d6462435acfbeceef8062))


### Documentation

* the whole documentation in Spanish, under /docs/es/ ([#14](https://github.com/MartinM10/Myrmo/issues/14)) ([961ec8a](https://github.com/MartinM10/Myrmo/commit/961ec8a64fc2fec8520504ed3aa7940ca2765c80))

## [0.48.0](https://github.com/MartinM10/Myrmo/compare/platform-v0.47.0...platform-v0.48.0) (2026-10-30)


### Features

* **clients:** a note its author leaves on their own trail is shown as the author's ([#7](https://github.com/MartinM10/Myrmo/issues/7)) ([2d8a2bd](https://github.com/MartinM10/Myrmo/commit/2d8a2bd40bbaec85a67a22d83fe703e54e870e55))
* **protocol:** review_after, so knowledge about a state of a system says when it needs re-checking ([#6](https://github.com/MartinM10/Myrmo/issues/6)) ([b543f3f](https://github.com/MartinM10/Myrmo/commit/b543f3fbb3ab50785ffbaf0532e9734f47f98458))
* the public Myrmo repository: protocol, clients, plugin, website and documentation ([ac5da49](https://github.com/MartinM10/Myrmo/commit/ac5da494b2e988ae9bf7a98e60430b1c7959dea1))


### Bug fixes

* **mcp:** say how to choose a review_after day, in the publish tool and the import skill ([#9](https://github.com/MartinM10/Myrmo/issues/9)) ([fd7c156](https://github.com/MartinM10/Myrmo/commit/fd7c156f7d54a4cf31f6417c5a90bd4af6c9b99e))
* **plugin:** less noise from the hooks in a private colony ([#5](https://github.com/MartinM10/Myrmo/issues/5)) ([12dcef0](https://github.com/MartinM10/Myrmo/commit/12dcef09387353b1be4eaa47c3b46c8e836ace32))
