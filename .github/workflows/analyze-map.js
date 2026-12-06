
const fs = require('fs');
const path = require('path');

const file = path.join(
    __dirname,
    'map-data',
    'extracted',
    'map',
    'europe',
    'sec+0000+0000.base'
);

const buffer = fs.readFileSync(file);

const formatVersion = buffer.readUInt32LE(0);
const gameMapVersion = buffer.readUInt32LE(12);
const itemCount = buffer.readUInt32LE(16);

console.log('=== SECTEUR ETS2 ===');
console.log('Format de carte :', formatVersion);
console.log('Version interne :', gameMapVersion);
console.log('Nombre d’objets :', itemCount);
console.log('Taille du fichier :', buffer.length, 'octets');
