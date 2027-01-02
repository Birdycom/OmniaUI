# Rust

Source: https://omniaui.eu/ui/frameworks-rust (version 0.19.11)

OmniaUI is CSS and HTML, so a Rust server needs no Node and no build step: link the stylesheets and paste the HTML tab of any component or block in a template. All free snippets were rendered through MiniJinja without a visible difference.

## Building with Laravel for Rust?

Start with the [Laravel for Rust starter kit](./starter-kits.md): Inertia and React, sign-in, settings and a dashboard. There you use the [React components](./frameworks-react.md). This page is for Rust without Laravel.

## Installation

Uses axum and MiniJinja.

```shell
cargo new my-app && cd my-app
mkdir -p static templates
curl -L -o static/omnia.starter.min.css https://cdn.jsdelivr.net/npm/@birdycom/omniacss@0.19/dist/omnia.starter.min.css
curl -L -o static/components.min.css https://cdn.jsdelivr.net/npm/@birdycom/omniaui@0.19/dist/components.min.css
curl -L -o static/blocks.min.css https://cdn.jsdelivr.net/npm/@birdycom/omniaui-blocks@0.19/dist/blocks.min.css
```

```toml
[package]
name = "my-app"
version = "0.1.0"
edition = "2024"

[dependencies]
axum = "0.8"
minijinja = { version = "2", features = ["loader"] }
serde = { version = "1", features = ["derive"] }
tokio = { version = "1", features = ["full"] }
tower-http = { version = "0.6", features = ["fs"] }
```

