import { Injectable } from "@angular/core";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  inStock: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private products: Product[] = [
  {
    "id": 1,
    "name": "Astérix le Gaulois",
    "description": "Cette figurine d'Astérix représente le célèbre héros gaulois dans sa tenue traditionnelle avec son casque ailé, son bouclier et son inséparable gourde de potion magique. Fabriquée en résine de haute qualité, chaque détail est soigneusement peint à la main pour capturer l'esprit du personnage.",
    "price": 29.99,
    "imageUrl": "images/figurine-asterix.webp",
    "inStock": true
  },
  {
    "id": 2,
    "name": "Obélix et Idéfix",
    "description": "Cette figurine d'Obélix, accompagnée de son fidèle chien Idéfix, est un incontournable pour tout fan. Obélix est représenté portant une montagne de casque romain, fidèle à sa réputation. La figurine est faite de polystone pour un rendu réaliste et durable.",
    "price": 39.99,
    "imageUrl": "images/obelix-et-idefix.png",
    "inStock": true
  },
  {
    "id": 3,
    "name": "Panoramix le Duide",
    "description": "Panoramix, le druide sage du village, est représenté avec sa serpe d'or. Cette figurine en PVC de haute qualité est parfaite pour les collectionneurs et les fans de la série.",
    "price": 24.99,
    "imageUrl": "images/panoramix-figurine.jpg",
    "inStock": false
  },
  {
    "id": 4,
    "name": "Assurancetourix le Barde",
    "description": "Le barde Assurancetourix est représenté avec sa lyre, prêt à chanter (ou du moins essayer). Fabriquée en résine, cette figurine capture l'humour et le charme du personnage.",
    "price": 19.99,
    "imageUrl": "images/assurancetoutix-figurine.jpg",
    "inStock": true
  },
  {
    "id": 5,
    "name": "César",
    "description": "La figurine de Jules César, l'ennemi juré des Gaulois, est représentée en tenue impériale romaine. Chaque détail, du laurier impérial à la toge, est fidèlement reproduit pour les collectionneurs exigeants.",
    "price": 34.99,
    "imageUrl": "images/césar-figurine.jpg",
    "inStock": true
  },
  {
    "id": 6,
    "name": "Falbala",
    "description": "Falbala, la belle Gauloise, est représentée dans sa robe élégante, capturant son charme et sa beauté. Fabriquée en résine, cette figurine est un must pour les fans de la série.",
    "price": 27.99,
    "imageUrl": "images/falbala-figurine.webp",
    "inStock": false
  }
];

  getAllProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }
}