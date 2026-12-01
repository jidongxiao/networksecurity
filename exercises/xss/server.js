const express = require('express');
const session = require('express-session');

const app = express();

app.use(express.urlencoded({ extended: false }));

app.use(session({
    secret: 'xss-lab-session-secret-change-this',
    resave: false,
    saveUninitialized: true,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: false
    }
}));

function escapeHTML(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function renderPage(input, experiment, statuses) {
    const escapedInput = escapeHTML(input);

    return `
<!DOCTYPE html>
<html>
<head>
    <title>XSS Laboratory</title>
    <meta charset="UTF-8">
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 900px;
            margin: 40px auto;
            line-height: 1.5;
        }

        input[type="text"] {
            width: 500px;
            max-width: 90%;
            padding: 8px;
        }

        textarea {
            width: 95%;
            max-width: 700px;
            height: 65px;
            padding: 8px;
        }

        button {
            padding: 8px 16px;
        }

        .experiment {
            border: 1px solid #ccc;
            padding: 20px;
            margin: 25px 0;
        }

        .result {
            border: 1px solid #999;
            padding: 15px;
            margin-top: 10px;
            min-height: 40px;
        }

        .status {
            border: 1px solid #ddd;
            padding: 12px;
            margin: 10px 0;
        }

        pre {
            background: #eee;
            padding: 10px;
            overflow-wrap: anywhere;
            white-space: pre-wrap;
        }
    </style>
</head>
<body>
    <h1>XSS Laboratory</h1>

    <p>
        In this laboratory, you will explore how attackers can inject
        HTML and JavaScript into vulnerable websites.
    </p>

    <div class="experiment">
        <h2>Experiment 1: HTML Injection</h2>

        <p>Enter the following HTML code:</p>

        <pre>&lt;h1 style="color:red;"&gt;test&lt;/h1&gt;</pre>

        <form action="/reflect" method="GET">
            <input type="hidden" name="experiment" value="1">
            <input type="text" name="input"
                   placeholder="Enter the HTML code here">
            <button type="submit">Submit</button>
        </form>

        <p>Observe how the browser displays the submitted input.</p>

        ${experiment === '1' ? `
        <h3>Server output</h3>
        <div class="result">${input}</div>
        ` : ''}
    </div>

    <div class="experiment">
        <h2>Experiment 2: Reflected XSS</h2>

        <p>Enter the following JavaScript payload:</p>

        <pre>&lt;script&gt;alert('XSS Attack!')&lt;/script&gt;</pre>

        <form action="/reflect" method="GET">
            <input type="hidden" name="experiment" value="2">
            <input type="text" name="input"
                   placeholder="Enter the JavaScript payload here">
            <button type="submit">Submit</button>
        </form>

        <p>Observe the alert box displayed by the browser.</p>

        ${experiment === '2' ? `
        <div hidden>${input}</div>
        ` : ''}
    </div>

    <div class="experiment">
        <h2>Experiment 3: Stored XSS</h2>

        <p>Enter the following HTML payload as your status message:</p>

        <pre>&lt;img src=x onerror="alert('Stored XSS Attack!')"&gt;</pre>

        <p>Click Post Status. Then refresh the page and observe what happens.</p>

        <form action="/status" method="POST">
            <textarea name="status"
                      placeholder="Enter your status message here"
                      required></textarea>
            <br>
            <button type="submit">Post Status</button>
        </form>

        <h3>Your Status Messages</h3>

        ${statuses.length === 0 ? `
        <p>No status messages posted yet.</p>
        ` : statuses.map(status => `
        <div class="status">${status}</div>
        `).join('')}
    </div>

    <hr>
    <p>
        This website intentionally contains XSS vulnerabilities
        for educational purposes.
    </p>


    <div class="experiment">
    <h2>Experiment 4: DOM-Based XSS</h2>

    <p>Enter the following HTML payload:</p>

    <pre>&lt;img src=x onerror="alert('DOM XSS Attack!')"&gt;</pre>

    <input type="text" id="domInput"
           placeholder="Enter the payload here">
    <button onclick="runDOMXSS()">Submit</button>

    <h3>Result</h3>
    <div class="result" id="domOutput"></div>
    </div>

<script>
    function runDOMXSS() {
        const input = document.getElementById('domInput').value;
        document.getElementById('domOutput').innerHTML = input;
    }
</script>

</body>
</html>
`;
}

app.get('/', (req, res) => {
    const statuses = req.session.statuses || [];
    res.send(renderPage('', '', statuses));
});

app.get('/reflect', (req, res) => {
    const input = req.query.input || '';
    const experiment = req.query.experiment || '';
    const statuses = req.session.statuses || [];

    res.send(renderPage(input, experiment, statuses));
});

app.post('/status', (req, res) => {
    if (!req.session.statuses) {
        req.session.statuses = [];
    }

    req.session.statuses.push(req.body.status || '');

    res.redirect('/?experiment=3');
});

app.listen(4000, '0.0.0.0', () => {
    console.log('XSS laboratory running on port 4000');
});
