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
            padding: 8px;
        }

        button {
            padding: 8px 16px;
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
        }
    </style>
</head>
<body>
    <h1>XSS Laboratory</h1>

    <h2>Experiment 1 and 2: Reflected Input</h2>

    <form action="/reflect" method="GET">
        <input type="text" name="input"
               value="${escapedInput}"
               placeholder="Enter your input here">
        <button type="submit">Submit</button>
    </form>

    <h3>Input received by the server</h3>
    <pre>${escapedInput}</pre>

    <h3>Server response (vulnerable output)</h3>
    <div class="result">${input}</div>

    <hr>
    <p>
        This page intentionally contains a reflected XSS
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
