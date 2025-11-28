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

const paths = {
  scss: 'scss/**/*.scss',
  cssDest: 'dist/css',
};

function buildCss() {
  return gulp
    .src('scss/*.scss')
    .pipe(sourcemaps.init())
    .pipe(sass().on('error', sass.logError))
    .pipe(postcss([autoprefixer()]))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.cssDest))
    .pipe(postcss([cssnano()]))
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest(paths.cssDest))
    .pipe(browserSync.stream());
}

function serve() {
  browserSync.init({
    server: {
      baseDir: './',
    },
    open: false,
  });

  gulp.watch(paths.scss, buildCss);
  gulp.watch('./*.html').on('change', browserSync.reload);
}

exports.build = buildCss;
exports.default = gulp.series(buildCss, serve);
