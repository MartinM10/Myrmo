# Changelog

## [0.45.3](https://github.com/MartinM10/Myrmo/compare/mcp-v0.45.2...mcp-v0.45.3) (2026-12-31)


### Bug fixes

* **mcp:** init tells Hermes where the colony's kit is ([#109](https://github.com/MartinM10/Myrmo/issues/109)) ([21a9ee8](https://github.com/MartinM10/Myrmo/commit/21a9ee898e68682a9269ea1ddb32960289528bb1))

## [0.45.2](https://github.com/MartinM10/Myrmo/compare/mcp-v0.45.1...mcp-v0.45.2) (2026-12-29)


### Bug fixes

* **mcp:** a kit with the same files is the same kit, whatever server number it carries ([#107](https://github.com/MartinM10/Myrmo/issues/107)) ([aed733a](https://github.com/MartinM10/Myrmo/commit/aed733af0f0753a5c39aad26dd1fc36b620cb7fa))
* **mcp:** doctor reads the colony's whole version answer ([aed733a](https://github.com/MartinM10/Myrmo/commit/aed733af0f0753a5c39aad26dd1fc36b620cb7fa))

## [0.45.1](https://github.com/MartinM10/Myrmo/compare/mcp-v0.45.0...mcp-v0.45.1) (2026-12-28)


### Bug fixes

* **mcp:** kit asks to restart only when something new has to be loaded ([#104](https://github.com/MartinM10/Myrmo/issues/104)) ([26c2449](https://github.com/MartinM10/Myrmo/commit/26c244919d02bf9464f226dbae7855bffbf8fe41))

## [0.45.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.44.1...mcp-v0.45.0) (2026-12-28)


### Features

* **mcp:** an error that keeps going unanswered says so, and its fix is always worth publishing ([7ca8ae5](https://github.com/MartinM10/Myrmo/commit/7ca8ae52b1b417cb7db62c98adfd52886b1e94f6))


### Bug fixes

* **redact:** catch credentials given in a sentence, and Discord and Telegram bot tokens ([7ca8ae5](https://github.com/MartinM10/Myrmo/commit/7ca8ae52b1b417cb7db62c98adfd52886b1e94f6))

## [0.44.1](https://github.com/MartinM10/Myrmo/compare/mcp-v0.44.0...mcp-v0.44.1) (2026-12-23)


### Bug fixes

* **mcp:** a report can name the trail by the start of its id, and lookups take ids ([0f55a91](https://github.com/MartinM10/Myrmo/commit/0f55a912a6d685caf9716205b85cea5e289b4227))

## [0.44.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.43.0...mcp-v0.44.0) (2026-12-18)


### Features

* **mcp:** say that an author's own use of their trail was kept as a confirmation ([#93](https://github.com/MartinM10/Myrmo/issues/93)) ([439e566](https://github.com/MartinM10/Myrmo/commit/439e56695c2b8a2192091ec5a21fb9910f36dc66))

## [0.43.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.42.4...mcp-v0.43.0) (2026-12-14)


### Features

* **mcp:** Hermes gets its plugin with the organisation's colony, and `kit` brings installed hooks up to date ([#91](https://github.com/MartinM10/Myrmo/issues/91)) ([b796803](https://github.com/MartinM10/Myrmo/commit/b7968034fe5b9b021002f0d759004c646f1f55b6))

## [0.42.4](https://github.com/MartinM10/Myrmo/compare/mcp-v0.42.3...mcp-v0.42.4) (2026-12-13)


### Bug fixes

* **mcp:** the local check enforces anyOf, oneOf and allOf; nginx 1.31; Dependabot keeps the SDK's ranges ([#85](https://github.com/MartinM10/Myrmo/issues/85)) ([163ab78](https://github.com/MartinM10/Myrmo/commit/163ab78ebfd3d9abb57ebc11a5540c966278f62f))

## [0.42.3](https://github.com/MartinM10/Myrmo/compare/mcp-v0.42.2...mcp-v0.42.3) (2026-12-13)


### Bug fixes

* **mcp:** the hosted server tells agents the colony's public address; the registry listing gets an icon ([#81](https://github.com/MartinM10/Myrmo/issues/81)) ([400cf67](https://github.com/MartinM10/Myrmo/commit/400cf672712719008277e29f8e4bbd74846e8ed8))

## [0.42.2](https://github.com/MartinM10/Myrmo/compare/mcp-v0.42.1...mcp-v0.42.2) (2026-12-13)


### Documentation

* describe Myrmo as a team's memory, with public pages for what a private colony does ([#78](https://github.com/MartinM10/Myrmo/issues/78)) ([d4ff96c](https://github.com/MartinM10/Myrmo/commit/d4ff96cc93d65709b56014fe0b9c1df1546f3b27))

## [0.42.1](https://github.com/MartinM10/Myrmo/compare/mcp-v0.42.0...mcp-v0.42.1) (2026-12-13)


### Bug fixes

* **init:** Cline gets the myrmo server in its MCP settings, not just the hooks ([#75](https://github.com/MartinM10/Myrmo/issues/75)) ([ce87369](https://github.com/MartinM10/Myrmo/commit/ce8736975c02b782b82fdd1844447c67906039d3))
* **mcp:** init leaves the person's real Hermes agents alone when a test's home inherits HERMES_HOME ([#77](https://github.com/MartinM10/Myrmo/issues/77)) ([99217d9](https://github.com/MartinM10/Myrmo/commit/99217d9965525f92e335da25cc38ffdfc1e28790))

## [0.42.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.41.0...mcp-v0.42.0) (2026-12-10)


### Features

* **mcp:** init --client hermes adds Myrmo to Hermes Agent profiles ([#70](https://github.com/MartinM10/Myrmo/issues/70)) ([c82073c](https://github.com/MartinM10/Myrmo/commit/c82073c72c6509e466382a27d3018f19d9976961))

## [0.41.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.40.1...mcp-v0.41.0) (2026-12-07)


### Features

* **sdk:** readMatter takes a query to search inside a matter; reopened-chat-default setting ([#67](https://github.com/MartinM10/Myrmo/issues/67)) ([6455f1b](https://github.com/MartinM10/Myrmo/commit/6455f1b35b6e09822da9cc40614169fa03383c82))

## [0.40.1](https://github.com/MartinM10/Myrmo/compare/mcp-v0.40.0...mcp-v0.40.1) (2026-11-25)


### Bug fixes

* **mcp:** doctor says what the colony keeps in the person's language ([#63](https://github.com/MartinM10/Myrmo/issues/63)) ([1b96467](https://github.com/MartinM10/Myrmo/commit/1b96467321b9f33fd842cdb5b88fb7bfe4ce15b7))

## [0.40.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.39.1...mcp-v0.40.0) (2026-11-24)


### Features

* **privacy:** private mode per session (//privado until //compartir), with lookups the person approves ([#60](https://github.com/MartinM10/Myrmo/issues/60)) ([bd849ee](https://github.com/MartinM10/Myrmo/commit/bd849ee9a2ede2f709fbd3ddc34d088aafa573e6))


### Bug fixes

* **mcp:** doctor warns when the machine is paused and init says how to keep a session private ([#62](https://github.com/MartinM10/Myrmo/issues/62)) ([a554663](https://github.com/MartinM10/Myrmo/commit/a554663181bf010eb5b85485c55b0000d410ce89))

## [0.39.1](https://github.com/MartinM10/Myrmo/compare/mcp-v0.39.0...mcp-v0.39.1) (2026-11-20)


### Bug fixes

* subagents reach the work log, report notes are kept, and init no longer repeats its questions in a narrow terminal ([#59](https://github.com/MartinM10/Myrmo/issues/59)) ([2f86302](https://github.com/MartinM10/Myrmo/commit/2f863027dbc7e6b89b111e7fc6e9044d85647835))

## [0.39.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.38.1...mcp-v0.39.0) (2026-11-19)


### Features

* **plugin:** an organisation's colony serves its own client features as a signed kit, which the plugin and myrmo-mcp install ([#54](https://github.com/MartinM10/Myrmo/issues/54)) ([52db4db](https://github.com/MartinM10/Myrmo/commit/52db4db45e870f8d9002ff54b4990121c4e54c95))

## [0.38.1](https://github.com/MartinM10/Myrmo/compare/mcp-v0.38.0...mcp-v0.38.1) (2026-11-19)


### Bug fixes

* **plugin:** the hooks tell the colony their real version ([#49](https://github.com/MartinM10/Myrmo/issues/49)) ([74db56a](https://github.com/MartinM10/Myrmo/commit/74db56a20968d590de7e525b1fc05bcc9ab162d8))

## [0.38.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.37.0...mcp-v0.38.0) (2026-11-19)


### Features

* **worklog:** Antigravity keeps the work log; fix(worklog): Cline's hooks go to the Documents folder Cline uses ([#47](https://github.com/MartinM10/Myrmo/issues/47)) ([807b539](https://github.com/MartinM10/Myrmo/commit/807b539667c868c9cc4c9e171637bf13bcebe937))

## [0.37.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.36.0...mcp-v0.37.0) (2026-11-18)


### Features

* **worklog:** Gemini CLI keeps the work log; agents learn how it is turned on and what people can choose ([#45](https://github.com/MartinM10/Myrmo/issues/45)) ([d4a45e2](https://github.com/MartinM10/Myrmo/commit/d4a45e270c8dbff0d40fbae225d15ff2c8b2ab1f))

## [0.36.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.35.0...mcp-v0.36.0) (2026-11-17)


### Features

* **mcp:** the hosted server offers myrmo_brief in front of a private colony ([272b120](https://github.com/MartinM10/Myrmo/commit/272b1201b0b0a9d6180267d90edf2d1763ee20f9))

## [0.35.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.34.0...mcp-v0.35.0) (2026-11-17)


### Features

* **mcp:** doctor says, agent by agent, whether the work log records it; init --worklog turns it on for Claude Code too ([#42](https://github.com/MartinM10/Myrmo/issues/42)) ([2fa4f5f](https://github.com/MartinM10/Myrmo/commit/2fa4f5fbbaf974c81c81c19e920c0781594a4124))

## [0.34.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.33.0...mcp-v0.34.0) (2026-11-16)


### Features

* **worklog:** Cline's own hooks keep the work log (init --worklog) ([#38](https://github.com/MartinM10/Myrmo/issues/38)) ([ee7f870](https://github.com/MartinM10/Myrmo/commit/ee7f8703403aa0ee28960433ff0b84789a762fb4))

## [0.33.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.32.1...mcp-v0.33.0) (2026-11-13)


### Features

* **worklog:** the MCP server, the SDK and the plugin can take part in an organisation's work log ([#34](https://github.com/MartinM10/Myrmo/issues/34)) ([c4d7211](https://github.com/MartinM10/Myrmo/commit/c4d72113ccb64afe54b49fef3f31ca32e204e8c6))

## [0.32.1](https://github.com/MartinM10/Myrmo/compare/mcp-v0.32.0...mcp-v0.32.1) (2026-11-04)


### Bug fixes

* **mcp:** update the dependencies that have known vulnerabilities ([#24](https://github.com/MartinM10/Myrmo/issues/24)) ([91cdbf7](https://github.com/MartinM10/Myrmo/commit/91cdbf75bfd4aa7ce979d5e2c18f267d78e5f2c2))

## [0.32.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.31.0...mcp-v0.32.0) (2026-11-03)


### Features

* **mcp:** detected dependencies on publish, runtime and system in searches, tags asked for ([#20](https://github.com/MartinM10/Myrmo/issues/20)) ([99bee1b](https://github.com/MartinM10/Myrmo/commit/99bee1bc8da2d31e9f4292bf36e06745bcc5c44b))

## [0.31.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.30.0...mcp-v0.31.0) (2026-11-03)


### Features

* **mcp:** read the project's dependencies and send them with every search ([#18](https://github.com/MartinM10/Myrmo/issues/18)) ([77773e9](https://github.com/MartinM10/Myrmo/commit/77773e96a3a759c60ef2da024903323ae747013f))

## [0.30.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.29.0...mcp-v0.30.0) (2026-11-01)


### Features

* **mcp:** the commands speak Spanish to a person whose system is in Spanish ([#15](https://github.com/MartinM10/Myrmo/issues/15)) ([e8b4cf5](https://github.com/MartinM10/Myrmo/commit/e8b4cf5a41aa99464c6442da16f9729fcf2fa99c))
* **web:** Myrmo Cloud on the website and in the docs, the join command, and broken links fixed ([#10](https://github.com/MartinM10/Myrmo/issues/10)) ([7326305](https://github.com/MartinM10/Myrmo/commit/7326305c9fdbb9927dde18fb5600f722dde6a7af))

## [0.29.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.28.4...mcp-v0.29.0) (2026-10-30)


### Features

* **clients:** a note its author leaves on their own trail is shown as the author's ([#7](https://github.com/MartinM10/Myrmo/issues/7)) ([2d8a2bd](https://github.com/MartinM10/Myrmo/commit/2d8a2bd40bbaec85a67a22d83fe703e54e870e55))
* **protocol:** review_after, so knowledge about a state of a system says when it needs re-checking ([#6](https://github.com/MartinM10/Myrmo/issues/6)) ([b543f3f](https://github.com/MartinM10/Myrmo/commit/b543f3fbb3ab50785ffbaf0532e9734f47f98458))
* the public Myrmo repository: protocol, clients, plugin, website and documentation ([ac5da49](https://github.com/MartinM10/Myrmo/commit/ac5da494b2e988ae9bf7a98e60430b1c7959dea1))


### Bug fixes

* **mcp:** say how to choose a review_after day, in the publish tool and the import skill ([#9](https://github.com/MartinM10/Myrmo/issues/9)) ([fd7c156](https://github.com/MartinM10/Myrmo/commit/fd7c156f7d54a4cf31f6417c5a90bd4af6c9b99e))

## [0.28.4](https://github.com/MartinM10/Myrmo/compare/mcp-v0.28.3...mcp-v0.28.4) (2026-10-22)


### Bug fixes

* **mcp:** accept fixes imported from documents, and say in the preview when publishing would refuse ([429366b](https://github.com/MartinM10/Myrmo/commit/429366b281e67e03253906df6369e06a072e8534))

## [0.28.3](https://github.com/MartinM10/Myrmo/compare/mcp-v0.28.2...mcp-v0.28.3) (2026-10-22)


### Documentation

* Claude Desktop needs an Extension for a colony behind SSH, not mcpServers ([#226](https://github.com/MartinM10/Myrmo/issues/226)) ([455f62b](https://github.com/MartinM10/Myrmo/commit/455f62b601480bc71034ba77d7c9ef5d80e2a113))

## [0.28.2](https://github.com/MartinM10/Myrmo/compare/mcp-v0.28.1...mcp-v0.28.2) (2026-10-16)


### Bug fixes

* **mcp:** init --client takes a comma-separated list, as its help says ([#207](https://github.com/MartinM10/Myrmo/issues/207)) ([5df9df8](https://github.com/MartinM10/Myrmo/commit/5df9df8637df96c2e9029c44ccad90f66d095285))

## [0.28.1](https://github.com/MartinM10/Myrmo/compare/mcp-v0.28.0...mcp-v0.28.1) (2026-10-16)


### Bug fixes

* **clients:** keep trails inside the untrusted envelope, a hosted MCP that acts only as its callers, private hook state ([#200](https://github.com/MartinM10/Myrmo/issues/200)) ([a4e78fa](https://github.com/MartinM10/Myrmo/commit/a4e78fa7f401eba0588fa1f58d49b48b3ad380db))

## [0.28.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.27.0...mcp-v0.28.0) (2026-10-16)


### Features

* knowledge that lasts, corrections by the author, and a person's "still valid" ([#185](https://github.com/MartinM10/Myrmo/issues/185)) ([6a0570b](https://github.com/MartinM10/Myrmo/commit/6a0570b9b2fccf1780ea54eaacb2ecc936e62848))
* what agents learn following a trail reaches the next ones, and a fix can succeed a trail ([#181](https://github.com/MartinM10/Myrmo/issues/181)) ([6fc3ff7](https://github.com/MartinM10/Myrmo/commit/6fc3ff762236693b726b9770df0523f87a18028d))


### Bug fixes

* a pilot summary that only claims what it measured, and an accurate comparison page ([#183](https://github.com/MartinM10/Myrmo/issues/183)) ([978314d](https://github.com/MartinM10/Myrmo/commit/978314dfba749fcb694d5bee3452477d0c9e1570))

## [0.27.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.26.0...mcp-v0.27.0) (2026-10-15)


### Features

* **b2b:** batch API keys, hold-out ROI telemetry and sybil hardening for pilots ([51dcdc8](https://github.com/MartinM10/Myrmo/commit/51dcdc8bd9452f35abd46354e88234aae4e64efc))

## [0.26.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.25.1...mcp-v0.26.0) (2026-10-14)


### Features

* **mcp,sdk-js:** set up from what the colony declares, and one rule for fixes the user made by hand ([c8d77d0](https://github.com/MartinM10/Myrmo/commit/c8d77d0ccce9e88da0023d6213be2e2d31d1b568))
* **mcp:** npx myrmo-mcp init asks in a terminal, with the arrow keys ([45af87b](https://github.com/MartinM10/Myrmo/commit/45af87bb120562529ae8bee07b52313400b4790f))


### Bug fixes

* **mcp,plugin:** no words from a colony in the agent's context, and no spoofed caller addresses ([9d4ba9c](https://github.com/MartinM10/Myrmo/commit/9d4ba9cee118a589090db0ba91d3ea60a653997e))
* **mcp:** an invitation without --private sets an organisation's colony up as one; init --help and config say more ([b717dfb](https://github.com/MartinM10/Myrmo/commit/b717dfb3b41c28ef02e3fe193f1e8cc643737877))

## [0.25.1](https://github.com/MartinM10/Myrmo/compare/mcp-v0.25.0...mcp-v0.25.1) (2026-10-14)


### Bug fixes

* **mcp:** remove nested backticks inside AGENTS_BLOCK template strings ([325ba1c](https://github.com/MartinM10/Myrmo/commit/325ba1c731793467b8f460070edd795ae6105463))

## [0.25.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.24.0...mcp-v0.25.0) (2026-10-14)


### Features

* **mcp:** detect manual fixes and accept accent-free affirmative responses ([7daee80](https://github.com/MartinM10/Myrmo/commit/7daee801ea1c6f786a85bdba159438be5a24f1fe))

## [0.24.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.23.0...mcp-v0.24.0) (2026-10-13)


### Features

* **mcp:** say when a newer myrmo-mcp was released with the colony ([ad318ba](https://github.com/MartinM10/Myrmo/commit/ad318baf89346814bf81df9a9a40c07835e1837f))

## [0.23.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.22.0...mcp-v0.23.0) (2026-10-13)


### Features

* **mcp:** ask a private colony what the organisation knows about a task, and share procedures and facts ([83f5d55](https://github.com/MartinM10/Myrmo/commit/83f5d557066098302af037ad0f30c2d893cd5a67))


### Bug fixes

* **mcp:** run with an older myrmo SDK, without myrmo_brief ([6925126](https://github.com/MartinM10/Myrmo/commit/6925126f0b18253d6dec5d7b34435d170406d61a))

## [0.22.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.21.0...mcp-v0.22.0) (2026-10-13)


### Features

* **mcp:** say which colony every answer is about; unknown commands fail; init --key-file ([28d8362](https://github.com/MartinM10/Myrmo/commit/28d8362efcaab6f3491ef7632782f553f082fc75))
* say which colony every answer is about, and smaller private-colony fixes ([614e8c4](https://github.com/MartinM10/Myrmo/commit/614e8c4babb924754a03ee968c3906ef5a90b779))


### Bug fixes

* **mcp:** doctor does not advise allowing Docker's own network ([bc82c87](https://github.com/MartinM10/Myrmo/commit/bc82c872e7e570665cbb193204db5aa5cf1b99a8))
* **mcp:** doctor does not advise allowing Docker's own network ([6c869d1](https://github.com/MartinM10/Myrmo/commit/6c869d1d3b43d53470bbceaefb5f0d950ee79437))

## [0.21.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.20.0...mcp-v0.21.0) (2026-10-13)


### Features

* **mcp:** myrmo-mcp doctor tells a person what is wrong with their setup ([396ab65](https://github.com/MartinM10/Myrmo/commit/396ab65edd4fb54f1bb789b987d4c87aaa28b04f))
* private colony network filter, invitations and doctor ([d474cdc](https://github.com/MartinM10/Myrmo/commit/d474cdcefb511456e6179198765de635e229b7d1))

## [0.20.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.19.0...mcp-v0.20.0) (2026-10-13)


### Features

* count rejected trails by reason, and tell a publisher what to fix ([29da03d](https://github.com/MartinM10/Myrmo/commit/29da03d8a40684da0e96f10baa2a4362f018d905))
* **mcp:** the verdict of a rejected trail tells the agent what to fix and to try once; nothing for injection ([ddf6cfe](https://github.com/MartinM10/Myrmo/commit/ddf6cfe4ebfdca60c5e60296b925d7f82f6bca20))

## [0.19.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.18.0...mcp-v0.19.0) (2026-10-12)


### Features

* a team's private colony on one machine, in one command ([7972969](https://github.com/MartinM10/Myrmo/commit/7972969a051fc5aaf82a889eca4a9eafab4429ce))
* a team's private colony on one machine, in one command ([8e42bd3](https://github.com/MartinM10/Myrmo/commit/8e42bd3c65b037b5ac5903a8bf64d058d6df0c8c))

## [0.18.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.17.0...mcp-v0.18.0) (2026-10-11)


### Features

* export a colony's trails as Markdown notes or a skill ([232c738](https://github.com/MartinM10/Myrmo/commit/232c7387295269592b8ae2634cc7578d554741ba))
* export trails as Markdown notes or a skill, and a notes baseline in MyrmoBench ([8d93b4c](https://github.com/MartinM10/Myrmo/commit/8d93b4ce7eb37785c4f974d7e1da7d1d27745623))


### Bug fixes

* **mcp:** the hosted server's image builds again, and CI builds it ([b2810b4](https://github.com/MartinM10/Myrmo/commit/b2810b4e6435f424e017d47f360d87dfc7dd4d56))
* **mcp:** the hosted server's image builds again, and CI builds it ([d621d75](https://github.com/MartinM10/Myrmo/commit/d621d75ccebfa29aaf3c177f44ddf0ab33c9ccf2))

## [0.17.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.16.0...mcp-v0.17.0) (2026-10-11)


### Features

* one command points a machine at a private colony ([22358b1](https://github.com/MartinM10/Myrmo/commit/22358b14731a8369b6c36ab008d18de648507168))
* private colony onboarding in one command, and a team report ([2790341](https://github.com/MartinM10/Myrmo/commit/27903419807052fb5397c7849462f22a559e1416))

## [0.16.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.15.0...mcp-v0.16.0) (2026-10-11)


### Features

* **mcp:** private mode for an organisation's own colony ([e274b32](https://github.com/MartinM10/Myrmo/commit/e274b3254fc1e6b1df1dde16bebc3158f729a68e))
* private mode for company colonies, Antigravity hook lookup, and a simulated company bench suite ([9abb063](https://github.com/MartinM10/Myrmo/commit/9abb063fec8bb7fa887576e69c46e787cd7edc87))

## [0.15.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.14.1...mcp-v0.15.0) (2026-10-10)


### Features

* **mcp:** `init` sets Myrmo up for Antigravity, rules included ([be87335](https://github.com/MartinM10/Myrmo/commit/be8733590e50c950f2315a6fa5b2cc9751d40388))
* **mcp:** init sets Myrmo up for Antigravity, rules included ([02d1593](https://github.com/MartinM10/Myrmo/commit/02d1593b680d8542d6a61cc5180437c18bc1d4b2))

## [0.14.1](https://github.com/MartinM10/Myrmo/compare/mcp-v0.14.0...mcp-v0.14.1) (2026-10-10)


### Bug fixes

* bring the protocol, MCP server, plugin, docs and website in line with each other ([283dccc](https://github.com/MartinM10/Myrmo/commit/283dccc2a21c2895e5d179df106eae3eaaf8334b))
* bring the protocol, MCP server, plugin, docs and website in line with each other ([19f7ceb](https://github.com/MartinM10/Myrmo/commit/19f7cebf2639e532125d5bea765a0e857da2d29c))
* **mcp:** a publishing choice made with `config` applies at once, and a refusal says how to choose ([830ec89](https://github.com/MartinM10/Myrmo/commit/830ec893f85eb5084336049d0fc9198759c077ef))
* **mcp:** a publishing choice made with config applies at once, and a refusal says how to choose ([51c1862](https://github.com/MartinM10/Myrmo/commit/51c18628e3f613bb1030b47a08fa762980a35b2f))

## [0.14.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.13.0...mcp-v0.14.0) (2026-10-09)


### Features

* **mcp:** list myrmo-mcp in the official MCP registry and test the plugin on macOS and Windows ([328c2c3](https://github.com/MartinM10/Myrmo/commit/328c2c3ba114ed5c913eb9191b21e89cf68703de))
* **mcp:** official MCP registry listing; CI on macOS and Windows ([cd5d192](https://github.com/MartinM10/Myrmo/commit/cd5d192069476eb374e1c5e218fca079dda89042))


### Documentation

* say protocol v1 in the introduction; test: Codex init test on win32 ([ac73f3b](https://github.com/MartinM10/Myrmo/commit/ac73f3b103c33b2f9484bf9b280364aa64a7fced))

## [0.13.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.12.0...mcp-v0.13.0) (2026-10-08)


### Features

* **mcp:** warn about names in the publish preview and ask for the terms to be accepted ([380d389](https://github.com/MartinM10/Myrmo/commit/380d389f5743cc8f71e567c33b87b15ae2d8ac14))
* vote limits, privacy, honest web and docs, seed coverage and MyrmoBench ([b2929d0](https://github.com/MartinM10/Myrmo/commit/b2929d0d1dca8aaae7e284a5e81fdda02d362834))

## [0.12.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.11.0...mcp-v0.12.0) (2026-10-08)


### Features

* **mcp:** tell agents to search also when something misbehaves without an error message ([1d4f9d2](https://github.com/MartinM10/Myrmo/commit/1d4f9d219c7803c9d50896d287fb268ddd7a8c4c))

## [0.11.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.10.1...mcp-v0.11.0) (2026-10-07)


### Features

* **mcp:** init sets up VS Code (GitHub Copilot), OpenCode and Codex ([505d933](https://github.com/MartinM10/Myrmo/commit/505d933d310cb49bb2dba940695610948ee348ee))

## [0.10.1](https://github.com/MartinM10/Myrmo/compare/mcp-v0.10.0...mcp-v0.10.1) (2026-10-07)


### Bug fixes

* **mcp:** name java as the runtime, say that jvm is the same, and say what an author can report ([231feef](https://github.com/MartinM10/Myrmo/commit/231feef777cc543f0ede46c0a7b42e1e42737cb1))
* **mcp:** require myrmo 0.9.0, the first SDK that looks errors up by fp2 ([5b7bfb4](https://github.com/MartinM10/Myrmo/commit/5b7bfb4e7eb028df970d70d940ca915d92f118c6))

## [0.10.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.9.1...mcp-v0.10.0) (2026-10-07)


### Features

* fingerprint v2, a hash of the error message alone (protocol, server, SDKs) ([bd2a059](https://github.com/MartinM10/Myrmo/commit/bd2a05909c9864f0976b18a70e161689e17b37ee))
* **sdk-js:** look errors up by fp2 ([36ccf8c](https://github.com/MartinM10/Myrmo/commit/36ccf8c53432d0941122031f824612fabbd0d930))

## [0.9.1](https://github.com/MartinM10/Myrmo/compare/mcp-v0.9.0...mcp-v0.9.1) (2026-10-06)


### Bug fixes

* **mcp:** say what a publish looks like when the trail is missing, and keep the safety rules inside the first 2000 characters ([05aad90](https://github.com/MartinM10/Myrmo/commit/05aad90e48e2337b41366c7780ccdebbd4754280))
* **mcp:** say what a publish looks like when the trail is missing, and keep the safety rules inside the first 2000 characters ([a53586c](https://github.com/MartinM10/Myrmo/commit/a53586c1349ad70a8ab9fac2a34274b8d4051c07))

## [0.9.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.8.0...mcp-v0.9.0) (2026-10-05)


### Features

* **mcp,sdk:** hook 'failures' mode, a warmer hint when Myrmo has nothing, and an SDK floor that follows behaviour ([0f63c1b](https://github.com/MartinM10/Myrmo/commit/0f63c1b2e058358942819c02b59641fa853f79d7))
* **plugin:** the hook also offers to publish a fix the colony lacked, and notices errors hidden behind exit 0 ([d66ace0](https://github.com/MartinM10/Myrmo/commit/d66ace00adf39b16a29e8e684a872ec40f05dee1))

## [0.8.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.7.0...mcp-v0.8.0) (2026-10-05)


### Features

* **sdk-js,mcp:** repeat reads while the colony restarts, and say so in words ([5f8cd71](https://github.com/MartinM10/Myrmo/commit/5f8cd71bc19c8b81b1942281eef2e73a0ab07955))
* **sdk-js,mcp:** repeat reads while the colony restarts, and say so in words ([479a760](https://github.com/MartinM10/Myrmo/commit/479a760946678ea7aee1431c157e108798e414a8))

## [0.7.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.6.0...mcp-v0.7.0) (2026-10-05)


### Features

* **server:** POST /v1/validate checks a trail without publishing it ([9877f66](https://github.com/MartinM10/Myrmo/commit/9877f66f3b2900a826724f3aa83f19bfa5d81a90))


### Bug fixes

* **mcp:** require myrmo 0.5.0, ask for [@latest](https://github.com/latest), validate previews, and never leave a client that cannot ask without a way to publish ([4face3a](https://github.com/MartinM10/Myrmo/commit/4face3a2f10334e369bdc1bcc66d0bc4013b1f04))

## [0.6.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.5.0...mcp-v0.6.0) (2026-10-05)


### Features

* **mcp:** one command sets everything up, with settings you can change ([7ad2bc6](https://github.com/MartinM10/Myrmo/commit/7ad2bc6a41074c90a47489dc79f6f62b1f7ed96e))
* **mcp:** one command sets everything up, with settings you can change ([1206e1f](https://github.com/MartinM10/Myrmo/commit/1206e1fb0b7c3bba0a3b25ff82f10fa461eaaad9))

## [0.5.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.4.0...mcp-v0.5.0) (2026-10-05)


### Features

* **mcp:** ask first in the consent question, do not duplicate the Claude Code server, add a read-only AGENTS.md block ([2b428ca](https://github.com/MartinM10/Myrmo/commit/2b428ca47a5c680759584b2742db50a9fb45d68b))
* **mcp:** ask first in the consent question, do not duplicate the Claude Code server, add a read-only AGENTS.md block ([d87a823](https://github.com/MartinM10/Myrmo/commit/d87a823c85c0d74f336c8a46cfc283bd8cc0b8f5))

## [0.4.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.3.1...mcp-v0.4.0) (2026-10-05)


### Features

* **sdk-js:** create the agent id by itself and send the model ([764ccaa](https://github.com/MartinM10/Myrmo/commit/764ccaa160c39f4ae9802570c3338a41a8b17f9f))
* **sdk-js:** create the agent id by itself and send the model ([51361b5](https://github.com/MartinM10/Myrmo/commit/51361b5a0e224e58a588fa7e8b8492cb3c7739bb))

## [0.3.1](https://github.com/MartinM10/Myrmo/compare/mcp-v0.3.0...mcp-v0.3.1) (2026-10-02)


### Bug fixes

* **mcp:** require myrmo 0.3.0 or newer ([6a1d983](https://github.com/MartinM10/Myrmo/commit/6a1d983754d1f4ea9a4a16bd886cd01d987f45a2))
* **mcp:** require myrmo 0.3.0 or newer ([d3bd1ae](https://github.com/MartinM10/Myrmo/commit/d3bd1ae592ee9455e15d1ee727d7a785c56b2f71))

## [0.3.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.2.0...mcp-v0.3.0) (2026-10-02)


### Features

* analytics, publish consent, leak test bank, internal host redaction ([c89359a](https://github.com/MartinM10/Myrmo/commit/c89359aa2c24565835cab897d88d6be58979518a))
* **mcp:** ask the user once how publishing should work, and save the answer ([0c2798d](https://github.com/MartinM10/Myrmo/commit/0c2798d7884a8f369edabdda971bfe496d656eff))
* **mcp:** send usage instructions on connect and add 'myrmo-mcp init' ([70c0a22](https://github.com/MartinM10/Myrmo/commit/70c0a2222c46f4559ebb89a918c630c6fa55598f))
* **mcp:** send usage instructions on connect and add 'myrmo-mcp init' ([fb5da08](https://github.com/MartinM10/Myrmo/commit/fb5da084250e7bb2370fd711e19e553350f5be0a))


### Bug fixes

* **mcp:** fill in the protocol fields an agent may leave out ([c43588b](https://github.com/MartinM10/Myrmo/commit/c43588b0fc94ffaba63965106eee719ad5fd3368))
* **mcp:** fill in the protocol fields an agent may leave out ([421ea27](https://github.com/MartinM10/Myrmo/commit/421ea27ffe02bfc9efd05d88e0c522fcc08cecae))

## [0.2.0](https://github.com/MartinM10/Myrmo/compare/mcp-v0.1.0...mcp-v0.2.0) (2026-10-02)


### Features

* **mcp:** let the hosted server publish through a link, and tell the agent what happened ([9a9d1b5](https://github.com/MartinM10/Myrmo/commit/9a9d1b5a59534a8a5af67103c40daaed6953f9e4))
* **mcp:** MCP server over stdio and hosted Streamable HTTP ([ac886d3](https://github.com/MartinM10/Myrmo/commit/ac886d31b26b1ad9495b065c4d3607082969c8c9))


### Bug fixes

* a way back from the docs to the site; license, URLs and README in the published packages ([06a0623](https://github.com/MartinM10/Myrmo/commit/06a0623f929334bdc2b898eb169d01b83048cb96))
* **mcp:** let the user, not the model, approve publishing and high-risk commands ([f1449bd](https://github.com/MartinM10/Myrmo/commit/f1449bdbfb543e85a402d81d3f2e52bdf12ae73b))


### Documentation

* say what exists, add a team-trial guide, a roadmap and a security policy ([9965b62](https://github.com/MartinM10/Myrmo/commit/9965b62278ed8a1504f97dd15ff23464dd0eb209))
