<!--December 7 2026 -->

- Business type update/ status update/ view ✓
- Error modal scroll top✓
- Role assign or remove from business type✓
- Crete admin/authenticate/authorization/validation✓
- change password/update password
- Tenant Research

1. KiteBee-এর সম্ভাব্য tenant types

1. Clothing & Fashion

- Men's Clothing
- Women's Clothing
- Kids Clothing
- Boutique & Designer Wear
- Hijab & Abaya
- Saree & Three-piece
- Shoes & Footwear
- Bags & Accessories

2. Homemade Food & Bakery

- Homemade Meals
- Homemade Snacks
- Cake & Pastry
- Cookies & Desserts
- Pickles & Homemade Products
- Frozen Food
- Catering & Party Food

3. Cosmetics & Beauty

- Skincare
- Makeup
- Haircare
- Perfumes
- Beauty Accessories
- Personal Care

4. Electronics & Gadgets

- Mobile Phones
- Computer & Laptop
- Mobile Accessories
- Smart Devices
- Home Appliances
- Gaming Accessories

5. Handmade & Crafts

- Handmade Jewelry
- Customized Gifts
- Home Decor
- Handmade Clothing
- Art & Paintings
- Handmade Candles

6. Grocery & Daily Essentials

- Grocery Store
- Organic Products
- Fruits & Vegetables
- Meat & Fish
- Dairy Products
- Household Essentials

7. Home & Living

- Furniture
- Home Decor
- Kitchenware
- Bedding & Textiles
- Lighting
- Storage Products

8. Books & Stationery

- Books
- Educational Materials
- Office Supplies
- School Stationery
- Art Supplies

9. Gifts & Lifestyle

- Gift Shops
- Flower Shops
- Gift Hampers
- Customized Gifts
- Event Gifts

10. Pet Supplies

- Pet Food
- Pet Accessories
- Pet Care Products
- Aquarium Supplies

11. Sports & Fitness

- Sports Equipment
- Gym Accessories
- Fitness Products
- Outdoor Gear

12. Other Retail Businesses

- Baby Products
- Toys
- Automotive Accessories
- Agricultural Products
- Industrial Supplies
- Other Products

2. শুধু product-based business নয়
   KiteBee ভবিষ্যতে service-based business-ও support করতে পারে।
   Business type Examples
   Service Provider Cleaning, Repair, Maintenance
   Digital Products Templates, E-books, Courses
   Rental Business Car, Equipment, Dress Rental
   Printing & Customization T-shirt, Mug, Banner Printing
   Event Management Wedding, Birthday, Corporate Events
   Subscription Business Monthly Food Box, Product Subscription

3. Database architecture কেমন হওয়া উচিত?
   তোমার SaaS-এর জন্য আমি এই hierarchy recommend করব:
   Business Type

Clothing, Food, Electronics, Services

Business Category

Women's Clothing, Homemade Food, Bakery

Tenant / Business Account

A particular shop or seller

Products / Services / Orders

Each tenant manages its own data

উদাহরণ:

- Business Type: Food & Beverage
- Category: Homemade Food
- Tenant: Rima's Homemade Kitchen
- Products: Cake, Frozen Samosa, Pickle
  আরেকটি:
- Business Type: Clothing & Fashion
- Category: Women's Clothing
- Tenant: Fashion House BD
- Products: Saree, Kurti, Three-piece

4. সবচেয়ে গুরুত্বপূর্ণ architectural decision
   সব business-এর জন্য একই feature বাধ্যতামূলক করবে না।
   Feature Clothing Homemade Food Electronics
   Product variants Size, Color Weight, Portion Model, Storage
   Expiry date Optional Important Optional
   Preparation time No Yes No
   Stock management Yes Yes Yes
   Delivery Yes Yes Yes
   Order customization Sometimes Frequently Sometimes

তাই KiteBee-তে Core Modules + Business-specific Modules রাখো।

- Core: Tenant, User, Order, Customer, Payment, Inventory
- Clothing: Size, Color, Variant
- Food: Ingredients, Preparation, Expiry
- Electronics: Warranty, Serial Number
- Rental: Availability, Booking, Return Date
