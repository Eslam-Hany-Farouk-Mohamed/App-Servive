
const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

    res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Azure App Service</title>

        <style>
            * {
                box-sizing: border-box;
            }

            body {
                margin: 0;
                font-family: Arial, sans-serif;
                background: linear-gradient(135deg, #0f172a, #2563eb);
                color: white;
                min-height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
            }

            .container {
                max-width: 850px;
                width: 90%;
                background: rgba(255,255,255,0.08);
                padding: 45px;
                border-radius: 20px;
                border: 1px solid rgba(255,255,255,0.2);
                text-align: center;
            }

            h1 {
                font-size: 38px;
                margin-bottom: 15px;
            }

            .subtitle {
                color: #bfdbfe;
                font-size: 18px;
                margin-bottom: 35px;
            }

            .grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                gap: 15px;
            }

            .card {
                background: rgba(255,255,255,0.1);
                padding: 20px;
                border-radius: 12px;
            }

            .card h3 {
                color: #93c5fd;
            }

            .status {
                color: #86efac;
                font-weight: bold;
            }

            footer {
                margin-top: 30px;
                color: #cbd5e1;
                font-size: 14px;
            }
        </style>
    </head>

    <body>
        <div class="container">
            <h1>🚀 Azure App Service</h1>

            <p class="subtitle">
                My Node.js Web Application deployed on Microsoft Azure
            </p>

            <div class="grid">
                <div class="card">
                    <h3>Platform</h3>
                    <p>Azure App Service</p>
                </div>

                <div class="card">
                    <h3>Runtime</h3>
                    <p>Node.js</p>
                </div>

                <div class="card">
                    <h3>Status</h3>
                    <p class="status">Application Running</p>
                </div>
            </div>

            <footer>
                Created as part of Azure App Service Task
            </footer>
        </div>
    </body>
    </html>
    `);
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
