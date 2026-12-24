export default (color, kg) => function build({ THREE, make }) {
  const g = new THREE.Group();
  const paint = make.paint(color, { roughness: 0.55, clearcoat: 0.45 });
  const steel = make.metal("#c4c7c9", { roughness: 0.34 });
  // competition bell: 21 cm ball, 28 cm tall
  const body = make.turned([[0,0.25],[5.2,0.25],[5.6,0],[6.6,0],...make.curve([[7,0.25],[9.3,3.2],[10.5,8],[10.2,12.5],[8.4,16.4],[5.2,19],[2.5,20],[0,20.2]])], paint);
  const horn = (s) => make.tube([[s*5.6,16.5,0],[s*7,20.5,0],[s*6.9,23.4,0]], 1.95, paint);
  const handle = make.tube([[-6.9,23,0],[-6.6,25.8,0],[-4.6,27.4,0],[0,27.8,0],[4.6,27.4,0],[6.6,25.8,0],[6.9,23,0]], 1.75, steel);
  const collar = (s) => { const m = make.turned([[1.8,0],[2.1,0.1],[2.1,0.9],[1.8,1]], make.paint(color)); m.position.set(s*6.9,22.6,0); return m; };
  const plate = make.label(8.6, 6, (c,w,h) => { c.fillStyle = "rgba(255,255,255,.96)"; c.textAlign = "center"; c.textBaseline="middle";
    c.font = `800 ${h*.62}px Arial`; c.fillText(kg, w/2, h*.4); c.font = `700 ${h*.22}px Arial`; c.fillText("KG", w/2, h*.84); });
  plate.position.set(0,9,10.62);
  g.add(body, horn(-1), horn(1), handle, collar(-1), collar(1), plate);
  return g;
};
