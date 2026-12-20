import {readFileSync,existsSync} from 'node:fs';
import {createRequire} from 'node:module';
import {resolve,dirname} from 'node:path';
import ts from 'typescript';
const native=createRequire(import.meta.url),cache=new Map();
export function load(path){path=resolve(path);if(cache.has(path))return cache.get(path);const output=ts.transpileModule(readFileSync(path,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;const target={exports:{}};cache.set(path,target.exports);new Function('require','exports','module',output)(name=>name.startsWith('@/')?load(resolve('src',name.slice(2)+(existsSync(resolve('src',name.slice(2)+'.ts'))?'.ts':'.tsx'))):name.startsWith('.')?load(resolve(dirname(path),name+(existsSync(resolve(dirname(path),name+'.ts'))?'.ts':'.tsx'))):native(name),target.exports,target);return target.exports;}
