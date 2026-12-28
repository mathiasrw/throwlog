const chalk = require('chalk');
const {highlight} = require('cli-highlight');

var logOutputTo = console.log;
var logErrorTo = console.error;

const theme = {
	attr: chalk.yellow,
	built_in: chalk.blue,
	comment: chalk.dim,
	keyword: chalk.red,
	literal: chalk.magenta,
	number: chalk.green,
	params: chalk.blue,
	regexp: chalk.magenta,
	string: chalk.green,
	title: chalk.green,
};

// Turns data into JavaScript source, so functions inside objects are shown with their code
function toSource(data) {
	if (typeof data !== 'object') {
		return String(data);
	}
	const fns = [];
	return JSON.stringify(
		data,
		(key, val) => (typeof val === 'function' ? `[FUNCTION${fns.push(String(val)) - 1}]` : val),
		4
	)
		.replace(/^( *)"([\w$]+)":/gm, '$1$2:')
		.replace(/"\[FUNCTION(\d+)\]"/g, (match, i) => (i in fns ? fns[i] : match));
}

function echoMsgBox(msg, colorFn, log = logOutputTo) {
	const width = 80;
	let toDump = false;
	if (typeof msg !== 'string' || width - 2 < msg.length) {
		toDump = msg;
		msg = ' ';
	}

	colorFn =
		colorFn ||
		function(x) {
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

export function dump_(data, logTo = logErrorTo) {
	if(!/function|string|object/.test(typeof data)){
		data = '' + data
	}

	logTo(
		highlight(toSource(data), {language: 'javascript', ignoreIllegals: true, theme})
			.split('\n')
			.map((line) => ' ' + line)
			.join('\n') + '\n'
	);
}


export function dump(data) {
	dump_(data, logOutputTo)
}


export function error_(msg, logTo = logErrorTo) {
	echoMsgBox(msg, chalk.bgRed.whiteBright, logTo);
}

export function error(msg) {
	error_(msg, logOutputTo)
}

export function info_(msg, logTo = logErrorTo) {
	echoMsgBox(msg, chalk.bgBlue.whiteBright, logTo);
}

export function info(msg) {
	info_(msg, logOutputTo);
}

export function warn_(msg, logTo = logErrorTo) {
	echoMsgBox(msg, chalk.bgYellowBright.black, logTo);
}
export function warn(msg) {
	warn_(msg, logOutputTo);
}

export function success_(msg, logTo = logErrorTo) {
	echoMsgBox(msg, chalk.bgGreen.whiteBright, logTo);
}

export function success(msg) {
	success_(msg, logOutputTo);
}

export function kill(data, headline = '') {
	if (!!data) {
		headline.length && warn_(headline);
		error_(data);
	}
	process.exit(1);
}

interface ThrowLogConfig{
	defaltLog?:(any) => any;
	defaltError?:(any) => any;
}

export function throwLogConfig(conf:ThrowLogConfig){
	logOutputTo = conf.defaltLog || logOutputTo;
	logErrorTo = conf.defaltError || logErrorTo;
};