import React from 'react'
import Header from './includs/Header'


const data = [
  {
    "id": "APL-001",
    "name": "Honeycrisp Apples",
    "brand": "Fresh Orchard",
    "category": "Produce",
    "description": "Crisp, sweet Honeycrisp apples. Sold individually.",
    "price": { "value": 1.49, "currency": "USD" },
    "unit": { "size": "1", "unit_type": "each" },
    "nutrition": {
      "calories": 95,
      "fat_g": 0.3,
      "carbs_g": 25,
      "protein_g": 0.5,
      "ingredients": ["Apple"]
    },
    "inventory": { "in_stock": true, "quantity_available": 320 },
    "sku": "FRU-APL-HC-001",
    "barcode": "123456789012",
    "images": [],
    "tags": ["fruit", "fresh", "produce"]
  },
  {
    "id": "BNN-002",
    "name": "Bananas",
    "brand": "TropiFresh",
    "category": "Produce",
    "description": "Ripe yellow bananas sold by the bunch.",
    "price": { "value": 1.29, "currency": "USD" },
    "unit": { "size": "1", "unit_type": "bunch" },
    "nutrition": {
      "calories": 105,
      "fat_g": 0.4,
      "carbs_g": 27,
      "protein_g": 1.3,
      "ingredients": ["Bananas"]
    },
    "inventory": { "in_stock": true, "quantity_available": 210 },
    "sku": "FRU-BNN-TR-002",
    "barcode": "234567890123",
    "images": [],
    "tags": ["fruit", "fresh", "yellow"]
  },
  {
    "id": "MIL-003",
    "name": "Whole Milk",
    "brand": "DairyPure",
    "category": "Dairy",
    "description": "1-gallon jug of whole milk.",
    "price": { "value": 3.79, "currency": "USD" },
    "unit": { "size": "1", "unit_type": "gallon" },
    "nutrition": {
      "calories": 150,
      "fat_g": 8,
      "carbs_g": 12,
      "protein_g": 8,
      "ingredients": ["Milk", "Vitamin D3"]
    },
    "inventory": { "in_stock": true, "quantity_available": 95 },
    "sku": "DRY-MIL-WH-003",
    "barcode": "345678901234",
    "images": [],
    "tags": ["milk", "dairy"]
  },
  {
    "id": "EGG-004",
    "name": "Large Brown Eggs",
    "brand": "FarmFresh",
    "category": "Dairy",
    "description": "Carton of one dozen cage-free large brown eggs.",
    "price": { "value": 4.49, "currency": "USD" },
    "unit": { "size": "12", "unit_type": "count" },
    "nutrition": {
      "calories": 70,
      "fat_g": 5,
      "carbs_g": 1,
      "protein_g": 6,
      "ingredients": ["Eggs"]
    },
    "inventory": { "in_stock": true, "quantity_available": 180 },
    "sku": "DRY-EGG-BR-004",
    "barcode": "456789012345",
    "images": [],
    "tags": ["eggs", "breakfast"]
  },
  {
    "id": "BRC-005",
    "name": "Brown Rice",
    "brand": "Golden Harvest",
    "category": "Pantry",
    "description": "2-lb bag of long-grain brown rice.",
    "price": { "value": 2.99, "currency": "USD" },
    "unit": { "size": "2", "unit_type": "lb" },
    "nutrition": {
      "calories": 216,
      "fat_g": 1.8,
      "carbs_g": 45,
      "protein_g": 5,
      "ingredients": ["Whole grain brown rice"]
    },
    "inventory": { "in_stock": true, "quantity_available": 150 },
    "sku": "PNT-BRC-LG-005",
    "barcode": "567890123456",
    "images": [],
    "tags": ["grains", "rice"]
  },
  {
    "id": "PST-006",
    "name": "Spaghetti Pasta",
    "brand": "Bella Italia",
    "category": "Pantry",
    "description": "1-lb box of classNameic spaghetti pasta.",
    "price": { "value": 1.59, "currency": "USD" },
    "unit": { "size": "1", "unit_type": "lb" },
    "nutrition": {
      "calories": 200,
      "fat_g": 1,
      "carbs_g": 42,
      "protein_g": 7,
      "ingredients": ["Durum wheat semolina"]
    },
    "inventory": { "in_stock": true, "quantity_available": 260 },
    "sku": "PNT-PST-SP-006",
    "barcode": "678901234567",
    "images": [],
    "tags": ["pasta", "pantry"]
  },
  {
    "id": "CHS-007",
    "name": "Cheddar Cheese Block",
    "brand": "CheddarCraft",
    "category": "Dairy",
    "description": "16 oz sharp cheddar cheese block.",
    "price": { "value": 5.99, "currency": "USD" },
    "unit": { "size": "16", "unit_type": "oz" },
    "nutrition": {
      "calories": 113,
      "fat_g": 9,
      "carbs_g": 1,
      "protein_g": 7,
      "ingredients": ["Milk", "Salt", "Enzymes", "Color"]
    },
    "inventory": { "in_stock": true, "quantity_available": 80 },
    "sku": "DRY-CHS-SC-007",
    "barcode": "789012345678",
    "images": [],
    "tags": ["cheese", "dairy"]
  },
  {
    "id": "CKN-008",
    "name": "Chicken Breast",
    "brand": "MeatPrime",
    "category": "Meat",
    "description": "Boneless, skinless chicken breast — 1 lb.",
    "price": { "value": 4.99, "currency": "USD" },
    "unit": { "size": "1", "unit_type": "lb" },
    "nutrition": {
      "calories": 165,
      "fat_g": 3.6,
      "carbs_g": 0,
      "protein_g": 31,
      "ingredients": ["Chicken breast"]
    },
    "inventory": { "in_stock": true, "quantity_available": 110 },
    "sku": "MET-CKN-BS-008",
    "barcode": "890123456789",
    "images": [],
    "tags": ["meat", "protein"]
  },
  {
    "id": "BRD-009",
    "name": "Whole Wheat Bread",
    "brand": "HealthyLoaf",
    "category": "Bakery",
    "description": "Soft whole wheat sandwich bread loaf.",
    "price": { "value": 2.79, "currency": "USD" },
    "unit": { "size": "1", "unit_type": "loaf" },
    "nutrition": {
      "calories": 110,
      "fat_g": 1.5,
      "carbs_g": 20,
      "protein_g": 6,
      "ingredients": ["Whole wheat flour", "Water", "Yeast", "Salt", "Sugar"]
    },
    "inventory": { "in_stock": true, "quantity_available": 140 },
    "sku": "BKR-BRD-WW-009",
    "barcode": "901234567890",
    "images": [],
    "tags": ["bread", "bakery", "whole wheat"]
  },
  {
    "id": "ORG-010",
    "name": "Orange Juice",
    "brand": "SunSqueeze",
    "category": "Beverages",
    "description": "100% pure orange juice — 52 fl oz bottle.",
    "price": { "value": 3.99, "currency": "USD" },
    "unit": { "size": "52", "unit_type": "fl oz" },
    "nutrition": {
      "calories": 110,
      "fat_g": 0,
      "carbs_g": 26,
      "protein_g": 2,
      "ingredients": ["Orange juice"]
    },
    "inventory": { "in_stock": true, "quantity_available": 75 },
    "sku": "BEV-ORG-PJ-010",
    "barcode": "012345678901",
    "images": [],
    "tags": ["juice", "beverage", "citrus"]
  }
]


function Home() {
  return (
    <div>
      <Header title={"Home"} />


 
      <div className="container text-center">
        <div className="row">
          {data.map((item, index) => {
            return (
              <div className="col-4"> 
                <div className="card" style={{ width: '18rem' }}>

                  <div className="card-body">
                    <h5 className="card-title">{item.name}</h5>
                    <p className="card-text">{item.description}</p>
                    <span class="badge rounded-pill text-bg-success">{item.price.value}</span>
                    <a href="#" className="btn btn-primary">Go somewhere</a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </div>



  )
}

export default Home