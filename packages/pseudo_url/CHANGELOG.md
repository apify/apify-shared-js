# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.0.6](https://github.com/apify/apify-shared-js/compare/%40apify%2Fpseudo_url%403.0.5...%40apify%2Fpseudo_url%403.0.6) (2026-12-03)

**Note:** Version bump only for package @apify/pseudo_url





## [3.0.5](https://github.com/apify/apify-shared-js/compare/%40apify%2Fpseudo_url%403.0.4...%40apify%2Fpseudo_url%403.0.5) (2026-12-02)

**Note:** Version bump only for package @apify/pseudo_url





## [3.0.4](https://github.com/apify/apify-shared-js/compare/%40apify%2Fpseudo_url%403.0.3...%40apify%2Fpseudo_url%403.0.4) (2026-12-01)

**Note:** Version bump only for package @apify/pseudo_url





## [3.0.3](https://github.com/apify/apify-shared-js/compare/%40apify%2Fpseudo_url%403.0.2...%40apify%2Fpseudo_url%403.0.3) (2026-12-01)

**Note:** Version bump only for package @apify/pseudo_url





## [3.0.2](https://github.com/apify/apify-shared-js/compare/%40apify%2Fpseudo_url%403.0.1...%40apify%2Fpseudo_url%403.0.2) (2026-11-11)

**Note:** Version bump only for package @apify/pseudo_url





## [3.0.1](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@3.0.0...@apify/pseudo_url@3.0.1) (2026-09-03)

**Note:** Version bump only for package @apify/pseudo_url





# [3.0.0](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.95...@apify/pseudo_url@3.0.0) (2026-09-03)


### Features

