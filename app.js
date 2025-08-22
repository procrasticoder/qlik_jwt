const express = require("express");
const https = require("https");
const fs = require("fs");
const path = require("path");

const app = express();

const qlikSenseUrl =
  "https://your_qlik_sense_server/your_jwt_virtual_proxy_prefix/hub/";
const jwtToken = "your_generated_jwt_token"; // Get this from your server-side endpoint

// Serve HTML file
app.get("/", (req, res) => {
  fetch(qlikSenseUrl, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${jwtToken}`,
      "qlik-web-integration-id": "your_web_integration_id", // If using web integrations
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.text();
    })
    .then((data) => {
      console.log("Successfully authenticated and received data:", data);
    })
    .catch((error) => {
      console.error("Authentication failed:", error);
    })
    .then(() => {
      res.sendFile(path.join(__dirname, "views", "index.html"));
    });
});

// SSL options
const sslOptions = {
  key: fs.readFileSync("cert/key.pem"),
  cert: fs.readFileSync("cert/cert.pem"),
};

// Start HTTPS server
https.createServer(sslOptions, app).listen(4433, () => {
  console.log("HTTPS Server running at https://localhost:4433");
});
