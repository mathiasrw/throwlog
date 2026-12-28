"use strict";
exports.__esModule = true;
var chalk = require('chalk');
var highlight = require('cli-highlight').highlight;
var logOutputTo = console.log;
var logErrorTo = console.error;
var theme = {
    attr: chalk.yellow,
    built_in: chalk.blue,
    comment: chalk.dim,
    keyword: chalk.red,
    literal: chalk.magenta,
    number: chalk.green,
    params: chalk.blue,
    regexp: chalk.magenta,
    string: chalk.green,
    title: chalk.green
};
// Turns data into JavaScript source, so functions inside objects are shown with their code
function toSource(data) {
    if (typeof data !== 'object') {
        return String(data);
    }
    var fns = [];
    return JSON.stringify(data, function (key, val) { return (typeof val === 'function' ? "[FUNCTION" + (fns.push(String(val)) - 1) + "]" : val); }, 4)
        .replace(/^( *)"([\w$]+)":/gm, '$1$2:')
        .replace(/"\[FUNCTION(\d+)\]"/g, function (match, i) { return (i in fns ? fns[i] : match); });
}
function echoMsgBox(msg, colorFn, log) {
    if (log === void 0) { log = logOutputTo; }
    var width = 80;
    var toDump = false;
    if (typeof msg !== 'string' || width - 2 < msg.length) {
        toDump = msg;
        msg = ' ';
    }
    colorFn =
        colorFn ||
            function (x) {
                return x;
            };
    msg = ' '.repeat(((width - msg.length) / 2) | 0) + msg;
    log();
    log(colorFn(' '.repeat(width)));
    log(colorFn(msg + ' '.repeat(width - msg.length)));
    log(colorFn(' '.repeat(width)));
    log();
    if (!!toDump) {
        dump_(toDump, log);
    }
}
function dump_(data, logTo) {
    if (logTo === void 0) { logTo = logErrorTo; }
    if (!/function|string|object/.test(typeof data)) {
        data = '' + data;
    }
    logTo(highlight(toSource(data), { language: 'javascript', ignoreIllegals: true, theme: theme })
        .split('\n')
        .map(function (line) { return ' ' + line; })
        .join('\n') + '\n');
}
exports.dump_ = dump_;
function dump(data) {
    dump_(data, logOutputTo);
}
exports.dump = dump;
function error_(msg, logTo) {
    if (logTo === void 0) { logTo = logErrorTo; }
    echoMsgBox(msg, chalk.bgRed.whiteBright, logTo);
}
exports.error_ = error_;
function error(msg) {
    error_(msg, logOutputTo);
}
exports.error = error;
function info_(msg, logTo) {
    if (logTo === void 0) { logTo = logErrorTo; }
    echoMsgBox(msg, chalk.bgBlue.whiteBright, logTo);
}
exports.info_ = info_;
function info(msg) {
    info_(msg, logOutputTo);
}
exports.info = info;
function warn_(msg, logTo) {
    if (logTo === void 0) { logTo = logErrorTo; }
    echoMsgBox(msg, chalk.bgYellowBright.black, logTo);
}
exports.warn_ = warn_;
function warn(msg) {
    warn_(msg, logOutputTo);
}
exports.warn = warn;
function success_(msg, logTo) {
    if (logTo === void 0) { logTo = logErrorTo; }
    echoMsgBox(msg, chalk.bgGreen.whiteBright, logTo);
}
exports.success_ = success_;
function success(msg) {
    success_(msg, logOutputTo);
}
exports.success = success;
function kill(data, headline) {
    if (headline === void 0) { headline = ''; }
    if (!!data) {
        headline.length && warn_(headline);
        error_(data);
    }
    process.exit(1);
}
exports.kill = kill;
function throwLogConfig(conf) {
    logOutputTo = conf.defaltLog || logOutputTo;
    logErrorTo = conf.defaltError || logErrorTo;
}
exports.throwLogConfig = throwLogConfig;
;