* **input_secrets:** replace ow with zod validation ([#685](https://github.com/apify/apify-shared-js/issues/685)) ([38a6890](https://github.com/apify/apify-shared-js/commit/38a6890fd724743b7c07c752766c69f47a1f7694))
* publish ESM-only packages and require Node.js 22+ ([#684](https://github.com/apify/apify-shared-js/issues/684)) ([338dbac](https://github.com/apify/apify-shared-js/commit/338dbac5df0cd7a991e06c747bb82af9aec562a6))
* replace legacy dependencies with platform builtins ([#689](https://github.com/apify/apify-shared-js/issues/689)) ([fcb8fa7](https://github.com/apify/apify-shared-js/commit/fcb8fa769330b7bd7cd300905c27c30dcdd11eb2)), closes [#537](https://github.com/apify/apify-shared-js/issues/537)


### BREAKING CHANGES

* ImageProxyClient methods (generateUrl, generateUrlWithParam, updateImagesInHtml, createImageHtml) are now async and return promises. Generated URLs and digests are unchanged.
* **input_secrets:** Invalid arguments throw ArgumentValidationError instead of ow's ArgumentError, with differently formatted messages.
* All packages are ESM-only and require Node.js 22 or higher. CommonJS consumers on Node.js 22+ can still require() them thanks to native require(esm) support.





## [2.0.95](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.94...@apify/pseudo_url@2.0.95) (2026-09-02)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.94](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.93...@apify/pseudo_url@2.0.94) (2026-08-25)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.93](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.92...@apify/pseudo_url@2.0.93) (2026-08-24)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.92](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.91...@apify/pseudo_url@2.0.92) (2026-08-21)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.91](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.90...@apify/pseudo_url@2.0.91) (2026-08-20)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.90](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.89...@apify/pseudo_url@2.0.90) (2026-08-18)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.89](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.88...@apify/pseudo_url@2.0.89) (2026-08-03)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.88](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.87...@apify/pseudo_url@2.0.88) (2026-07-30)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.87](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.86...@apify/pseudo_url@2.0.87) (2026-07-30)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.86](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.85...@apify/pseudo_url@2.0.86) (2026-07-29)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.85](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.84...@apify/pseudo_url@2.0.85) (2026-07-21)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.84](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.83...@apify/pseudo_url@2.0.84) (2026-07-21)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.83](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.82...@apify/pseudo_url@2.0.83) (2026-07-20)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.82](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.81...@apify/pseudo_url@2.0.82) (2026-06-03)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.81](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.80...@apify/pseudo_url@2.0.81) (2026-05-22)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.80](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.79...@apify/pseudo_url@2.0.80) (2026-05-04)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.79](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.78...@apify/pseudo_url@2.0.79) (2026-04-30)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.78](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.77...@apify/pseudo_url@2.0.78) (2026-04-29)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.77](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.76...@apify/pseudo_url@2.0.77) (2026-04-29)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.76](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.75...@apify/pseudo_url@2.0.76) (2026-04-14)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.75](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.74...@apify/pseudo_url@2.0.75) (2026-03-31)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.74](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.73...@apify/pseudo_url@2.0.74) (2026-02-26)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.73](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.72...@apify/pseudo_url@2.0.73) (2026-02-09)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.72](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.71...@apify/pseudo_url@2.0.72) (2026-02-02)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.71](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.70...@apify/pseudo_url@2.0.71) (2026-01-27)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.70](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.69...@apify/pseudo_url@2.0.70) (2026-01-20)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.69](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.68...@apify/pseudo_url@2.0.69) (2025-11-27)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.68](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.67...@apify/pseudo_url@2.0.68) (2025-11-27)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.67](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.66...@apify/pseudo_url@2.0.67) (2025-10-20)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.66](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.65...@apify/pseudo_url@2.0.66) (2025-10-20)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.65](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.64...@apify/pseudo_url@2.0.65) (2025-10-16)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.64](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.63...@apify/pseudo_url@2.0.64) (2025-09-24)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.63](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.62...@apify/pseudo_url@2.0.63) (2025-08-11)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.62](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.61...@apify/pseudo_url@2.0.62) (2025-08-06)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.61](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.60...@apify/pseudo_url@2.0.61) (2025-06-13)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.60](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.59...@apify/pseudo_url@2.0.60) (2025-06-09)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.59](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.58...@apify/pseudo_url@2.0.59) (2025-04-30)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.58](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.57...@apify/pseudo_url@2.0.58) (2025-04-14)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.57](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.56...@apify/pseudo_url@2.0.57) (2025-04-08)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.56](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.55...@apify/pseudo_url@2.0.56) (2025-04-08)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.55](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.54...@apify/pseudo_url@2.0.55) (2025-03-12)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.54](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.53...@apify/pseudo_url@2.0.54) (2025-01-21)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.53](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.52...@apify/pseudo_url@2.0.53) (2025-01-03)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.52](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.51...@apify/pseudo_url@2.0.52) (2024-12-05)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.51](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.50...@apify/pseudo_url@2.0.51) (2024-12-03)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.50](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.49...@apify/pseudo_url@2.0.50) (2024-11-06)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.49](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.48...@apify/pseudo_url@2.0.49) (2024-10-15)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.48](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.47...@apify/pseudo_url@2.0.48) (2024-10-02)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.47](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.46...@apify/pseudo_url@2.0.47) (2024-09-24)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.46](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.45...@apify/pseudo_url@2.0.46) (2024-08-01)


### Bug Fixes

* **pseudo_url:** drop dependency on `@sapphire/shapeshift` ([#470](https://github.com/apify/apify-shared-js/issues/470)) ([7d318f5](https://github.com/apify/apify-shared-js/commit/7d318f5ce77326a1e8133c985b9129386446d7f0))





## [2.0.45](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.44...@apify/pseudo_url@2.0.45) (2024-08-01)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.44](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.43...@apify/pseudo_url@2.0.44) (2024-07-04)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.43](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.42...@apify/pseudo_url@2.0.43) (2024-07-01)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.42](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.41...@apify/pseudo_url@2.0.42) (2024-06-18)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.41](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.40...@apify/pseudo_url@2.0.41) (2024-05-06)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.40](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.39...@apify/pseudo_url@2.0.40) (2024-01-25)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.39](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.38...@apify/pseudo_url@2.0.39) (2024-01-18)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.38](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.37...@apify/pseudo_url@2.0.38) (2024-01-15)


### Bug Fixes

* properly bundle to esm/cjs ([#430](https://github.com/apify/apify-shared-js/issues/430)) ([6775869](https://github.com/apify/apify-shared-js/commit/6775869d97d9006156a118044a66c4c0b644cb1f)), closes [#429](https://github.com/apify/apify-shared-js/issues/429)





## [2.0.37](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.36...@apify/pseudo_url@2.0.37) (2024-01-12)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.36](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.35...@apify/pseudo_url@2.0.36) (2024-01-08)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.35](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.34...@apify/pseudo_url@2.0.35) (2024-01-03)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.34](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.33...@apify/pseudo_url@2.0.34) (2023-12-06)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.33](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.32...@apify/pseudo_url@2.0.33) (2023-10-06)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.32](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.31...@apify/pseudo_url@2.0.32) (2023-09-27)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.31](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.30...@apify/pseudo_url@2.0.31) (2023-09-13)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.30](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.29...@apify/pseudo_url@2.0.30) (2023-07-20)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.29](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.28...@apify/pseudo_url@2.0.29) (2023-07-17)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.28](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.27...@apify/pseudo_url@2.0.28) (2023-07-11)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.27](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.26...@apify/pseudo_url@2.0.27) (2023-07-02)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.26](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.25...@apify/pseudo_url@2.0.26) (2023-06-27)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.25](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.24...@apify/pseudo_url@2.0.25) (2023-06-16)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.24](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.23...@apify/pseudo_url@2.0.24) (2023-05-29)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.23](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.22...@apify/pseudo_url@2.0.23) (2023-05-23)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.22](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.21...@apify/pseudo_url@2.0.22) (2023-05-23)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.21](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.20...@apify/pseudo_url@2.0.21) (2023-05-17)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.20](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.19...@apify/pseudo_url@2.0.20) (2023-04-27)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.19](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.18...@apify/pseudo_url@2.0.19) (2023-04-24)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.18](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.17...@apify/pseudo_url@2.0.18) (2023-04-14)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.17](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.16...@apify/pseudo_url@2.0.17) (2023-03-30)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.16](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.15...@apify/pseudo_url@2.0.16) (2023-03-29)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.15](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.14...@apify/pseudo_url@2.0.15) (2023-03-28)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.14](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.13...@apify/pseudo_url@2.0.14) (2023-03-15)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.13](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.12...@apify/pseudo_url@2.0.13) (2023-03-07)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.12](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.11...@apify/pseudo_url@2.0.12) (2023-01-31)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.11](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.10...@apify/pseudo_url@2.0.11) (2022-12-21)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.10](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.9...@apify/pseudo_url@2.0.10) (2022-12-13)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.9](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.8...@apify/pseudo_url@2.0.9) (2022-12-01)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.8](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.7...@apify/pseudo_url@2.0.8) (2022-10-31)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.7](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.6...@apify/pseudo_url@2.0.7) (2022-10-07)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.6](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.5...@apify/pseudo_url@2.0.6) (2022-10-05)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.5](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.4...@apify/pseudo_url@2.0.5) (2022-09-05)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.4](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.3...@apify/pseudo_url@2.0.4) (2022-07-27)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.3](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.2...@apify/pseudo_url@2.0.3) (2022-07-26)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.2](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.1...@apify/pseudo_url@2.0.2) (2022-07-19)

**Note:** Version bump only for package @apify/pseudo_url





## [2.0.1](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@2.0.0...@apify/pseudo_url@2.0.1) (2022-07-04)

**Note:** Version bump only for package @apify/pseudo_url





# [2.0.0](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@1.1.6...@apify/pseudo_url@2.0.0) (2022-06-21)


### Features

* dual (native) ESM/CJS support all the packages ([#312](https://github.com/apify/apify-shared-js/issues/312)) ([daf882e](https://github.com/apify/apify-shared-js/commit/daf882ecdb3ff5b75975b92fc3528802a53bc736))


### BREAKING CHANGES

* All packages now have dual ESM/CJS build and require node 14+.





## [1.1.6](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@1.1.5...@apify/pseudo_url@1.1.6) (2022-06-02)

**Note:** Version bump only for package @apify/pseudo_url





## [1.1.5](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@1.1.4...@apify/pseudo_url@1.1.5) (2022-05-31)

**Note:** Version bump only for package @apify/pseudo_url





## [1.1.4](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@1.1.3...@apify/pseudo_url@1.1.4) (2022-05-25)

**Note:** Version bump only for package @apify/pseudo_url





## [1.1.3](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@1.1.2...@apify/pseudo_url@1.1.3) (2022-05-19)

**Note:** Version bump only for package @apify/pseudo_url





## [1.1.2](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@1.1.1...@apify/pseudo_url@1.1.2) (2022-05-18)

**Note:** Version bump only for package @apify/pseudo_url





## [1.1.1](https://github.com/apify/apify-shared-js/compare/@apify/pseudo_url@1.1.0...@apify/pseudo_url@1.1.1) (2022-04-26)

**Note:** Version bump only for package @apify/pseudo_url





# 1.1.0 (2022-03-15)


### Features

* add `pseudo_url` package ([#288](https://github.com/apify/apify-shared-js/issues/288)) ([bde03ff](https://github.com/apify/apify-shared-js/commit/bde03ffff5efb13189c7a73a725ad8befe390796))
