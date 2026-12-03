# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.2.4](https://github.com/apify/apify-shared-js/compare/%40apify%2Futilities%403.2.3...%40apify%2Futilities%403.2.4) (2026-12-03)

**Note:** Version bump only for package @apify/utilities





## [3.2.3](https://github.com/apify/apify-shared-js/compare/%40apify%2Futilities%403.2.2...%40apify%2Futilities%403.2.3) (2026-12-02)

**Note:** Version bump only for package @apify/utilities





## [3.2.2](https://github.com/apify/apify-shared-js/compare/%40apify%2Futilities%403.2.1...%40apify%2Futilities%403.2.2) (2026-12-01)

**Note:** Version bump only for package @apify/utilities





## [3.2.1](https://github.com/apify/apify-shared-js/compare/%40apify%2Futilities%403.2.0...%40apify%2Futilities%403.2.1) (2026-12-01)

**Note:** Version bump only for package @apify/utilities





# [3.2.0](https://github.com/apify/apify-shared-js/compare/%40apify%2Futilities%403.1.1...%40apify%2Futilities%403.2.0) (2026-11-25)

### Features

* **utilities:** support `unref()` on `betterSetInterval` ([#746](https://github.com/apify/apify-shared-js/issues/746)) ([a3bd274](https://github.com/apify/apify-shared-js/commit/a3bd274b4a262094c1be366102d892fd005a39fa))


## [3.1.1](https://github.com/apify/apify-shared-js/compare/%40apify%2Futilities%403.1.0...%40apify%2Futilities%403.1.1) (2026-11-11)

**Note:** Version bump only for package @apify/utilities





# [3.1.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@3.0.1...@apify/utilities@3.1.0) (2026-09-16)


### Features

* **utilities:** forbid usernames ending in .md ([#706](https://github.com/apify/apify-shared-js/issues/706)) ([36978f3](https://github.com/apify/apify-shared-js/commit/36978f3155bff413135283bc74cc35ca56524233)), closes [apify/apify-web#6604](https://github.com/apify/apify-web/issues/6604)





## [3.0.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@3.0.0...@apify/utilities@3.0.1) (2026-09-03)

**Note:** Version bump only for package @apify/utilities





# [3.0.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.35.11...@apify/utilities@3.0.0) (2026-09-03)


### Features

* **input_secrets:** replace ow with zod validation ([#685](https://github.com/apify/apify-shared-js/issues/685)) ([38a6890](https://github.com/apify/apify-shared-js/commit/38a6890fd724743b7c07c752766c69f47a1f7694))
* publish ESM-only packages and require Node.js 22+ ([#684](https://github.com/apify/apify-shared-js/issues/684)) ([338dbac](https://github.com/apify/apify-shared-js/commit/338dbac5df0cd7a991e06c747bb82af9aec562a6))
* replace legacy dependencies with platform builtins ([#689](https://github.com/apify/apify-shared-js/issues/689)) ([fcb8fa7](https://github.com/apify/apify-shared-js/commit/fcb8fa769330b7bd7cd300905c27c30dcdd11eb2)), closes [#537](https://github.com/apify/apify-shared-js/issues/537)


### BREAKING CHANGES

* ImageProxyClient methods (generateUrl, generateUrlWithParam, updateImagesInHtml, createImageHtml) are now async and return promises. Generated URLs and digests are unchanged.
* **input_secrets:** Invalid arguments throw ArgumentValidationError instead of ow's ArgumentError, with differently formatted messages.
* All packages are ESM-only and require Node.js 22 or higher. CommonJS consumers on Node.js 22+ can still require() them thanks to native require(esm) support.





## [2.35.11](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.35.10...@apify/utilities@2.35.11) (2026-09-02)

**Note:** Version bump only for package @apify/utilities





## [2.35.10](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.35.9...@apify/utilities@2.35.10) (2026-08-25)

**Note:** Version bump only for package @apify/utilities





## [2.35.9](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.35.8...@apify/utilities@2.35.9) (2026-08-24)

**Note:** Version bump only for package @apify/utilities





## [2.35.8](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.35.7...@apify/utilities@2.35.8) (2026-08-21)

**Note:** Version bump only for package @apify/utilities





## [2.35.7](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.35.6...@apify/utilities@2.35.7) (2026-08-20)

**Note:** Version bump only for package @apify/utilities





## [2.35.6](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.35.5...@apify/utilities@2.35.6) (2026-08-18)

**Note:** Version bump only for package @apify/utilities





## [2.35.5](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.35.4...@apify/utilities@2.35.5) (2026-08-03)

**Note:** Version bump only for package @apify/utilities





## [2.35.4](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.35.3...@apify/utilities@2.35.4) (2026-07-30)

**Note:** Version bump only for package @apify/utilities





## [2.35.3](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.35.2...@apify/utilities@2.35.3) (2026-07-30)

**Note:** Version bump only for package @apify/utilities





## [2.35.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.35.1...@apify/utilities@2.35.2) (2026-07-29)

**Note:** Version bump only for package @apify/utilities





## [2.35.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.35.0...@apify/utilities@2.35.1) (2026-07-21)


### Bug Fixes

* reverted the read preference switch in healthcheck ([#673](https://github.com/apify/apify-shared-js/issues/673)) ([d44ad23](https://github.com/apify/apify-shared-js/commit/d44ad23debb495e3e6d017e1ecfd2667104d3510))





# [2.35.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.34.2...@apify/utilities@2.35.0) (2026-07-21)


### Features

*  do not connect to analytics node in healthchecks ([#672](https://github.com/apify/apify-shared-js/issues/672)) ([8b59417](https://github.com/apify/apify-shared-js/commit/8b59417444754c59475889e2d30b299a0b545cf5))





## [2.34.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.34.1...@apify/utilities@2.34.2) (2026-07-20)

**Note:** Version bump only for package @apify/utilities





## [2.34.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.34.0...@apify/utilities@2.34.1) (2026-06-22)


### Bug Fixes

* fix incorrect types ([#654](https://github.com/apify/apify-shared-js/issues/654)) ([ff6959c](https://github.com/apify/apify-shared-js/commit/ff6959c866f51b24118cf24820d5e8cd7f9d66c2)), closes [#137](https://github.com/apify/apify-shared-js/issues/137)





# [2.34.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.33.1...@apify/utilities@2.34.0) (2026-06-16)


### Features

* add forbidden usernames for open-source roles ([#651](https://github.com/apify/apify-shared-js/issues/651)) ([fc00133](https://github.com/apify/apify-shared-js/commit/fc0013309e72e7be398db8d2b93f46992e82c06a))





## [2.33.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.33.0...@apify/utilities@2.33.1) (2026-06-12)


### Bug Fixes

* correct outdated JSDoc type annotations in utilities and input_secrets ([#648](https://github.com/apify/apify-shared-js/issues/648)) ([2184ee1](https://github.com/apify/apify-shared-js/commit/2184ee118c6dc8e66722817ec58de1392532a24b))





# [2.33.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.32.2...@apify/utilities@2.33.0) (2026-06-09)


### Features

* add forbidden usernames for creator and community routes ([#646](https://github.com/apify/apify-shared-js/issues/646)) ([956753c](https://github.com/apify/apify-shared-js/commit/956753c4efa980b1c6ea23a71482b07e1bd31389))





## [2.32.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.32.1...@apify/utilities@2.32.2) (2026-06-03)

**Note:** Version bump only for package @apify/utilities





## [2.32.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.32.0...@apify/utilities@2.32.1) (2026-05-26)


### Bug Fixes

* add auth.md to forbidden usernames list ([#641](https://github.com/apify/apify-shared-js/issues/641)) ([347e8b3](https://github.com/apify/apify-shared-js/commit/347e8b30aa44154e057cc70c6ef1307845bb4edc))





# [2.32.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.31.2...@apify/utilities@2.32.0) (2026-05-22)


### Features

* expand forbidden usernames list and improve boundary checking ([#639](https://github.com/apify/apify-shared-js/issues/639)) ([c452c24](https://github.com/apify/apify-shared-js/commit/c452c248f9d54b2cbb2dbc4b0b7154a8b691f6c5))





## [2.31.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.31.1...@apify/utilities@2.31.2) (2026-05-22)

**Note:** Version bump only for package @apify/utilities





## [2.31.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.31.0...@apify/utilities@2.31.1) (2026-05-21)

**Note:** Version bump only for package @apify/utilities





# [2.31.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.30.0...@apify/utilities@2.31.0) (2026-05-18)


### Features

* Add new forbidden username filters ([#637](https://github.com/apify/apify-shared-js/issues/637)) ([08fa33e](https://github.com/apify/apify-shared-js/commit/08fa33e2867fe9d2910c8c3ee31b6355f4b77f52))





# [2.30.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.29.4...@apify/utilities@2.30.0) (2026-05-11)


### Features

* **utilities:** block reserved usernames for agentic protocols and AI integrations ([#632](https://github.com/apify/apify-shared-js/issues/632)) ([968257b](https://github.com/apify/apify-shared-js/commit/968257b5f098d6a83b6ce8555a25b3902db2f478))





## [2.29.4](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.29.3...@apify/utilities@2.29.4) (2026-05-04)

**Note:** Version bump only for package @apify/utilities





## [2.29.3](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.29.2...@apify/utilities@2.29.3) (2026-04-30)

**Note:** Version bump only for package @apify/utilities





## [2.29.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.29.1...@apify/utilities@2.29.2) (2026-04-29)

**Note:** Version bump only for package @apify/utilities





## [2.29.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.29.0...@apify/utilities@2.29.1) (2026-04-29)

**Note:** Version bump only for package @apify/utilities





# [2.29.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.28.0...@apify/utilities@2.29.0) (2026-04-24)


### Features

* add CLAUDE.md to forbidden usernames ([#622](https://github.com/apify/apify-shared-js/issues/622)) ([6d63793](https://github.com/apify/apify-shared-js/commit/6d637936406a6f365fe2b6b683bb7633e92d9a43)), closes [#621](https://github.com/apify/apify-shared-js/issues/621)





# [2.28.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.27.0...@apify/utilities@2.28.0) (2026-04-23)


### Features

* Add forbidden usernames for AI agent and LLM-related files ([#621](https://github.com/apify/apify-shared-js/issues/621)) ([7354dec](https://github.com/apify/apify-shared-js/commit/7354dec83682056d25ac5401b36234d9500d2cd7))





# [2.27.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.26.1...@apify/utilities@2.27.0) (2026-04-15)


### Features

* Add more usernames to `FORBIDDEN_USERNAMES_REGEXPS` ([#618](https://github.com/apify/apify-shared-js/issues/618)) ([2c06ece](https://github.com/apify/apify-shared-js/commit/2c06ece915dc0428d48328933cb958281aa47e4d))





## [2.26.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.26.0...@apify/utilities@2.26.1) (2026-04-14)

**Note:** Version bump only for package @apify/utilities





# [2.26.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.25.6...@apify/utilities@2.26.0) (2026-04-14)


### Features

* update FORBIDDEN_USERNAMES_REGEXPS with new blocked usernames ([#615](https://github.com/apify/apify-shared-js/issues/615)) ([6df1080](https://github.com/apify/apify-shared-js/commit/6df1080c7d76ba8a8c2e7accd93966573effb675))





## [2.25.6](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.25.5...@apify/utilities@2.25.6) (2026-03-31)

**Note:** Version bump only for package @apify/utilities





## [2.25.5](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.25.4...@apify/utilities@2.25.5) (2026-02-26)

**Note:** Version bump only for package @apify/utilities





## [2.25.4](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.25.3...@apify/utilities@2.25.4) (2026-02-09)

**Note:** Version bump only for package @apify/utilities





## [2.25.3](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.25.2...@apify/utilities@2.25.3) (2026-02-02)

**Note:** Version bump only for package @apify/utilities





## [2.25.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.25.1...@apify/utilities@2.25.2) (2026-01-27)

**Note:** Version bump only for package @apify/utilities





## [2.25.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.25.0...@apify/utilities@2.25.1) (2026-01-20)

**Note:** Version bump only for package @apify/utilities





# [2.25.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.24.1...@apify/utilities@2.25.0) (2025-12-17)


### Features

* parse boolean utility function ([#577](https://github.com/apify/apify-shared-js/issues/577)) ([a3cf1e1](https://github.com/apify/apify-shared-js/commit/a3cf1e1a6a3c000bc4b1ffeeffe18c1fd6650358))





## [2.24.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.24.0...@apify/utilities@2.24.1) (2025-12-07)


### Bug Fixes

* Add new entry to `FORBIDDEN_USERNAMES_REGEXPS`  ([#582](https://github.com/apify/apify-shared-js/issues/582)) ([389fa62](https://github.com/apify/apify-shared-js/commit/389fa624fb042c4a6fe782239b36c27848b66aa6))





# [2.24.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.23.4...@apify/utilities@2.24.0) (2025-12-02)


### Features

* **utils:** Add forbidden username "schemas" ([#581](https://github.com/apify/apify-shared-js/issues/581)) ([30fedb9](https://github.com/apify/apify-shared-js/commit/30fedb9792bb086934d0592b3964ec482d4953b5))





## [2.23.4](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.23.3...@apify/utilities@2.23.4) (2025-11-27)

**Note:** Version bump only for package @apify/utilities





## [2.23.3](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.23.2...@apify/utilities@2.23.3) (2025-11-27)

**Note:** Version bump only for package @apify/utilities





## [2.23.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.23.1...@apify/utilities@2.23.2) (2025-11-18)


### Bug Fixes

* improve `createHmacSignatureAsync` compatibility with worker-based environments ([#573](https://github.com/apify/apify-shared-js/issues/573)) ([3689d59](https://github.com/apify/apify-shared-js/commit/3689d59514c1183854509fff4133d2da784805bc)), closes [#570](https://github.com/apify/apify-shared-js/issues/570)





## [2.23.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.23.0...@apify/utilities@2.23.1) (2025-11-18)


### Bug Fixes

* dynamic `require` imports for `crypto` package in HMAC signature function ([#572](https://github.com/apify/apify-shared-js/issues/572)) ([1c55aa5](https://github.com/apify/apify-shared-js/commit/1c55aa56f1e34b99933688ac911812f78906f913))





# [2.23.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.20.3...@apify/utilities@2.23.0) (2025-11-11)


### Features

* **utilities:** add Node-less implementations of signature functions ([#563](https://github.com/apify/apify-shared-js/issues/563)) ([7bc56be](https://github.com/apify/apify-shared-js/commit/7bc56bee8b1251c2ffac3153655bdd91bc4e41a0)), closes [#537](https://github.com/apify/apify-shared-js/issues/537)





# [2.22.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.20.3...@apify/utilities@2.22.0) (2025-11-11)


### Features

* **utilities:** add Node-less implementations of signature functions ([#563](https://github.com/apify/apify-shared-js/issues/563)) ([7bc56be](https://github.com/apify/apify-shared-js/commit/7bc56bee8b1251c2ffac3153655bdd91bc4e41a0)), closes [#537](https://github.com/apify/apify-shared-js/issues/537)





# [2.21.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.20.3...@apify/utilities@2.21.0) (2025-11-11)


### Features

* **utilities:** add Node-less implementations of signature functions ([#563](https://github.com/apify/apify-shared-js/issues/563)) ([7bc56be](https://github.com/apify/apify-shared-js/commit/7bc56bee8b1251c2ffac3153655bdd91bc4e41a0)), closes [#537](https://github.com/apify/apify-shared-js/issues/537)





## [2.20.3](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.20.2...@apify/utilities@2.20.3) (2025-10-20)

**Note:** Version bump only for package @apify/utilities





## [2.20.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.20.1...@apify/utilities@2.20.2) (2025-10-20)

**Note:** Version bump only for package @apify/utilities





## [2.20.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.20.0...@apify/utilities@2.20.1) (2025-10-16)

**Note:** Version bump only for package @apify/utilities





# [2.20.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.19.1...@apify/utilities@2.20.0) (2025-10-15)


### Features

* Add new FORBIDDEN_USERNAMES_REGEXPS entries ([#552](https://github.com/apify/apify-shared-js/issues/552)) ([59a3c2c](https://github.com/apify/apify-shared-js/commit/59a3c2cec55e88b0764a3d18345b768386394ada))





## [2.19.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.19.0...@apify/utilities@2.19.1) (2025-09-24)

**Note:** Version bump only for package @apify/utilities





# [2.19.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.18.2...@apify/utilities@2.19.0) (2025-09-15)


### Features

* create injectable regex utility function ([#536](https://github.com/apify/apify-shared-js/issues/536)) ([598952e](https://github.com/apify/apify-shared-js/commit/598952e15b108ed6e353598aa05ae3bff623f9ae)), closes [/github.com/apify/apify-shared-js/blob/master/packages/consts/src/regexs.ts#L51](https://github.com//github.com/apify/apify-shared-js/blob/master/packages/consts/src/regexs.ts/issues/L51) [/github.com/apify/apify-proxy/blob/develop/src/proxy_utils.ts#L20](https://github.com//github.com/apify/apify-proxy/blob/develop/src/proxy_utils.ts/issues/L20)





## [2.18.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.18.1...@apify/utilities@2.18.2) (2025-08-11)

**Note:** Version bump only for package @apify/utilities





## [2.18.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.18.0...@apify/utilities@2.18.1) (2025-08-06)

**Note:** Version bump only for package @apify/utilities





# [2.18.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.17.0...@apify/utilities@2.18.0) (2025-08-05)


### Features

* add createStorageContentSignature ([#527](https://github.com/apify/apify-shared-js/issues/527)) ([890acab](https://github.com/apify/apify-shared-js/commit/890acab89ee4e37cb88cad8424e910bbcea7444e))





# [2.17.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.16.2...@apify/utilities@2.17.0) (2025-07-30)


### Features

* **internal:** Added more forbidden usernames ([#524](https://github.com/apify/apify-shared-js/issues/524)) ([937cdc5](https://github.com/apify/apify-shared-js/commit/937cdc56ad43f65cc8b67d1992fe9a7f6fab07cd))





## [2.16.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.16.1...@apify/utilities@2.16.2) (2025-06-13)

**Note:** Version bump only for package @apify/utilities





## [2.16.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.16.0...@apify/utilities@2.16.1) (2025-06-10)

**Note:** Version bump only for package @apify/utilities





# [2.16.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.15.6...@apify/utilities@2.16.0) (2025-06-10)


### Features

* **internal:** Update utilities.ts ([#513](https://github.com/apify/apify-shared-js/issues/513)) ([bcf9f73](https://github.com/apify/apify-shared-js/commit/bcf9f73558d541190ddb3a594402e1aea8ef5e5a))





## [2.15.6](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.15.5...@apify/utilities@2.15.6) (2025-06-09)

**Note:** Version bump only for package @apify/utilities





## [2.15.5](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.15.4...@apify/utilities@2.15.5) (2025-04-30)

**Note:** Version bump only for package @apify/utilities





## [2.15.4](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.15.3...@apify/utilities@2.15.4) (2025-04-14)

**Note:** Version bump only for package @apify/utilities





## [2.15.3](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.15.2...@apify/utilities@2.15.3) (2025-04-08)

**Note:** Version bump only for package @apify/utilities





## [2.15.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.15.1...@apify/utilities@2.15.2) (2025-04-08)

**Note:** Version bump only for package @apify/utilities





## [2.15.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.15.0...@apify/utilities@2.15.1) (2025-03-12)

**Note:** Version bump only for package @apify/utilities





# [2.15.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.14.0...@apify/utilities@2.15.0) (2025-03-10)


### Features

* **internal:** Added more prohibited usernames ([#504](https://github.com/apify/apify-shared-js/issues/504)) ([e1e60b7](https://github.com/apify/apify-shared-js/commit/e1e60b74c5d5b5bbf4f00e3a551b9df98234cff5))





# [2.14.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.13.1...@apify/utilities@2.14.0) (2025-02-23)


### Features

* **internal:** Added few more prohibited usernames ([#502](https://github.com/apify/apify-shared-js/issues/502)) ([2ff85d0](https://github.com/apify/apify-shared-js/commit/2ff85d00280ebe07a55580436b0a7b78ed22bf7a))





## [2.13.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.13.0...@apify/utilities@2.13.1) (2025-02-17)


### Bug Fixes

* **internal:** Updated FORBIDDEN_USERNAMES_REGEXPS ([#501](https://github.com/apify/apify-shared-js/issues/501)) ([94bc9cf](https://github.com/apify/apify-shared-js/commit/94bc9cfad496172acb2f768993fe8dfe3c7ab29f))





# [2.13.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.12.2...@apify/utilities@2.13.0) (2025-02-12)


### Features

* add create hmac signature ([#500](https://github.com/apify/apify-shared-js/issues/500)) ([fe937f2](https://github.com/apify/apify-shared-js/commit/fe937f2f3d6adb22d1222a7cd95e73ae4081bc1d))





## [2.12.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.12.1...@apify/utilities@2.12.2) (2025-01-21)

**Note:** Version bump only for package @apify/utilities





## [2.12.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.12.0...@apify/utilities@2.12.1) (2025-01-03)

**Note:** Version bump only for package @apify/utilities





# [2.12.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.11.1...@apify/utilities@2.12.0) (2025-01-03)


### Features

* get `betterSetInterval` ready for 2025 ([#496](https://github.com/apify/apify-shared-js/issues/496)) ([2708964](https://github.com/apify/apify-shared-js/commit/2708964eac875191c94b0f97191789ce91425a25))





## [2.11.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.11.0...@apify/utilities@2.11.1) (2024-12-05)

**Note:** Version bump only for package @apify/utilities





# [2.11.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.10.11...@apify/utilities@2.11.0) (2024-12-04)


### Features

* **utilities:** markedSetNofollowLinks with hostname check ([#492](https://github.com/apify/apify-shared-js/issues/492)) ([59d746d](https://github.com/apify/apify-shared-js/commit/59d746d77383ec761e9672cb50da388163b7d961))





## [2.10.11](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.10.10...@apify/utilities@2.10.11) (2024-12-03)

**Note:** Version bump only for package @apify/utilities





## [2.10.10](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.10.9...@apify/utilities@2.10.10) (2024-11-06)

**Note:** Version bump only for package @apify/utilities





## [2.10.9](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.10.8...@apify/utilities@2.10.9) (2024-10-15)

**Note:** Version bump only for package @apify/utilities





## [2.10.8](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.10.7...@apify/utilities@2.10.8) (2024-10-02)

**Note:** Version bump only for package @apify/utilities





## [2.10.7](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.10.6...@apify/utilities@2.10.7) (2024-09-24)

**Note:** Version bump only for package @apify/utilities





## [2.10.6](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.10.5...@apify/utilities@2.10.6) (2024-08-01)

**Note:** Version bump only for package @apify/utilities





## [2.10.5](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.10.4...@apify/utilities@2.10.5) (2024-07-04)

**Note:** Version bump only for package @apify/utilities





## [2.10.4](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.10.3...@apify/utilities@2.10.4) (2024-07-01)

**Note:** Version bump only for package @apify/utilities





## [2.10.3](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.10.2...@apify/utilities@2.10.3) (2024-06-18)

**Note:** Version bump only for package @apify/utilities





## [2.10.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.10.1...@apify/utilities@2.10.2) (2024-05-06)

**Note:** Version bump only for package @apify/utilities





## [2.10.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.10.0...@apify/utilities@2.10.1) (2024-04-24)

**Note:** Version bump only for package @apify/utilities





# [2.10.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.9.9...@apify/utilities@2.10.0) (2024-01-25)


### Features

* log error causes (without breaking things this time) ([#438](https://github.com/apify/apify-shared-js/issues/438)) ([ea3cb57](https://github.com/apify/apify-shared-js/commit/ea3cb572c9d8ae2080014bd81bbc3e78eafd515c))





## [2.9.9](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.9.8...@apify/utilities@2.9.9) (2024-01-18)

**Note:** Version bump only for package @apify/utilities





## [2.9.8](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.9.7...@apify/utilities@2.9.8) (2024-01-15)


### Bug Fixes

* properly bundle to esm/cjs ([#430](https://github.com/apify/apify-shared-js/issues/430)) ([6775869](https://github.com/apify/apify-shared-js/commit/6775869d97d9006156a118044a66c4c0b644cb1f)), closes [#429](https://github.com/apify/apify-shared-js/issues/429)





## [2.9.7](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.9.6...@apify/utilities@2.9.7) (2024-01-12)

**Note:** Version bump only for package @apify/utilities





## [2.9.6](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.9.5...@apify/utilities@2.9.6) (2024-01-08)

**Note:** Version bump only for package @apify/utilities





## [2.9.5](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.9.4...@apify/utilities@2.9.5) (2024-01-03)

**Note:** Version bump only for package @apify/utilities





## [2.9.4](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.9.3...@apify/utilities@2.9.4) (2023-12-06)

**Note:** Version bump only for package @apify/utilities





## [2.9.3](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.9.2...@apify/utilities@2.9.3) (2023-10-06)

**Note:** Version bump only for package @apify/utilities





## [2.9.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.9.1...@apify/utilities@2.9.2) (2023-09-27)

**Note:** Version bump only for package @apify/utilities





## [2.9.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.9.0...@apify/utilities@2.9.1) (2023-09-13)

**Note:** Version bump only for package @apify/utilities





# [2.9.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.8.0...@apify/utilities@2.9.0) (2023-08-23)


### Features

* **utilities:** signature of code hash manager changed ([#410](https://github.com/apify/apify-shared-js/issues/410)) ([1ce60f9](https://github.com/apify/apify-shared-js/commit/1ce60f986a888fe88b1b783c07d4e83e9d27e4b7))





# [2.8.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.7.10...@apify/utilities@2.8.0) (2023-08-10)


### Features

* **utilities:** implement signing and verification for the "run on apify" links ([#408](https://github.com/apify/apify-shared-js/issues/408)) ([14990f7](https://github.com/apify/apify-shared-js/commit/14990f79f8d71c21de253188e3ab19cc88c93110)), closes [#400](https://github.com/apify/apify-shared-js/issues/400)





## [2.7.10](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.7.9...@apify/utilities@2.7.10) (2023-07-20)

**Note:** Version bump only for package @apify/utilities





## [2.7.9](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.7.8...@apify/utilities@2.7.9) (2023-07-17)

**Note:** Version bump only for package @apify/utilities





## [2.7.8](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.7.7...@apify/utilities@2.7.8) (2023-07-11)

**Note:** Version bump only for package @apify/utilities





## [2.7.7](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.7.6...@apify/utilities@2.7.7) (2023-07-02)

**Note:** Version bump only for package @apify/utilities





## [2.7.6](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.7.5...@apify/utilities@2.7.6) (2023-06-27)

**Note:** Version bump only for package @apify/utilities





## [2.7.5](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.7.4...@apify/utilities@2.7.5) (2023-06-16)

**Note:** Version bump only for package @apify/utilities





## [2.7.4](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.7.3...@apify/utilities@2.7.4) (2023-05-29)

**Note:** Version bump only for package @apify/utilities





## [2.7.3](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.7.2...@apify/utilities@2.7.3) (2023-05-23)

**Note:** Version bump only for package @apify/utilities





## [2.7.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.7.1...@apify/utilities@2.7.2) (2023-05-23)

**Note:** Version bump only for package @apify/utilities





## [2.7.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.7.0...@apify/utilities@2.7.1) (2023-05-17)

**Note:** Version bump only for package @apify/utilities





# [2.7.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.6.0...@apify/utilities@2.7.0) (2023-05-17)


### Features

* **utilities:** use base64 encoding in url params utils ([#387](https://github.com/apify/apify-shared-js/issues/387)) ([80d3019](https://github.com/apify/apify-shared-js/commit/80d3019d13bff02a778240a13f605e20c38dd808))





# [2.6.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.5.0...@apify/utilities@2.6.0) (2023-05-17)


### Features

* **utilities:** add new helpers for "run on apify" button ([#386](https://github.com/apify/apify-shared-js/issues/386)) ([881cbeb](https://github.com/apify/apify-shared-js/commit/881cbebd271b5079dcc3742e3d99ce3368c12dc6))





# [2.5.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.4.1...@apify/utilities@2.5.0) (2023-05-10)


### Features

* allow using variables in fields of webhook payload template ([#369](https://github.com/apify/apify-shared-js/issues/369)) ([005b6cc](https://github.com/apify/apify-shared-js/commit/005b6cc39a4c3eb79321493114a09ee21f23712d))





## [2.4.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.4.0...@apify/utilities@2.4.1) (2023-04-27)

**Note:** Version bump only for package @apify/utilities





# [2.4.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.3.9...@apify/utilities@2.4.0) (2023-04-24)


### Features

* **utilities:** add `MONGODB_PING` and `REDIS_PING` check types to `HealthChecker` ([#379](https://github.com/apify/apify-shared-js/issues/379)) ([4a55489](https://github.com/apify/apify-shared-js/commit/4a55489c8b39bcb66b9e6ded1f80f753fa7af127))





## [2.3.9](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.3.8...@apify/utilities@2.3.9) (2023-04-24)

**Note:** Version bump only for package @apify/utilities





## [2.3.8](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.3.7...@apify/utilities@2.3.8) (2023-04-14)

**Note:** Version bump only for package @apify/utilities





## [2.3.7](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.3.6...@apify/utilities@2.3.7) (2023-03-30)

**Note:** Version bump only for package @apify/utilities





## [2.3.6](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.3.5...@apify/utilities@2.3.6) (2023-03-29)

**Note:** Version bump only for package @apify/utilities





## [2.3.5](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.3.4...@apify/utilities@2.3.5) (2023-03-28)

**Note:** Version bump only for package @apify/utilities





## [2.3.4](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.3.3...@apify/utilities@2.3.4) (2023-03-20)

**Note:** Version bump only for package @apify/utilities





## [2.3.3](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.3.2...@apify/utilities@2.3.3) (2023-03-20)


### Bug Fixes

* use `new URL` for URL normalization ([#365](https://github.com/apify/apify-shared-js/issues/365)) ([55c69bc](https://github.com/apify/apify-shared-js/commit/55c69bcd9ed2b70302063313cbabd80c3aedf442))





## [2.3.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.3.1...@apify/utilities@2.3.2) (2023-03-15)

**Note:** Version bump only for package @apify/utilities





## [2.3.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.3.0...@apify/utilities@2.3.1) (2023-03-07)

**Note:** Version bump only for package @apify/utilities





# [2.3.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.2.8...@apify/utilities@2.3.0) (2023-02-13)


### Features

* Updated FORBIDDEN_USERNAMES_REGEXPS ([#361](https://github.com/apify/apify-shared-js/issues/361)) ([87286a7](https://github.com/apify/apify-shared-js/commit/87286a7e79f631d458f01bc21acaf01f6d98c283))





## [2.2.8](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.2.7...@apify/utilities@2.2.8) (2023-01-31)

**Note:** Version bump only for package @apify/utilities





## [2.2.7](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.2.6...@apify/utilities@2.2.7) (2022-12-21)

**Note:** Version bump only for package @apify/utilities





## [2.2.6](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.2.5...@apify/utilities@2.2.6) (2022-12-13)

**Note:** Version bump only for package @apify/utilities





## [2.2.5](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.2.4...@apify/utilities@2.2.5) (2022-12-01)

**Note:** Version bump only for package @apify/utilities





## [2.2.4](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.2.3...@apify/utilities@2.2.4) (2022-10-31)

**Note:** Version bump only for package @apify/utilities





## [2.2.3](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.2.2...@apify/utilities@2.2.3) (2022-10-07)

**Note:** Version bump only for package @apify/utilities





## [2.2.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.2.1...@apify/utilities@2.2.2) (2022-10-05)

**Note:** Version bump only for package @apify/utilities





## [2.2.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.2.0...@apify/utilities@2.2.1) (2022-09-29)


### Bug Fixes

* **utilities:** use native node js class for public/private key pairs ([#337](https://github.com/apify/apify-shared-js/issues/337)) ([d675f52](https://github.com/apify/apify-shared-js/commit/d675f521e4d212af28a1d2c32658bd915c8e4ec5))





# [2.2.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.1.5...@apify/utilities@2.2.0) (2022-09-27)


### Features

* **utilities:** add publicEncrypt() and privateDecrypt() method ([#334](https://github.com/apify/apify-shared-js/issues/334)) ([dead00c](https://github.com/apify/apify-shared-js/commit/dead00cf2a912f4a0c7742f4d2e080ab15466d33))





## [2.1.5](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.1.4...@apify/utilities@2.1.5) (2022-09-05)

**Note:** Version bump only for package @apify/utilities





## [2.1.4](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.1.3...@apify/utilities@2.1.4) (2022-07-27)

**Note:** Version bump only for package @apify/utilities





## [2.1.3](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.1.2...@apify/utilities@2.1.3) (2022-07-26)

**Note:** Version bump only for package @apify/utilities





## [2.1.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.1.1...@apify/utilities@2.1.2) (2022-07-19)

**Note:** Version bump only for package @apify/utilities





## [2.1.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.1.0...@apify/utilities@2.1.1) (2022-07-04)

**Note:** Version bump only for package @apify/utilities





# [2.1.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@2.0.0...@apify/utilities@2.1.0) (2022-06-27)


### Features

* update `FORBIDDEN_USERNAMES_REGEXPS` ([#314](https://github.com/apify/apify-shared-js/issues/314)) ([e5d1041](https://github.com/apify/apify-shared-js/commit/e5d1041a8a9790886af184666eaaa5f051c77c3f))





# [2.0.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.2.14...@apify/utilities@2.0.0) (2022-06-21)


### Features

* dual (native) ESM/CJS support all the packages ([#312](https://github.com/apify/apify-shared-js/issues/312)) ([daf882e](https://github.com/apify/apify-shared-js/commit/daf882ecdb3ff5b75975b92fc3528802a53bc736))


### BREAKING CHANGES

* All packages now have dual ESM/CJS build and require node 14+.





## [1.2.14](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.2.13...@apify/utilities@1.2.14) (2022-06-02)

**Note:** Version bump only for package @apify/utilities





## [1.2.13](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.2.12...@apify/utilities@1.2.13) (2022-05-31)

**Note:** Version bump only for package @apify/utilities





## [1.2.12](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.2.11...@apify/utilities@1.2.12) (2022-05-25)

**Note:** Version bump only for package @apify/utilities





## [1.2.11](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.2.10...@apify/utilities@1.2.11) (2022-05-19)

**Note:** Version bump only for package @apify/utilities





## [1.2.10](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.2.9...@apify/utilities@1.2.10) (2022-05-18)

**Note:** Version bump only for package @apify/utilities





## [1.2.9](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.2.8...@apify/utilities@1.2.9) (2022-05-10)


### Bug Fixes

* add `platform` to `FORBIDDEN_USERNAMES_REGEXPS` ([#298](https://github.com/apify/apify-shared-js/issues/298)) ([6315962](https://github.com/apify/apify-shared-js/commit/6315962c1c56149b5371864589c9517bdf3004c8))





## [1.2.8](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.2.7...@apify/utilities@1.2.8) (2022-04-26)

**Note:** Version bump only for package @apify/utilities





## [1.2.7](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.2.6...@apify/utilities@1.2.7) (2022-01-21)

**Note:** Version bump only for package @apify/utilities





## [1.2.6](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.2.5...@apify/utilities@1.2.6) (2022-01-21)

**Note:** Version bump only for package @apify/utilities





## [1.2.5](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.2.4...@apify/utilities@1.2.5) (2022-01-14)


### Bug Fixes

* improve types for `betterSetInterval` ([#274](https://github.com/apify/apify-shared-js/issues/274)) ([d641b80](https://github.com/apify/apify-shared-js/commit/d641b8066d9ed8ebe09e4732e72efc3305ee9448))





## [1.2.4](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.2.3...@apify/utilities@1.2.4) (2022-01-11)

**Note:** Version bump only for package @apify/utilities





## [1.2.3](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.2.2...@apify/utilities@1.2.3) (2021-12-14)

**Note:** Version bump only for package @apify/utilities





## [1.2.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.2.1...@apify/utilities@1.2.2) (2021-11-15)

**Note:** Version bump only for package @apify/utilities





## [1.2.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.2.0...@apify/utilities@1.2.1) (2021-10-26)

**Note:** Version bump only for package @apify/utilities





# [1.2.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.1.7...@apify/utilities@1.2.0) (2021-10-12)


### Features

* update `FORBIDDEN_USERNAMES_REGEXPS` ([#259](https://github.com/apify/apify-shared-js/issues/259)) ([ff40398](https://github.com/apify/apify-shared-js/commit/ff40398a57f2cad4b92bd9188009ae3917b8763b))





## [1.1.7](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.1.6...@apify/utilities@1.1.7) (2021-09-28)

**Note:** Version bump only for package @apify/utilities





## [1.1.6](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.1.5...@apify/utilities@1.1.6) (2021-09-13)

**Note:** Version bump only for package @apify/utilities





## [1.1.5](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.1.4...@apify/utilities@1.1.5) (2021-08-26)

**Note:** Version bump only for package @apify/utilities





## [1.1.4](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.1.3...@apify/utilities@1.1.4) (2021-08-20)


### Bug Fixes

* add more forbidden usernames ([#246](https://github.com/apify/apify-shared-js/issues/246)) ([02d75f1](https://github.com/apify/apify-shared-js/commit/02d75f14adffbdb85360cf0ad20305ffc4c39c9a))





## [1.1.3](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.1.2...@apify/utilities@1.1.3) (2021-08-16)

**Note:** Version bump only for package @apify/utilities





## [1.1.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.1.1...@apify/utilities@1.1.2) (2021-07-19)

**Note:** Version bump only for package @apify/utilities





## [1.1.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.1.0...@apify/utilities@1.1.1) (2021-07-02)

**Note:** Version bump only for package @apify/utilities





# [1.1.0](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.0.6...@apify/utilities@1.1.0) (2021-06-28)


### Features

* added toString object property into escape property names for BSON ([#208](https://github.com/apify/apify-shared-js/issues/208)) ([8cce24a](https://github.com/apify/apify-shared-js/commit/8cce24a9b1ddabcbaf27e55fec775e6feb4c2c89))





## [1.0.6](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.0.5...@apify/utilities@1.0.6) (2021-06-18)


### Bug Fixes

* remove ESM support ([#199](https://github.com/apify/apify-shared-js/issues/199)) ([c9252e3](https://github.com/apify/apify-shared-js/commit/c9252e326923d6cbb568a474b78d046380cba119))





## [1.0.5](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.0.4...@apify/utilities@1.0.5) (2021-06-08)

**Note:** Version bump only for package @apify/utilities





## [1.0.4](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.0.3...@apify/utilities@1.0.4) (2021-06-07)

**Note:** Version bump only for package @apify/utilities





## [1.0.3](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.0.2...@apify/utilities@1.0.3) (2021-06-07)

**Note:** Version bump only for package @apify/utilities





## [1.0.2](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.0.1...@apify/utilities@1.0.2) (2021-06-03)

**Note:** Version bump only for package @apify/utilities





## [1.0.1](https://github.com/apify/apify-shared-js/compare/@apify/utilities@1.0.0...@apify/utilities@1.0.1) (2021-06-02)


### Bug Fixes

* make `configureLogger` accept `Log` instance instead of `Logger` ([#173](https://github.com/apify/apify-shared-js/issues/173)) ([39acce3](https://github.com/apify/apify-shared-js/commit/39acce31f9bb0a22523a23907b68c07908deafe0))





# 1.0.0 (2021-05-28)


### Code Refactoring

* split into multiple packages + TS rewrite ([#137](https://github.com/apify/apify-shared-js/issues/137)) ([4a20c24](https://github.com/apify/apify-shared-js/commit/4a20c241edbaa697c337ab5e53dd7400fd3a6658)), closes [#131](https://github.com/apify/apify-shared-js/issues/131) [#95](https://github.com/apify/apify-shared-js/issues/95)


### BREAKING CHANGES

* - old `apify-shared` package is now gone in favour of new `@apify/*` packages
- all exports are now done via named exports instead of default exports (with exception of logger instance)
- removed `startsWith` polyfill and `newPromise` and `requestPromised` methods
