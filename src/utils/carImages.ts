// Car photos saved in src/assets/cars (from Unsplash, free to use).
// The images in the API are random pictures (not cars),
// so we choose a car photo from this list using the car id.
import car1 from '../assets/cars/car-1.jpg'
import car2 from '../assets/cars/car-2.jpg'
import car3 from '../assets/cars/car-3.jpg'
import car4 from '../assets/cars/car-4.jpg'
import car5 from '../assets/cars/car-5.jpg'
import car6 from '../assets/cars/car-6.jpg'
import car7 from '../assets/cars/car-7.jpg'
import car8 from '../assets/cars/car-8.jpg'
import car9 from '../assets/cars/car-9.jpg'
import car10 from '../assets/cars/car-10.jpg'
import car11 from '../assets/cars/car-11.jpg'
import car12 from '../assets/cars/car-12.jpg'
import interior from '../assets/cars/interior.jpg'
import road from '../assets/cars/road.jpg'

const carPhotos = [car1, car2, car3, car4, car5, car6, car7, car8, car9, car10, car11, car12]

// The same id always gives the same photo
export const getCarImage = (id: string) => {
  const index = Number(id) % carPhotos.length
  return carPhotos[index] ?? carPhotos[0]
}

export const interiorImage = interior
export const roadImage = road
