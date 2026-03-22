//1
import path from "path";
import { fileURLToPath } from "url";
import { unlink } from 'fs/promises';
import fs from 'fs';
import { EventEmitter } from 'events';
import { writeFile } from 'fs/promises';
import os from 'os';
import { access } from 'fs/promises';

const __filename = fileURLToPath(
    import.meta.url);
const __dirname = path.dirname(__filename);

function logFileInfo1() {
    console.log('File:', __filename);
    console.log('Dir:', __dirname);
}

logFileInfo1();


//2
console.log("===================================================");

function getFileName(filePath) {
    return path.basename(filePath);
}

console.log(getFileName("/user/files/report.pdf"));

//3

console.log("===================================================");

function buildPath(obj) {
    return path.format(obj);
}

const fileInfo = {
    dir: "\folder",
    name: "app",
    ext: ".js"
};

console.log(buildPath(fileInfo));

console.log("===================================================");

//4
function getFileExtension(filePath) {
    return path.extname(filePath);
}

console.log(getFileExtension("/docs/readme.md"));

console.log("===================================================");

//5

function getNameAndExt(filePath) {
    const parsed = path.parse(filePath);

    return {
        name: parsed.name,
        ext: parsed.ext
    };
}

console.log(getNameAndExt("/home/app/main.js"));

console.log("===================================================");

//6
function isAbsolutePath(filePath) {
    return path.isAbsolute(filePath);
}


console.log(isAbsolutePath("/home/user/file.txt"));
console.log(isAbsolutePath("docs/file.txt"));

console.log("===================================================");

//6


function joinSegments(...segments) {
    return path.join(...segments);
}

console.log(joinSegments("src", "components", "App.js"));

console.log("===================================================");


//7

function joinPaths(...segments) {
    return segments
        .filter(Boolean)
        .map(segment => segment.replace(/^\/+|\/+$/g, ''))
        .join('/');
}
console.log(joinPaths("src", "components", "App.js"));
console.log("===================================================");


//9
function joinTwoPaths(path1, path2) {
    if (!path1) return path2 || '';
    if (!path2) return path1;

    const cleanedPath1 = path1.replace(/\/+$/, '');
    const cleanedPath2 = path2.replace(/^\/+/, '');

    return cleanedPath1 + '/' + cleanedPath2;
}
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

console.log("===================================================");

//10
async function deleteFile(filePath) {
    try {
        await unlink(filePath);
        console.log('File deleted successfully');
    } catch (err) {
        console.error('Error deleting file:', err.message);
    }
}
deleteFile("/home/user/project/file.txt")

console.log("===================================================");

//11

function createFolderSync(folderPath) {
    try {
        fs.mkdirSync(folderPath, { recursive: true });
        console.log('Success');
    } catch (err) {
        console.error('Error creating folder:', err.message);
    }
}
createFolderSync('./my-folder');

console.log("===================================================");

//12

function createStartEmitter() {
    const emitter = new EventEmitter();

    emitter.on('start', () => {
        console.log('Welcome event triggered!.');
    });

    return emitter;
}

const appEmitter = createStartEmitter();
appEmitter.emit('start');

console.log("===================================================");

//13

const emitter = new EventEmitter();

emitter.on('login', (username) => {
    console.log(`User logged in : ${username}`);
});

emitter.emit('login', 'Ahmed');

console.log("===================================================");


//14

function readFileSyncExample(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf-8');
        console.log(`the file content => ${data}`);
    } catch (err) {
        console.error('Error reading file:', err.message);
    }
}
readFileSyncExample('./notes.txt');

console.log("===================================================");

//15

async function writeToFile(filePath, content) {
    try {
        await writeFile(filePath, content, 'utf-8');
        console.log('File written successfully');
    } catch (err) {
        console.error('Error writing file:', err.message);
    }
}
writeToFile("./async.txt", "Async save");
console.log("===================================================");

//16

async function directoryExists(dirPath) {
    try {
        await access(dirPath);
        return true;
    } catch {
        return false;
    }
}
const exists = await directoryExists('./notes.txt');
console.log(exists);

console.log("===================================================");

//17
function getSystemInfo() {
    return {
        platform: os.platform(),
        arch: os.arch()
    };
}


const systemInfo = getSystemInfo();
console.log(systemInfo);