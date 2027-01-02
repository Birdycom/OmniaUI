# Security notices

Source: https://omniaui.eu/ui/security (version 0.19.11)

When we find a serious security problem in OmniaUI or OmniaUI Pro, it is listed here with the affected versions and the fix. Every OmniaUI Pro customer, also those whose subscription has ended, gets an email as well.

## Notices

### OMNIAUI-2026-001: unescaped values in Laravel components

- **Published:**26 December 2026
- **Affected:**`birdycom/omniaui-laravel`before 0.19.6
- **Fixed in:**0.19.6
- **Severity:**high for apps that pass text from visitors to the props below, otherwise no risk
- **Not affected:**the React and Vue packages, and the plain HTML and CSS

In 43 components, class names, heading levels, tag names and style values were written into the page without escaping. If your app fills those props with text from a visitor, that visitor could run a script in someone else's browser (cross-site scripting). Normal content, such as titles, labels and table cells, is not part of this problem.

**What to do:** update to 0.19.6 or later.

```bash
composer update birdycom/omniaui-laravel
```

Did you publish the views to your own project? Those copies keep the old code. Publish them again; this overwrites your own changes in those files.

```bash
php artisan vendor:publish --tag=omniacss-components --force
```

Can you not update yet? Then only pass fixed values from your own code to class, heading level, tag and style props. We found this ourselves during a security check; nobody has reported misuse to us.

## Who gets the fix

- **Free packages**(OmniaCSS, OmniaUI, the React, Vue and Laravel packages): a patch release on npm and Packagist, for everyone.
- **OmniaUI Pro, active license:**a patch release in`Birdycom/OmniaUI-Pro-releases`.
- **OmniaUI Pro, ended subscription:**serious security fixes stay free for everyone who ever had a license, for the versions they received. The notice explains the fix; mail[support@omniaui.eu](mailto:support@omniaui.eu?subject=OmniaUI%20Pro%20security%20fix)and we send a patched release of the last version you had. See the[OmniaUI Pro terms](https://birdycom.be/en/terms/omniaui-pro#veiligheid).

## Report a problem

Found a security problem? Mail [support@omniaui.eu](mailto:support@omniaui.eu?subject=Security%20report) with the package, the version and the steps to reproduce it. Please do not open a public issue for it. We answer within a few working days.

## Machine-readable list

The same notices as JSON, for tools that check the installed versions: [`/data/security.json`](https://omniaui.eu/data/security.json).

```json
{
  "updated": "2026-12-26",
  "advisories": [
    {
      "id": "OMNIAUI-2026-001",
      "package": "birdycom/omniaui-laravel",
      "affected": "<0.19.6",
      "fixed": "0.19.6",
      "severity": "high",
      "title": "Unescaped values in Laravel components",
      "url": "https://omniaui.eu/ui/security.html#OMNIAUI-2026-001"
    }
  ]
}
```

This is the list as it is now, with one notice.
