# Same-Origin Policy (SOP) Micro-Lab

## 1. Lab Environment

This lab uses two websites running on the same machine.

| Website | Address | Technology |
|---|---|---|
| Banking website | http://localhost:4000 | Node.js / Express |
| Attacker website | http://localhost:8000 | Python HTTP server |

Although both websites use `localhost`, they have different ports and therefore different origins.

An origin consists of three components:

    Origin = (scheme, host, port)

For example:

    http://localhost:4000
    http://localhost:8000

These are different origins because their port numbers differ.

## 2. Setup

### 2.1 Install dependencies

Install Node.js, npm, and Python 3 if they are not already installed.

    sudo apt install nodejs npm python3

### 2.2 Start the banking server

Navigate to the banking server directory:

    cd exercises/sop/banking

Install Express:

    npm install express

Start the banking server:

    node server.js

Expected output:

    Banking server listening on http://localhost:4000
    CORS is not enabled.

### 2.3 Log in to the banking website

Visit:

    http://localhost:4000

Log in using:

    Username: jessica
    Password: 50505

Expected result:

    Welcome, jessica!
    Your account balance: $10000

Keep this browser tab open.

### 2.4 Start the attacker server

Open another terminal and navigate to the attacker directory:

    cd exercises/sop/attacker

Start the Python HTTP server:

    python3 -m http.server 8000

Visit:

    http://localhost:8000

The SOP laboratory page should appear.

**Important:** Use `localhost` consistently for both websites. Do not mix `localhost` and `127.0.0.1`, as they are different hosts and therefore different origins.

## 3. Experiments

### Experiment 1: Cross-Origin Image Loading

**Procedure:**

Click **Load Banking Image**.

**Expected result:**

The image hosted by the banking website should appear on the attacker website.

**Key concept:**

SOP does not prevent websites from loading and displaying cross-origin images. However, this does not mean JavaScript can freely access the image's contents.

### Experiment 2: Cross-Origin JavaScript

**Procedure:**

1. Click **Load Banking JavaScript**.
2. Inspect the browser console.

**Expected result:**

The console displays:

    Banking JavaScript executed!

**Key concepts:**

- A website can include and execute JavaScript hosted by another origin.
- The script executes in the context of the page that includes it, not the origin hosting the JavaScript file.
- SOP does not prevent cross-origin JavaScript from being loaded.

### Experiment 3: Cross-Origin CSS

**Procedure:**

Click **Load Banking CSS**.

**Expected result:**

The appearance of the target element changes according to the banking website's stylesheet.

**Key concept:**

Browsers permit cross-origin stylesheets to be loaded and applied. SOP does not prohibit this type of resource inclusion.

### Experiment 4: Cross-Origin iframe Access

The attacker page contains an iframe displaying the banking website's private account page.

**Part A: Accessing the iframe DOM**

1. Observe the banking page displayed inside the iframe.
2. Click **Read Banking Page**.

**Expected result:**

The browser blocks the attempt to access the banking page's DOM and reports a cross-origin security error.

**Key concepts:**

- A website can display another origin inside an iframe.
- SOP prevents JavaScript from freely accessing the iframe's DOM.
- Loading a cross-origin page does not grant access to its contents.

**Part B: Accessing localStorage**

Click **Read Banking localStorage**.

**Expected result:**

The browser blocks access to the banking website's localStorage.

**Key concept:**

Browser storage, including localStorage, is isolated by origin.

### Experiment 5: Cross-Origin Fetch

**Procedure:**

1. Click **Fetch Account Information**.
2. Inspect the Network tab in Developer Tools.
3. Find the request:

       http://localhost:4000/api/account

4. Inspect the request and response.

**Expected result:**

The browser sends the request and the banking server returns account information. However, JavaScript on the attacker website cannot read the response because the banking server does not enable CORS.

**Key concepts:**

- Sending a cross-origin HTTP request and reading its response are two different operations.
- The browser may send a request even when SOP prevents JavaScript from accessing its response.
- CORS allows a server to selectively grant cross-origin access.
- No OPTIONS preflight is necessarily required; it depends on the request method, headers, and content type.

Emphasize the distinction between sending a request and reading its response.

### Experiment 6: Cross-Origin Form Submission

**Procedure:**

1. Enter a message.
2. Click **Submit to Banking Website**.
3. Observe the response inside the second iframe.
4. Inspect the banking server terminal.

**Expected result:**

The form is submitted successfully, and the banking server receives the submitted information. The attacker website cannot freely inspect the resulting banking document.

**Key concepts:**

- SOP does not prevent cross-origin form submissions.
- A cross-origin request can reach a server even when the initiating website cannot read the response.
- This behavior is relevant to understanding Cross-Site Request Forgery (CSRF).

### Experiment 7: Cross-Origin Canvas Access

**Procedure:**

Click **Read Image Pixels**.

**Expected result:**

The browser blocks JavaScript from reading the pixel data of the cross-origin image.

**Key concepts:**

- A cross-origin image can be loaded and displayed.
- The image can be drawn onto a canvas.
- Without appropriate CORS permission, the canvas becomes tainted, and JavaScript cannot read its pixel data.

### Experiment 8: Cross-Origin Communication

**Procedure:**

Click **Send Message to Banking Website**.

Observe the banking page displayed inside the iframe.

**Expected result:**

The banking page receives and displays the message sent by the attacker page.

**Key concepts:**

- `postMessage()` provides a mechanism for communication between different origins.
- It allows controlled cross-origin communication without granting unrestricted DOM access.
- The receiving website should validate `event.origin` before trusting incoming messages.

## 4. Important Takeaways

The Same-Origin Policy does not prohibit all cross-origin interactions. Instead, it restricts access to certain cross-origin resources and data.

The experiments demonstrate that:

- Cross-origin images, JavaScript, and CSS can be loaded.
- A cross-origin page can be displayed in an iframe, but its DOM cannot be freely accessed.
- Browser storage is isolated between origins.
- Cross-origin HTTP requests and form submissions can reach another server even when JavaScript cannot read the response.
- Cross-origin images can be displayed but their pixel data cannot necessarily be read.
- Websites can communicate across origins using mechanisms such as `postMessage()`.

CORS is a separate mechanism that allows servers to selectively grant cross-origin access. This laboratory deliberately does not enable CORS.
