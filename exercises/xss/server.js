const express = require('express');

const app = express();

function escapeHTML(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function renderPage(input, experiment) {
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

    <hr>
    <p>
        This website intentionally contains reflected XSS
        vulnerabilities for educational purposes.
    </p>
</body>
</html>
`;
}

app.get('/', (req, res) => {
    res.send(renderPage('', ''));
});

app.get('/reflect', (req, res) => {
    const input = req.query.input || '';
    const experiment = req.query.experiment || '';

    res.send(renderPage(input, experiment));
});

app.listen(4000, '0.0.0.0', () => {
    console.log('XSS laboratory running on port 4000');
});
