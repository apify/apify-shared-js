# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.0.6](https://github.com/apify/apify-shared-js/compare/%40apify%2Fjson_schemas%401.0.5...%40apify%2Fjson_schemas%401.0.6) (2026-12-30)

**Note:** Version bump only for package @apify/json_schemas





## [1.0.5](https://github.com/apify/apify-shared-js/compare/%40apify%2Fjson_schemas%401.0.4...%40apify%2Fjson_schemas%401.0.5) (2026-12-03)

**Note:** Version bump only for package @apify/json_schemas





## [1.0.4](https://github.com/apify/apify-shared-js/compare/%40apify%2Fjson_schemas%401.0.3...%40apify%2Fjson_schemas%401.0.4) (2026-12-02)

**Note:** Version bump only for package @apify/json_schemas





## [1.0.3](https://github.com/apify/apify-shared-js/compare/%40apify%2Fjson_schemas%401.0.2...%40apify%2Fjson_schemas%401.0.3) (2026-12-01)

**Note:** Version bump only for package @apify/json_schemas





## [1.0.2](https://github.com/apify/apify-shared-js/compare/%40apify%2Fjson_schemas%401.0.1...%40apify%2Fjson_schemas%401.0.2) (2026-11-11)

**Note:** Version bump only for package @apify/json_schemas





## [1.0.1](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.18.0...@apify/json_schemas@1.0.1) (2026-09-03)


### Bug Fixes

