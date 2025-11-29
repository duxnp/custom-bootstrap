import gulp from 'gulp';
import gulpSass from 'gulp-sass';
import dartSass from 'sass';
import sourcemaps from 'gulp-sourcemaps';
import rename from 'gulp-rename';
import postcss from 'gulp-postcss';
import autoprefixer from 'autoprefixer';
import cssnano from 'cssnano';
import browserSyncPkg from 'browser-sync';
import { deleteAsync } from 'del';

const sass = gulpSass(dartSass);
const browserSync = browserSyncPkg.create();

const paths = {
  scss: 'src/scss/**/*.scss',
  cssDest: 'dist/css/',
};

export function clean() {
  return deleteAsync(['dist/**', '!dist']);
}

export function buildCss() {
  return gulp
    .src('src/scss/theme.scss')
    .pipe(sourcemaps.init())
    .pipe(sass().on('error', sass.logError))
    .pipe(postcss([autoprefixer()]))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.cssDest))
    .pipe(browserSync.stream());
}

export function minifyCss() {
  return gulp
    .src('dist/css/theme.css')
    .pipe(postcss([cssnano()]))
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest(paths.cssDest));
}

export function serve() {
  browserSync.init({
    server: {
      baseDir: './',
    },
    open: false,
  });

  gulp.watch('./src/**/*.*', buildCss);
  gulp.watch('./*.html').on('change', browserSync.reload);
}

export const build = gulp.series(clean, buildCss, minifyCss);
export default gulp.series(clean, buildCss, serve);
