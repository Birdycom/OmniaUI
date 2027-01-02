# Blood UI components and CSS

Source: https://omniaui.eu/ui/frameworks-blood (version 0.19.11)

OmniaUI is CSS and HTML, so it fits in the `html"""…"""` templates of Blood: every example of the free components and blocks has a **Blood** tab. All those examples were built and rendered with Blood 0.0.30; the HTML that came out is the same as in the HTML tab.

## Experimental

Blood is an early pre-alpha and changes with every release. Its makers advise against its cryptography and TLS in production. The Blood tabs, this page and the starter kit are tested with Blood 0.0.30 on Windows; use them to try things out. Something wrong? [Report it on GitHub](https://github.com/Birdycom/OmniaUI/issues/new?template=blood.yml) with your Blood version.

## Example

A server in Blood with OmniaCSS, OmniaUI and the webicons. No JavaScript.

![Example app in Blood with buttons, badges, icons, a table and a contact form](https://omniaui.eu/img/starter-kits/blood.webp)![Example app in Blood with buttons, badges, icons, a table and a contact form, dark](https://omniaui.eu/img/starter-kits/blood-dark.webp)

```shell
git clone https://github.com/Birdycom/omniaui-blood-starter-kit my-app
cd my-app
blood test
blood run   # http://127.0.0.1:8082
```

## Installation

Uses the `http`, `html` and `ratelimit` packages that come with Blood.

```shell
blood new my_app && cd my_app
mkdir -p static
curl -L -o static/components.min.css https://cdn.jsdelivr.net/npm/@birdycom/omniaui@0.19/dist/components.min.css
npx @birdycom/omniacss-cli build --content "**/*.blood" --output static/omnia.min.css --minify
```

`package.blood`, then run `blood pkg lock`:

```blood
Package {
    name: "my_app"
    version: "0.1.0"
    entry: "my_app.main"
    deps: [
        Dep { name: "html", source: .Blood }
        Dep { name: "http", source: .Blood, caps: [.Clock, .Fs, .Net, .Process, .Random, .Scheduler] }
        Dep { name: "ratelimit", source: .Blood }
    ]
    grants: [
        Grant { via: ["http", "schedule"], source: .Blood, caps: [.Clock] }
        Grant { via: ["http", "tls"], source: .Blood, caps: [.Fs] }
        Grant { via: ["http", "tls.io"], source: .Blood, caps: [.Fs, .Net] }
    ]
}
```

`static/app.css`:

```css
/* The components go in a layer below the utilities, so a class such as mb-1 wins on a component. */
@layer omnia-base, omniaui, omnia;
@import url("components.min.css") layer(omniaui);

body {
  font-family: system-ui, sans-serif;
}
```

- **`omnia.min.css`**: only the utilities that your`.blood`files use. Run the command again when you use a new class.
- **`components.min.css`**: every component, with the theme colors for light and dark.
- **Blocks**: add`blocks.min.css`of`@birdycom/omniaui-blocks`in the same way for a page with a[block](https://omniaui.eu/ui/blocks).

## Icons

One command writes the [webicons](./webicons.md) you name into a Blood file, from all six sets.

```shell
npx -p @birdycom/omniaui -p @iconify-json/mdi -p @iconify-json/flag omniaui webicons mdi:plus mdi:cart-outline mdi:trash-can-outline mdi:send-outline flag:be-4x3 --out icons.blood
```

```blood
let plus = my_app.icons.webicon("mdi:plus")
let flag = my_app.icons.webicon("flag:be-4x3", "xl")   // xs, sm, md, lg or xl
html"""
<button type="button" class="oc-btn">$plus Add</button>
$flag
"""
```

The icons are inline SVG in the color of the text: no icon font and no request. Use `--scan .` instead of names to collect every icon name in your `.blood` files. Do not put a value or an icon inside `<template>`: Blood leaves it out without an error.

## Usage

Copy the Blood tab of an example, change `my_app` to the name of your package and put your values in it.

Or let the command write a file, such as `components/button.blood`. It installs nothing in your project: on macOS and Linux `npm install` makes symbolic links, and Blood does not build a package that has one.

```shell
npx -p @birdycom/omniaui omniaui add button -f blood
npx -p @birdycom/omniaui -p @birdycom/omniaui-blocks omniaui add pricing -f blood
```

A block with the same name as a component, such as `site-footer`, needs its own folder: add `--kind block --dir blocks` and call it as `my_app.blocks.site_footer()`.

A page with these parts, `pages.blood`:

```blood
namespace my_app.pages

priv fn icon(name: str, size: str = "") -> html.Html { my_app.icons.webicon(name, size) }

pub fn home(sent: bool, error: str, name: str, message: str) -> html.Html {
    html"""
    <!doctype html>
    <html lang="en">
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>My app</title>
      <link rel="stylesheet" href="/static/app.css">
      <link rel="stylesheet" href="/static/omnia.min.css">
    </head>
    <body>
      <main class="container p-2 grid gap-2">
        <h1>My app</h1>
        ${card("Buttons", "One class per variant, with an icon.", buttons())}
        ${contact(sent, error, name, message)}
      </main>
    </body>
    </html>
    """
}

priv fn card(title: str, text: str, content: html.Html) -> html.Html {
    html"""
    <section class="oc-card">
      <div class="oc-card-header">
        <h2 class="oc-card-title">$title</h2>
        <p class="oc-card-description">$text</p>
      </div>
      <div class="oc-card-content">
        <div class="flex flex-wrap align-items-center gap-1">$content</div>
      </div>
    </section>
    """
}

priv fn buttons() -> html.Html {
    html"""
    <button type="button" class="oc-btn">${icon("mdi:plus")} Add</button>
    <button type="button" class="oc-btn oc-btn--outline">${icon("mdi:cart-outline")} Order</button>
    <button type="button" class="oc-btn oc-btn--outline-destructive">${icon("mdi:trash-can-outline")} Delete</button>
    """
}

priv fn notice(sent: bool, error: str) -> html.Html {
    if sent {
        html"""
        <p class="oc-alert oc-alert--success mb-1" role="status">Thank you, your message was sent.</p>
        """
    } else if !error.is_empty() {
        html"""
        <p class="oc-alert oc-alert--danger mb-1" role="alert">$error</p>
        """
    } else {
        html.Html.empty()
    }
}

priv fn contact(sent: bool, error: str, name: str, message: str) -> html.Html {
    html"""
    <section class="oc-panel">
      <h2 class="oc-card-title mb-1">Contact</h2>
      ${notice(sent, error)}
      <form class="oc-form" method="post" action="/contact">
        <div class="oc-honeypot" aria-hidden="true">
          <label for="website">Leave this field empty</label>
          <input id="website" name="website" tabindex="-1" autocomplete="off">
        </div>
        <div class="oc-field">
          <label class="oc-field-label" for="name">Name</label>
          <input class="oc-input" id="name" name="name" value="$name" required maxlength="100" autocomplete="name">
        </div>
        <div class="oc-field">
          <label class="oc-field-label" for="message">Message</label>
          <textarea class="oc-input oc-textarea" id="message" name="message" rows="5" required maxlength="5000">$message</textarea>
        </div>
        <button class="oc-btn" type="submit">${icon("mdi:send-outline")} Send message</button>
      </form>
    </section>
    """
}
```

Start the markup on a new line after `html"""`. `$name` and `${expression}` are escaped for the place where they stand; a value of the type `html.Html` goes in as markup. Write a dollar sign as `$$`.

## A server with a safe form

One page, one form, and the checks that every public form needs.

`main.blood`. Build the utilities again with the last command of [Installation](./frameworks-blood.md#installation), then run `blood run` and open `http://127.0.0.1:8082`. Is that port in use by another program? Change 8082 in this file; it is there twice.

```blood
namespace my_app

/// The visitor's address comes from the proxy in front of this server, which must set X-Real-IP itself.
pub layer Site: http.App needs { std.sys.Fs, std.sys.Clock } fails { ratelimit.Error } {
    let hits: std.sync.Shared<std.sync.Mutex<ratelimit.KeyedLimiter<str>>> = five_per_minute()?

    fn routes(mut b: http.RouterBuilder) fails { http.RouteConflict } {
        b.add(.Get, "/", 0)?
        b.add(.Post, "/contact", 1)?
        b.add(.Get, "/static/{file}", 2)?
    }

    fn handle(mut req: http.Request) -> http.Response {
        if http.unmatched_response(req) is .Some(answer) { return secure(move answer) }
        match req.route_id {
            0 => {
                let sent = (std.bytes.to_str(req.query()) ?? "") == "sent=1"
                secure(http.Response.html(200, my_app.pages.home(sent, "", "", "")))
            }
            1 => {
                if !same_site(req) { return secure(http.Response.text(403, "This form was sent from another site.")) }
                let key = req.header("X-Real-IP") ?? "direct"
                let now = std.sys.Clock.now()
                if !std.sync.Shared.with_mutex(hits, { mut h => h.allow(key, now) ?? false }) {
                    let answer = http.Response.text(429, "Too many requests, try again in a minute.")
                    return secure(answer.with_header("Retry-After", "60"))
                }
                secure(contact(req))
            }
            _ => {
                let file = req.param(0) ?? ""
                let options = http.FileOptions { index: .None, cache_control: .Some("public, max-age=3600") }
                secure(http.serve_file(std.path.OsPath.from_str("static"), "/$file", req, options))
            }
        }
    }
}

/// At most 10,000 visitors are remembered, so a flood of addresses cannot fill the memory.
priv fn five_per_minute() -> std.sync.Shared<std.sync.Mutex<ratelimit.KeyedLimiter<str>>> fails { ratelimit.Error } {
    let config = ratelimit.KeyedConfig { rate: ratelimit.Rate.per_minute(5), burst: 5, max_keys: 10_000 }
    std.sync.Shared.new_mutex<ratelimit.KeyedLimiter<str>>(ratelimit.KeyedLimiter.new<str>(config)?)
}

/// A browser says where a form comes from; without an Origin the post is refused.
priv fn same_site(req: http.Request) -> bool {
    let origin = req.header("Origin") ?? ""
    let host = req.header("Host") ?? ""
    let site = req.header("Sec-Fetch-Site") ?? "same-origin"
    site == "same-origin" && !host.is_empty() && (origin == "https://$host" || origin == "http://$host")
}

priv fn contact(req: http.Request) -> http.Response {
    let fields = http.Form.parse(std.bytes.to_str(req.body_bytes()) ?? "")
    let done = http.Response.empty(303).with_header("Location", "/?sent=1")
    // People never see this field; a bot fills it in. Answer as if it worked.
    if !(http.Form.get_cloned(fields, "website") ?? "").is_empty() { return done }
    let name = http.Form.get_cloned(fields, "name") ?? ""
    let message = http.Form.get_cloned(fields, "message") ?? ""
    if name.trim().is_empty() || name.len() > 100 || message.trim().is_empty() || message.len() > 5000 {
        return http.Response.html(422, my_app.pages.home(false, "Fill in your name and a message.", name, message))
    }
    // Save or send the message here.
    done
}

priv fn secure(move r: http.Response) -> http.Response {
    (move r)
        .with_header("Content-Security-Policy", "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'")
        .with_header("X-Content-Type-Options", "nosniff")
        .with_header("Referrer-Policy", "strict-origin-when-cross-origin")
}

pub fn main() fails { std.sys.IoError, http.RouteConflict, ratelimit.Error } {
    let config = http.Config { max_body: 65_536, idle_ms: 10_000, read_progress_ms: 5_000, write_ms: 10_000 }
    provide { std.sys.Host, Site } {
        std.sys.Stdio.eprintln("http://127.0.0.1:8082")
        http.serve_with(8082, http.ServeOptions { config }, { _ => .Continue })?
    }
}
```

| Against | In this example |
| --- | --- |
| Injected markup (XSS) | `html"""…"""` escapes every value for text, attribute or link. Use `html.Html.raw_trusted` only for markup you wrote yourself. |
| Forged forms (CSRF) | `same_site` refuses a form that another site posts (403), by its `Origin` and `Sec-Fetch-Site` headers. |
| Spam bots | The hidden `website` field (`oc-honeypot`): when it is filled in, the message is dropped. |
| Floods and guessing | Five posts per visitor per minute, then 429. Put the same limit on a sign-in form, also per account. |
| Large or slow requests | `max_body` stops at 64 kB, and a request that stalls is closed after five seconds. |
| Foreign scripts and framing | The `Content-Security-Policy`, `nosniff` and `Referrer-Policy` headers. |

Blood does not tell the server the address of the visitor, so put a proxy such as Caddy or nginx in front. It handles HTTPS, passes the `Host` header and sets `X-Real-IP` itself, over any value the visitor sent. Without a proxy all visitors share one limit. Add `Strict-Transport-Security` in the proxy.

## Components with a script

Most components work with HTML and CSS alone. A few need a small script, such as the data table and the combobox.

```shell
npx -p @birdycom/omniaui omniaui copy-js data-table combobox --to static
```

```html
<script type="module" src="/static/oc-data-table.js"></script>
```

Each file starts on its own. They are modules, so `type="module"` is required. The page of the component tells whether it needs one.

Some examples have a small `<script>` or an attribute such as `oninput` in their markup. The `Content-Security-Policy` of the server above blocks those. Put that code in a file in `static` and load it with a script tag.

## Source & further reading

- **Reference**:[Components](./components.md)and[Blocks](https://omniaui.eu/ui/blocks)document every class and modifier.
- **Blood**:[blood-lang.org](https://blood-lang.org/)·[html](https://github.com/anomalyco/blood/tree/dev/pkg/html)·[http](https://github.com/anomalyco/blood/tree/dev/pkg/http)·[security policy](https://github.com/anomalyco/blood/blob/dev/.github/SECURITY.md)
- **Security**:[OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- **Other flavours**:[Rust](./frameworks-rust.md),[Go](./frameworks-go.md),[React](./frameworks-react.md),[Vue](./frameworks-vue.md),[Laravel](./frameworks-laravel.md)and the[starter kits](./starter-kits.md).
