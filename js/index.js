import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { EventEmitter } from "events";
import os from "os";
import { createReadStream } from "fs";

const emitter = new EventEmitter();
//Q 1 Write a function that logs the current file path and directory.
const currFile = fileURLToPath(import.meta.url);
const dirName = path.dirname(currFile);
console.log(currFile);
console.log(dirName);
//Q 2 Write a function that takes a file path and returns its file name.
let testPath = "/user/files/report.pdf";
function getNameFile(file) {
  return path.basename(file);
}
console.log(getNameFile(testPath));
//Q 3 Write a function that builds a path from an object
const objPath = { dir: "/folder", name: "app", ext: ".js" };
const buildPath = (pathTest) => path.normalize(path.format(pathTest));
console.log(buildPath(objPath));
//Q4 Write a function that returns the file extension from a given file path.
testPath = "/docs/readme.md";
const getExt = (args) => path.extname(args);
console.log(getExt(testPath));
//Q5 Write a function that parses a given path and returns its name and ext.
testPath = "/home/app/main.js";
const getNameExt = (args) => {
  return { Name: path.parse(args).name, Ext: path.parse(args).ext };
};
console.log(getNameExt(testPath));
//Q6 Write a function that checks whether a given path is absolute.
testPath = "/home/user/file.txt";
const isAbs = (args) => path.isAbsolute(args);
console.log(isAbs(testPath));
//Q7 Write a function that joins multiple segments
const joinPath = (...args) => path.join(...args);
console.log(joinPath("src", "components", "App.js"));
//Q8 Write a function that resolves a relative path to an absolute one.
testPath = "./index.js";
const resPath = (args) => path.resolve(args);
console.log(resPath(testPath));
//Q9 Write a function that joins two paths.

const firstPath = "/folder1";
const secPath = "folder2/file.txt";

console.log(joinPath(firstPath, secPath));
// Q 10 Write a function that deletes a file asynchronously.
testPath = "./path/to/file.txt";
try {
  fs.mkdirSync("./path/to", { recursive: true });
  fs.writeFileSync("./path/to/file.txt", "ahmad");
  const deletesFile = (args) => {
    fs.unlinkSync(args);
  };
  deletesFile(testPath);
} catch (err) {
  console.log(err);
}

// هين اول مره هيعمل مشكله لانو بيكون مش عامل المجلد لسا بس المرة التاني هيكون عاملو وهيحذف  بس لو بروميس بخليه يستنى يعمل بعدين يحذف

//Q11 Write a function that creates a folder synchronously.
testPath = "./newFolder";
const createFolder = (args) => {
  fs.mkdirSync(args, { recursive: true });
};
createFolder(testPath);

// Q12 Create an event emitter that listens for a "start" event and logs a welcome message.
emitter.on("start", () => {
  console.log("Welcome event triggered!");
});
emitter.emit("start");

//Q13 Emit a cus(tom "login" event with a username parameter.
let userName = "Ahmed";
emitter.on("login", (arg) => {
  console.log(`User logged in:${arg}`);
});
emitter.emit("login", userName);

//Q14 Read a file synchronously and log its contents.
try {
  fs.writeFileSync("./notes.txt", `“This is a note.=>'engAhmadZakkout'”`);
  console.log(fs.readFileSync("./notes.txt", "utf-8"));
} catch (err) {
  console.log(err);
}
//Q 15. Write asynchronously to a file.
fs.writeFile("./async.txt", "Async save", (err) => {
  if (err) console.log(err);
  else console.log("scuess");
});
// Q16 Check if a file exists asynchronously and log the result.
fs.access("./notes.txt", (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("file is exist ");
  }
});
// Q17 Write a function that returns the OS platform and CPU architecture.
const getOSInfo = () => {
  return {
    platform: os.platform(),
    architecture: os.arch(),
  };
};
console.log(getOSInfo());
const readStream = createReadStream("./notes.txt", "utf-8");
