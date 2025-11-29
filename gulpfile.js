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
const filter = require('gulp-filter');

const paths = {
  scss: 'src/scss/**/*.scss',
  cssDest: 'dist/css/',
};

const cssFilter = filter('**/*.css', { restore: true });

function buildCss() {
  return (
    gulp
      .src('src/scss/theme.scss')
      .pipe(sourcemaps.init())
      .pipe(sass().on('error', sass.logError))
      .pipe(postcss([autoprefixer()]))
      .pipe(sourcemaps.write('.'))
      .pipe(gulp.dest(paths.cssDest))
      .pipe(cssFilter)
      // .pipe(postcss([cssnano()]))
      .pipe(cleanCss())
      .pipe(rename({ suffix: '.min' }))
      .pipe(cssFilter.restore)
      .pipe(gulp.dest(paths.cssDest))
  );
  // .pipe(browserSync.stream());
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

exports.build = buildCss;
exports.default = gulp.series(buildCss, serve);
