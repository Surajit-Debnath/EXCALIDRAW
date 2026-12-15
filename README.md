### Turbo Build optimization for node.js application
cretae turbo.json file in the node js folder and add
```sh
{
    "extends":["//"],
    "tasks":{
        "build":{
          "outputs":["dist/**"]
        }
    }
}
```
this is applicable for react application as well
### Issue in ui tsconfig.json
add root dir
```sh
"rootDir": "src",
```
### Face issue if delete Docs folder from app
```sh
pnpm run dev
```
wait do it more than one time 
or if not 
run:
```sh
opencode
```

### setup package.json in your backend folder
run
```sh
npm init -y
```
add if using pnpm
```sh
"dependencies": {
    "@repo/typescript-config":"workspace:*"
  },
```
if npm 
```sh
"dependencies": {
    "@repo/typescript-config":"*"
  },
```
add scripts
```sh
    "build": "tsc -b",
    "start":"node ./dist/index.js",
    "dev":"npm run build && npm run start"
```
### setup tsconfig.json
create tsconfig.json file in the backend folder
put
```sh
{
    "extends": "@repo/typescript-config/base.json",
     "compilerOptions":{
        "rootDir": "./src",
        "outDir":"./dist"
      }
}
```
init

at last from root directory do
```sh
pnpm install
```
### initialize hhtp and ws backend
go to thier root folders and run the respective command
```sh
pnpm add express @types/express
```
```sh
pnpm add ws @types/ws
```

