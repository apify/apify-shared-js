# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.3.1](https://github.com/apify/apify-shared-js/compare/%40apify%2Fconsts%403.3.0...%40apify%2Fconsts%403.3.1) (2026-12-03)

### Bug Fixes

* **consts:** rename `APIFY_USER_IS_PREPAID` to `APIFY_USER_IS_ANONYMOUS` ([#753](https://github.com/apify/apify-shared-js/issues/753)) ([1023181](https://github.com/apify/apify-shared-js/commit/10231819373513cacd2e2cd55b259f73f68b0203)), closes [#749](https://github.com/apify/apify-shared-js/issues/749)


# [3.3.0](https://github.com/apify/apify-shared-js/compare/%40apify%2Fconsts%403.2.0...%40apify%2Fconsts%403.3.0) (2026-12-02)

### Features

* add server Actor header names constants ([#748](https://github.com/apify/apify-shared-js/issues/748)) ([625db75](https://github.com/apify/apify-shared-js/commit/625db75c91aff7674485ccb5ad5f3e46667c8ead))


# [3.2.0](https://github.com/apify/apify-shared-js/compare/%40apify%2Fconsts%403.1.0...%40apify%2Fconsts%403.2.0) (2026-12-01)

### Features

* **consts:** add `APIFY_USER_IS_PREPAID` env var ([#749](https://github.com/apify/apify-shared-js/issues/749)) ([19be284](https://github.com/apify/apify-shared-js/commit/19be284b1b2a6baf95dba86fff4acef1bb6828f9))


# [3.1.0](https://github.com/apify/apify-shared-js/compare/%40apify%2Fconsts%403.0.1...%40apify%2Fconsts%403.1.0) (2026-11-11)

### Features

* **consts:** add `APIFY_USER_IS_ACTOR_OWNER` env var ([#735](https://github.com/apify/apify-shared-js/issues/735)) ([1df4cd7](https://github.com/apify/apify-shared-js/commit/1df4cd7a3e83ec10e24b63a517f4101d062b307b))


## [3.0.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@3.0.0...@apify/consts@3.0.1) (2026-09-03)

**Note:** Version bump only for package @apify/consts





# [3.0.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.58.1...@apify/consts@3.0.0) (2026-09-03)


### Features

* **input_secrets:** replace ow with zod validation ([#685](https://github.com/apify/apify-shared-js/issues/685)) ([38a6890](https://github.com/apify/apify-shared-js/commit/38a6890fd724743b7c07c752766c69f47a1f7694))
* publish ESM-only packages and require Node.js 22+ ([#684](https://github.com/apify/apify-shared-js/issues/684)) ([338dbac](https://github.com/apify/apify-shared-js/commit/338dbac5df0cd7a991e06c747bb82af9aec562a6))


### BREAKING CHANGES

* **input_secrets:** Invalid arguments throw ArgumentValidationError instead of ow's ArgumentError, with differently formatted messages.
* All packages are ESM-only and require Node.js 22 or higher. CommonJS consumers on Node.js 22+ can still require() them thanks to native require(esm) support.





## [2.58.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.58.0...@apify/consts@2.58.1) (2026-09-02)

**Note:** Version bump only for package @apify/consts





# [2.58.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.57.4...@apify/consts@2.58.0) (2026-08-25)


### Features

* lower max concurrent runs for free users to 5 ([#682](https://github.com/apify/apify-shared-js/issues/682)) ([957e568](https://github.com/apify/apify-shared-js/commit/957e56808833e52dbccb0fc1eef7b8a0fcdecc31))





## [2.57.4](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.57.3...@apify/consts@2.57.4) (2026-08-24)

**Note:** Version bump only for package @apify/consts





## [2.57.3](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.57.2...@apify/consts@2.57.3) (2026-08-21)

**Note:** Version bump only for package @apify/consts





## [2.57.2](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.57.1...@apify/consts@2.57.2) (2026-08-20)

**Note:** Version bump only for package @apify/consts





## [2.57.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.57.0...@apify/consts@2.57.1) (2026-08-18)

**Note:** Version bump only for package @apify/consts





# [2.57.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.56.1...@apify/consts@2.57.0) (2026-08-03)


### Features

* rename ACTOR_MCP_PROXY_URL -> ACTOR_MCP_CONNECTOR_BASE_URL ([#677](https://github.com/apify/apify-shared-js/issues/677)) ([59c2216](https://github.com/apify/apify-shared-js/commit/59c221660f0872aa72113aaa37e9e87ee17ed0fd))





## [2.56.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.56.0...@apify/consts@2.56.1) (2026-07-30)

**Note:** Version bump only for package @apify/consts





# [2.56.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.55.0...@apify/consts@2.56.0) (2026-07-30)


### Features

* **consts/exit-codes:** add exit codes enum ([#675](https://github.com/apify/apify-shared-js/issues/675)) ([c127980](https://github.com/apify/apify-shared-js/commit/c127980812b5a075bea4a4cab7d09e181241989d))





# [2.55.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.54.2...@apify/consts@2.55.0) (2026-07-29)


### Features

* changed APIFY_MCP_PROXY_URL to ACTOR_MCP_PROXY_URL ([#674](https://github.com/apify/apify-shared-js/issues/674)) ([78fba9e](https://github.com/apify/apify-shared-js/commit/78fba9e33e0d8f7acff34f8a61eb8871090c61fe))





## [2.54.2](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.54.1...@apify/consts@2.54.2) (2026-07-21)

**Note:** Version bump only for package @apify/consts





## [2.54.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.54.0...@apify/consts@2.54.1) (2026-07-21)

**Note:** Version bump only for package @apify/consts





# [2.54.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.53.3...@apify/consts@2.54.0) (2026-07-20)


### Features

* add APIFY_AI to META_ORIGINS ([#671](https://github.com/apify/apify-shared-js/issues/671)) ([6c18a59](https://github.com/apify/apify-shared-js/commit/6c18a591d95c32bf3584ae0691e729ebbc6479d1))





## [2.53.3](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.53.2...@apify/consts@2.53.3) (2026-06-03)

**Note:** Version bump only for package @apify/consts





## [2.53.2](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.53.1...@apify/consts@2.53.2) (2026-05-22)


### Bug Fixes

* enforce strict `APIFY_ID_REGEX` validation with anchors ([#640](https://github.com/apify/apify-shared-js/issues/640)) ([b46f967](https://github.com/apify/apify-shared-js/commit/b46f967e6cb1a863f6747dabb5c5249fe2397828))





## [2.53.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.53.0...@apify/consts@2.53.1) (2026-05-04)

**Note:** Version bump only for package @apify/consts





# [2.53.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.52.2...@apify/consts@2.53.0) (2026-04-30)


### Features

* **consts:** add `CI` to `META_ORIGINS` ([#627](https://github.com/apify/apify-shared-js/issues/627)) ([2497c39](https://github.com/apify/apify-shared-js/commit/2497c39f21cc889245ff5b8718298ac12d22f773))





## [2.52.2](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.52.1...@apify/consts@2.52.2) (2026-04-29)

**Note:** Version bump only for package @apify/consts





## [2.52.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.52.0...@apify/consts@2.52.1) (2026-04-14)

**Note:** Version bump only for package @apify/consts





# [2.52.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.51.1...@apify/consts@2.52.0) (2026-03-31)


### Features

* introduce MCP_PROXY_URL env var ([#607](https://github.com/apify/apify-shared-js/issues/607)) ([418fc8c](https://github.com/apify/apify-shared-js/commit/418fc8c24a9d5314c75926d51be2d596af8cf628))





## [2.51.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.51.0...@apify/consts@2.51.1) (2026-02-26)


### Bug Fixes

* Support URL-encoded characters in LinkedIn profile regex ([#601](https://github.com/apify/apify-shared-js/issues/601)) ([2d39ebd](https://github.com/apify/apify-shared-js/commit/2d39ebdf0fbefa937400a0443599134da6ec5582))





# [2.51.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.50.0...@apify/consts@2.51.0) (2026-02-09)


### Features

* rename ACTOR_STORAGE_IDS to ACTOR_STORAGES_JSON ([#593](https://github.com/apify/apify-shared-js/issues/593)) ([02b2fd9](https://github.com/apify/apify-shared-js/commit/02b2fd9e9a4be7a618f63e43fa99b5e6b59aad2a))





# [2.50.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.49.0...@apify/consts@2.50.0) (2026-02-02)


### Features

* add STORAGE_OWNERSHIP_FILTER to consts ([#590](https://github.com/apify/apify-shared-js/issues/590)) ([c417cf0](https://github.com/apify/apify-shared-js/commit/c417cf0fe10f0a4c406250759baa28b86c4f14b0))





# [2.49.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.48.1...@apify/consts@2.49.0) (2026-01-27)


### Features

* added ACTOR_STORAGE_IDS env var, JSON_ENCODED_ENV_VARS group ([#589](https://github.com/apify/apify-shared-js/issues/589)) ([0297a58](https://github.com/apify/apify-shared-js/commit/0297a5891d70cf4a568ecbb64bd740e4d32224f8))





## [2.48.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.48.0...@apify/consts@2.48.1) (2026-01-20)


### Reverts

* Revert "feat(consts): add `TIMING_OUT` Actor event (#579)" ([5f0aed9](https://github.com/apify/apify-shared-js/commit/5f0aed9021d584316d7c330b2be7d44928256b57)), closes [#579](https://github.com/apify/apify-shared-js/issues/579)





# [2.48.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.47.1...@apify/consts@2.48.0) (2025-11-27)


### Features

* **consts:** add `TIMING_OUT` Actor event ([#579](https://github.com/apify/apify-shared-js/issues/579)) ([a83c351](https://github.com/apify/apify-shared-js/commit/a83c351e3eb07419c9926003c21f6c6fc34ff9a9))





## [2.47.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.47.0...@apify/consts@2.47.1) (2025-11-27)

**Note:** Version bump only for package @apify/consts





# [2.47.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.46.0...@apify/consts@2.47.0) (2025-10-20)


### Features

* add restart on error env var ([#546](https://github.com/apify/apify-shared-js/issues/546)) ([41adeab](https://github.com/apify/apify-shared-js/commit/41adeabf2d6a8e889e3962f0aeded35fd7611299))





# [2.46.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.45.0...@apify/consts@2.46.0) (2025-10-16)


### Features

* **consts:** add actor permission level env var ([#554](https://github.com/apify/apify-shared-js/issues/554)) ([e23b8ec](https://github.com/apify/apify-shared-js/commit/e23b8ec167316129e926e22abd30fc7f201ef3d2))





# [2.45.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.44.1...@apify/consts@2.45.0) (2025-09-24)


### Features

* add new pricing info env vars ([#541](https://github.com/apify/apify-shared-js/issues/541)) ([cf68ed8](https://github.com/apify/apify-shared-js/commit/cf68ed86033ad6a240b3ca272709b7eda2f66d0e))





## [2.44.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.44.0...@apify/consts@2.44.1) (2025-08-11)

**Note:** Version bump only for package @apify/consts





# [2.44.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.43.0...@apify/consts@2.44.0) (2025-08-06)


### Features

* **consts:** make terminal statuses array const ([#528](https://github.com/apify/apify-shared-js/issues/528)) ([b342a80](https://github.com/apify/apify-shared-js/commit/b342a80494f5d12ebae5ddc4c75ddf8e55afdfd3))





# [2.43.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.42.0...@apify/consts@2.43.0) (2025-06-13)


### Features

* add MCP server category ([#520](https://github.com/apify/apify-shared-js/issues/520)) ([993a146](https://github.com/apify/apify-shared-js/commit/993a14642f079c08aae111ffd11d0671d99763a9))





# [2.42.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.41.0...@apify/consts@2.42.0) (2025-06-09)


### Features

* **const:** add ACTOR_PERMISSION_LEVEL ([#516](https://github.com/apify/apify-shared-js/issues/516)) ([9f86bf0](https://github.com/apify/apify-shared-js/commit/9f86bf07c6331131c5715226ba21c3d4056ed0c7))





# [2.41.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.40.0...@apify/consts@2.41.0) (2025-04-30)


### Features

* **consts:** add user env vars for tiered pricing ([#511](https://github.com/apify/apify-shared-js/issues/511)) ([ef3b493](https://github.com/apify/apify-shared-js/commit/ef3b493e511dc19901e4078ec3e34693e2326f1e))





# [2.40.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.39.0...@apify/consts@2.40.0) (2025-04-14)


### Features

* add FOLLOW_USER_SETTING to generalAccess enum ([#510](https://github.com/apify/apify-shared-js/issues/510)) ([06d06fc](https://github.com/apify/apify-shared-js/commit/06d06fcab07c471a77f2b11a8cd59c14fcf99696))





# [2.39.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.38.0...@apify/consts@2.39.0) (2025-04-08)


### Features

* add general access enum to consts ([#507](https://github.com/apify/apify-shared-js/issues/507)) ([71fd1a5](https://github.com/apify/apify-shared-js/commit/71fd1a56029374ee413410953c8f25b3fa6a8f38)), closes [/github.com/apify/apify-core/blob/ba052eedd7490952fa1b8c1447c261a9cfd3acb3/src/packages/consts/src/iam.ts#L101](https://github.com//github.com/apify/apify-core/blob/ba052eedd7490952fa1b8c1447c261a9cfd3acb3/src/packages/consts/src/iam.ts/issues/L101)





# [2.38.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.37.0...@apify/consts@2.38.0) (2025-03-12)


### Features

* add Agents to category ([#505](https://github.com/apify/apify-shared-js/issues/505)) ([234a30f](https://github.com/apify/apify-shared-js/commit/234a30f048d00eabf2f80ee4e830301c1cd8a2aa))





# [2.37.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.36.0...@apify/consts@2.37.0) (2025-01-21)


### Features

* add support for SOCKS to PROXY_URL_REGEX ([#498](https://github.com/apify/apify-shared-js/issues/498)) ([b114d33](https://github.com/apify/apify-shared-js/commit/b114d3320520f2165e53ff32a27eef35d08a7a67))





# [2.36.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.35.0...@apify/consts@2.36.0) (2025-01-03)


### Features

* add `COMMA_SEPARATED_LIST_ENV_VARS` constant ([#497](https://github.com/apify/apify-shared-js/issues/497)) ([32e1424](https://github.com/apify/apify-shared-js/commit/32e142473cb82c320c5dcf424aba4cf59a5775e9))





# [2.35.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.34.0...@apify/consts@2.35.0) (2024-12-05)


### Features

* add `ACTOR_BUILD_TAGS`, `ACTOR_FULL_NAME` environment variables ([#494](https://github.com/apify/apify-shared-js/issues/494)) ([73a3f06](https://github.com/apify/apify-shared-js/commit/73a3f06ce972bee6e07fcb0dc8562e0626b5b89a))





# [2.34.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.33.0...@apify/consts@2.34.0) (2024-12-03)


### Features

* **consts:** add open source actor category ([#491](https://github.com/apify/apify-shared-js/issues/491)) ([7ed8b9a](https://github.com/apify/apify-shared-js/commit/7ed8b9acf5abb9824605cccaf2eb3bb0f64a9b5b))





# [2.33.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.32.0...@apify/consts@2.33.0) (2024-11-06)


### Features

* **consts:** introduce profile name (first, last, organization, ...) restrictions and adjust username regex [internal] ([#486](https://github.com/apify/apify-shared-js/issues/486)) ([2ef6d61](https://github.com/apify/apify-shared-js/commit/2ef6d61b5966665e87286b15f536a5908a7526fa))





# [2.32.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.31.0...@apify/consts@2.32.0) (2024-10-15)


### Features

* add max cost per run  ([#480](https://github.com/apify/apify-shared-js/issues/480)) ([01588f5](https://github.com/apify/apify-shared-js/commit/01588f53eb432b3e4ab75dc2e3138d2e537d091a))





# [2.31.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.30.0...@apify/consts@2.31.0) (2024-10-02)


### Features

* **consts:** deprecate default standby port, add standby URL ([#479](https://github.com/apify/apify-shared-js/issues/479)) ([a23dc0b](https://github.com/apify/apify-shared-js/commit/a23dc0b8fde6969e73d120028d12116d53ccda2e))





# [2.30.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.29.0...@apify/consts@2.30.0) (2024-09-24)


### Features

* **consts:** increase input schema max size to 500 kB ([#478](https://github.com/apify/apify-shared-js/issues/478)) ([06ba055](https://github.com/apify/apify-shared-js/commit/06ba055724ec39cec6ab475912d723dbde04de76))





# [2.29.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.28.1...@apify/consts@2.29.0) (2024-07-04)


### Features

* **consts:** add actor standby consts ([#465](https://github.com/apify/apify-shared-js/issues/465)) ([4076f60](https://github.com/apify/apify-shared-js/commit/4076f60484a2c6bdf9ffe4829fe4f188d1329d1c))





## [2.28.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.28.0...@apify/consts@2.28.1) (2024-07-01)


### Bug Fixes

* **consts:** updated linkedin profile regex to support underscore and dash in the username ([#464](https://github.com/apify/apify-shared-js/issues/464)) ([e2f1335](https://github.com/apify/apify-shared-js/commit/e2f133582ecd251a123307b5bde745ef0cc23bbc))





# [2.28.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.27.0...@apify/consts@2.28.0) (2024-06-18)


### Features

* improve linkedin profile regex ([#459](https://github.com/apify/apify-shared-js/issues/459)) ([377e213](https://github.com/apify/apify-shared-js/commit/377e2133f525eacc40a2c91ff42d301d3a0e438a))





# [2.27.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.26.0...@apify/consts@2.27.0) (2024-05-06)


### Features

* **app:** Linkedin profile regex ([#454](https://github.com/apify/apify-shared-js/issues/454)) ([085c619](https://github.com/apify/apify-shared-js/commit/085c6196f882ef42692f4e408dac46386bd138e1))





# [2.26.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.25.1...@apify/consts@2.26.0) (2024-01-18)


### Features

* add issues statuses ([#435](https://github.com/apify/apify-shared-js/issues/435)) ([7cce8ad](https://github.com/apify/apify-shared-js/commit/7cce8adb74f86614e3a0ce15344a8fe9b095c4e4)), closes [apify/apify-core#13926](https://github.com/apify/apify-core/issues/13926)





## [2.25.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.25.0...@apify/consts@2.25.1) (2024-01-15)


### Bug Fixes

* properly bundle to esm/cjs ([#430](https://github.com/apify/apify-shared-js/issues/430)) ([6775869](https://github.com/apify/apify-shared-js/commit/6775869d97d9006156a118044a66c4c0b644cb1f)), closes [#429](https://github.com/apify/apify-shared-js/issues/429)





# [2.25.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.24.0...@apify/consts@2.25.0) (2024-01-08)


### Features

* **consts:** add REQUEST_QUEUE_MAX_REQUESTS_PER_BATCH_OPERATION ([#431](https://github.com/apify/apify-shared-js/issues/431)) ([fa21e74](https://github.com/apify/apify-shared-js/commit/fa21e741f082986b99cab960ad22187f42a502da))





# [2.24.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.23.0...@apify/consts@2.24.0) (2023-12-06)


### Features

* **consts:** add `STANDBY` meta origin ([#426](https://github.com/apify/apify-shared-js/issues/426)) ([4755107](https://github.com/apify/apify-shared-js/commit/4755107f094ea7273be1508c35da0d5336c0e9f6))





# [2.23.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.22.0...@apify/consts@2.23.0) (2023-10-06)


### Features

* bump imput schema max size to 200kB ([#417](https://github.com/apify/apify-shared-js/issues/417)) ([5dc063c](https://github.com/apify/apify-shared-js/commit/5dc063c892f84aa32f503a8229625a9803986557))





# [2.22.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.21.0...@apify/consts@2.22.0) (2023-09-27)


### Features

* add "For creators" category ([#414](https://github.com/apify/apify-shared-js/issues/414)) ([5c3f507](https://github.com/apify/apify-shared-js/commit/5c3f50772bf05bd5b001f1798dd562c41371581d))





# [2.21.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.20.0...@apify/consts@2.21.0) (2023-09-13)


### Features

* **consts:** add INTEGRATIONS actor category ([#413](https://github.com/apify/apify-shared-js/issues/413)) ([c5fa28b](https://github.com/apify/apify-shared-js/commit/c5fa28bbc381f6ff3bbbc28f216e1f8ae4201d3f))





# [2.20.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.19.0...@apify/consts@2.20.0) (2023-07-17)


### Features

* improve consts related to env vars ([#405](https://github.com/apify/apify-shared-js/issues/405)) ([dba0675](https://github.com/apify/apify-shared-js/commit/dba06752347627a1b10e6572e77e36be78a1d0b4))





# [2.19.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.18.0...@apify/consts@2.19.0) (2023-07-11)


### Features

* add more ACTOR_ env vars, add a test, rename ENV_VARS ([#403](https://github.com/apify/apify-shared-js/issues/403)) ([555a265](https://github.com/apify/apify-shared-js/commit/555a265e4ce679634520082bf7ae79c85c807078))





# [2.18.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.17.0...@apify/consts@2.18.0) (2023-07-02)


### Features

* add "ACTOR_" env vars ([#398](https://github.com/apify/apify-shared-js/issues/398)) ([d87095e](https://github.com/apify/apify-shared-js/commit/d87095e2a87a2252e88512d68da1ae9ce5365c07))





# [2.17.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.16.0...@apify/consts@2.17.0) (2023-06-27)


### Features

* increase build memory size ([#393](https://github.com/apify/apify-shared-js/issues/393)) ([f939142](https://github.com/apify/apify-shared-js/commit/f939142ebbe0683c453fc86beff2c33d2a7b4807))





# [2.16.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.15.0...@apify/consts@2.16.0) (2023-06-16)


### Features

* **consts:** add `ACTOR_BUILD_ARGS` const ([#394](https://github.com/apify/apify-shared-js/issues/394)) ([bb9745e](https://github.com/apify/apify-shared-js/commit/bb9745ef5303b02e3235f8cb9fee022e95be142b))





# [2.15.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.14.1...@apify/consts@2.15.0) (2023-05-29)


### Features

* allow custom proxies to be https ([#392](https://github.com/apify/apify-shared-js/issues/392)) ([d2043e8](https://github.com/apify/apify-shared-js/commit/d2043e8243868b35c6e40cd2c652093985d479b0))





## [2.14.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.14.0...@apify/consts@2.14.1) (2023-05-23)

**Note:** Version bump only for package @apify/consts





# [2.14.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.13.0...@apify/consts@2.14.0) (2023-04-27)


### Features

* add ACTOR_MAX_PAID_DATASET_ITEMS to env vars ([#380](https://github.com/apify/apify-shared-js/issues/380)) ([ed41d83](https://github.com/apify/apify-shared-js/commit/ed41d83491f8a92eb2278370eb4ad3e03d7dec22)), closes [apify/apify-core#10691](https://github.com/apify/apify-core/issues/10691)





# [2.13.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.12.3...@apify/consts@2.13.0) (2023-04-24)


### Features

* **app:** Lead generation actor category ([#378](https://github.com/apify/apify-shared-js/issues/378)) ([bbe4467](https://github.com/apify/apify-shared-js/commit/bbe446742384fef005fee98039f6784fb5eef93a))





## [2.12.3](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.12.2...@apify/consts@2.12.3) (2023-04-14)

**Note:** Version bump only for package @apify/consts





## [2.12.2](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.12.1...@apify/consts@2.12.2) (2023-03-30)

**Note:** Version bump only for package @apify/consts





## [2.12.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.12.0...@apify/consts@2.12.1) (2023-03-29)

**Note:** Version bump only for package @apify/consts





# [2.12.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.11.0...@apify/consts@2.12.0) (2023-03-28)


### Features

* **app:** AI actor category ([#370](https://github.com/apify/apify-shared-js/issues/370)) ([1f0dcfb](https://github.com/apify/apify-shared-js/commit/1f0dcfbc2a4404d8dadbac72260cfaf150cb1215))





# [2.11.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.10.0...@apify/consts@2.11.0) (2023-03-15)


### Features

* increase default number of actors and tasks ([#364](https://github.com/apify/apify-shared-js/issues/364)) ([dd20b18](https://github.com/apify/apify-shared-js/commit/dd20b186862d65c9e67be2268d3aa7d22bbdb9e0))





# [2.10.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.9.0...@apify/consts@2.10.0) (2023-03-07)


### Features

* add max items to env variable names ([#363](https://github.com/apify/apify-shared-js/issues/363)) ([7fe15fc](https://github.com/apify/apify-shared-js/commit/7fe15fce9fef6e988161620300cd3f3f3e6564e9))





# [2.9.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.8.0...@apify/consts@2.9.0) (2023-01-31)


### Features

* increased actor build timeout ([#357](https://github.com/apify/apify-shared-js/issues/357)) ([67c7009](https://github.com/apify/apify-shared-js/commit/67c700939066ffed818958079ce4f39a2bd38c4d))





# [2.8.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.7.0...@apify/consts@2.8.0) (2022-12-21)


### Features

* **consts:** increase max length of actor job log to 10 MB ([#355](https://github.com/apify/apify-shared-js/issues/355)) ([b859433](https://github.com/apify/apify-shared-js/commit/b8594336c5d01c6e5f6a29e9316b21dce9ecab75))





# [2.7.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.6.0...@apify/consts@2.7.0) (2022-12-13)


### Features

* **consts:** adding CLI to META_ORIGINS ([#354](https://github.com/apify/apify-shared-js/issues/354)) ([21b35d0](https://github.com/apify/apify-shared-js/commit/21b35d062c11b0f6da76d8c0099bbb2ad3e4903a))





# [2.6.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.5.0...@apify/consts@2.6.0) (2022-12-01)


### Features

* **consts:** add USER_PERSONA_TYPES const ([#352](https://github.com/apify/apify-shared-js/issues/352)) ([9a19ec1](https://github.com/apify/apify-shared-js/commit/9a19ec13bfc4089f3de5df4ac9036b790d3d2f11))





# [2.5.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.4.1...@apify/consts@2.5.0) (2022-10-31)


### Features

* **consts:** Adding new META_ORIGINS for jobs initiated by another actor or webhook ([#350](https://github.com/apify/apify-shared-js/issues/350)) ([15623cd](https://github.com/apify/apify-shared-js/commit/15623cd46e8d3324ff0ae94b9a92bdad86fcee79))





## [2.4.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.4.0...@apify/consts@2.4.1) (2022-10-07)

**Note:** Version bump only for package @apify/consts





# [2.4.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.3.0...@apify/consts@2.4.0) (2022-10-05)


### Features

* **consts,log:** add support for reading log level from env var ([#338](https://github.com/apify/apify-shared-js/issues/338)) ([88795f0](https://github.com/apify/apify-shared-js/commit/88795f0c13550a8aefec868ef4d0004ff473c79d))





# [2.3.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.2.0...@apify/consts@2.3.0) (2022-07-27)


### Features

* Increasing BUILD_DEFAULT_MEMORY_MBYTES to 2 GB ([#321](https://github.com/apify/apify-shared-js/issues/321)) ([e9bdf1f](https://github.com/apify/apify-shared-js/commit/e9bdf1fb81fa282b9bd616c6aabc546b592bf810))





# [2.2.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.1.0...@apify/consts@2.2.0) (2022-07-26)


### Features

* add WEBHOOK_DISPATCH_STATUSES const ([#317](https://github.com/apify/apify-shared-js/issues/317)) ([0416c73](https://github.com/apify/apify-shared-js/commit/0416c73c95809a1b9c5b41e030a74fb981c51802))





# [2.1.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@2.0.0...@apify/consts@2.1.0) (2022-07-19)


### Features

* **consts:** add a new platform limit for max concurrent actor runs ([#318](https://github.com/apify/apify-shared-js/issues/318)) ([630de0b](https://github.com/apify/apify-shared-js/commit/630de0b2169a48cac1f5b4a83a0d055d6a3a2b5d))





# [2.0.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.11.0...@apify/consts@2.0.0) (2022-06-21)


### Features

* dual (native) ESM/CJS support all the packages ([#312](https://github.com/apify/apify-shared-js/issues/312)) ([daf882e](https://github.com/apify/apify-shared-js/commit/daf882ecdb3ff5b75975b92fc3528802a53bc736))


### BREAKING CHANGES

* All packages now have dual ESM/CJS build and require node 14+.





# [1.11.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.10.1...@apify/consts@1.11.0) (2022-06-02)


### Features

* **consts:** add string version of comma separated emails regex ([#308](https://github.com/apify/apify-shared-js/issues/308)) ([3ef91bb](https://github.com/apify/apify-shared-js/commit/3ef91bb24868f7246137a4587e859d52ebf022bb))





## [1.10.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.10.0...@apify/consts@1.10.1) (2022-05-31)


### Bug Fixes

* **consts:** remove g flag from regex ([#305](https://github.com/apify/apify-shared-js/issues/305)) ([50f92ca](https://github.com/apify/apify-shared-js/commit/50f92ca82d7e78b43b7879641dcc2f708ac96626))





# [1.10.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.9.0...@apify/consts@1.10.0) (2022-05-25)


### Features

* **consts:** adds regex for comma separated list of emails ([#302](https://github.com/apify/apify-shared-js/issues/302)) ([0f3a247](https://github.com/apify/apify-shared-js/commit/0f3a247c2ea6a22b65e07fec6ae02afb3eb4e10f))





# [1.9.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.8.0...@apify/consts@1.9.0) (2022-05-19)


### Features

* Adding build webhook types ([b630c46](https://github.com/apify/apify-shared-js/commit/b630c461e7cb8a89c401b304c4c8fa93b8c058b1))





# [1.8.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.7.0...@apify/consts@1.8.0) (2022-05-18)


### Features

* **consts:** add env var consts for actor build ID and build number ([#301](https://github.com/apify/apify-shared-js/issues/301)) ([b6fcb02](https://github.com/apify/apify-shared-js/commit/b6fcb02b9c1ff4dcfc83e0752768182139bed1ac))





# [1.7.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.6.0...@apify/consts@1.7.0) (2022-01-21)


### Features

* **consts:** remove unused consts ([#279](https://github.com/apify/apify-shared-js/issues/279)) ([4663d0f](https://github.com/apify/apify-shared-js/commit/4663d0f05e6157dfb5571f2ceb451db70d834987))





# [1.6.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.5.1...@apify/consts@1.6.0) (2022-01-21)


### Features

* **consts:** added deprecated base images still used by some actors ([#277](https://github.com/apify/apify-shared-js/issues/277)) ([e84e4b7](https://github.com/apify/apify-shared-js/commit/e84e4b7cc29a67f66d0bf1f6b1ecdf771c1d716a))





## [1.5.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.5.0...@apify/consts@1.5.1) (2022-01-11)


### Bug Fixes

* consecutive dots in email are not allowed ([#272](https://github.com/apify/apify-shared-js/issues/272)) ([25c4cbe](https://github.com/apify/apify-shared-js/commit/25c4cbe730ca9de7ac34f6fe368e63a58f4c0a67))





# [1.5.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.4.2...@apify/consts@1.5.0) (2021-12-14)


### Features

* Added new actor store categories ([#271](https://github.com/apify/apify-shared-js/issues/271)) ([8b50716](https://github.com/apify/apify-shared-js/commit/8b50716cc3301411d94ef01c711ff515d5d6b152))





## [1.4.2](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.4.1...@apify/consts@1.4.2) (2021-11-15)

**Note:** Version bump only for package @apify/consts





## [1.4.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.4.0...@apify/consts@1.4.1) (2021-10-26)


### Bug Fixes

* use const assertions for object constants ([b91bd72](https://github.com/apify/apify-shared-js/commit/b91bd72be48c6f3e795211643212226dbb37e0b0))





# [1.4.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.3.0...@apify/consts@1.4.0) (2021-09-28)


### Features

* add workflow key env variable ([#255](https://github.com/apify/apify-shared-js/issues/255)) ([d3ec398](https://github.com/apify/apify-shared-js/commit/d3ec39884076faf7be4d2c3b3ab1c9d8d82c94a2))





# [1.3.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.2.0...@apify/consts@1.3.0) (2021-08-26)


### Features

* Add APIFY_DISABLE_OUTDATED_WARNING to available env vars in consts ([#249](https://github.com/apify/apify-shared-js/issues/249)) ([741727a](https://github.com/apify/apify-shared-js/commit/741727a37584568d6b8a47822ec61f08e2ec0433))





# [1.2.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.1.3...@apify/consts@1.2.0) (2021-08-16)


### Features

* add APIFY_API_PUBLIC_BASE_URL ([#244](https://github.com/apify/apify-shared-js/issues/244)) ([3ca39b4](https://github.com/apify/apify-shared-js/commit/3ca39b46c9d66e9e8b564ebb32b74077b9962932))





## [1.1.3](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.1.2...@apify/consts@1.1.3) (2021-06-18)


### Bug Fixes

* remove ESM support ([#199](https://github.com/apify/apify-shared-js/issues/199)) ([c9252e3](https://github.com/apify/apify-shared-js/commit/c9252e326923d6cbb568a474b78d046380cba119))





## [1.1.2](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.1.1...@apify/consts@1.1.2) (2021-06-08)

**Note:** Version bump only for package @apify/consts





## [1.1.1](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.1.0...@apify/consts@1.1.1) (2021-06-07)

**Note:** Version bump only for package @apify/consts





# [1.1.0](https://github.com/apify/apify-shared-js/compare/@apify/consts@1.0.0...@apify/consts@1.1.0) (2021-06-03)


### Features

* Increased length of actor name ([#174](https://github.com/apify/apify-shared-js/issues/174)) ([0034f9d](https://github.com/apify/apify-shared-js/commit/0034f9de77515bd613f1092ecf31ed22aead860d))





# 1.0.0 (2021-05-28)


### Code Refactoring

* split into multiple packages + TS rewrite ([#137](https://github.com/apify/apify-shared-js/issues/137)) ([4a20c24](https://github.com/apify/apify-shared-js/commit/4a20c241edbaa697c337ab5e53dd7400fd3a6658)), closes [#131](https://github.com/apify/apify-shared-js/issues/131) [#95](https://github.com/apify/apify-shared-js/issues/95)


### BREAKING CHANGES

* - old `apify-shared` package is now gone in favour of new `@apify/*` packages
- all exports are now done via named exports instead of default exports (with exception of logger instance)
- removed `startsWith` polyfill and `newPromise` and `requestPromised` methods
