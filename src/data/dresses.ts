export interface Dress {
  id: string;
  name: string;
  imageUrl: string;
  category: 'male' | 'female';
  description: string;
}

export const dresses: Dress[] = [
  // Male Attire
  {
    id: 'male-1',
    name: 'Green Dress',
    imageUrl: 'https://res.cloudinary.com/dnompvmdr/image/upload/v1759223622/t_mldzra.jpg',
    category: 'male',
    description: 'Elegant maroon sherwani with intricate golden embroidery'
  },
  {
    id: 'male-2',
    name: 'Red Dress',
    imageUrl: 'https://res.cloudinary.com/dnompvmdr/image/upload/v1759227986/man_red_gkuzfb.png',
    category: 'male',
    description: 'Traditional golden silk kurta with dhoti pants'
  },
  {
    id: 'male-3',
    name: 'Cream Set',
    imageUrl: 'https://res.cloudinary.com/dnompvmdr/image/upload/v1759227949/man_2_hitinr.png',
    category: 'male',
    description: 'Contemporary cream Nehru jacket with matching kurta'
  },
  {
    id: 'male-4',
    name: 'Glitter',
    imageUrl: 'https://res.cloudinary.com/dnompvmdr/image/upload/v1759227949/man_3_a1iosn.png',
    category: 'male',
    description: 'Regal deep red bandhgala with gold buttons'
  },
  {
    id: 'male-5',
    name: 'Blue Suit',
    imageUrl: 'https://res.cloudinary.com/dnompvmdr/image/upload/v1759737789/test_clothe_g79xvj.jpg',
    category: 'male',
    description: 'Classic navy blue'
  },
  
  // Female Attire
  {
    id: 'female-1',
    name: 'Blue Lehenga',
    imageUrl: 'https://res.cloudinary.com/dnompvmdr/image/upload/v1759227052/woman_vrv8ml.webp',
    category: 'female',
    description: 'Stunning red lehenga with golden zari work'
  },
  {
    id: 'female-2',
    name: 'Skin Lehenga',
    imageUrl: 'https://res.cloudinary.com/dnompvmdr/image/upload/v1759313461/cd881c83-4df9-4dde-9da3-7d4cbee78d9f_hge4hq.jpg',
    category: 'female',
    description: 'Elegant orange silk saree with traditional border'
  },
  {
    id: 'female-3',
    name: 'Cream Saree',
    imageUrl: 'https://res.cloudinary.com/dnompvmdr/image/upload/v1759228687/skin_woman_ed8whp.png',
    category: 'female',
    description: 'Royal maroon anarkali with heavy embellishment'
  },
  {
    id: 'female-4',
    name: 'Yellow saree',
    imageUrl: 'https://res.cloudinary.com/dnompvmdr/image/upload/v1759228684/yellow_woman_uknecq.png',
    category: 'female',
    description: 'Festive golden sharara with dupatta'
  },
  {
    id: 'female-5',
    name: 'Rajasthan',
    imageUrl: 'https://res.cloudinary.com/dnompvmdr/image/upload/v1759312782/f7792c73-fafa-4b14-8726-7c00b1ec025c_wwby8k.jpg',
    category: 'female',
    description: 'Festive golden sharara with dupatta'
  }
];