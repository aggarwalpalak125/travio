import React from 'react'
import { Timeline } from "@/components/ui/timeline";


const TRIP_DATA = {

  "destination": "Pune",
  "duration": "2 Days",
  "origin": "Mumbai",
  "budget": "Luxury",
  "group_size": "5 to 10 People",
  "hotels": [
    {
      "hotel_name": "JW Marriott Pune",
      "hotel_address": "Senapati Bapat Road, Pune 411016",
      "price_per_night": "₹12,000 - ₹20,000",
      "hotel_image_url": "https://cache.marriott.com/marriottassets/marriott/PNEJW/pnejw-exterior-0013-hor-feat.jpg",
      "geo_coordinates": {
        "latitude": 18.5204,
        "longitude": 73.8415
      },
      "rating": 4.7,
      "description": "Situated in the heart of Pune, JW Marriott offers luxurious rooms, excellent dining options, and an outdoor pool, perfect for a high-end group stay."
    },
    {
      "hotel_name": "The Westin Pune Koregaon Park",
      "hotel_address": "104/1, Koregaon Park Plaza, Pune 411001",
      "price_per_night": "₹10,000 - ₹18,000",
      "hotel_image_url": "https://www.marriott.com/marriottassets/marriott/PUNKC/punkc-exterior-0109-hor-feat.jpg",
      "geo_coordinates": {
        "latitude": 18.5362,
        "longitude": 73.8943
      },
      "rating": 4.6,
      "description": "Located in Koregaon Park, this upscale hotel boasts elegant rooms, a variety of dining experiences focusing on international and local cuisine, and a spa."
    },
    {
      "hotel_name": "Conrad Pune",
      "hotel_address": "Wellesley Rd, Pune 411001",
      "price_per_night": "₹14,000 - ₹22,000",
      "hotel_image_url": "https://www.conradhotels.com/content/dam/conradhotels/conrad/pune/conradhotelpune_exterior_005.jpg",
      "geo_coordinates": {
        "latitude": 18.5357,
        "longitude": 73.8733
      },
      "rating": 4.8,
      "description": "A luxurious 5-star hotel in Pune with refined rooms, award-winning restaurants serving gourmet food, and an exceptional location near city attractions."
    }
  ],
  "itinerary": [
    {
      "day": 1,
      "day_plan": "Explore Pune's famous food streets and enjoy gourmet dining experiences at luxury restaurants.",
      "best_time_to_visit_day": "10:00 AM to 10:00 PM",
      "activities": [
        {
          "place_name": "Vohuman Cafe",
          "place_details": "An iconic breakfast spot in Pune, famous for its hearty Irani chai, omelets, and Bun Maska.",
          "place_image_url": "https://cdn.pixabay.com/photo/2016/11/29/02/00/tea-1869724_1280.jpg",
          "geo_coordinates": {
            "latitude": 18.515,
            "longitude": 73.8464
          },
          "place_address": "Sassoon Road, Pune 411001",
          "ticket_pricing": "Free entry; cost of food applies",
          "time_travel_each_location": "20 minutes from hotel",
          "best_time_to_visit": "8:00 AM to 10:30 AM"
        },
        {
          "place_name": "Shizusan Koregaon Park",
          "place_details": "High-end Asian fusion restaurant serving sushi, dim sum, and ramen in a chic ambiance.",
          "place_image_url": "https://shizusan.com/wp-content/uploads/2019/07/shizusan_img_07.png",
          "geo_coordinates": {
            "latitude": 18.535,
            "longitude": 73.8935
          },
          "place_address": "Koregaon Park, Pune 411001",
          "ticket_pricing": "Approx ₹1000 - ₹2000 per person",
          "time_travel_each_location": "15 minutes from Vohuman Cafe",
          "best_time_to_visit": "12:30 PM to 3:00 PM"
        },
        {
          "place_name": "Malaka Spice",
          "place_details": "A trendy restaurant known for Southeast Asian cuisine with bold flavors and vibrant decor.",
          "place_image_url": "https://www.malaka-spice.com/wp-content/uploads/2016/02/interior1.jpg",
          "geo_coordinates": {
            "latitude": 18.5358,
            "longitude": 73.8941
          },
          "place_address": "Koregaon Park, Pune 411001",
          "ticket_pricing": "Approx ₹1500 - ₹2500 per person",
          "time_travel_each_location": "5 minutes walk from Shizusan",
          "best_time_to_visit": "7:00 PM to 10:00 PM"
        }
      ]
    },
    {
      "day": 2,
      "day_plan": "Discover Pune's cultural heritage and sample local Maharashtrian cuisine at premium restaurants.",
      "best_time_to_visit_day": "9:00 AM to 9:00 PM",
      "activities": [
        {
          "place_name": "Shaniwar Wada",
          "place_details": "Historic fortification in Pune with beautiful gardens and a glimpse into Maratha heritage.",
          "place_image_url": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Shaniwar_Wada_Gate.jpg",
          "geo_coordinates": {
            "latitude": 18.5162,
            "longitude": 73.856
          },
          "place_address": "Shaniwar Peth, Pune 411030",
          "ticket_pricing": "₹25 per person",
          "time_travel_each_location": "20 minutes from hotel",
          "best_time_to_visit": "9:30 AM to 12:00 PM"
        },
        {
          "place_name": "Vaishali Restaurant",
          "place_details": "Popular restaurant famous for South Indian and Maharashtrian snacks and fresh filter coffee.",
          "place_image_url": "https://media-cdn.tripadvisor.com/media/photo-s/12/5d/8d/3f/vaishali.jpg",
          "geo_coordinates": {
            "latitude": 18.5205,
            "longitude": 73.8488
          },
          "place_address": "Fergusson College Road, Pune 411004",
          "ticket_pricing": "Approx ₹300 - ₹700 per person",
          "time_travel_each_location": "10 minutes from Shaniwar Wada",
          "best_time_to_visit": "1:00 PM to 3:00 PM"
        },
        {
          "place_name": "Dario’s, JW Marriott",
          "place_details": "Premium Italian dining offering artisanal pizzas, fresh pasta, and fine wines in a sophisticated environment.",
          "place_image_url": "https://www.jwmarriottpunekoregaonpark.com/media/1225/darios-italian-grill-02.jpg",
          "geo_coordinates": {
            "latitude": 18.5204,
            "longitude": 73.8415
          },
          "place_address": "JW Marriott Pune, Senapati Bapat Road, Pune 411016",
          "ticket_pricing": "Approx ₹2000 - ₹3500 per person",
          "time_travel_each_location": "15 minutes from Vaishali",
          "best_time_to_visit": "7:00 PM to 10:00 PM"
        }
      ]
    }
  ]
}




export default function Itinerary() {
  const data = [
    {
      title: "Recommended Hotels",
      content: (
        <div>
          {TRIP_DATA.hotels.map((hotel, index) => (

          ))}
        </div>
      ),
    },
    
  ];
  return (
    <div className="relative w-full h-[125vh] overflow-auto">
      <Timeline data={data} tripData = {TRIP_DATA} />
    </div>
  );
}
