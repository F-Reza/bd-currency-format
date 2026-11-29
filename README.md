# BD Currency Format

A zero-dependency JavaScript package for displaying and reading Bangladeshi taka amounts. It formats lakh and crore groups, supports Bangla and English digits, and includes TypeScript declarations.

## Installation

Add the GitHub Packages registry for the package scope to your project's `.npmrc`.

```ini
@f-reza:registry=https://npm.pkg.github.com
```

Sign in with your GitHub username. When npm prompts for a password, enter a GitHub personal access token (classic) with the `read:packages` scope.

```sh
npm login --scope=@f-reza --auth-type=legacy --registry=https://npm.pkg.github.com
npm install @f-reza/bd-currency-format
```

## Usage

```js
import { formatBDT, parseBDT } from '@f-reza/bd-currency-format'

formatBDT(125000)                       // '৳1,25,000'
formatBDT(125000, { digits: 'bangla' }) // '৳১,২৫,০০০'
formatBDT(1250.5)                       // '৳1,250.50'
formatBDT('-৳১,২৫০.০৫')                 // '-৳1,250.05'
parseBDT('৳১,২৫০.৫০')                  // 1250.5
parseBDT('৳1,2,345')                   // null
```

CommonJS is also supported through `require('@f-reza/bd-currency-format')`.

## API

| Function | Returns |
| --- | --- |
| `formatBDT(input, options?)` | A string with the taka symbol and lakh grouping, or `null` for invalid input. Use `{ digits: 'bangla' }` for Bangla output. English digits are the default. |
| `parseBDT(input)` | A JavaScript number, or `null` if the input is invalid or the number would lose paisa precision. |

Both functions accept numbers or strings such as `125000.50`, `৳1,25,000.50`, and `৳১২৫,০০০.৫০`. Strings can use Bangladeshi or three-digit comma grouping and up to two digits after the decimal point. Put a minus sign before the optional taka symbol for negative amounts.

`formatBDT()` omits decimal places for whole taka and displays two places for amounts with paisa. `parseBDT()` returns a number, so `1250.50` is represented as `1250.5`. Pass large amounts as decimal strings to preserve their digits when formatting.

## Development

Run the tests with Node.js 24. There are no dependencies to install.

```sh
npm test
```

## Publish to GitHub Packages

1. Create the `F-Reza/bd-currency-format` repository and commit the extracted project contents to its `main` branch. Include `.github/workflows/publish.yml` at the repository root.
2. Open **Actions → Publish to GitHub Packages → Run workflow** and select `main`.
3. When the workflow succeeds, check the repository's **Packages** section for version `1.0.0`. In the package settings, set visibility to **Public** if you want it to appear to visitors on your profile.
4. For later versions, increment the version in `package.json` before running the workflow again.

[GitHub Packages npm registry documentation](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry)
