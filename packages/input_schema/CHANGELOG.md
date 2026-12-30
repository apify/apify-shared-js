# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [4.0.15](https://github.com/apify/apify-shared-js/compare/%40apify%2Finput_schema%404.0.14...%40apify%2Finput_schema%404.0.15) (2026-12-30)

**Note:** Version bump only for package @apify/input_schema





## [4.0.14](https://github.com/apify/apify-shared-js/compare/%40apify%2Finput_schema%404.0.13...%40apify%2Finput_schema%404.0.14) (2026-12-03)

**Note:** Version bump only for package @apify/input_schema





## [4.0.13](https://github.com/apify/apify-shared-js/compare/%40apify%2Finput_schema%404.0.12...%40apify%2Finput_schema%404.0.13) (2026-12-02)

**Note:** Version bump only for package @apify/input_schema





## [4.0.12](https://github.com/apify/apify-shared-js/compare/%40apify%2Finput_schema%404.0.11...%40apify%2Finput_schema%404.0.12) (2026-12-01)

**Note:** Version bump only for package @apify/input_schema





## [4.0.11](https://github.com/apify/apify-shared-js/compare/%40apify%2Finput_schema%404.0.10...%40apify%2Finput_schema%404.0.11) (2026-12-01)

**Note:** Version bump only for package @apify/input_schema





## [4.0.10](https://github.com/apify/apify-shared-js/compare/%40apify%2Finput_schema%404.0.9...%40apify%2Finput_schema%404.0.10) (2026-11-25)

**Note:** Version bump only for package @apify/input_schema





## [4.0.9](https://github.com/apify/apify-shared-js/compare/%40apify%2Finput_schema%404.0.8...%40apify%2Finput_schema%404.0.9) (2026-11-11)

**Note:** Version bump only for package @apify/input_schema





## [4.0.8](https://github.com/apify/apify-shared-js/compare/%40apify%2Finput_schema%404.0.6...%40apify%2Finput_schema%404.0.8) (2026-11-06)

**Note:** Version bump only for package @apify/input_schema





## [4.0.7](https://github.com/apify/apify-shared-js/compare/%40apify%2Finput_schema%404.0.6...%40apify%2Finput_schema%404.0.7) (2026-10-29)

**Note:** Version bump only for package @apify/input_schema





## [4.0.6](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@4.0.5...@apify/input_schema@4.0.6) (2026-10-07)

**Note:** Version bump only for package @apify/input_schema





## [4.0.5](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@4.0.4...@apify/input_schema@4.0.5) (2026-09-16)

**Note:** Version bump only for package @apify/input_schema





## [4.0.4](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@4.0.3...@apify/input_schema@4.0.4) (2026-09-14)

**Note:** Version bump only for package @apify/input_schema





## [4.0.3](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@4.0.2...@apify/input_schema@4.0.3) (2026-09-07)

**Note:** Version bump only for package @apify/input_schema





## [4.0.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@4.0.1...@apify/input_schema@4.0.2) (2026-09-07)

**Note:** Version bump only for package @apify/input_schema





## [4.0.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@4.0.0...@apify/input_schema@4.0.1) (2026-09-03)


### Bug Fixes

