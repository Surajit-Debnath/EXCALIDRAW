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
