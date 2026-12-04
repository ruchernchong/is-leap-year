## [1.7.0](https://github.com/ruchernchong/is-leap-year/compare/v1.6.0...v1.7.0) (2026-12-04)

### Features

* adopt next 16.5 request insights and go route handlers ([f96556b](https://github.com/ruchernchong/is-leap-year/commit/f96556bca4f872b9639fa0cf49739c0617977c1a))

### Bug Fixes

* add go.mod for vercel go route builds ([8509295](https://github.com/ruchernchong/is-leap-year/commit/8509295a244783f81a7b1a83c037ebe4bd4b54cd))

### Reverts

* remove go route tests until next.js supports them ([66a3335](https://github.com/ruchernchong/is-leap-year/commit/66a33353e3de53bec6fd33cb75b26217f32e0ee1))

## [1.6.0](https://github.com/ruchernchong/is-leap-year/compare/v1.5.1...v1.6.0) (2026-11-30)

### Features

* strengthen internal linking between pages ([e2a08ae](https://github.com/ruchernchong/is-leap-year/commit/e2a08aea100d1aedb256b0e67cb58ca5943688ad))

## [1.5.1](https://github.com/ruchernchong/is-leap-year/compare/v1.5.0...v1.5.1) (2026-11-30)

### Bug Fixes

* load one font subset for all social images ([c11d24b](https://github.com/ruchernchong/is-leap-year/commit/c11d24be90222aa344d11c25e0e4545b1d1388fd))

### Performance Improvements

* prerender and cache per-year social images ([e932797](https://github.com/ruchernchong/is-leap-year/commit/e9327974d4ec88bb15dfc039a7dc1a836b857fb8))

## [1.5.0](https://github.com/ruchernchong/is-leap-year/compare/v1.4.2...v1.5.0) (2026-11-30)

### Features

* add leap year guides and per-year pages ([1a1bf20](https://github.com/ruchernchong/is-leap-year/commit/1a1bf20985f328bcc6b08ce59e64bccd49694e4b))

## [1.4.2](https://github.com/ruchernchong/is-leap-year/compare/v1.4.1...v1.4.2) (2026-11-30)

### Bug Fixes

* skip request count read during prerender ([6045055](https://github.com/ruchernchong/is-leap-year/commit/6045055228a63e3c9a1dd24ab668891caea5f572))

## [1.4.1](https://github.com/ruchernchong/is-leap-year/compare/v1.4.0...v1.4.1) (2026-11-29)

### Bug Fixes

* refresh cached request count after each call ([437d540](https://github.com/ruchernchong/is-leap-year/commit/437d540b901e44211e444833e15df350ce65d3c7))

## [1.4.0](https://github.com/ruchernchong/is-leap-year/compare/v1.3.0...v1.4.0) (2026-11-29)

### Features

* mark the current section in the docs sidebar ([3ba4ef8](https://github.com/ruchernchong/is-leap-year/commit/3ba4ef863f6f033d44c408540ec5bb3e528f6352))

## [1.3.0](https://github.com/ruchernchong/is-leap-year/compare/v1.2.0...v1.3.0) (2026-11-29)

### Features

* add interaction states and motion ([2546edd](https://github.com/ruchernchong/is-leap-year/commit/2546edda523b59445045f0d06ba5e1bc005873c6))

## [1.2.0](https://github.com/ruchernchong/is-leap-year/compare/v1.1.4...v1.2.0) (2026-11-29)

### Features

* keep coral fill to its reserved uses ([a5baa0f](https://github.com/ruchernchong/is-leap-year/commit/a5baa0fb9f47fc02f598edf7c37c7b8f16346a8b))
* redesign pages with new tokens, logo and social images ([84338ed](https://github.com/ruchernchong/is-leap-year/commit/84338ed513430bf570bd5666c5a0cc24a6e87ff5))

## [1.1.4](https://github.com/ruchernchong/is-leap-year/compare/v1.1.3...v1.1.4) (2026-11-29)

### Bug Fixes

* correct zodiac animal and metonic cycle year ([3ed5a8a](https://github.com/ruchernchong/is-leap-year/commit/3ed5a8a1f0b85c6d15b3980fa88b7a40f5a1f6d4))
* use Temporal for Hebrew/Chinese leap years ([bab8ecf](https://github.com/ruchernchong/is-leap-year/commit/bab8ecf2c141dbcd5c4035dd1c645d6f69320e11))

## [1.1.3](https://github.com/ruchernchong/is-leap-year/compare/v1.1.2...v1.1.3) (2026-11-29)

### Bug Fixes

* drop unneeded unstable_rethrow ([348586a](https://github.com/ruchernchong/is-leap-year/commit/348586a9dec5556199de71cea957255af364d467))
* run request tracking in after() ([1a3db06](https://github.com/ruchernchong/is-leap-year/commit/1a3db065b0cc9b2b0b215053b60e2780c88e7ebd))
* server-render json-ld and fix page metadata ([66e240f](https://github.com/ruchernchong/is-leap-year/commit/66e240fc7ec2088253285c2ad9a0aa0524c9386c))
* skip century years in next leap year ([b722d9f](https://github.com/ruchernchong/is-leap-year/commit/b722d9fbd1430e88f93c8a4db9c966e297365627))
* unblock release notes and changelog commit ([cd4e293](https://github.com/ruchernchong/is-leap-year/commit/cd4e29349acaee04ece5fbbcf8e2321d898f80f8))

### Performance Improvements

* enable cache components ([3d2db18](https://github.com/ruchernchong/is-leap-year/commit/3d2db18ab2ac8ba9661b7fe4c0dea8fd034d6ef0))
* prerender homepage and llms.txt ([21fc464](https://github.com/ruchernchong/is-leap-year/commit/21fc464b71f9447c8e70e284cf4b8e6f7043ea40))

## <small>1.1.2 (2025-12-04)</small>

* fix: patch CVE-2025-55182 RCE ([34b5b86](https://github.com/ruchernchong/is-leap-year/commit/34b5b86))
* Delete .github/dependabot.yml ([ad9c3c1](https://github.com/ruchernchong/is-leap-year/commit/ad9c3c1))
* Fix package-ecosystem value in dependabot.yml ([eb885b8](https://github.com/ruchernchong/is-leap-year/commit/eb885b8))
* Merge pull request #3 from ruchernchong/dependabot/github_actions/actions/checkout-6 ([5d98da7](https://github.com/ruchernchong/is-leap-year/commit/5d98da7)), closes [#3](https://github.com/ruchernchong/is-leap-year/issues/3)
* Merge pull request #4 from ruchernchong/dependabot/github_actions/actions/setup-node-6 ([f6e4b92](https://github.com/ruchernchong/is-leap-year/commit/f6e4b92)), closes [#4](https://github.com/ruchernchong/is-leap-year/issues/4)
* chore(deps): bump actions/checkout from 4 to 6 ([1750313](https://github.com/ruchernchong/is-leap-year/commit/1750313))
* chore(deps): bump actions/setup-node from 4 to 6 ([2c953f1](https://github.com/ruchernchong/is-leap-year/commit/2c953f1))

## <small>1.1.1 (2025-11-24)</small>

* fix: add missing semantic-release dependencies ([e1b8c58](https://github.com/ruchernchong/is-leap-year/commit/e1b8c58))

## 1.1.0 (2025-11-24)


### Features

* add realtime request count API ([51aaa4c](https://github.com/ruchernchong/is-leap-year/commit/51aaa4c))
* add realtime request counter UI ([2705f44](https://github.com/ruchernchong/is-leap-year/commit/2705f44))
* add Redis client for Vercel KV ([e1b5ac0](https://github.com/ruchernchong/is-leap-year/commit/e1b5ac0))
* add request tracking utilities ([dd18e3a](https://github.com/ruchernchong/is-leap-year/commit/dd18e3a))
* integrate tracking in API routes ([58ccd6b](https://github.com/ruchernchong/is-leap-year/commit/58ccd6b))


### Documentation

* update usage tracking documentation ([2f5e58f](https://github.com/ruchernchong/is-leap-year/commit/2f5e58f))


### Refactor

* rename api-response to response ([28b3069](https://github.com/ruchernchong/is-leap-year/commit/28b3069))
* simplify semantic-release config ([497ca4d](https://github.com/ruchernchong/is-leap-year/commit/497ca4d))

## [1.0.4](https://github.com/ruchernchong/is-leap-year/compare/v1.0.3...v1.0.4) (2025-11-24)

* docs: add missing changelog entries for v1.0.1-3 ([69856cb](https://github.com/ruchernchong/is-leap-year/commit/69856cb))
* chore: use conventionalcommits preset ([d2e4a19](https://github.com/ruchernchong/is-leap-year/commit/d2e4a19))

## [1.0.3](https://github.com/ruchernchong/is-leap-year/compare/v1.0.2...v1.0.3) (2025-11-24)


### Code Quality

* resolve SonarQube code quality issues ([d5835a0](https://github.com/ruchernchong/is-leap-year/commit/d5835a00925c0808ce1c979ec20a2cf548dedb3b))

## [1.0.2](https://github.com/ruchernchong/is-leap-year/compare/v1.0.1...v1.0.2) (2025-11-24)


### Refactor

* use parameterised tests in route.test.ts ([eab7290](https://github.com/ruchernchong/is-leap-year/commit/eab729040c12a5d2cd565188799ac7960106debc))

## [1.0.1](https://github.com/ruchernchong/is-leap-year/compare/v1.0.0...v1.0.1) (2025-11-24)


### Testing

* add comprehensive test suite with 100% coverage ([464d65f](https://github.com/ruchernchong/is-leap-year/commit/464d65f5af4381e111b9e3cb97df5cb66743c154))


### CI/CD

* add test step to checks workflow ([587b908](https://github.com/ruchernchong/is-leap-year/commit/587b908d17924af0d80a9aa1ade2a717a3eb9938))


### Documentation

* update documentation with test coverage ([d85ba84](https://github.com/ruchernchong/is-leap-year/commit/d85ba847c412569b6452f57afe5c1e543e39a17b))

# 1.0.0 (2025-11-24)


### Bug Fixes

* **ci:** remove duplicate checks on main ([0739f84](https://github.com/ruchernchong/is-leap-year/commit/0739f84828f2e52188e7ea9123636230a197943b))
* resolve linting errors and update docs ([30d0159](https://github.com/ruchernchong/is-leap-year/commit/30d0159ec81a5c5dfcb81e8ee01034f4234d03ea))


### Features

* add Claude Code Skills for development ([c2e665b](https://github.com/ruchernchong/is-leap-year/commit/c2e665b1d2f9776adbb14b69685c5d5daffff552))
* add llms.txt route for LLM documentation ([d5f67b9](https://github.com/ruchernchong/is-leap-year/commit/d5f67b94a21cde8bb69e4b1434552146b559c6d7))
* enhance sitemap with SEO metadata ([a82d94a](https://github.com/ruchernchong/is-leap-year/commit/a82d94a51caafbe6672882dfd84d5fca5218a74e))
* optimize SEO and update documentation ([c7c2ceb](https://github.com/ruchernchong/is-leap-year/commit/c7c2ceb5c4c3cfb184a901c5799898dce8a7ee8f))
