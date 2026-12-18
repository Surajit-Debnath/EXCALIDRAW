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
### set up db package
first initialize and configure package.json and tsconfig.json as previously 
then run 
npx or pnpm exec or pnpm dlx
```sh
pnpm exec prisma@latest orm init --yes --target postgres --authoring psl --write-env
```
then get the connection string fron neondb and paste in the env file
then run 
```sh 
pnpm exec prisma contract emit
```
then run the following steps 
```sh
pnpm exec prisma migration plan --name init
```
```sh
pnpm exec prisma db migrate
```
```sh
pnpm exec prisma db verify
```
 
update package.json
make type module
```sh
"exports": {
    ".":"./src/prisma/db.ts"
  }
  ```
if you see red squigly in db.ts file 
update your tsconfig file with
```sh
 "compilerOptions": {
    "declaration": false,
    "declarationMap": false,
    "emitDeclarationOnly": false,
    "composite": false
  }
  ```
  from root do 
  ```sh
  pnpm install
  ```