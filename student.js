const http = require('http');

const students = [
  { id: 1, nom: 'Alami', prenom: 'Sara', filiere: 'DEV' },
  { id: 2, nom: 'Bennani', prenom: 'Youssef', filiere: 'DEV' },
  { id: 3, nom: 'Idrissi', prenom: 'Salma', filiere: 'DEV' },
  { id: 4, nom: 'Tazi', prenom: 'Omar', filiere: 'DEV' },
  { id: 5, nom: 'Fassi', prenom: 'Aya', filiere: 'DEV' }
];

function sendJSON(res, data) {
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.end('Bienvenue sur Student API');
  } else if (req.method === 'GET' && req.url === '/students') {
    sendJSON(res, students);
  } else if (req.method === 'GET' && req.url === '/about') {
    res.end('Student API : gestion des etudiants, version 1.0');
  } else if (req.method === 'GET' && req.url === '/health') {
    sendJSON(res, { status: 'OK', service: 'Student API' });
  } else {
    res.statusCode = 404;
    res.end('Page introuvable');
  }
});

const PORT = Number(process.env.PORT || 3000);
server.listen(PORT, () => {
  console.log(`Serveur : ${PORT}`);
});