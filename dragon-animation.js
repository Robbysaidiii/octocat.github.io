// js/dragon-animation.js
document.addEventListener('DOMContentLoaded', function() {
  // Tunggu 500ms agar halaman utama selesai dimuat
  setTimeout(function() {
    // Buat container untuk naga
    const dragonContainer = document.createElement('div');
    dragonContainer.id = 'dragon-animation';
    dragonContainer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 4; // Lebih tinggi dari salju (3)
      background: transparent;
      overflow: hidden;
    `;
    
    document.body.appendChild(dragonContainer);
    
    // Buat SVG element
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      pointer-events: none;
      background: transparent;
      filter: sepia(20%) brightness(0.9);
    `;
    
    // Defs untuk SVG
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    
    // Cabeza
    const cabeza = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    cabeza.setAttribute('id', 'Cabeza');
    cabeza.setAttribute('transform', 'matrix(1, 0, 0, 1, 0, 0)');
    
    const path1 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path1.setAttribute('style', 'fill:#FFFFFF;fill-opacity:1');
    path1.setAttribute('d', 'M-28.9,-1.1L-28.55 -1.95Q-28.1 -3.1 -27.25 -2.95L-26.7 -2.95Q-27.7 -1.65 -28.9 -1.1M-18.35,-1.8Q-15.1 -10.3 -9.6 -6.05Q-15.1 -6.2 -18.35 -1.8M-18.35,1.1Q-15.1 5.45 -9.6 5.35Q-15.1 9.55 -18.35 1.1M-26.7,2.2L-27.25 2.25Q-28.1 2.4 -28.55 1.2L-28.9 0.35Q-27.7 0.9 -26.7 2.2');
    
    const path2 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path2.setAttribute('style', 'fill:#000000;fill-opacity:1');
    path2.setAttribute('d', 'M-21.05,-8.25Q-13.6 -15.95 -1.3 -12.1Q-7.85 -8.5 -5.85 -4.35Q-2.3 -4.85 10.5 0.15Q0 4.35 -5.85 3.65Q-7.85 7.75 -1.25 12.45Q-13.6 15.2 -21.05 7.5Q-29.55 4.05 -30.2 -0.35Q-29.55 -4.8 -21.05 -8.25M-26.7,-2.95L-27.25 -2.95Q-28.1 -3.1 -28.55 -1.95L-28.9 -1.1Q-27.7 -1.65 -26.7 -2.95M-9.6,-6.05Q-15.1 -10.3 -18.35 -1.8Q-15.1 -6.2 -9.6 -6.05M-9.6,5.35Q-15.1 5.45 -18.35 1.1Q-15.1 9.55 -9.6 5.35M-28.9,0.35L-28.55 1.2Q-28.1 2.4 -27.25 2.25L-26.7 2.2Q-27.7 0.9 -28.9 0.35');
    
    cabeza.appendChild(path1);
    cabeza.appendChild(path2);
    
    // Aletas (disingkat untuk contoh)
    const aletas = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    aletas.setAttribute('id', 'Aletas');
    aletas.setAttribute('transform', 'matrix(1, 0, 0, 1, 0, 0)');
    
    const linearGradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    linearGradient.setAttribute('id', 'LinearGradID_1');
    linearGradient.setAttribute('gradientUnits', 'userSpaceOnUse');
    linearGradient.setAttribute('gradientTransform', 'matrix(0.0935974, 0, 0, 0.188782, -20.55, 0)');
    linearGradient.setAttribute('spreadMethod', 'pad');
    linearGradient.setAttribute('x1', '-819.2');
    linearGradient.setAttribute('y1', '0');
    linearGradient.setAttribute('x2', '819.2');
    linearGradient.setAttribute('y2', '0');
    
    const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop1.setAttribute('offset', '0');
    stop1.setAttribute('style', 'stop-color:#CCCCCC;stop-opacity:1');
    
    const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop2.setAttribute('offset', '1');
    stop2.setAttribute('style', 'stop-color:#000000;stop-opacity:1');
    
    linearGradient.appendChild(stop1);
    linearGradient.appendChild(stop2);
    
    // Path untuk Aletas (disingkat)
    const aletasPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    aletasPath.setAttribute('style', 'fill:url(#LinearGradID_1)');
    aletasPath.setAttribute('d', 'M29.75,-36.85Q-17.75 -61.45 -42.05 -40.95L-45.35 -38.35L-53.7 -41.15L-51.15 -44.85Q-34.85 -68.4 21 -57.8Q-32.2 -72.1 -50.25 -50Q-53.85 -45.65 -56.05 -41.95L-64.7 -43.35L-60.6 -50.3Q-45.9 -75.55 5.1 -79.35Q-2.2 -79.8 -9.45 -79.15Q-16.2 -78.55 -22.85 -77.15Q-29.85 -75.65 -36.5 -73Q-43.05 -70.4 -48.8 -66.85Q-54.55 -63.35 -56.8 -60.3L-60.5 -55.4Q-62.95 -52.1 -67 -43.55L-70.55 -43.55L-76.35 -42.95Q-74.6 -49.1 -71.85 -54.85Q-68.9 -61.25 -64.8 -67.1Q-60.8 -73 -55.45 -77.55Q-49.9 -82.35 -43.65 -85.85L-30.6 -92.7Q-24.05 -95.95 -17 -98.25Q-63.75 -86.35 -73.65 -57.1Q-75.75 -50.75 -77.45 -42.75Q-82.9 -41.75 -88 -39.65Q-87.65 -46.65 -86.3 -53.05Q-79.8 -89.8 -36.65 -117.2Q-80.65 -94.5 -87.55 -59.55Q-88.65 -54.15 -88.95 -39.4L-89.8 -38.85L-92.7 -37.6Q-93.75 -44.35 -94.1 -51.15Q-94.4 -58.2 -93.25 -65.1Q-92.15 -72.5 -90.05 -79.65Q-88.05 -86.55 -85 -93Q-82.1 -99.3 -78.45 -105.15Q-74.6 -111.35 -70.25 -117.25Q-65.95 -123.1 -61.1 -128.55Q-70.3 -119.35 -77.9 -108.7Q-86 -97.3 -90.8 -84.05Q-95.8 -70.5 -96 -56.15Q-96.1 -46 -94.05 -36.05L-93.25 -31.55Q-93.5 -35.65 -92.35 -36Q-79.85 -42 -66.6 -40.45Q-52.45 -38.85 -39.2 -33.25Q-28.3 -29.9 -21.25 -24.15Q-17.8 -23.3 -8.6 -15.6Q-12.1 -20.75 -16.75 -24.5Q-24.55 -30.7 -34.25 -34.05L-42.55 -37Q-38.9 -41.25 -31.5 -43.25Q-24.05 -45.3 -16.2 -46.3Q-8.35 -47.35 -1 -46Q5.95 -44.75 12.75 -42.85Q19.85 -40.9 29.75 -36.85');
    
    // Tambahkan ke defs
    defs.appendChild(cabeza);
    defs.appendChild(aletas);
    defs.appendChild(linearGradient);
    
    svg.appendChild(defs);
    
    // Buat screen group
    const screen = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    screen.setAttribute('id', 'screen');
    
    svg.appendChild(screen);
    dragonContainer.appendChild(svg);
    
    // ANIMASI DRAGON (Versi Sederhana)
    const xmlns = "http://www.w3.org/2000/svg";
    const xlinkns = "http://www.w3.org/1999/xlink";
    
    let width = window.innerWidth;
    let height = window.innerHeight;
    
    const pointer = { x: width / 2, y: height / 2 };
    
    // Track mouse movement
    document.addEventListener('mousemove', function(e) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    });
    
    // Track touch movement
    document.addEventListener('touchmove', function(e) {
      e.preventDefault();
      if (e.touches.length > 0) {
        pointer.x = e.touches[0].clientX;
        pointer.y = e.touches[0].clientY;
      }
    }, { passive: false });
    
    // Simplified dragon animation
    const N = 20; // Reduced segments for better performance
    const segments = [];
    
    for (let i = 0; i < N; i++) {
      segments.push({
        x: pointer.x,
        y: pointer.y,
        use: null
      });
      
      if (i > 0) {
        const use = document.createElementNS(xmlns, 'use');
        segments[i].use = use;
        
        if (i === 1) {
          use.setAttributeNS(xlinkns, 'xlink:href', '#Cabeza');
        } else if (i === 8 || i === 14) {
          use.setAttributeNS(xlinkns, 'xlink:href', '#Aletas');
        } else {
          use.setAttributeNS(xlinkns, 'xlink:href', '#Espina');
        }
        
        screen.appendChild(use);
      }
    }
    
    function animateDragon() {
      requestAnimationFrame(animateDragon);
      
      // Lead segment follows pointer
      segments[0].x += (pointer.x - segments[0].x) * 0.1;
      segments[0].y += (pointer.y - segments[0].y) * 0.1;
      
      // Other segments follow the previous one
      for (let i = 1; i < N; i++) {
        const seg = segments[i];
        const prev = segments[i - 1];
        
        seg.x += (prev.x - seg.x) * 0.2;
        seg.y += (prev.y - seg.y) * 0.2;
        
        if (seg.use) {
          const angle = Math.atan2(seg.y - prev.y, seg.x - prev.x) * (180 / Math.PI);
          const scale = 0.8 + (i * 0.02);
          
          seg.use.setAttribute('transform', 
            `translate(${seg.x},${seg.y}) rotate(${angle}) scale(${scale})`
          );
        }
      }
    }
    
    // Handle window resize
    window.addEventListener('resize', function() {
      width = window.innerWidth;
      height = window.innerHeight;
    });
    
    // Start animation
    animateDragon();
    
  }, 500);
});