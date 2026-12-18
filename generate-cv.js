const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const outputPath = path.join(__dirname, 'public', 'Juanmanuel_Ciardi_CV.pdf');
const doc = new PDFDocument();

doc.pipe(fs.createWriteStream(outputPath));

// Header
doc.fontSize(24).font('Helvetica-Bold').text('Juanmanuel Ciardi', 50, 50);
doc.fontSize(14).font('Helvetica').text('Desarrollador Full Stack', 50, 80);

// Contact info
doc.fontSize(10).font('Helvetica').text(`Email: juanmciardi@gmail.com`, 50, 110);
doc.text('LinkedIn: linkedin.com/in/juanmanuelciardi', 50, 125);
doc.text('GitHub: github.com/JuaniiC07', 50, 140);

// Section: Experiencia
doc.moveDown().fontSize(14).font('Helvetica-Bold').text('Experiencia', 50, 170);
doc.fontSize(10).font('Helvetica').text('Desarrollador Full Stack', 50, 195);
doc.text('• El Mister - Gestión de carrera FC 26', 50, 210);
doc.text('• Wonder Way - Planificación de viajes', 50, 225);
doc.text('• PandyTask - Gestión de tareas con pandas', 50, 240);

// Section: Tecnologías
doc.moveDown().fontSize(14).font('Helvetica-Bold').text('Tecnologías', 50, 270);
doc.fontSize(10).font('Helvetica').text('JavaScript, TypeScript, Java, SQL', 50, 295);
doc.text('React, Angular, Vite, Tailwind CSS, HTML5, CSS3', 50, 310);
doc.text('Node.js, npm, MySQL, APIs REST', 50, 325);
doc.text('React Three Fiber, Three.js, GSAP, Framer Motion', 50, 340);

// Section: Educación
doc.moveDown().fontSize(14).font('Helvetica-Bold').text('Educación', 50, 370);
doc.fontSize(10).font('Helvetica').text('Carrera de Sistemas en desarrollo', 50, 395);

doc.end();

console.log('CV generado en:', outputPath);