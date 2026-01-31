const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const cleanCSS = require('gulp-clean-css');
const rename = require('gulp-rename');

// Saya ganti nama fungsinya jadi 'compileSass' agar lebih umum
async function compileSass() {
    const autoprefixer = (await import('gulp-autoprefixer')).default;

    // PERUBAHAN UTAMA DI SINI:
    // Gunakan Array [] untuk mendaftarkan global.scss DAN critical.scss
    return gulp.src([
        './assets/scss/global.scss',
        './assets/scss/critical.scss'
    ])
        .pipe(sass().on('error', sass.logError))
        .pipe(autoprefixer({
            overrideBrowserslist: ['last 2 versions'],
            cascade: false
        }))
        // Output tahap 1: menyimpan global.css dan critical.css
        .pipe(gulp.dest('./assets/css'))

        // Proses Minifikasi
        .pipe(cleanCSS())

        // Rename: akan otomatis menambahkan .min ke masing-masing file yang sedang diproses
        .pipe(rename({ suffix: '.min' }))

        // Output tahap 2: menyimpan global.min.css dan critical.min.css
        .pipe(gulp.dest('./assets/css'));
}

// Update nama task
gulp.task('sass-compile', compileSass);

gulp.task('watch', function () {
    // Watcher tetap sama, memantau semua file SCSS
    // Tapi sekarang memanggil task 'sass-compile'
    gulp.watch('./assets/scss/**/*.scss', gulp.series('sass-compile'));
});

// Default task
gulp.task('default', gulp.series('sass-compile', 'watch'));
