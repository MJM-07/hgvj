const a = process.argv.slice(2);
let r = "";
if (a.length) {
  a.sort((x, y) => x.length - y.length);
  const s = a[0];
  for (let n = s.length; n > 0 && !r; n--)
    for (let i = 0; i <= s.length - n; i++) {
      const t = s.slice(i, i + n);
      if (a.every(x => x.includes(t))) {
        r = t;
        break;
      }
    }
}
console.log(r);
