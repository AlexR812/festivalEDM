//Metodo viejo
// const {src, dest, watch} = require("gulp");
// const sass = require("gulp-sass")(require("sass"));
// //require extrae la funcionalidad de la dependencia
// //src -> identifica donde esta un archivo
// //dest -> ayuda a almacenar algo en una carpeta destino

// function css(done) {
//     //Identificar el archivo SASS
//     //Compilarlo
//     //Almacenarlo en el disco duro
//     src("src/scss/app.scss")
//         .pipe(sass())
//         .pipe(dest("build/css"));

//     done();
// }

// function dev(done) {
//     watch("src/scss/app.scss", css);
//     done();
// }


// exports.css = css;
// exports.dev = dev;

//Metodo Nuevo
import fs from "fs";
import path from "path";
import {glob} from "glob";
import {src, dest, watch, series} from 'gulp';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';
import terser from 'gulp-terser';
import sharp from "sharp";

const sass = gulpSass(dartSass);

export function css(done) {
    src('src/scss/app.scss', {sourcemaps: true})
    .pipe(sass().on('error', sass.logError))
    .pipe(dest('build/css', {sourcemaps: '.'}));

    done();
}

export async function crop(done) {
    const inputFolder = 'src/img/gallery/grande'
    const outputFolder = 'src/img/gallery/thumb';
    const width = 250;
    const height = 180;
    if (!fs.existsSync(outputFolder)) {
        fs.mkdirSync(outputFolder, { recursive: true })
    }
    const images = fs.readdirSync(inputFolder).filter(file => {
        return /\.(jpg)$/i.test(path.extname(file));
    });
    try {
        images.forEach(file => {
            const inputFile = path.join(inputFolder, file)
            const outputFile = path.join(outputFolder, file)
            sharp(inputFile) 
                .resize(width, height, {
                    position: 'centre'
                })
                .toFile(outputFile)
        });

        done()
    } catch (error) {
        console.log(error)
    }
}


export async function imagenes(done) {
    const srcDir = './src/img';
    const buildDir = './build/img';
    const images =  await glob('./src/img/**/*{jpg,png}')

    images.forEach(file => {
        const relativePath = path.relative(srcDir, path.dirname(file));
        const outputSubDir = path.join(buildDir, relativePath);
        procesarImagenes(file, outputSubDir);
    });
    done();
}

function procesarImagenes(file, outputSubDir) {
    if (!fs.existsSync(outputSubDir)) {
        fs.mkdirSync(outputSubDir, { recursive: true })
    }
    const baseName = path.basename(file, path.extname(file))
    const extName = path.extname(file)
    const outputFile = path.join(outputSubDir, `${baseName}${extName}`)
    const outputFileWebp = path.join(outputSubDir, `${baseName}.webp`)
    const outputFileAVIF = path.join(outputSubDir, `${baseName}.avif`)

    const options = { quality: 80 }
    sharp(file).jpeg(options).toFile(outputFile)
    sharp(file).webp(options).toFile(outputFileWebp)
    sharp(file).avif().toFile(outputFileAVIF)
}

export function js(done) {


    src("src/js/app.js")
    .pipe(terser())
    .pipe(dest('build/js'))
    
    done();
}

export function norm(done) {
    src('src/scss/normalize.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(dest('build/css'));
    
    done();
}

export function dev() {
    watch('src/scss/**/*.scss', css);
    watch('src/js/**/*.js', js);
    watch('src/img/**/*.{png, jpg}', imagenes);
}

export default series(crop, js, css, imagenes, dev);