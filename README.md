# Repro for issue 11676

## Versions

## Steps to reproduce

1. Run `firebase emulators:start --project demo-project`
2. On a new terminal, run `node repro.mjs`
   - No indication that the emulator shut down, though 500 is the response code

```$ node repro.mjs
500
...
500
500
500
500
200 iterations, emulator survived
```

3. On the terminal running the emulators
   - The emulator keeps running, but a warning message is displayed containing the error

```
⚠  GET /v0/b/demo-project.appspot.com/o/race.json failed: TypeError: Cannot read properties of undefined (reading 'byteLength')
    at sendFileBytes (/usr/local/lib/node_modules/firebase-tools/lib/emulator/storage/apis/shared.js:35:42)
    at /usr/local/lib/node_modules/firebase-tools/lib/emulator/storage/apis/firebase.js:119:47
    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
```

## Notes

### On firebase-tools v14.16.0

1. Run `firebase --version`

```
$ firebase --version
14.16.0
```

2. Run `firebase emulators:start --project demo-project`
3. On a new terminal, run `node repro.mjs`
   - It outptus an error

```
$ node repro.mjs
iteration 1: GET ERR UND_ERR_SOCKET, DELETE 204 (emulator is gone)
```

4. On the terminal running the emulators
   - It crashes

```
$ firebase emulators:start --project demo-project
i  emulators: Starting emulators: storage
i  emulators: Detected demo project ID "demo-project", emulated services will use a demo configuration and attempts to access non-emulated services for this project will fail.
⚠  emulators: It seems that you are running multiple instances of the emulator suite for project demo-project. This may result in unexpected behavior.
⚠  Unexpected rules runtime error: WARNING: A terminally deprecated method in sun.misc.Unsafe has been called
WARNING: sun.misc.Unsafe::arrayBaseOffset has been called by com.google.protobuf.UnsafeUtil$MemoryAccessor (file:/Users/USER/.cache/firebase/emulators/cloud-storage-rules-runtime-v1.1.3.jar)
WARNING: Please consider reporting this to the maintainers of class com.google.protobuf.UnsafeUtil$MemoryAccessor
WARNING: sun.misc.Unsafe::arrayBaseOffset will be removed in a future release


┌─────────────────────────────────────────────────────────────┐
│ ✔  All emulators ready! It is now safe to connect your app. │
│ i  View Emulator UI at http://127.0.0.1:4000/               │
└─────────────────────────────────────────────────────────────┘

┌──────────┬────────────────┬───────────────────────────────┐
│ Emulator │ Host:Port      │ View in Emulator UI           │
├──────────┼────────────────┼───────────────────────────────┤
│ Storage  │ 127.0.0.1:9199 │ http://127.0.0.1:4000/storage │
└──────────┴────────────────┴───────────────────────────────┘
  Emulator Hub host: 127.0.0.1 port: 4400
  Other reserved ports: 4500

Issues? Report them at https://github.com/firebase/firebase-tools/issues and attach the *-debug.log files.


Error: An unexpected error has occurred.
```

### Testing the PR

PR - https://github.com/firebase/firebase-tools/issues/11676

1. Run `firebase --version`

```
$ firebase --version
15.38.1
```

2. Run `firebase emulators:start --project demo-project`
3. On a new terminal, run `node repro.mjs`
   - It outptus a 404 response codes

```
$ node repro.mjs
404
...
404
404
200 iterations, emulator survived
```

4. On the terminal running the emulators
   - No errors or warnings
