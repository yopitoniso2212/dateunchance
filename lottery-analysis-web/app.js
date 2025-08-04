const express = require('express');
const multer = require('multer');
const xlsx = require('xlsx');
const path = require('path');

const app = express();
const port = 3000;

// Configuración de EJS como motor de plantillas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Configuración de Multer para la subida de archivos
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/'); // La carpeta 'uploads' se creará si no existe
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    }
});
const upload = multer({ storage: storage });

// Ruta principal para mostrar el formulario de subida
app.get('/', (req, res) => {
    res.render('index', { data: null, error: null });
});

// Ruta para manejar la subida del archivo Excel
app.post('/upload', upload.single('excelFile'), (req, res) => {
    if (!req.file) {
        return res.render('index', { data: null, error: 'Por favor, selecciona un archivo Excel.' });
    }

    const filePath = req.file.path;
    try {
        const workbook = xlsx.readFile(filePath);
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = xlsx.utils.sheet_to_json(worksheet, { header: 1 });

        // Asumiendo que la primera fila es el encabezado
        const headers = jsonData[0];
        const rows = jsonData.slice(1);

        const parsedData = rows.map(row => {
            const rowData = {};
            headers.forEach((header, index) => {
                // Asegurarse de que los números se traten como texto para preservar ceros iniciales
                if (header.startsWith('Numero_')) {
                    rowData[header] = String(row[index] || '').padStart(3, '0'); // Asume 3 dígitos para los números
                } else {
                    rowData[header] = row[index];
                }
            });
            return rowData;
        });

        res.render('index', { data: parsedData, error: null });

    } catch (error) {
        console.error('Error al procesar el archivo Excel:', error);
        res.render('index', { data: null, error: 'Error al procesar el archivo Excel. Asegúrate de que el formato es correcto.' });
    }
});

// Ruta para análisis (marcador de posición)
app.get('/analysis', (req, res) => {
    res.send('Aquí se mostrarán los análisis avanzados.');
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});
