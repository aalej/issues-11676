const base = `http://127.0.0.1:9199/v0/b/demo-project.appspot.com/o`;
const name = "race.json";
const url = `${base}/${encodeURIComponent(name)}`;
const status = (p) => p.then((r) => r.status, (e) => `ERR ${e.cause?.code ?? e.message}`);
for (let i = 1; i <= 200; i++) {
  await fetch(`${base}?name=${encodeURIComponent(name)}`, {
    method: "POST",
    headers: { "Content-Type": "application/octet-stream" },
    body: JSON.stringify({ i }),
  });
  // DELETE first: it waits on its rules check. The GET reads the metadata
  // meanwhile, then waits on its own rules check while the DELETE lands.
  const del = status(fetch(url, { method: "DELETE" }));
  const get = status(fetch(`${url}?alt=media`));
  const [d, g] = await Promise.all([del, get]);
  console.log(String(g))
  if (String(g).startsWith("ERR")) {
    console.log(`iteration ${i}: GET ${g}, DELETE ${d} (emulator is gone)`);
    process.exit(1);
  }
}
console.log("200 iterations, emulator survived");