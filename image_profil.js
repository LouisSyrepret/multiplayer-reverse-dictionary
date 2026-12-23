// Choix standards de couleur.
let palette = ['#e61919', '#f95e1e', '#ffe254', '#c5d147', '#558025', '#83c2e3', '#2c49a1', '#a861a8', '#86462d', '#ababbb', '#f2f2f2', '#ff3385'];


// Images de profil.
const NUM_IMG_PROFIL = 3;

function image_de_profil(num, taille, couleur_visage, couleur_fond) {
    if(num == 0) {
        return '<svg xmlns="http://www.w3.org/2000/svg" width="'+String(taille)+'" height="'+String(taille)+'" viewBox="0 0 240 240" fill="none"><circle cx="120" cy="120" r="120" fill="'+couleur_fond+'"></circle><rect width="180" height="100" x="30" y="70" rx="10" ry="10" fill="'+couleur_visage+'"></rect><circle fill="black" r="10" cy="100" cx="70"></circle><circle fill="black" r="10" cy="100" cx="170"></circle><path d="M 80 130 C 100 150 140 150 160 130" stroke="black" fill="none" stroke-width="8" stroke-linecap="round" /></svg>';
    }
    if(num == 1) {
        return '<svg xmlns="http://www.w3.org/2000/svg" width="'+String(taille)+'" height="'+String(taille)+'" viewBox="0 0 240 240" fill="none"><circle cx="120" cy="120" r="120" fill="'+couleur_fond+'"></circle><rect width="120" height="180" x="60" y="30" rx="50" ry="50" fill="'+couleur_visage+'"></rect><circle fill="black" r="10" cy="100" cx="95"></circle><circle fill="black" r="10" cy="100" cx="145"></circle><path d="M 80 130 C 100 150 140 150 160 130" stroke="black" fill="none" stroke-width="8" stroke-linecap="round"></path></svg>';
    }
    if(num == 2) {
        return '<svg xmlns="http://www.w3.org/2000/svg" width="'+String(taille)+'" height="'+String(taille)+'" viewBox="0 0 240 240" fill="none"><circle cx="120" cy="120" r="120" fill="'+couleur_fond+'"></circle><path d="M 120,60 C 180,0 240,60 180,120 C 240,180 180,240 120,180 C 60,240 0,180 60,120 C 0,60 60,0 120,60" fill="'+couleur_visage+'"></path><circle fill="black" r="10" cy="100" cx="95"></circle><circle fill="black" r="10" cy="100" cx="145"></circle><path d="M 80 130 C 100 150 140 150 160 130" stroke="black" fill="none" stroke-width="8" stroke-linecap="round"></path></svg>';
    }
}