* graduate remaining 0.x packages to v1 ([#700](https://github.com/apify/apify-shared-js/issues/700)) ([1d754fa](https://github.com/apify/apify-shared-js/commit/1d754faa579c748be9f1a0da7bf0c325e42858d8))





# [4.0.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.29.2...@apify/input_schema@4.0.0) (2026-09-03)


### Features

* **input_secrets:** replace ow with zod validation ([#685](https://github.com/apify/apify-shared-js/issues/685)) ([38a6890](https://github.com/apify/apify-shared-js/commit/38a6890fd724743b7c07c752766c69f47a1f7694))
* publish ESM-only packages and require Node.js 22+ ([#684](https://github.com/apify/apify-shared-js/issues/684)) ([338dbac](https://github.com/apify/apify-shared-js/commit/338dbac5df0cd7a991e06c747bb82af9aec562a6))


### BREAKING CHANGES

* **input_secrets:** Invalid arguments throw ArgumentValidationError instead of ow's ArgumentError, with differently formatted messages.
* All packages are ESM-only and require Node.js 22 or higher. CommonJS consumers on Node.js 22+ can still require() them thanks to native require(esm) support.





## [3.29.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.29.1...@apify/input_schema@3.29.2) (2026-09-02)

**Note:** Version bump only for package @apify/input_schema





## [3.29.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.29.0...@apify/input_schema@3.29.1) (2026-08-25)

**Note:** Version bump only for package @apify/input_schema





# [3.29.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.28...@apify/input_schema@3.29.0) (2026-08-24)


### Features

* **input_schema:** remove support for deprecated patternKey and patternValue ([#680](https://github.com/apify/apify-shared-js/issues/680)) ([1f16c19](https://github.com/apify/apify-shared-js/commit/1f16c19d51553235703b3d3781758e92dbe472f5))





## [3.28.28](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.27...@apify/input_schema@3.28.28) (2026-08-21)

**Note:** Version bump only for package @apify/input_schema





## [3.28.27](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.26...@apify/input_schema@3.28.27) (2026-08-20)

**Note:** Version bump only for package @apify/input_schema





## [3.28.26](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.25...@apify/input_schema@3.28.26) (2026-08-18)

**Note:** Version bump only for package @apify/input_schema





## [3.28.25](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.24...@apify/input_schema@3.28.25) (2026-08-03)

**Note:** Version bump only for package @apify/input_schema





## [3.28.24](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.23...@apify/input_schema@3.28.24) (2026-07-30)

**Note:** Version bump only for package @apify/input_schema





## [3.28.23](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.22...@apify/input_schema@3.28.23) (2026-07-30)

**Note:** Version bump only for package @apify/input_schema





## [3.28.22](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.21...@apify/input_schema@3.28.22) (2026-07-29)

**Note:** Version bump only for package @apify/input_schema





## [3.28.21](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.20...@apify/input_schema@3.28.21) (2026-07-21)

**Note:** Version bump only for package @apify/input_schema





## [3.28.20](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.19...@apify/input_schema@3.28.20) (2026-07-21)

**Note:** Version bump only for package @apify/input_schema





## [3.28.19](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.18...@apify/input_schema@3.28.19) (2026-07-20)

**Note:** Version bump only for package @apify/input_schema





## [3.28.18](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.17...@apify/input_schema@3.28.18) (2026-06-22)

**Note:** Version bump only for package @apify/input_schema





## [3.28.17](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.16...@apify/input_schema@3.28.17) (2026-06-16)

**Note:** Version bump only for package @apify/input_schema





## [3.28.16](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.15...@apify/input_schema@3.28.16) (2026-06-12)

**Note:** Version bump only for package @apify/input_schema





## [3.28.15](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.14...@apify/input_schema@3.28.15) (2026-06-12)

**Note:** Version bump only for package @apify/input_schema





## [3.28.14](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.13...@apify/input_schema@3.28.14) (2026-06-09)

**Note:** Version bump only for package @apify/input_schema





## [3.28.13](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.12...@apify/input_schema@3.28.13) (2026-06-03)

**Note:** Version bump only for package @apify/input_schema





## [3.28.12](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.11...@apify/input_schema@3.28.12) (2026-05-26)

**Note:** Version bump only for package @apify/input_schema





## [3.28.11](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.10...@apify/input_schema@3.28.11) (2026-05-22)

**Note:** Version bump only for package @apify/input_schema





## [3.28.10](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.9...@apify/input_schema@3.28.10) (2026-05-22)

**Note:** Version bump only for package @apify/input_schema





## [3.28.9](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.8...@apify/input_schema@3.28.9) (2026-05-21)

**Note:** Version bump only for package @apify/input_schema





## [3.28.8](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.7...@apify/input_schema@3.28.8) (2026-05-18)

**Note:** Version bump only for package @apify/input_schema





## [3.28.7](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.6...@apify/input_schema@3.28.7) (2026-05-11)

**Note:** Version bump only for package @apify/input_schema





## [3.28.6](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.5...@apify/input_schema@3.28.6) (2026-05-04)

**Note:** Version bump only for package @apify/input_schema





## [3.28.5](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.4...@apify/input_schema@3.28.5) (2026-04-30)

**Note:** Version bump only for package @apify/input_schema





## [3.28.4](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.3...@apify/input_schema@3.28.4) (2026-04-29)

**Note:** Version bump only for package @apify/input_schema





## [3.28.3](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.2...@apify/input_schema@3.28.3) (2026-04-29)

**Note:** Version bump only for package @apify/input_schema





## [3.28.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.1...@apify/input_schema@3.28.2) (2026-04-24)

**Note:** Version bump only for package @apify/input_schema





## [3.28.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.28.0...@apify/input_schema@3.28.1) (2026-04-23)

**Note:** Version bump only for package @apify/input_schema





# [3.28.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.27.7...@apify/input_schema@3.28.0) (2026-04-20)


### Features

* revisit input schema types export and fix missing editor option ([#620](https://github.com/apify/apify-shared-js/issues/620)) ([0add9e4](https://github.com/apify/apify-shared-js/commit/0add9e4c14ff397a56e9e907b31f97257900f27a))





## [3.27.7](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.27.6...@apify/input_schema@3.27.7) (2026-04-15)

**Note:** Version bump only for package @apify/input_schema





## [3.27.6](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.27.5...@apify/input_schema@3.27.6) (2026-04-14)

**Note:** Version bump only for package @apify/input_schema





## [3.27.5](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.27.4...@apify/input_schema@3.27.5) (2026-04-14)

**Note:** Version bump only for package @apify/input_schema





## [3.27.4](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.27.3...@apify/input_schema@3.27.4) (2026-04-14)

**Note:** Version bump only for package @apify/input_schema





## [3.27.3](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.27.2...@apify/input_schema@3.27.3) (2026-04-13)

**Note:** Version bump only for package @apify/input_schema





## [3.27.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.27.1...@apify/input_schema@3.27.2) (2026-04-02)

**Note:** Version bump only for package @apify/input_schema





## [3.27.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.27.0...@apify/input_schema@3.27.1) (2026-03-31)

**Note:** Version bump only for package @apify/input_schema





# [3.27.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.26.0...@apify/input_schema@3.27.0) (2026-03-31)


### Features

* export MCP Connector types ([#606](https://github.com/apify/apify-shared-js/issues/606)) ([1979f26](https://github.com/apify/apify-shared-js/commit/1979f26117085f98867bc6dfea5ef5f9c149af70))





# [3.26.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.18...@apify/input_schema@3.26.0) (2026-03-30)


### Features

* add MCP Connector resource type ([#602](https://github.com/apify/apify-shared-js/issues/602)) ([16628d6](https://github.com/apify/apify-shared-js/commit/16628d6b10cce28b4f2135b4a1709fdfe4322b17))





## [3.25.18](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.17...@apify/input_schema@3.25.18) (2026-02-26)

**Note:** Version bump only for package @apify/input_schema





## [3.25.17](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.16...@apify/input_schema@3.25.17) (2026-02-26)

**Note:** Version bump only for package @apify/input_schema





## [3.25.16](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.15...@apify/input_schema@3.25.16) (2026-02-25)

**Note:** Version bump only for package @apify/input_schema





## [3.25.15](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.14...@apify/input_schema@3.25.15) (2026-02-25)


### Bug Fixes

* **input_schema:** indentation problem in makeInputJsFieldsReadable ([#600](https://github.com/apify/apify-shared-js/issues/600)) ([ba83e1c](https://github.com/apify/apify-shared-js/commit/ba83e1cfd32f52fde756a80d26d9671d102a069e))





## [3.25.14](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.13...@apify/input_schema@3.25.14) (2026-02-25)


### Bug Fixes

* **input_schema:** show all valid editors in error when invalid editor is used on array property ([#596](https://github.com/apify/apify-shared-js/issues/596)) ([93113a0](https://github.com/apify/apify-shared-js/commit/93113a0c4e5aeeaa1d10e27991f11ba68312792c))





## [3.25.13](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.12...@apify/input_schema@3.25.13) (2026-02-11)

**Note:** Version bump only for package @apify/input_schema





## [3.25.12](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.11...@apify/input_schema@3.25.12) (2026-02-09)

**Note:** Version bump only for package @apify/input_schema





## [3.25.11](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.10...@apify/input_schema@3.25.11) (2026-02-02)

**Note:** Version bump only for package @apify/input_schema





## [3.25.10](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.9...@apify/input_schema@3.25.10) (2026-01-27)

**Note:** Version bump only for package @apify/input_schema





## [3.25.9](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.8...@apify/input_schema@3.25.9) (2026-01-26)

**Note:** Version bump only for package @apify/input_schema





## [3.25.8](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.7...@apify/input_schema@3.25.8) (2026-01-20)

**Note:** Version bump only for package @apify/input_schema





## [3.25.7](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.6...@apify/input_schema@3.25.7) (2026-01-11)

**Note:** Version bump only for package @apify/input_schema





## [3.25.6](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.5...@apify/input_schema@3.25.6) (2025-12-18)

**Note:** Version bump only for package @apify/input_schema





## [3.25.5](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.4...@apify/input_schema@3.25.5) (2025-12-17)

**Note:** Version bump only for package @apify/input_schema





## [3.25.4](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.3...@apify/input_schema@3.25.4) (2025-12-07)

**Note:** Version bump only for package @apify/input_schema





## [3.25.3](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.2...@apify/input_schema@3.25.3) (2025-12-02)

**Note:** Version bump only for package @apify/input_schema





## [3.25.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.1...@apify/input_schema@3.25.2) (2025-11-27)

**Note:** Version bump only for package @apify/input_schema





## [3.25.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.25.0...@apify/input_schema@3.25.1) (2025-11-27)

**Note:** Version bump only for package @apify/input_schema





# [3.25.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.24.0...@apify/input_schema@3.25.0) (2025-11-27)


### Features

* **input_schema:** Custom error messages ([#567](https://github.com/apify/apify-shared-js/issues/567)) ([cded259](https://github.com/apify/apify-shared-js/commit/cded2591d13de1760807fdc6c0103af0a03b5bc2))





# [3.24.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.23.10...@apify/input_schema@3.24.0) (2025-11-18)


### Features

* **input_schema:** Add enumSuggestedValues property to input schema ([#569](https://github.com/apify/apify-shared-js/issues/569)) ([dc40a32](https://github.com/apify/apify-shared-js/commit/dc40a328763f7825a3e58464b7bf30ca174a42a4))





## [3.23.10](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.23.9...@apify/input_schema@3.23.10) (2025-11-18)

**Note:** Version bump only for package @apify/input_schema





## [3.23.9](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.23.8...@apify/input_schema@3.23.9) (2025-11-18)

**Note:** Version bump only for package @apify/input_schema





## [3.23.8](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.23.5...@apify/input_schema@3.23.8) (2025-11-11)

**Note:** Version bump only for package @apify/input_schema





## [3.23.7](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.23.5...@apify/input_schema@3.23.7) (2025-11-11)

**Note:** Version bump only for package @apify/input_schema





## [3.23.6](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.23.5...@apify/input_schema@3.23.6) (2025-11-11)

**Note:** Version bump only for package @apify/input_schema





## [3.23.5](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.23.4...@apify/input_schema@3.23.5) (2025-10-28)


### Bug Fixes

* **input_schema:** Remove safe regex check ([#558](https://github.com/apify/apify-shared-js/issues/558)) ([4a92fcc](https://github.com/apify/apify-shared-js/commit/4a92fccbf87dcf1d1e2a83c35628dd0e178da885))





## [3.23.4](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.23.3...@apify/input_schema@3.23.4) (2025-10-23)

**Note:** Version bump only for package @apify/input_schema





## [3.23.3](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.23.2...@apify/input_schema@3.23.3) (2025-10-22)

**Note:** Version bump only for package @apify/input_schema





## [3.23.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.23.1...@apify/input_schema@3.23.2) (2025-10-20)

**Note:** Version bump only for package @apify/input_schema





## [3.23.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.23.0...@apify/input_schema@3.23.1) (2025-10-20)

**Note:** Version bump only for package @apify/input_schema





# [3.23.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.22.2...@apify/input_schema@3.23.0) (2025-10-17)


### Features

* **input_schema:** Validate regexp patterns ([#553](https://github.com/apify/apify-shared-js/issues/553)) ([931ef44](https://github.com/apify/apify-shared-js/commit/931ef4437f7f92368486fb3437abfa9ca3b61b43))





## [3.22.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.22.1...@apify/input_schema@3.22.2) (2025-10-16)

**Note:** Version bump only for package @apify/input_schema





## [3.22.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.22.0...@apify/input_schema@3.22.1) (2025-10-15)

**Note:** Version bump only for package @apify/input_schema





# [3.22.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.21.1...@apify/input_schema@3.22.0) (2025-10-14)


### Features

* **json_schemas:** (float) number input property in input schema ([#549](https://github.com/apify/apify-shared-js/issues/549)) ([a216094](https://github.com/apify/apify-shared-js/commit/a21609404aaa1fe5be1cc9f830afdcaca3521824))





## [3.21.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.21.0...@apify/input_schema@3.21.1) (2025-10-02)

**Note:** Version bump only for package @apify/input_schema





# [3.21.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.20.2...@apify/input_schema@3.21.0) (2025-09-30)


### Features

* **json_schemas:** Add $id property to JSON schemas ([#544](https://github.com/apify/apify-shared-js/issues/544)) ([0033f9c](https://github.com/apify/apify-shared-js/commit/0033f9cb09d7d748840fd0be35b9572b75ed458d))





## [3.20.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.20.1...@apify/input_schema@3.20.2) (2025-09-24)

**Note:** Version bump only for package @apify/input_schema





## [3.20.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.20.0...@apify/input_schema@3.20.1) (2025-09-22)

**Note:** Version bump only for package @apify/input_schema





# [3.20.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.19.1...@apify/input_schema@3.20.0) (2025-09-19)


### Features

* @apify/json_schemas package ([#538](https://github.com/apify/apify-shared-js/issues/538)) ([6b06b9c](https://github.com/apify/apify-shared-js/commit/6b06b9c1fbf04066f1726e8dbdd345bf1f54b4e4))





## [3.19.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.19.0...@apify/input_schema@3.19.1) (2025-09-15)

**Note:** Version bump only for package @apify/input_schema





# [3.19.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.18.4...@apify/input_schema@3.19.0) (2025-09-10)


### Features

* **input_schema:** Update sub-schema related types ([#534](https://github.com/apify/apify-shared-js/issues/534)) ([5537424](https://github.com/apify/apify-shared-js/commit/553742479310fe850065776a805b3fe0d9a9a904))





## [3.18.4](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.18.3...@apify/input_schema@3.18.4) (2025-08-11)

**Note:** Version bump only for package @apify/input_schema





## [3.18.3](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.18.2...@apify/input_schema@3.18.3) (2025-08-06)

**Note:** Version bump only for package @apify/input_schema





## [3.18.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.18.1...@apify/input_schema@3.18.2) (2025-08-05)

**Note:** Version bump only for package @apify/input_schema





## [3.18.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.18.0...@apify/input_schema@3.18.1) (2025-07-30)

**Note:** Version bump only for package @apify/input_schema





# [3.18.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.17.0...@apify/input_schema@3.18.0) (2025-07-23)


### Features

* **input_schema:** Allow nullable field default to null ([#523](https://github.com/apify/apify-shared-js/issues/523)) ([f0fc860](https://github.com/apify/apify-shared-js/commit/f0fc860d4b7f9ad468072a973066c6a5a4e73f31))





# [3.17.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.16.1...@apify/input_schema@3.17.0) (2025-07-17)


### Features

* **input_schema:** Enable sub-schemas in input-schema ([#519](https://github.com/apify/apify-shared-js/issues/519)) ([d1a8e92](https://github.com/apify/apify-shared-js/commit/d1a8e929d7322878e9ed199314e4e8abd89d5ae9))





## [3.16.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.16.0...@apify/input_schema@3.16.1) (2025-07-08)

**Note:** Version bump only for package @apify/input_schema





# [3.16.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.15.2...@apify/input_schema@3.16.0) (2025-07-04)


### Features

* **input_schema:** Enable secret objects ([#515](https://github.com/apify/apify-shared-js/issues/515)) ([2662ed3](https://github.com/apify/apify-shared-js/commit/2662ed3971a73169df69f400381b033844dc5b97))





## [3.15.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.15.1...@apify/input_schema@3.15.2) (2025-06-13)

**Note:** Version bump only for package @apify/input_schema





## [3.15.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.15.0...@apify/input_schema@3.15.1) (2025-06-09)

**Note:** Version bump only for package @apify/input_schema





# [3.15.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.14.1...@apify/input_schema@3.15.0) (2025-06-04)


### Features

* **schema:** add support for resource permissions ([#514](https://github.com/apify/apify-shared-js/issues/514)) ([edb7fda](https://github.com/apify/apify-shared-js/commit/edb7fdad92df8b17546470138cbacd0981f4dc72))





## [3.14.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.14.0...@apify/input_schema@3.14.1) (2025-04-30)

**Note:** Version bump only for package @apify/input_schema





# [3.14.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.13.4...@apify/input_schema@3.14.0) (2025-04-15)


### Features

* fileUrl as string editor type ([#509](https://github.com/apify/apify-shared-js/issues/509)) ([8464554](https://github.com/apify/apify-shared-js/commit/84645544eb86411ef77fec5e9fae698e268b6ec3))





## [3.13.4](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.13.3...@apify/input_schema@3.13.4) (2025-04-14)

**Note:** Version bump only for package @apify/input_schema





## [3.13.3](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.13.2...@apify/input_schema@3.13.3) (2025-04-08)

**Note:** Version bump only for package @apify/input_schema





## [3.13.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.13.1...@apify/input_schema@3.13.2) (2025-04-08)

**Note:** Version bump only for package @apify/input_schema





## [3.13.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.13.0...@apify/input_schema@3.13.1) (2025-03-12)

**Note:** Version bump only for package @apify/input_schema





# [3.13.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.12.4...@apify/input_schema@3.13.0) (2025-01-21)


### Features

* add support for SOCKS to PROXY_URL_REGEX ([#498](https://github.com/apify/apify-shared-js/issues/498)) ([b114d33](https://github.com/apify/apify-shared-js/commit/b114d3320520f2165e53ff32a27eef35d08a7a67))





## [3.12.4](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.12.3...@apify/input_schema@3.12.4) (2025-01-03)

**Note:** Version bump only for package @apify/input_schema





## [3.12.3](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.12.2...@apify/input_schema@3.12.3) (2024-12-05)

**Note:** Version bump only for package @apify/input_schema





## [3.12.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.12.1...@apify/input_schema@3.12.2) (2024-12-03)

**Note:** Version bump only for package @apify/input_schema





## [3.12.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.12.0...@apify/input_schema@3.12.1) (2024-11-06)

**Note:** Version bump only for package @apify/input_schema





# [3.12.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.11.0...@apify/input_schema@3.12.0) (2024-11-05)


### Features

* **input_schema:** datepicker dateType property ([#485](https://github.com/apify/apify-shared-js/issues/485)) ([3309290](https://github.com/apify/apify-shared-js/commit/3309290ad1fbb7d13e2735c8c02e195c023ef652))





# [3.11.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.10.0...@apify/input_schema@3.11.0) (2024-11-05)


### Features

* **input_schema:** add missing ResourceArrayFieldDefinition properties to ts types ([#487](https://github.com/apify/apify-shared-js/issues/487)) ([9e4e8d3](https://github.com/apify/apify-shared-js/commit/9e4e8d3eb7001a7827ea2b2d47865d1417ad1bed))





# [3.10.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.9.4...@apify/input_schema@3.10.0) (2024-10-30)


### Features

* **input_schema:** Resource properties ([#484](https://github.com/apify/apify-shared-js/issues/484)) ([ccfca82](https://github.com/apify/apify-shared-js/commit/ccfca820d935eb51ebe841ceeed7abf1b3b54481))





## [3.9.4](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.9.3...@apify/input_schema@3.9.4) (2024-10-22)


### Bug Fixes

* **input_schema:** disable isSecret for array properties ([#483](https://github.com/apify/apify-shared-js/issues/483)) ([1bf2b57](https://github.com/apify/apify-shared-js/commit/1bf2b577b76cc149a3692fe7ac1f2d71ea28a56e))





## [3.9.3](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.9.2...@apify/input_schema@3.9.3) (2024-10-15)

**Note:** Version bump only for package @apify/input_schema





## [3.9.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.9.1...@apify/input_schema@3.9.2) (2024-10-14)


### Bug Fixes

* **input_schema:** disable datepicker validation ([#482](https://github.com/apify/apify-shared-js/issues/482)) ([688a243](https://github.com/apify/apify-shared-js/commit/688a24345cce976d9aba1d40d10cec2a90acc472))





## [3.9.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.9.0...@apify/input_schema@3.9.1) (2024-10-02)

**Note:** Version bump only for package @apify/input_schema





# [3.9.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.8.1...@apify/input_schema@3.9.0) (2024-09-30)


### Features

* **input_schema:** datepicker allowAbsolute/allowRelative properties and validation ([#477](https://github.com/apify/apify-shared-js/issues/477)) ([843edf7](https://github.com/apify/apify-shared-js/commit/843edf7c69425805793017fc607574b9fadb3898))





## [3.8.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.8.0...@apify/input_schema@3.8.1) (2024-09-24)

**Note:** Version bump only for package @apify/input_schema





# [3.8.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.7.1...@apify/input_schema@3.8.0) (2024-09-13)


### Features

* **input_schema:** storage editor types ([#476](https://github.com/apify/apify-shared-js/issues/476)) ([c9a4a9d](https://github.com/apify/apify-shared-js/commit/c9a4a9def5446d31eac5c8e7aed6990949648122))





## [3.7.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.7.0...@apify/input_schema@3.7.1) (2024-08-01)

**Note:** Version bump only for package @apify/input_schema





# [3.7.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.6.3...@apify/input_schema@3.7.0) (2024-07-19)


### Features

* add input schema type ([#466](https://github.com/apify/apify-shared-js/issues/466)) ([aa045e5](https://github.com/apify/apify-shared-js/commit/aa045e5362f81bc86e225a203ec2e9a42a6c1b81))





## [3.6.3](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.6.2...@apify/input_schema@3.6.3) (2024-07-04)

**Note:** Version bump only for package @apify/input_schema





## [3.6.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.6.1...@apify/input_schema@3.6.2) (2024-07-01)

**Note:** Version bump only for package @apify/input_schema





## [3.6.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.6.0...@apify/input_schema@3.6.1) (2024-06-20)


### Bug Fixes

* **input-schema:** replace escaya with acorn ([#461](https://github.com/apify/apify-shared-js/issues/461)) ([0a0da70](https://github.com/apify/apify-shared-js/commit/0a0da706a6d62de33e205d2119f660d198be4d2f))





# [3.6.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.17...@apify/input_schema@3.6.0) (2024-06-19)


### Features

* add prefill option to input schema ([#460](https://github.com/apify/apify-shared-js/issues/460)) ([46df11b](https://github.com/apify/apify-shared-js/commit/46df11ba15b28eb931f1a9e82dfc93522e7b328c))





## [3.5.17](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.16...@apify/input_schema@3.5.17) (2024-06-18)

**Note:** Version bump only for package @apify/input_schema





## [3.5.16](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.15...@apify/input_schema@3.5.16) (2024-05-06)

**Note:** Version bump only for package @apify/input_schema





## [3.5.15](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.14...@apify/input_schema@3.5.15) (2024-02-16)


### Bug Fixes

* make input_schema fully ESM usable 😢 ([#448](https://github.com/apify/apify-shared-js/issues/448)) ([fe75f79](https://github.com/apify/apify-shared-js/commit/fe75f79ced3404e791f9a2878b2f1a179dcbf3c3))





## [3.5.14](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.13...@apify/input_schema@3.5.14) (2024-01-18)

**Note:** Version bump only for package @apify/input_schema





## [3.5.13](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.12...@apify/input_schema@3.5.13) (2024-01-16)

**Note:** Version bump only for package @apify/input_schema





## [3.5.12](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.11...@apify/input_schema@3.5.12) (2024-01-15)


### Bug Fixes

* properly bundle to esm/cjs ([#430](https://github.com/apify/apify-shared-js/issues/430)) ([6775869](https://github.com/apify/apify-shared-js/commit/6775869d97d9006156a118044a66c4c0b644cb1f)), closes [#429](https://github.com/apify/apify-shared-js/issues/429)





## [3.5.11](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.10...@apify/input_schema@3.5.11) (2024-01-12)


### Bug Fixes

* **rollback:** revert logging the `cause` property from errors ([#434](https://github.com/apify/apify-shared-js/issues/434)) ([af74dab](https://github.com/apify/apify-shared-js/commit/af74dab62369b3d21c794a3f1adf9da21c99b526))





## [3.5.10](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.9...@apify/input_schema@3.5.10) (2024-01-08)

**Note:** Version bump only for package @apify/input_schema





## [3.5.9](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.8...@apify/input_schema@3.5.9) (2023-12-06)

**Note:** Version bump only for package @apify/input_schema





## [3.5.8](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.7...@apify/input_schema@3.5.8) (2023-10-06)

**Note:** Version bump only for package @apify/input_schema





## [3.5.7](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.6...@apify/input_schema@3.5.7) (2023-09-27)

**Note:** Version bump only for package @apify/input_schema





## [3.5.6](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.5...@apify/input_schema@3.5.6) (2023-09-13)

**Note:** Version bump only for package @apify/input_schema





## [3.5.5](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.4...@apify/input_schema@3.5.5) (2023-07-17)

**Note:** Version bump only for package @apify/input_schema





## [3.5.4](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.3...@apify/input_schema@3.5.4) (2023-07-11)

**Note:** Version bump only for package @apify/input_schema





## [3.5.3](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.2...@apify/input_schema@3.5.3) (2023-07-02)

**Note:** Version bump only for package @apify/input_schema





## [3.5.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.1...@apify/input_schema@3.5.2) (2023-06-27)

**Note:** Version bump only for package @apify/input_schema





## [3.5.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.5.0...@apify/input_schema@3.5.1) (2023-06-21)


### Bug Fixes

* Fixed broken array input definition ([#397](https://github.com/apify/apify-shared-js/issues/397)) ([e052b16](https://github.com/apify/apify-shared-js/commit/e052b16134410f8c05ad4ba4be4d4149014701f2))





# [3.5.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.4.1...@apify/input_schema@3.5.0) (2023-06-19)


### Features

* added multiselect option to input schema ([#396](https://github.com/apify/apify-shared-js/issues/396)) ([e8d8a80](https://github.com/apify/apify-shared-js/commit/e8d8a805eb160822eace9a2084578f68250c9581))





## [3.4.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.4.0...@apify/input_schema@3.4.1) (2023-06-16)

**Note:** Version bump only for package @apify/input_schema





# [3.4.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.3.15...@apify/input_schema@3.4.0) (2023-05-29)


### Features

* allow custom proxies to be https ([#392](https://github.com/apify/apify-shared-js/issues/392)) ([d2043e8](https://github.com/apify/apify-shared-js/commit/d2043e8243868b35c6e40cd2c652093985d479b0))





## [3.3.15](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.3.14...@apify/input_schema@3.3.15) (2023-05-23)

**Note:** Version bump only for package @apify/input_schema





## [3.3.14](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.3.13...@apify/input_schema@3.3.14) (2023-05-18)


### Bug Fixes

* **input_schema:** proxygroup validation ([#383](https://github.com/apify/apify-shared-js/issues/383)) ([1b3a118](https://github.com/apify/apify-shared-js/commit/1b3a1182953d2482b99dbb5ae4703a79547bff74))





## [3.3.13](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.3.12...@apify/input_schema@3.3.13) (2023-05-10)


### Bug Fixes

* **input_schema:** disallow empty `enum`s in input schema ([#382](https://github.com/apify/apify-shared-js/issues/382)) ([54e5296](https://github.com/apify/apify-shared-js/commit/54e5296bdc3a57cbca05aa85cec10da42737097d))





## [3.3.12](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.3.11...@apify/input_schema@3.3.12) (2023-04-27)

**Note:** Version bump only for package @apify/input_schema





## [3.3.11](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.3.10...@apify/input_schema@3.3.11) (2023-04-24)

**Note:** Version bump only for package @apify/input_schema





## [3.3.10](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.3.9...@apify/input_schema@3.3.10) (2023-04-14)

**Note:** Version bump only for package @apify/input_schema





## [3.3.9](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.3.8...@apify/input_schema@3.3.9) (2023-03-30)

**Note:** Version bump only for package @apify/input_schema





## [3.3.8](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.3.7...@apify/input_schema@3.3.8) (2023-03-29)

**Note:** Version bump only for package @apify/input_schema





## [3.3.7](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.3.6...@apify/input_schema@3.3.7) (2023-03-28)

**Note:** Version bump only for package @apify/input_schema





## [3.3.6](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.3.5...@apify/input_schema@3.3.6) (2023-03-15)

**Note:** Version bump only for package @apify/input_schema





## [3.3.5](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.3.4...@apify/input_schema@3.3.5) (2023-03-07)

**Note:** Version bump only for package @apify/input_schema





## [3.3.4](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.3.3...@apify/input_schema@3.3.4) (2023-01-31)

**Note:** Version bump only for package @apify/input_schema





## [3.3.3](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.3.2...@apify/input_schema@3.3.3) (2022-12-21)

**Note:** Version bump only for package @apify/input_schema





## [3.3.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.3.1...@apify/input_schema@3.3.2) (2022-12-13)

**Note:** Version bump only for package @apify/input_schema





## [3.3.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.3.0...@apify/input_schema@3.3.1) (2022-12-01)

**Note:** Version bump only for package @apify/input_schema





# [3.3.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.2.1...@apify/input_schema@3.3.0) (2022-11-09)


### Features

* **input_schema:** new globs and datepicker editor, improved validation ([#351](https://github.com/apify/apify-shared-js/issues/351)) ([1610bf1](https://github.com/apify/apify-shared-js/commit/1610bf162aed4a035493a9bec6781f58436b2ae0))





## [3.2.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.2.0...@apify/input_schema@3.2.1) (2022-10-31)

**Note:** Version bump only for package @apify/input_schema





# [3.2.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.1.5...@apify/input_schema@3.2.0) (2022-10-07)


### Features

* **input_schema:** add isSecret flag into the sting property ([#335](https://github.com/apify/apify-shared-js/issues/335)) ([29be923](https://github.com/apify/apify-shared-js/commit/29be9234e7a2d93d48c99eea13548453789a1563))





## [3.1.5](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.1.4...@apify/input_schema@3.1.5) (2022-10-07)

**Note:** Version bump only for package @apify/input_schema





## [3.1.4](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.1.3...@apify/input_schema@3.1.4) (2022-10-05)

**Note:** Version bump only for package @apify/input_schema





## [3.1.3](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.1.2...@apify/input_schema@3.1.3) (2022-08-29)


### Bug Fixes

* enforce unique items in "enum" input schema properties ([#329](https://github.com/apify/apify-shared-js/issues/329)) ([e2ff9a4](https://github.com/apify/apify-shared-js/commit/e2ff9a4fda6170c1c4f74c1c68928513bee444bb)), closes [#133](https://github.com/apify/apify-shared-js/issues/133)





## [3.1.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.1.1...@apify/input_schema@3.1.2) (2022-07-27)

**Note:** Version bump only for package @apify/input_schema





## [3.1.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.1.0...@apify/input_schema@3.1.1) (2022-07-26)

**Note:** Version bump only for package @apify/input_schema





# [3.1.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.0.1...@apify/input_schema@3.1.0) (2022-07-25)


### Features

* **input_schema:** better error message for wrong enum value ([#320](https://github.com/apify/apify-shared-js/issues/320)) ([b4ce146](https://github.com/apify/apify-shared-js/commit/b4ce146b076789488245e33ca7f0c66922825bf4))





## [3.0.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@3.0.0...@apify/input_schema@3.0.1) (2022-07-19)

**Note:** Version bump only for package @apify/input_schema





# [3.0.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@2.1.0...@apify/input_schema@3.0.0) (2022-06-21)


### Features

* dual (native) ESM/CJS support all the packages ([#312](https://github.com/apify/apify-shared-js/issues/312)) ([daf882e](https://github.com/apify/apify-shared-js/commit/daf882ecdb3ff5b75975b92fc3528802a53bc736))


### BREAKING CHANGES

* All packages now have dual ESM/CJS build and require node 14+.





# [2.1.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@2.0.13...@apify/input_schema@2.1.0) (2022-06-10)


### Features

* Allow $schema prop in Input schema ([#310](https://github.com/apify/apify-shared-js/issues/310)) ([78385a6](https://github.com/apify/apify-shared-js/commit/78385a637e1e23e802a44b3dcc25e841131772ac))





## [2.0.13](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@2.0.12...@apify/input_schema@2.0.13) (2022-06-02)

**Note:** Version bump only for package @apify/input_schema





## [2.0.12](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@2.0.11...@apify/input_schema@2.0.12) (2022-05-31)

**Note:** Version bump only for package @apify/input_schema





## [2.0.11](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@2.0.10...@apify/input_schema@2.0.11) (2022-05-25)

**Note:** Version bump only for package @apify/input_schema





## [2.0.10](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@2.0.9...@apify/input_schema@2.0.10) (2022-05-19)

**Note:** Version bump only for package @apify/input_schema





## [2.0.9](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@2.0.8...@apify/input_schema@2.0.9) (2022-05-18)

**Note:** Version bump only for package @apify/input_schema





## [2.0.8](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@2.0.7...@apify/input_schema@2.0.8) (2022-01-21)

**Note:** Version bump only for package @apify/input_schema





## [2.0.7](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@2.0.6...@apify/input_schema@2.0.7) (2022-01-21)

**Note:** Version bump only for package @apify/input_schema





## [2.0.6](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@2.0.5...@apify/input_schema@2.0.6) (2022-01-11)

**Note:** Version bump only for package @apify/input_schema





## [2.0.5](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@2.0.4...@apify/input_schema@2.0.5) (2021-12-14)

**Note:** Version bump only for package @apify/input_schema





## [2.0.4](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@2.0.3...@apify/input_schema@2.0.4) (2021-11-15)

**Note:** Version bump only for package @apify/input_schema





## [2.0.3](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@2.0.2...@apify/input_schema@2.0.3) (2021-10-26)

**Note:** Version bump only for package @apify/input_schema





## [2.0.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@2.0.1...@apify/input_schema@2.0.2) (2021-09-28)

**Note:** Version bump only for package @apify/input_schema





## [2.0.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@2.0.0...@apify/input_schema@2.0.1) (2021-08-26)

**Note:** Version bump only for package @apify/input_schema





# [2.0.0](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@1.0.5...@apify/input_schema@2.0.0) (2021-08-23)


### Features

* update input schema to use ajv v8 ([#247](https://github.com/apify/apify-shared-js/issues/247)) ([e7693f3](https://github.com/apify/apify-shared-js/commit/e7693f35d12c0545d3597a2bb9fbfd696bfab77a))


### BREAKING CHANGES

* update ajv to v8 and set it as peerDependency





## [1.0.5](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@1.0.4...@apify/input_schema@1.0.5) (2021-08-16)

**Note:** Version bump only for package @apify/input_schema





## [1.0.4](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@1.0.3...@apify/input_schema@1.0.4) (2021-06-18)


### Bug Fixes

* remove ESM support ([#199](https://github.com/apify/apify-shared-js/issues/199)) ([c9252e3](https://github.com/apify/apify-shared-js/commit/c9252e326923d6cbb568a474b78d046380cba119))





## [1.0.3](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@1.0.2...@apify/input_schema@1.0.3) (2021-06-08)

**Note:** Version bump only for package @apify/input_schema





## [1.0.2](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@1.0.1...@apify/input_schema@1.0.2) (2021-06-07)

**Note:** Version bump only for package @apify/input_schema





## [1.0.1](https://github.com/apify/apify-shared-js/compare/@apify/input_schema@1.0.0...@apify/input_schema@1.0.1) (2021-06-03)

**Note:** Version bump only for package @apify/input_schema





# 1.0.0 (2021-05-28)


### Code Refactoring

* split into multiple packages + TS rewrite ([#137](https://github.com/apify/apify-shared-js/issues/137)) ([4a20c24](https://github.com/apify/apify-shared-js/commit/4a20c241edbaa697c337ab5e53dd7400fd3a6658)), closes [#131](https://github.com/apify/apify-shared-js/issues/131) [#95](https://github.com/apify/apify-shared-js/issues/95)


### BREAKING CHANGES

* - old `apify-shared` package is now gone in favour of new `@apify/*` packages
- all exports are now done via named exports instead of default exports (with exception of logger instance)
- removed `startsWith` polyfill and `newPromise` and `requestPromised` methods
