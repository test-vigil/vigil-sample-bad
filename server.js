// Deliberately vulnerable code to exercise code scanning (sample repository, not for use).
const express = require("express");
const { exec } = require("child_process");
const app = express();
app.get("/ping", (req, res) => exec("ping -c 1 " + req.query.host, (e, out) => res.send(out)));   // command injection
app.get("/hello", (req, res) => res.send("<h1>Hello " + req.query.name + "</h1>"));                  // reflected XSS
app.get("/eval", (req, res) => res.send(String(eval(req.query.expr))));                              // code injection
app.listen(3001);
