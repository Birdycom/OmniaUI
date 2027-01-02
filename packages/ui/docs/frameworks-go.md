# Go

Source: https://omniaui.eu/ui/frameworks-go (version 0.19.10)

OmniaUI is CSS and HTML, so a Go server needs no Node and no build step: link the stylesheets and paste the HTML tab of any component or block in a template. All free snippets were rendered through `html/template` without a visible difference.

## Building with Laravel for Go?

Start with the [Laravel for Go starter kit](./starter-kits.md): Inertia and React, sign-in, settings and a dashboard. There you use the [React components](./frameworks-react.md). This page is for Go without Laravel.

## Installation

Uses the standard library (Go 1.25 or newer).

```shell
go mod init example.com/my-app
mkdir -p static templates
curl -L -o static/omnia.starter.min.css https://cdn.jsdelivr.net/npm/@birdycom/omniacss@0.19/dist/omnia.starter.min.css
curl -L -o static/components.min.css https://cdn.jsdelivr.net/npm/@birdycom/omniaui@0.19/dist/components.min.css
curl -L -o static/blocks.min.css https://cdn.jsdelivr.net/npm/@birdycom/omniaui-blocks@0.19/dist/blocks.min.css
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
      {{if .Sent}}<p class="oc-alert oc-alert--success mb-1" role="status">Thank you, your message was sent.</p>{{end}}
      {{with .Error}}<p class="oc-alert oc-alert--danger mb-1" role="alert">{{.}}</p>{{end}}
      <form class="oc-form" method="post" action="/contact">
        <div class="oc-honeypot" aria-hidden="true">
          <label for="website">Leave this field empty</label>
          <input id="website" name="website" tabindex="-1" autocomplete="off">
        </div>
        <div class="oc-field">
          <label class="oc-field-label" for="name">Name</label>
          <input class="oc-input" id="name" name="name" value="{{.Name}}" required maxlength="100" autocomplete="name">
        </div>
        <div class="oc-field">
          <label class="oc-field-label" for="message">Message</label>
          <textarea class="oc-input oc-textarea" id="message" name="message" rows="6" required maxlength="5000">{{.Message}}</textarea>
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

`html/template` leaves HTML comments out of the page. That changes nothing on screen.

## A server with a safe form

One page, one form, and the checks that every public form needs.

`main.go`, then `go run .` and open `http://127.0.0.1:8080`.

```go
package main

import (
  "html/template"
  "log"
  "net"
  "net/http"
  "sync"
  "time"
)

var pages = template.Must(template.ParseGlob("templates/*.html"))

func show(w http.ResponseWriter, status int, data any) {
  w.Header().Set("Content-Type", "text/html; charset=utf-8")
  w.WriteHeader(status)
  if err := pages.ExecuteTemplate(w, "contact.html", data); err != nil {
    log.Print(err)
  }
}

func contact(w http.ResponseWriter, r *http.Request) {
  r.Body = http.MaxBytesReader(w, r.Body, 64<<10)
  if err := r.ParseForm(); err != nil {
    http.Error(w, "Invalid form", http.StatusBadRequest)
    return
  }
  // People never see this field; a bot fills it in. Answer as if it worked.
  if r.PostForm.Get("website") != "" {
    http.Redirect(w, r, "/?sent=1", http.StatusSeeOther)
    return
  }
  name, message := r.PostForm.Get("name"), r.PostForm.Get("message")
  if name == "" || len(name) > 100 || message == "" || len(message) > 5000 {
    show(w, http.StatusUnprocessableEntity, map[string]any{"Name": name, "Message": message, "Error": "Fill in your name and a message."})
    return
  }
  // Save or send the message here.
  http.Redirect(w, r, "/?sent=1", http.StatusSeeOther)
}

// limit allows max requests per address in each window; the rest gets 429.
func limit(max int, window time.Duration, next http.HandlerFunc) http.HandlerFunc {
  var mu sync.Mutex
  hits, start := map[string]int{}, time.Now()
  return func(w http.ResponseWriter, r *http.Request) {
    ip, _, _ := net.SplitHostPort(r.RemoteAddr)
    mu.Lock()
    if time.Since(start) > window {
      hits, start = map[string]int{}, time.Now()
    }
    hits[ip]++
    blocked := hits[ip] > max
    mu.Unlock()
    if blocked {
      http.Error(w, "Too many requests, try again in a minute.", http.StatusTooManyRequests)
      return
    }
    next(w, r)
  }
}

func headers(next http.Handler) http.Handler {
  return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
    h := w.Header()
    h.Set("Content-Security-Policy", "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'")
    h.Set("X-Content-Type-Options", "nosniff")
    h.Set("Referrer-Policy", "strict-origin-when-cross-origin")
    next.ServeHTTP(w, r)
  })
}

func main() {
  mux := http.NewServeMux()
  mux.Handle("GET /static/", http.StripPrefix("/static/", http.FileServer(http.Dir("static"))))
  mux.HandleFunc("GET /{$}", func(w http.ResponseWriter, r *http.Request) {
    show(w, http.StatusOK, map[string]any{"Sent": r.URL.Query().Has("sent")})
  })
  mux.HandleFunc("POST /contact", limit(5, time.Minute, contact))

  server := &http.Server{
    Addr:              "127.0.0.1:8080",
    Handler:           headers(http.NewCrossOriginProtection().Handler(mux)), // blocks forms posted from other sites
    ReadHeaderTimeout: 5 * time.Second,
    ReadTimeout:       10 * time.Second,
    WriteTimeout:      10 * time.Second,
  }
  log.Print("http://", server.Addr)
  log.Fatal(server.ListenAndServe())
}
```

| Against | In this example |
| --- | --- |
| Injected markup (XSS) | `html/template` escapes every value for the place where it stands: text, attribute, link or script. Use `template.HTML` only for markup you wrote yourself. |
| Forged forms (CSRF) | `http.CrossOriginProtection` refuses a form that another site posts (403). |
| Spam bots | The hidden `website` field (`oc-honeypot`): when it is filled in, the message is dropped. |
| Floods and guessing | Five posts per address per minute, then 429. Put the same limit on a sign-in form, also per account. |
| Large or slow requests | `http.MaxBytesReader` stops at 64 kB; the server has time limits, so a slow connection cannot keep it busy. |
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
- **Go**:[html/template](https://pkg.go.dev/html/template)·[net/http](https://pkg.go.dev/net/http)·[CrossOriginProtection](https://pkg.go.dev/net/http#CrossOriginProtection)
- **Security**:[OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- **Other flavours**:[Rust](./frameworks-rust.md),[Blood](./frameworks-blood.md),[React](./frameworks-react.md),[Vue](./frameworks-vue.md),[Laravel](./frameworks-laravel.md)and the[starter kits](./starter-kits.md).
