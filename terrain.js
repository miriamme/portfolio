const canvas = document.querySelector('canvas'),
    ctx = canvas.getContext('2d');
function draw() {
    const W = 1800,
        H = 880;
    canvas.width = W * 2;
    canvas.height = H * 2;
    ctx.scale(2, 2);
    let seed = 78;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const { sin, cos, exp, pow } = Math;
    function point(x, y, r, alpha, color = '142,195,255') {
        ctx.fillStyle = 'rgba(' + color + ',' + Math.min(1, alpha) + ')';
        ctx.fillRect(x - r / 2, y - r / 2, r, r);
    }
    for (let i = 0; i < 2150; i++) point(rand() * W, rand() * H, rand() ** 4 * 1.9 + 0.4, rand() * 0.65);
    const bell = (a) => exp(-a * a);
    for (let layer = 0; layer < 3; layer++) {
        const n = [100, 178, 105][layer];
        for (let j = 0; j < n; j++) {
            let t = j / n,
                k = 1 - t,
                old = [];
            for (let i = -50; i < 685; i++) {
                let x = i * 3.15 + (t - 0.5) * (i - 376) * 0.95,
                    u = x / W;
                let y =
                    layer == 0
                        ? 465 +
                          180 * t -
                          168 * bell((u - 0.63 + t * 0.08) / 0.116) -
                          175 * bell((u - 0.99) / 0.128) +
                          18 * sin(u * 39 + 5 * t)
                        : layer == 1
                          ? 554 +
                            222 * t -
                            377 * bell((u - 0.796 - t * 0.13) / (0.103 + t * 0.095)) * pow(k, 1.35) -
                            116 * bell((u - 0.58 + t * 0.06) / 0.125) * k +
                            28 * sin(22 * u + 5 * t) +
                            21 * cos(34 * u - 6 * t) +
                            10 * sin(52 * u + 9 * t)
                          : 716 +
                            200 * t -
                            149 * bell((u - 0.652 - t * 0.19) / 0.14) * k -
                            201 * bell((u - 1.03 + t * 0.04) / 0.16) * k +
                            33 * sin(19 * u + t * 7);
                y += (14 * sin(u * 66 + 6 * t + sin(21 * u)) + 7 * sin(u * 118 - 6 * t) + 3 * sin(u * 241 + 8 * t)) * k;
                old.push([x, y]);
            }
            ctx.beginPath();
            for (let [x, y] of old) ctx.lineTo(x, y);
            ctx.lineTo(2300, 1100);
            ctx.lineTo(-500, 1100);
            ctx.fillStyle = 'rgba(4,9,18,' + (j === 0 ? 0.87 : 0.048) + ')';
            ctx.fill();
            const bright = (layer === 0 ? 0.42 : 1) * (0.33 + 0.65 * k + 0.38 * exp(-j / 10));
            ctx.strokeStyle = 'rgba(65,145,255,' + bright * 0.22 + ')';
            ctx.lineWidth = 0.78;
            ctx.stroke();
            for (let i = 1; i < old.length; i++) {
                let [x, y] = old[i],
                    d = y - old[i - 1][1];
                let a =
                    bright *
                    (0.39 +
                        0.3 * cos(x * 0.023 + t * 6) +
                        0.36 * sin(x * 0.008 - t * 11) +
                        0.28 * rand() +
                        0.34 * Math.abs(d) +
                        0.8 * exp(-j / 14));
                point(x, y, 1.22 + rand() * 0.91, a, a > 0.95 ? '192,225,255' : '78,151,255');
                if (rand() < 0.22)
                    point(x + rand() * 4, y - rand() ** 3 * 68, rand() * 1.65 + 0.3, rand() * bright * 0.87);
            }
        }
    }
}
draw();
