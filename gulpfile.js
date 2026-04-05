'use strict';

const gulp       = require('gulp');
const sass       = require('gulp-sass')(require('sass'));
const uglify     = require('gulp-uglify');
const imagemin   = require('gulp-imagemin');
const rename     = require('gulp-rename');
const sourcemaps = require('gulp-sourcemaps');
const concat     = require('gulp-concat');

// ─── Caminhos ───────────────────────────────────────────────────────────────
const paths = {
  sass: {
    src:  'src/scss/**/*.scss',
    dest: 'dist/css'
  },
  js: {
    src:  'src/js/**/*.js',
    dest: 'dist/js'
  },
  images: {
    src:  'src/images/**/*.{jpg,jpeg,png,gif,svg}',
    dest: 'dist/images'
  }
};

// ─── 1. Compilação do SASS ───────────────────────────────────────────────────
function compilarSass() {
  return gulp
    .src(paths.sass.src)
    .pipe(sourcemaps.init())
    .pipe(
      sass({ outputStyle: 'compressed' })
        .on('error', sass.logError)
    )
    .pipe(rename({ suffix: '.min' }))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.sass.dest));
}

// ─── 2. Compressão de Imagens ────────────────────────────────────────────────
function comprimirImagens() {
  return gulp
    .src(paths.images.src)
    .pipe(
      imagemin([
        imagemin.gifsicle({ interlaced: true }),
        imagemin.mozjpeg({ quality: 80, progressive: true }),
        imagemin.optipng({ optimizationLevel: 5 }),
        imagemin.svgo({
          plugins: [
            { removeViewBox: false },
            { cleanupIDs: false }
          ]
        })
      ], { verbose: true })
    )
    .pipe(gulp.dest(paths.images.dest));
}

// ─── 3. Compressão de JavaScript ─────────────────────────────────────────────
function comprimirJs() {
  return gulp
    .src(paths.js.src)
    .pipe(sourcemaps.init())
    .pipe(concat('main.min.js'))
    .pipe(uglify())
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.js.dest));
}

// ─── Vigiar mudanças (modo dev) ───────────────────────────────────────────────
function vigiar() {
  gulp.watch(paths.sass.src,   compilarSass);
  gulp.watch(paths.js.src,     comprimirJs);
  gulp.watch(paths.images.src, comprimirImagens);
  console.log('👀 Vigiando mudanças...');
}

// ─── Exportar tarefas ─────────────────────────────────────────────────────────
exports.sass    = compilarSass;
exports.js      = comprimirJs;
exports.images  = comprimirImagens;
exports.watch   = vigiar;

// gulp build → roda as 3 tarefas em paralelo
exports.build   = gulp.parallel(compilarSass, comprimirImagens, comprimirJs);

// gulp (padrão) → build + fica vigiando
exports.default = gulp.series(
  gulp.parallel(compilarSass, comprimirImagens, comprimirJs),
  vigiar
);
