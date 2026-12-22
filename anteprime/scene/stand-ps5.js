// Stand Controller PS5: lo stand in uso; cuffie, occhiali, penne, telecomandi e FreeBuds escono e tornano al loro posto
window.SCENA = {
  yaw: 2.45, pitch: 0.3, swing: 0.45, zoom: 1.1,
  pose(t, P) {
    // [oggetto, spostamento]: ogni oggetto esce nella direzione da cui si mette sullo stand
    const gruppi = [['Cuffie', [35, 0, 45]], ['Occhiali', [0, 0, 50]], ['Penne', [0, 0, 45]],
                    ['Telecomandi', [0, 16, 45]], ['Custodia FreeBuds 3', [0, -14, 40]]];
    const acc = P.parts().filter(p => p.acc);
    gruppi.forEach(([nome, v], i) => {
      const k = P.seq(t, i, gruppi.length);
      for (const p of acc) if (p.piece === nome) P.move(p.id, v.map(x => x * k));
    });
  },
};
