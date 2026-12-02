# Cross-Site Scripting (XSS) Micro-Lab

## 1. Lab Environment

This lab uses a Node.js / Express web application.

| Component | Address | Technology |
|---|---|---|
| XSS laboratory | http://ns.cs.rpi.edu:4000 | Node.js / Express |

The application listens on port 4000.

Each browser session maintains its own collection of status messages. This isolates students' experiments and prevents students using separate browser sessions from interfering with one another.

## 2. Setup

### 2.1 Install dependencies

Install Node.js and npm if they are not already installed.

    sudo apt install nodejs npm

Navigate to the XSS laboratory directory:

    cd exercises/xss

Install the required packages:

    npm install express express-session

### 2.2 Start the server

Start the XSS laboratory server:

    node server.js

Expected output:

    XSS laboratory running on port 4000

The laboratory is available at:

    http://ns.cs.rpi.edu:4000

For local testing, use:

    http://localhost:4000

Students can access the laboratory directly through the web page. No additional software or setup is required on their computers.

## 3. Experiments

### Experiment 1: HTML Injection

**Payload:**

    <h1 style="color:red;">test</h1>

**Procedure:**

1. Enter the payload in Experiment 1.
2. Click **Submit**.

**Expected result:**

The word "test" appears as a large red heading in the server output area.

**Key concept:**

The browser interprets the submitted input as HTML rather than displaying it as plain text. This demonstrates how improperly handled user input can modify a web page's content and appearance.

### Experiment 2: Reflected XSS

**Payload:**

    <script>alert('XSS Attack!')</script>

**Procedure:**

1. Enter the payload in Experiment 2.
2. Click **Submit**.

**Expected result:**

The browser displays an alert box containing "XSS Attack!".

**Key concepts:**

- The payload is included in an HTTP request and immediately reflected in the server's response.
- The server does not properly encode the input before including it in the response.
- The browser executes the injected JavaScript.
- The payload is not stored on the server.

Emphasize that reflected XSS typically involves an attacker tricking a victim into visiting a maliciously crafted URL.

### Experiment 3: Stored XSS

**Payload:**

    <img src=x onerror="alert('Stored XSS Attack!')">

**Procedure:**

1. Enter the payload in the status message area.
2. Click **Post Status**.
3. Observe the alert box.
4. Refresh the page and observe what happens.

**Expected result:**

The browser displays an alert box when the status is posted. The alert appears again after refreshing the page.

**Key concepts:**

- The website stores the submitted status message.
- The server later includes the stored content in the page without properly handling it.
- The browser executes the injected JavaScript whenever the page displays the malicious content.
- Unlike reflected XSS, the payload persists and can affect users who view the affected content.

**Implementation note:** Status messages are maintained in Express sessions in server memory, not in a database. Each browser session has its own collection of messages. All messages are lost when the server restarts.
