export const IMAGEN_TOUR_POR_DEFECTO = 'https://geoparque.imbabura.gob.ec/images/images-geositios/Yahuarcocha/10%20Cesar%20Cotacachi_Paisaje_Laguna%20_Yahuarcocha_1.jpg';

export function imagenDelTour(tour) {
  return tour?.imagen_url || tour?.imagenUrl || tour?.image_url || tour?.imagen || IMAGEN_TOUR_POR_DEFECTO;
}