- **`omnia.starter.min.css`**: the most used utilities, such as`container`and`p-2`.
- **`components.min.css`**: every component, with the theme colors for light and dark.
- **`blocks.min.css`**: only for pages that use a[block](https://omniaui.eu/ui/blocks).
- **Smaller CSS**:`npx omniacss build`makes one file with only the classes your templates use.

## Usage

Paste the HTML and put your values in it.

`templates/contact.html`: the markup is the HTML tab of [Panel](./components/panel.md), [Forms](./components/forms.md) and [Button](./components/button.md).

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Contact</title>
  <link rel="stylesheet" href="/static/omnia.starter.min.css">
  <link rel="stylesheet" href="/static/components.min.css">
  <link rel="stylesheet" href="/static/app.css">
</head>
<body>
  <main class="container p-2">
    <div class="oc-panel">
      {% if sent %}<p class="oc-alert oc-alert--success mb-1" role="status">Thank you, your message was sent.</p>{% endif %}
      {% if error %}<p class="oc-alert oc-alert--danger mb-1" role="alert">{{ error }}</p>{% endif %}
      <form class="oc-form" method="post" action="/contact">
        <div class="oc-honeypot" aria-hidden="true">
          <label for="website">Leave this field empty</label>
          <input id="website" name="website" tabindex="-1" autocomplete="off">
        </div>
        <div class="oc-field">
          <label class="oc-field-label" for="name">Name</label>
          <input class="oc-input" id="name" name="name" value="{{ name }}" required maxlength="100" autocomplete="name">
        </div>
        <div class="oc-field">
          <label class="oc-field-label" for="message">Message</label>
          <textarea class="oc-input oc-textarea" id="message" name="message" rows="6" required maxlength="5000">{{ message }}</textarea>
        </div>
        <button class="oc-btn" type="submit">Send message</button>
      </form>
    </div>
  </main>
</body>
</html>
```

`static/app.css`: your own styles, such as the font.

```css
body {
  font-family: system-ui, sans-serif;
}
```

## A server with a safe form

One page, one form, and the checks that every public form needs.

`src/main.rs`, then `cargo run` and open `http://127.0.0.1:8081`.

```rust
use std::{collections::HashMap, net::{IpAddr, SocketAddr}, sync::{Arc, Mutex}, time::{Duration, Instant}};

use axum::{
    Form, Router,
    extract::{ConnectInfo, DefaultBodyLimit, Query, Request, State},
    http::{HeaderValue, Method, StatusCode, header},
    middleware::{self, Next},
    response::{Html, IntoResponse, Redirect, Response},
    routing::{get, post},
};
use minijinja::{Environment, Value, context, path_loader};
use serde::Deserialize;
use tower_http::services::ServeDir;

type Pages = Arc<Environment<'static>>;
type Hits = Arc<Mutex<(Instant, HashMap<IpAddr, u32>)>>;

#[derive(Deserialize)]
struct Message {
    name: String,
    message: String,
    #[serde(default)]
    website: String,
}

fn show(pages: &Pages, status: StatusCode, data: Value) -> Response {
    match pages.get_template("contact.html").and_then(|t| t.render(data)) {
        Ok(html) => (status, Html(html)).into_response(),
        Err(error) => {
            eprintln!("{error:#}");
            StatusCode::INTERNAL_SERVER_ERROR.into_response()
        }
    }
}

async fn home(State(pages): State<Pages>, Query(query): Query<HashMap<String, String>>) -> Response {
    show(&pages, StatusCode::OK, context! { sent => query.contains_key("sent") })
}

async fn contact(State(pages): State<Pages>, Form(form): Form<Message>) -> Response {
    // People never see this field; a bot fills it in. Answer as if it worked.
    if !form.website.is_empty() {
        return Redirect::to("/?sent=1").into_response();
    }
    let valid = (1..=100).contains(&form.name.len()) && (1..=5000).contains(&form.message.len());
    if !valid {
        let data = context! { name => form.name, message => form.message, error => "Fill in your name and a message." };
        return show(&pages, StatusCode::UNPROCESSABLE_ENTITY, data);
    }
    // Save or send the message here.
    Redirect::to("/?sent=1").into_response()
}

/// Five requests per address per minute; the rest gets 429.
async fn limit(State(hits): State<Hits>, ConnectInfo(from): ConnectInfo<SocketAddr>, request: Request, next: Next) -> Response {
    let count = {
        let mut hits = hits.lock().unwrap();
        if hits.0.elapsed() > Duration::from_secs(60) {
            *hits = (Instant::now(), HashMap::new());
        }
        let count = hits.1.entry(from.ip()).or_insert(0);
        *count += 1;
        *count
    };
    if count > 5 {
        return (StatusCode::TOO_MANY_REQUESTS, "Too many requests, try again in a minute.").into_response();
    }
    next.run(request).await
}

/// Refuses forms posted from other sites (CSRF) and adds the security headers.
async fn protect(request: Request, next: Next) -> Response {
    let allowed = {
        let text = |name: &str| request.headers().get(name).and_then(|v| v.to_str().ok());
        let safe = matches!(*request.method(), Method::GET | Method::HEAD | Method::OPTIONS);
        safe || match (text("sec-fetch-site"), text("origin")) {
            (Some(site), _) => site == "same-origin" || site == "none",
            (None, Some(origin)) => origin.split_once("://").map(|(_, host)| host) == text("host"),
            (None, None) => true, // not a browser
        }
    };
    let mut response = if allowed { next.run(request).await } else { StatusCode::FORBIDDEN.into_response() };
    let headers = response.headers_mut();
    headers.insert(header::CONTENT_SECURITY_POLICY, HeaderValue::from_static(
        "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'",
    ));
    headers.insert(header::X_CONTENT_TYPE_OPTIONS, HeaderValue::from_static("nosniff"));
    headers.insert(header::REFERRER_POLICY, HeaderValue::from_static("strict-origin-when-cross-origin"));
    response
}

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let mut pages = Environment::new();
    pages.set_loader(path_loader("templates")); // *.html is escaped by default
    let hits: Hits = Arc::new(Mutex::new((Instant::now(), HashMap::new())));

    let app = Router::new()
        .route("/contact", post(contact).layer(middleware::from_fn_with_state(hits, limit)))
        .route("/", get(home))
        .nest_service("/static", ServeDir::new("static"))
        .layer(DefaultBodyLimit::max(64 * 1024))
        .layer(middleware::from_fn(protect))
        .with_state(Arc::new(pages));

    let listener = tokio::net::TcpListener::bind("127.0.0.1:8081").await?;
    println!("http://{}", listener.local_addr()?);
    axum::serve(listener, app.into_make_service_with_connect_info::<SocketAddr>()).await?;
    Ok(())
}
```

| Against | In this example |
| --- | --- |
| Injected markup (XSS) | MiniJinja escapes every value in a `.html` template. Use the `safe` filter only for markup you wrote yourself. |
| Forged forms (CSRF) | `protect` refuses a form that another site posts (403), by its `Sec-Fetch-Site` or `Origin` header. |
| Spam bots | The hidden `website` field (`oc-honeypot`): when it is filled in, the message is dropped. |
| Floods and guessing | Five posts per address per minute, then 429. Put the same limit on a sign-in form, also per account. |
| Large or slow requests | `DefaultBodyLimit` stops at 64 kB. |
| Foreign scripts and framing | The `Content-Security-Policy`, `nosniff` and `Referrer-Policy` headers. |

Behind a proxy every request has the address of the proxy: read the visitor's address from the header your proxy sets, and trust that header only from the proxy. Serve the site over HTTPS and add `Strict-Transport-Security` there.

## Components with a script

Most components work with HTML and CSS alone. A few need a small script, such as the data table and the combobox.

```shell
npx omniaui copy-js data-table combobox --to static/js
```

```html
<script type="module" src="/static/js/oc-data-table.js"></script>
```

Each file starts on its own. They are modules, so `type="module"` is required. The page of the component tells whether it needs one. Icons: `npx omniaui webicons`, see [Webicons](./webicons.md).

Some examples have a small `<script>` or an attribute such as `oninput` in their markup. The `Content-Security-Policy` of the server above blocks those. Put that code in a file in `static` and load it with a script tag.

## Source & further reading

- **Reference**:[Components](./components.md)and[Blocks](https://omniaui.eu/ui/blocks)document every class and modifier.
- **Rust**:[axum](https://docs.rs/axum)·[MiniJinja](https://docs.rs/minijinja)·[tower-http](https://docs.rs/tower-http)
- **Security**:[OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- **Other flavours**:[Go](./frameworks-go.md),[Blood](./frameworks-blood.md),[React](./frameworks-react.md),[Vue](./frameworks-vue.md),[Laravel](./frameworks-laravel.md)and the[starter kits](./starter-kits.md).
