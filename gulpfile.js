// TODO: convert to ECMAScript module syntax after I get this working
// import dartSass from 'sass';
// import gulpSass from 'gulp-sass';
// const sass = gulpSass(dartSass);
const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const sourcemaps = require('gulp-sourcemaps');
const rename = require('gulp-rename');
const postcss = require('gulp-postcss');
const autoprefixer = require('autoprefixer');
const cssnano = require('cssnano');
const cleanCss = require('gulp-clean-css');
const browserSync = require('browser-sync').create();
const del = require('del');

const paths = {
  scss: 'src/scss/**/*.scss',
  cssDest: 'dist/css/',
};

function buildCss() {
  return gulp
    .src('src/scss/theme.scss')
    .pipe(sourcemaps.init())
    .pipe(sass().on('error', sass.logError))
    .pipe(postcss([autoprefixer()]))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.cssDest))
    .on('end', minifyCss);
  // .pipe(browserSync.stream());
}

function minifyCss() {
  return (
    gulp
      .src('dist/css/theme.css')
      // .pipe(postcss([cssnano()]))
      .pipe(cleanCss())
      .pipe(rename({ suffix: '.min' }))
      .pipe(gulp.dest(paths.cssDest))
  );
}

function serve() {
  browserSync.init({
    server: {
      baseDir: './',
    },
    open: false,
  });

  gulp.watch('./src/**/*.*', buildCss);
  gulp.watch('./*.html').on('change', browserSync.reload);
}

function clean() {
  return del(['dist/**', '!dist']);
}

exports.build = gulp.series(clean, buildCss);
exports.default = gulp.series(clean, buildCss, serve);
