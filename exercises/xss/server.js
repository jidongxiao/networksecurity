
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

function renderPage(input) {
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

        code {
            background: #eee;
            padding: 2px 5px;
            overflow-wrap: anywhere;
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

        <p><b>Step 1.</b> Enter the following HTML code:</p>

        <pre>&lt;u&gt;test&lt;/u&gt;</pre>

        <p><b>Step 2.</b> Click Submit and examine the result below.</p>

        <p><b>Questions:</b></p>
        <ol>
            <li>Does the browser display the HTML tags or interpret them?</li>
            <li>Why is the word "test" underlined?</li>
            <li>What does this tell you about how the website handles user input?</li>
        </ol>

        <form action="/reflect" method="GET">
            <input type="text" name="input"
                   placeholder="Enter the HTML code here">
            <button type="submit">Submit</button>
        </form>
    </div>

    <div class="experiment">
        <h2>Experiment 2: Reflected XSS</h2>

        <p><b>Step 1.</b> Enter the following JavaScript payload:</p>

        <pre>&lt;script&gt;alert('XSS Attack!')&lt;/script&gt;</pre>

        <p><b>Step 2.</b> Click Submit. Observe what happens.</p>

        <p><b>Questions:</b></p>
        <ol>
            <li>What happens when you submit this input?</li>
            <li>Why does the browser execute the JavaScript?</li>
            <li>Why is this attack called reflected XSS?</li>
            <li>Does the attacker need to store the malicious input on the server?</li>
        </ol>

        <form action="/reflect" method="GET">
            <input type="text" name="input"
                   placeholder="Enter the JavaScript payload here">
            <button type="submit">Submit</button>
        </form>
    </div>

    ${input ? `
    <h2>Server Response</h2>

    <h3>Input received by the server</h3>
    <pre>${escapedInput}</pre>

    <h3>Vulnerable output</h3>
    <div class="result">${input}</div>
    ` : ''}

    <hr>
    <p>
        This website intentionally contains a reflected XSS
        vulnerability for educational purposes.
    </p>
</body>
</html>
`;
}

app.get('/', (req, res) => {
    res.send(renderPage(''));
});

app.get('/reflect', (req, res) => {
    const input = req.query.input || '';
    res.send(renderPage(input));
});

app.listen(4000, '0.0.0.0', () => {
    console.log('XSS laboratory running on port 4000');
});
