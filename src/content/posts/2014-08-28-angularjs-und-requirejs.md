---
title: "AngularJS and RequireJS"
abstract: "The new jobs are big, websites have become web apps, Angular allows an extremely clean separation of responsibilities and RequireJS manages our dependencies for us. Really? No."
categories: "AngularJS, RequireJS"
background: "steineklopfer"
---

## Introduction

What's the best way to combine AngularJS and RequireJS? The answer is: **don't**! AngularJS already comes with a module system that is perfect for Angular. With RequireJS you load a whole heap of extra JavaScript into your development process, and you have to bend Angular until the two work together.

Sure, it works, but it makes things harder.


## The goal

Why would you want to include RequireJS in the first place? The answer is that you don't want to include every single JavaScript file by hand in the `index.html` file. If your answer is: so that the user doesn't have to load a whole heap of JavaScript files, then you've got something wrong. The deploy step of RequireJS does exactly that: it turns all the separate modules into one file, compresses it and sends it to the user.

If you work with AngularJS, you already have exactly this functionality built in.


## The build process with Gulp

[GulpJS](http://gulpjs.com/) is a great build tool that you install with

```
npm install -g gulp
```

Then create the file `gulpfile.js` in the project folder and start the task with `gulp build`. Of course this leads to an error, because the `build` task hasn't been defined yet.


## Serving JavaScript files to the browser

In the great AngularJS web app there are many files, each with its own job. They should all be merged and served to the browser in one `app.js` file.

```javascript
var concat = require('gulp-concat');

gulp.task('build', function() {
	gulp.src(['src/**/*.js']).
		pipe(concat('app.js')).
		pipe(gulp.dest('dist/'));
});
```

Quickly run `npm install --save-dev gulp-concat` first, and the job is done!

Gulp finds all `*.js` files in the folder `src`, merges them and saves them as `dist/app.js`. Perfect!

One script tag in the HTML and everything is there.

```html
<script src="dist/app.js"></script>
```


## Automating the process

Of course you don't want to call Gulp after every change. So let's define a `watch` task. You install the functionality with NPM.

```
npm install --save-dev gulp-watch
```

And use it in the Gulpfile.

```javascript
var watch = require('gulp-watch');

gulp.task('watch', function() {
	watch({ glob: 'src/**/*.js' }, function() {
		gulp.start('js');
	});
});
```

Now you only have to kick off the process once in the morning

```
gulp watch
```

And the work can begin!


## Linking back to the source files

There is one crucial drawback (for now): all errors that show up in the browser's JavaScript console point to the `app.js` file. Of course you can look it up and work out where the error comes from, but it's easier to replace the plugin `gulp-concat` with the plugin `gulp-concat-sourcemap`.

```javascript
npm uninstall gulp-concat
npm install --save-dev gulp-concat-sourcemap

//gulpfile.js
var concat = require('gulp-concat-sourcemap');
```

Done! Just try it - now the file references point to the original files.


## Conclusion

With this simple Gulp task you have not only got yourself an incredibly powerful tool, you have also spared yourself and your users a whole lot of JavaScript code.

Gulp can also compress JavaScript, compile SASS, compress images, run tests and, if they pass, load the whole lot into the cloud. More about that in the next post.
