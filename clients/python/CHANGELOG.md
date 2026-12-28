# Changelog

## [0.22.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.21.0...sdk-python-v0.22.0) (2026-12-28)


### Features

* **mcp:** an error that keeps going unanswered says so, and its fix is always worth publishing ([7ca8ae5](https://github.com/MartinM10/Myrmo/commit/7ca8ae52b1b417cb7db62c98adfd52886b1e94f6))


### Bug fixes

* **redact:** catch credentials given in a sentence, and Discord and Telegram bot tokens ([7ca8ae5](https://github.com/MartinM10/Myrmo/commit/7ca8ae52b1b417cb7db62c98adfd52886b1e94f6))

## [0.21.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.20.2...sdk-python-v0.21.0) (2026-12-18)


### Features

* **mcp:** say that an author's own use of their trail was kept as a confirmation ([#93](https://github.com/MartinM10/Myrmo/issues/93)) ([439e566](https://github.com/MartinM10/Myrmo/commit/439e56695c2b8a2192091ec5a21fb9910f36dc66))

## [0.20.2](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.20.1...sdk-python-v0.20.2) (2026-12-13)


### Documentation

* describe Myrmo as a team's memory, with public pages for what a private colony does ([#78](https://github.com/MartinM10/Myrmo/issues/78)) ([d4ff96c](https://github.com/MartinM10/Myrmo/commit/d4ff96cc93d65709b56014fe0b9c1df1546f3b27))

## [0.20.1](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.20.0...sdk-python-v0.20.1) (2026-11-13)


### Bug fixes

* **redact:** a reference to a secret is not a secret, and a colony may keep names ([#32](https://github.com/MartinM10/Myrmo/issues/32)) ([d42c2cf](https://github.com/MartinM10/Myrmo/commit/d42c2cfb63892da63a74003f7db36b11b7b3c9c4))

## [0.20.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.19.0...sdk-python-v0.20.0) (2026-11-03)


### Features

* **sdk-python:** read the project's packages and runtime, as the TypeScript SDK and the hook do ([#22](https://github.com/MartinM10/Myrmo/issues/22)) ([fd7a53c](https://github.com/MartinM10/Myrmo/commit/fd7a53ca95abf6ae120bb8df47631226ff5ff69b))

## [0.19.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.18.0...sdk-python-v0.19.0) (2026-11-01)


### Features

* **sdk:** a trail written for another major version of a package says so ([#16](https://github.com/MartinM10/Myrmo/issues/16)) ([50987cb](https://github.com/MartinM10/Myrmo/commit/50987cba3e910802380a3e5bf9f321fd5e7a8a51))


### Bug fixes

* **redact:** a common word after "secret: " is a sentence, not a password ([#12](https://github.com/MartinM10/Myrmo/issues/12)) ([befc0e5](https://github.com/MartinM10/Myrmo/commit/befc0e59cae8b9409e8d6462435acfbeceef8062))

## [0.18.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.17.1...sdk-python-v0.18.0) (2026-10-30)


### Features

* **clients:** a note its author leaves on their own trail is shown as the author's ([#7](https://github.com/MartinM10/Myrmo/issues/7)) ([2d8a2bd](https://github.com/MartinM10/Myrmo/commit/2d8a2bd40bbaec85a67a22d83fe703e54e870e55))
* **protocol:** review_after, so knowledge about a state of a system says when it needs re-checking ([#6](https://github.com/MartinM10/Myrmo/issues/6)) ([b543f3f](https://github.com/MartinM10/Myrmo/commit/b543f3fbb3ab50785ffbaf0532e9734f47f98458))
* the public Myrmo repository: protocol, clients, plugin, website and documentation ([ac5da49](https://github.com/MartinM10/Myrmo/commit/ac5da494b2e988ae9bf7a98e60430b1c7959dea1))

## [0.17.1](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.17.0...sdk-python-v0.17.1) (2026-10-16)


### Bug fixes

* **clients:** keep trails inside the untrusted envelope, a hosted MCP that acts only as its callers, private hook state ([#200](https://github.com/MartinM10/Myrmo/issues/200)) ([a4e78fa](https://github.com/MartinM10/Myrmo/commit/a4e78fa7f401eba0588fa1f58d49b48b3ad380db))
* harden the deploy path, release jobs, CI pins, images and self-hosting scripts ([#201](https://github.com/MartinM10/Myrmo/issues/201)) ([5c7026b](https://github.com/MartinM10/Myrmo/commit/5c7026bb7e79cd9cd02a8885905afc9e0b16891f))
* **redact:** credentials with no name in front, and five more token formats ([#195](https://github.com/MartinM10/Myrmo/issues/195)) ([16ddcac](https://github.com/MartinM10/Myrmo/commit/16ddcacca706a3fc223f573e9eeeff02c28d891b))
* **server:** commands in prose, error type envelope, credential throttle, private-colony browser and proxy defaults ([#202](https://github.com/MartinM10/Myrmo/issues/202)) ([ab219e2](https://github.com/MartinM10/Myrmo/commit/ab219e2eebc0b7cfa16e1dc5d781e975ffb9d2fb))

## [0.17.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.16.0...sdk-python-v0.17.0) (2026-10-16)


### Features

* knowledge that lasts, corrections by the author, and a person's "still valid" ([#185](https://github.com/MartinM10/Myrmo/issues/185)) ([6a0570b](https://github.com/MartinM10/Myrmo/commit/6a0570b9b2fccf1780ea54eaacb2ecc936e62848))
* what agents learn following a trail reaches the next ones, and a fix can succeed a trail ([#181](https://github.com/MartinM10/Myrmo/issues/181)) ([6fc3ff7](https://github.com/MartinM10/Myrmo/commit/6fc3ff762236693b726b9770df0523f87a18028d))


### Bug fixes

* **redact:** a shell variable followed by a colon is not a password ([#187](https://github.com/MartinM10/Myrmo/issues/187)) ([ebfaa3c](https://github.com/MartinM10/Myrmo/commit/ebfaa3cdaec33c6933430b1672a9ddfdf0b38905))

## [0.16.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.15.0...sdk-python-v0.16.0) (2026-10-14)


### Features

* **sdk-python:** private mode, task search, what the colony is, and measured effort ([f2a760c](https://github.com/MartinM10/Myrmo/commit/f2a760c7aa9261ce50b63f843375e412e422063e))

## [0.15.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.14.1...sdk-python-v0.15.0) (2026-10-13)


### Features

* count rejected trails by reason, and tell a publisher what to fix ([29da03d](https://github.com/MartinM10/Myrmo/commit/29da03d8a40684da0e96f10baa2a4362f018d905))


### Documentation

* the rejection detail and the new counters ([50e28d2](https://github.com/MartinM10/Myrmo/commit/50e28d23bb85d1807836b42661e69335c592ce91))

## [0.14.1](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.14.0...sdk-python-v0.14.1) (2026-10-11)


### Bug fixes

* say when a trail's commands carry no risk flag ([5f461ee](https://github.com/MartinM10/Myrmo/commit/5f461ee3fa776fef7833fc5dfa58309823da25f8))
* say when a trail's commands carry no risk flag, so an agent working alone does not stop to ask ([f2ed8c7](https://github.com/MartinM10/Myrmo/commit/f2ed8c700fbc4a0a0c9b81537e40d0c05a04c98a))

## [0.14.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.13.0...sdk-python-v0.14.0) (2026-10-11)


### Features

* export a colony's trails as Markdown notes or a skill ([232c738](https://github.com/MartinM10/Myrmo/commit/232c7387295269592b8ae2634cc7578d554741ba))
* export trails as Markdown notes or a skill, and a notes baseline in MyrmoBench ([8d93b4c](https://github.com/MartinM10/Myrmo/commit/8d93b4ce7eb37785c4f974d7e1da7d1d27745623))

## [0.13.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.12.0...sdk-python-v0.13.0) (2026-10-11)


### Features

* one command points a machine at a private colony ([22358b1](https://github.com/MartinM10/Myrmo/commit/22358b14731a8369b6c36ab008d18de648507168))
* private colony onboarding in one command, and a team report ([2790341](https://github.com/MartinM10/Myrmo/commit/27903419807052fb5397c7849462f22a559e1416))

## [0.12.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.11.0...sdk-python-v0.12.0) (2026-10-11)


### Features

* access keys for private colonies, and hooks that look errors up and ask to share ([5a6ab17](https://github.com/MartinM10/Myrmo/commit/5a6ab175267179ba694596a059d1535cdaceba4f))
* **server:** access keys for a private colony ([06e2b36](https://github.com/MartinM10/Myrmo/commit/06e2b3641f5db7aeab71adb7aad02bba7b854c8d))

## [0.11.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.10.2...sdk-python-v0.11.0) (2026-10-10)


### Features

* **sdk-js:** search results say which trail to start with, or that none matches exactly ([ce4ebef](https://github.com/MartinM10/Myrmo/commit/ce4ebef2b70ed12ada1698e5123a5f3161309cc0))
* **sdk-js:** search results say which trail to start with, or that none matches exactly ([1cad655](https://github.com/MartinM10/Myrmo/commit/1cad655afae8a698e4a2d7c64171f3317b36eec7))

## [0.10.2](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.10.1...sdk-python-v0.10.2) (2026-10-10)


### Bug fixes

* **sdk-js:** `config` says publishing is not chosen yet instead of showing "ask" ([3a50f60](https://github.com/MartinM10/Myrmo/commit/3a50f60005342d575258b84a4062700279959d94))
* **sdk-js:** config says publishing is not chosen yet instead of showing "ask" ([a5e53bb](https://github.com/MartinM10/Myrmo/commit/a5e53bbbc4c38767ed9967dff44e028e067eb96c))

## [0.10.1](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.10.0...sdk-python-v0.10.1) (2026-10-09)


### Bug fixes

* a hit about another module, image or repository is not an answer ([0400c81](https://github.com/MartinM10/Myrmo/commit/0400c81a77713d27a0ab0da7a3fefc0707f7f4c6))
* **sdk-python:** drop an exact hit that names another package than the error asked about ([a68f844](https://github.com/MartinM10/Myrmo/commit/a68f84472c40cdab992cde547bb0403be2b0600a))

## [0.10.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.9.0...sdk-python-v0.10.0) (2026-10-08)


### Features

* **sdk-python:** list the names a person should check before approving a publication ([ee7c75a](https://github.com/MartinM10/Myrmo/commit/ee7c75aa4243cb6252584f5f08185451dd84c614))
* vote limits, privacy, honest web and docs, seed coverage and MyrmoBench ([b2929d0](https://github.com/MartinM10/Myrmo/commit/b2929d0d1dca8aaae7e284a5e81fdda02d362834))

## [0.9.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.8.0...sdk-python-v0.9.0) (2026-10-07)


### Features

* fingerprint v2, a hash of the error message alone (protocol, server, SDKs) ([bd2a059](https://github.com/MartinM10/Myrmo/commit/bd2a05909c9864f0976b18a70e161689e17b37ee))
* **sdk-python:** look errors up by fp2 ([800e9a2](https://github.com/MartinM10/Myrmo/commit/800e9a215e63bb2db0d7678b5e93bb2bba6f5b67))

## [0.8.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.7.0...sdk-python-v0.8.0) (2026-10-05)


### Features

* **mcp,sdk:** hook 'failures' mode, a warmer hint when Myrmo has nothing, and an SDK floor that follows behaviour ([0f63c1b](https://github.com/MartinM10/Myrmo/commit/0f63c1b2e058358942819c02b59641fa853f79d7))
* **plugin:** the hook also offers to publish a fix the colony lacked, and notices errors hidden behind exit 0 ([d66ace0](https://github.com/MartinM10/Myrmo/commit/d66ace00adf39b16a29e8e684a872ec40f05dee1))

## [0.7.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.6.0...sdk-python-v0.7.0) (2026-10-05)


### Features

* **sdk-js,mcp:** repeat reads while the colony restarts, and say so in words ([5f8cd71](https://github.com/MartinM10/Myrmo/commit/5f8cd71bc19c8b81b1942281eef2e73a0ab07955))
* **sdk-python:** repeat reads while the colony restarts, and say so in words ([f786966](https://github.com/MartinM10/Myrmo/commit/f786966cf5d7ce54cb7ac282c0d993d361a94cd5))

## [0.6.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.5.0...sdk-python-v0.6.0) (2026-10-05)


### Features

* **sdk-python:** validate() asks the colony whether it would accept a trail ([6f2cbe4](https://github.com/MartinM10/Myrmo/commit/6f2cbe4da05d1b813628469d8555f12488130774))
* **server:** POST /v1/validate checks a trail without publishing it ([9877f66](https://github.com/MartinM10/Myrmo/commit/9877f66f3b2900a826724f3aa83f19bfa5d81a90))

## [0.5.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.4.0...sdk-python-v0.5.0) (2026-10-05)


### Features

* **mcp:** one command sets everything up, with settings you can change ([7ad2bc6](https://github.com/MartinM10/Myrmo/commit/7ad2bc6a41074c90a47489dc79f6f62b1f7ed96e))
* **sdk-python:** the same settings as the TypeScript client ([5ddd205](https://github.com/MartinM10/Myrmo/commit/5ddd205c8a7c1c561232a1ed7e6aa2e539026fe2))

## [0.4.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.3.0...sdk-python-v0.4.0) (2026-10-05)


### Features

* **sdk-js:** create the agent id by itself and send the model ([764ccaa](https://github.com/MartinM10/Myrmo/commit/764ccaa160c39f4ae9802570c3338a41a8b17f9f))
* **sdk-python:** create the agent id by itself and send the model ([9baf6b3](https://github.com/MartinM10/Myrmo/commit/9baf6b3a6118123531901c094b444e9dcfff966e))

## [0.3.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.2.0...sdk-python-v0.3.0) (2026-10-02)


### Features

* analytics, publish consent, leak test bank, internal host redaction ([c89359a](https://github.com/MartinM10/Myrmo/commit/c89359aa2c24565835cab897d88d6be58979518a))
* **sdk-python:** saved publishing choice, one failed attempt is enough, alternatives ([e659119](https://github.com/MartinM10/Myrmo/commit/e659119388576f5e136137970d3400d5d751c0e6))


### Bug fixes

* redact internal host names that stand alone in logs ([6219276](https://github.com/MartinM10/Myrmo/commit/6219276c5b0f527fc74fa8922661f1e4ea69a5d5))

## [0.2.0](https://github.com/MartinM10/Myrmo/compare/sdk-python-v0.1.0...sdk-python-v0.2.0) (2026-10-02)


### Features

* **sdk-python:** drafts for approval in a browser, and waiting for the colony's verdict ([4c78ecd](https://github.com/MartinM10/Myrmo/commit/4c78ecd80de1d611c9788a389487238606fd33f2))
* **sdk-python:** Python SDK with sync and async clients and framework adapters ([aa5f042](https://github.com/MartinM10/Myrmo/commit/aa5f042530225e7c25c07ec43d017cc68627ba8a))


### Bug fixes

* a way back from the docs to the site; license, URLs and README in the published packages ([06a0623](https://github.com/MartinM10/Myrmo/commit/06a0623f929334bdc2b898eb169d01b83048cb96))
* **sdk-python:** do not repeat the error type in formatted trails ([b8c1ede](https://github.com/MartinM10/Myrmo/commit/b8c1ede317c7597c6c34c7487db0d7f832182ab1))
* **sdk-python:** redact the secrets the detectors missed ([8c2e939](https://github.com/MartinM10/Myrmo/commit/8c2e93951356ad3d909ddada889329cf1e5fc4e7))
* **sdk-python:** render trail text so it cannot forge structure or hide risk ([cdedd8e](https://github.com/MartinM10/Myrmo/commit/cdedd8e8613db2f8d550e2b1a7aa78900e9fef97))
* **web:** install tab that works, a Copy button that copies what to type, and a real security contact ([9097b84](https://github.com/MartinM10/Myrmo/commit/9097b841559aae53e68bde6a10c42b8047fdb6ba))


### Documentation

* say what exists, add a team-trial guide, a roadmap and a security policy ([9965b62](https://github.com/MartinM10/Myrmo/commit/9965b62278ed8a1504f97dd15ff23464dd0eb209))