* graduate remaining 0.x packages to v1 ([#700](https://github.com/apify/apify-shared-js/issues/700)) ([1d754fa](https://github.com/apify/apify-shared-js/commit/1d754faa579c748be9f1a0da7bf0c325e42858d8))





# [0.18.0](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.17.2...@apify/json_schemas@0.18.0) (2026-09-03)


### Bug Fixes

* **json_schemas:** make the input schema validator compile under ajv strict mode ([#687](https://github.com/apify/apify-shared-js/issues/687)) ([dd0a261](https://github.com/apify/apify-shared-js/commit/dd0a26184f672e519a2bd83e23cf0702a57792ca))


### Features

* **input_secrets:** replace ow with zod validation ([#685](https://github.com/apify/apify-shared-js/issues/685)) ([38a6890](https://github.com/apify/apify-shared-js/commit/38a6890fd724743b7c07c752766c69f47a1f7694))
* publish ESM-only packages and require Node.js 22+ ([#684](https://github.com/apify/apify-shared-js/issues/684)) ([338dbac](https://github.com/apify/apify-shared-js/commit/338dbac5df0cd7a991e06c747bb82af9aec562a6))


### BREAKING CHANGES

* **input_secrets:** Invalid arguments throw ArgumentValidationError instead of ow's ArgumentError, with differently formatted messages.
* All packages are ESM-only and require Node.js 22 or higher. CommonJS consumers on Node.js 22+ can still require() them thanks to native require(esm) support.





## [0.17.2](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.17.1...@apify/json_schemas@0.17.2) (2026-09-02)

**Note:** Version bump only for package @apify/json_schemas





## [0.17.1](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.17.0...@apify/json_schemas@0.17.1) (2026-08-25)

**Note:** Version bump only for package @apify/json_schemas





# [0.17.0](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.20...@apify/json_schemas@0.17.0) (2026-08-24)


### Features

* **input_schema:** remove support for deprecated patternKey and patternValue ([#680](https://github.com/apify/apify-shared-js/issues/680)) ([1f16c19](https://github.com/apify/apify-shared-js/commit/1f16c19d51553235703b3d3781758e92dbe472f5))





## [0.16.20](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.19...@apify/json_schemas@0.16.20) (2026-08-21)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.19](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.18...@apify/json_schemas@0.16.19) (2026-08-20)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.18](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.17...@apify/json_schemas@0.16.18) (2026-08-18)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.17](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.16...@apify/json_schemas@0.16.17) (2026-08-03)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.16](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.15...@apify/json_schemas@0.16.16) (2026-07-30)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.15](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.14...@apify/json_schemas@0.16.15) (2026-07-30)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.14](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.13...@apify/json_schemas@0.16.14) (2026-07-29)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.13](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.12...@apify/json_schemas@0.16.13) (2026-07-21)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.12](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.11...@apify/json_schemas@0.16.12) (2026-07-21)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.11](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.10...@apify/json_schemas@0.16.11) (2026-07-20)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.10](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.9...@apify/json_schemas@0.16.10) (2026-06-12)


### Bug Fixes

* **json_schemas:** reject empty key/keyPrefix in KVS collection schema ([#647](https://github.com/apify/apify-shared-js/issues/647)) ([fc90188](https://github.com/apify/apify-shared-js/commit/fc90188d301d6afe790ba6e56f7143778f1581af))





## [0.16.9](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.8...@apify/json_schemas@0.16.9) (2026-06-03)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.8](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.7...@apify/json_schemas@0.16.8) (2026-05-22)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.7](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.6...@apify/json_schemas@0.16.7) (2026-05-04)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.6](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.5...@apify/json_schemas@0.16.6) (2026-04-30)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.5](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.4...@apify/json_schemas@0.16.5) (2026-04-29)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.4](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.3...@apify/json_schemas@0.16.4) (2026-04-29)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.3](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.2...@apify/json_schemas@0.16.3) (2026-04-14)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.2](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.1...@apify/json_schemas@0.16.2) (2026-04-14)

**Note:** Version bump only for package @apify/json_schemas





## [0.16.1](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.16.0...@apify/json_schemas@0.16.1) (2026-04-13)

**Note:** Version bump only for package @apify/json_schemas





# [0.16.0](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.15.1...@apify/json_schemas@0.16.0) (2026-04-02)


### Features

* add defaultMemoryMbytes to schema ([#609](https://github.com/apify/apify-shared-js/issues/609)) ([29ee383](https://github.com/apify/apify-shared-js/commit/29ee383adcd3443327c3cadc9a416b7050e6f7b1))





## [0.15.1](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.15.0...@apify/json_schemas@0.15.1) (2026-03-31)

**Note:** Version bump only for package @apify/json_schemas





# [0.15.0](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.14.2...@apify/json_schemas@0.15.0) (2026-03-30)


### Features

* add MCP Connector resource type ([#602](https://github.com/apify/apify-shared-js/issues/602)) ([16628d6](https://github.com/apify/apify-shared-js/commit/16628d6b10cce28b4f2135b4a1709fdfe4322b17))





## [0.14.2](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.14.1...@apify/json_schemas@0.14.2) (2026-02-26)

**Note:** Version bump only for package @apify/json_schemas





## [0.14.1](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.14.0...@apify/json_schemas@0.14.1) (2026-02-26)

**Note:** Version bump only for package @apify/json_schemas





# [0.14.0](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.13.0...@apify/json_schemas@0.14.0) (2026-02-25)


### Features

* **json_schemas:** Bundle json schemas ([#597](https://github.com/apify/apify-shared-js/issues/597)) ([d474475](https://github.com/apify/apify-shared-js/commit/d47447546e067425cbfb59ef8631fe9a72d195ea))





# [0.13.0](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.12.3...@apify/json_schemas@0.13.0) (2026-02-11)


### Features

* require default dataset schema when using multiple datasets ([#595](https://github.com/apify/apify-shared-js/issues/595)) ([706e1aa](https://github.com/apify/apify-shared-js/commit/706e1aa7376470200279dc4a901549527d1c23ee))





## [0.12.3](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.12.2...@apify/json_schemas@0.12.3) (2026-02-09)

**Note:** Version bump only for package @apify/json_schemas





## [0.12.2](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.12.1...@apify/json_schemas@0.12.2) (2026-02-02)

**Note:** Version bump only for package @apify/json_schemas





## [0.12.1](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.12.0...@apify/json_schemas@0.12.1) (2026-01-27)

**Note:** Version bump only for package @apify/json_schemas





# [0.12.0](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.11.1...@apify/json_schemas@0.12.0) (2026-01-26)


### Features

* multiple datasets schema ([#588](https://github.com/apify/apify-shared-js/issues/588)) ([4cfbc6f](https://github.com/apify/apify-shared-js/commit/4cfbc6fc5d1d70df3900d249005fb046fb8953bf))





## [0.11.1](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.11.0...@apify/json_schemas@0.11.1) (2026-01-20)

**Note:** Version bump only for package @apify/json_schemas





# [0.11.0](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.10.0...@apify/json_schemas@0.11.0) (2026-01-11)


### Features

* **json_schemas:** Remove storages.requestQueue from actor definition ([#586](https://github.com/apify/apify-shared-js/issues/586)) ([34816f4](https://github.com/apify/apify-shared-js/commit/34816f4f6c2bb8395803c5943b394b01f32bc9c1))





# [0.10.0](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.9.2...@apify/json_schemas@0.10.0) (2025-12-18)


### Features

* **json_schemas:** Add `dockerContextDir` and `changelog` to actor schema ([#584](https://github.com/apify/apify-shared-js/issues/584)) ([0c40567](https://github.com/apify/apify-shared-js/commit/0c4056752bc08eeb371190991186ca730511bd3f))





## [0.9.2](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.9.1...@apify/json_schemas@0.9.2) (2025-11-27)

**Note:** Version bump only for package @apify/json_schemas





## [0.9.1](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.9.0...@apify/json_schemas@0.9.1) (2025-11-27)

**Note:** Version bump only for package @apify/json_schemas





# [0.9.0](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.8.0...@apify/json_schemas@0.9.0) (2025-11-27)


### Features

* **input_schema:** Custom error messages ([#567](https://github.com/apify/apify-shared-js/issues/567)) ([cded259](https://github.com/apify/apify-shared-js/commit/cded2591d13de1760807fdc6c0103af0a03b5bc2))





# [0.8.0](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.7.0...@apify/json_schemas@0.8.0) (2025-11-18)


### Features

* **input_schema:** Add enumSuggestedValues property to input schema ([#569](https://github.com/apify/apify-shared-js/issues/569)) ([dc40a32](https://github.com/apify/apify-shared-js/commit/dc40a328763f7825a3e58464b7bf30ca174a42a4))





# [0.7.0](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.6.0...@apify/json_schemas@0.7.0) (2025-10-23)


### Features

* **input_schema:** Add textfield editor support to resource property ([#557](https://github.com/apify/apify-shared-js/issues/557)) ([227475f](https://github.com/apify/apify-shared-js/commit/227475f816d4090dbfec08cf2e23a597ea0e207e))





# [0.6.0](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.5.2...@apify/json_schemas@0.6.0) (2025-10-22)


### Features

* **input_schema:** Support default, prefill and example in sub-properties ([#555](https://github.com/apify/apify-shared-js/issues/555)) ([115f5bb](https://github.com/apify/apify-shared-js/commit/115f5bbc4e5d8850794d97615842c6fe7b2e8084))





## [0.5.2](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.5.1...@apify/json_schemas@0.5.2) (2025-10-20)

**Note:** Version bump only for package @apify/json_schemas





## [0.5.1](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.5.0...@apify/json_schemas@0.5.1) (2025-10-16)

**Note:** Version bump only for package @apify/json_schemas





# [0.5.0](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.4.0...@apify/json_schemas@0.5.0) (2025-10-14)


### Features

* **json_schemas:** (float) number input property in input schema ([#549](https://github.com/apify/apify-shared-js/issues/549)) ([a216094](https://github.com/apify/apify-shared-js/commit/a21609404aaa1fe5be1cc9f830afdcaca3521824))





# [0.4.0](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.3.0...@apify/json_schemas@0.4.0) (2025-10-02)


### Features

* add fileupload editor for string arrays ([#545](https://github.com/apify/apify-shared-js/issues/545)) ([a9726fa](https://github.com/apify/apify-shared-js/commit/a9726faeaa8e11856f2561c28ca13585e1932007))





# [0.3.0](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.2.2...@apify/json_schemas@0.3.0) (2025-09-30)


### Features

* **json_schemas:** Add $id property to JSON schemas ([#544](https://github.com/apify/apify-shared-js/issues/544)) ([0033f9c](https://github.com/apify/apify-shared-js/commit/0033f9cb09d7d748840fd0be35b9572b75ed458d))





## [0.2.2](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.2.1...@apify/json_schemas@0.2.2) (2025-09-24)

**Note:** Version bump only for package @apify/json_schemas





## [0.2.1](https://github.com/apify/apify-shared-js/compare/@apify/json_schemas@0.2.0...@apify/json_schemas@0.2.1) (2025-09-22)


### Bug Fixes

* **json_schemas:** Copy json-schema-draft-07.json to repo directly ([#540](https://github.com/apify/apify-shared-js/issues/540)) ([e0aa3ba](https://github.com/apify/apify-shared-js/commit/e0aa3ba4a07f6c289234879a1d3ffa8b24f23a56)), closes [/github.com/apify/apify-shared-js/pull/538#issuecomment-3317154737](https://github.com//github.com/apify/apify-shared-js/pull/538/issues/issuecomment-3317154737)





# 0.2.0 (2025-09-19)


### Features

* @apify/json_schemas package ([#538](https://github.com/apify/apify-shared-js/issues/538)) ([6b06b9c](https://github.com/apify/apify-shared-js/commit/6b06b9c1fbf04066f1726e8dbdd345bf1f54b4e4))
