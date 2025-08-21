import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, FlatList, StyleSheet } from 'react-native';
import NavBar from '../components/NavBar';
import HeroSection from '../components/HeroSection';
import SearchBar from '../components/SearchBar';
import CategoryTabs from '../components/CategoryTabs';
import MenuItemCard from '../components/MenuItemCard';

const MENU = [
  // Starters
  { id: 's1', 
    category: 'Starters', 
    name: 'Coconut Shrimp Bites', 
    desc: 'Juicy shrimp coated in golden coconut flakes, deep-fried until crispy, and served with a sweet pineapple chili dip.', 
    price: '1,800 GYD', 
    image: require('../assets/starter1.jpg') },
  
  { id: 's2', 
    category: 'Starters', 
    name: 'Pepperpot Soup Shot', 
    desc: 'A mini serving of Guyana’s national dish in soup form, slow-cooked beef with cassareep and spices, paired with warm cassava bread.', 
    price: '1,200 GYD', 
    image: require('../assets/starter2.jpeg') },
  
  { id: 's3', 
    category: 'Starters', 
    name: 'Garden Delight Salad', 
    desc: 'A refreshing mix of lettuce, cucumbers, tomatoes, and carrots drizzled with passionfruit vinaigrette.', 
    price: '1,000 GYD', 
    image: require('../assets/starter3.jpg') },
  
  { id: 's4', 
    category: 'Starters', 
    name: 'Cheese & Plantain Balls', 
    desc: 'Crispy fried balls of ripe plantain mixed with cheddar, served with garlic aioli.', 
    price: '1,500 GYD', 
    image: require('../assets/starter4.jpg') },
  
  { id: 's5', 
    category: 'Starters', 
    name: 'Stuffed Bake Sliders', 
    desc: 'Mini fried bakes filled with saltfish and spicy pepper sauce.', 
    price: '1,600 GYD', 
    image: require('../assets/starter5.jpg') },

  // Mains
  { id: 'm1', 
    category: 'Mains', 
    name: 'Golden Curry Chicken', 
    desc: 'Tender chicken simmered in a flavorful curry sauce with potatoes, served with white rice or soft roti.', 
    price: '2,800 GYD', 
    image: require('../assets/main1.jpg') },
  
  { id: 'm2', 
    category: 'Mains', 
    name: 'Creole Fish Fillet', 
    desc: 'Fresh fish fillet pan-seared and topped with a rich Creole tomato-onion sauce, served with garlic mashed potatoes.', 
    price: '3,200 GYD', 
    image: require('../assets/main2.jpg') },
  
  { id: 'm3', 
    category: 'Mains', 
    name: 'Veggie Stir-Fry Delight', 
    desc: 'Seasonal vegetables sautéed in ginger-soy glaze, paired with fried rice and sesame garnish.', 
    price: '2,400 GYD', 
    image: require('../assets/main3.jpg') },
  
  { id: 'm4', 
    category: 'Mains', 
    name: 'Jerk Chicken Platter', 
    desc: 'Spicy jerk-seasoned chicken grilled to perfection, served with fried plantains and rice & peas.', 
    price: '3,000 GYD', 
    image: require('../assets/main4.jpg') },
  
  { id: 'm5', 
    category: 'Mains', 
    name: 'Beef Lasagna Tropical Style', 
    desc: 'Layers of pasta, spiced ground beef, creamy cheese, and herbs baked golden brown.', 
    price: '3,500 GYD', 
    image: require('../assets/main5.avif') },
 
  { id: 'm6', 
    category: 'Mains', 
    name: 'Grilled Pork Chops', 
    desc: 'Marinated pork chops grilled and glazed with tamarind sauce, served with roasted vegetables.', 
    price: '3,400 GYD', 
    image: require('../assets/main6.jpeg') },
 
  { id: 'm7', 
    category: 'Mains', 
    name: 'Seafood Rice Delight', 
    desc: 'A flavorful mix of shrimp, mussels, and squid stir-fried with seasoned rice and herbs.', 
    price: '3,800 GYD', 
    image: require('../assets/main7.jpg') },

  // Desserts
  { id: 'd1', 
    category: 'Desserts', 
    name: 'Cassava Pone Cake', 
    desc: 'A traditional Guyanese cassava-based cake, soft and chewy, served warm with coconut ice cream.', 
    price: '1,500 GYD', 
    image: require('../assets/dessert1.jpg') },
 
  { id: 'd2', 
    category: 'Desserts', 
    name: 'Chocolate Rum Delight', 
    desc: 'Moist chocolate cake infused with Guyanese dark rum and topped with rich ganache.', 
    price: '1,800 GYD', 
    image: require('../assets/dessert2.jpg') },
  
  { id: 'd3', 
    category: 'Desserts', 
    name: 'Tropical Fruit Parfait', 
    desc: 'Fresh layers of pineapple, mango, and papaya with vanilla yogurt and whipped cream.', 
    price: '1,300 GYD', 
    image: require('../assets/dessert3.jpg') },
 
  { id: 'd4', 
    category: 'Desserts', 
    name: 'Black Cake Bliss', 
    desc: 'A festive fruit cake soaked in rum and wine, served with a drizzle of caramel.', 
    price: '2,000 GYD', 
    image: require('../assets/dessert4.jpg') },

  { id: 'd5', 
    category: 'Desserts', 
    name: 'Golden Pine Tart', 
    desc: 'Sweet pineapple filling baked in a buttery pastry, dusted with sugar.', 
    price: '1,200 GYD', 
    image: require('../assets/dessert5.jpeg') }
];

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [filteredMenu, setFilteredMenu] = useState(MENU);

  useEffect(() => {
    let data = MENU;

    if (category !== 'All') {
      data = data.filter(item => item.category === category);
    }

    if (search.trim()) {
      const term = search.trim().toLowerCase();
      data = data.filter(item => item.name.toLowerCase().includes(term));
    }

    setFilteredMenu(data);
  }, [search, category]);

  return (
    <SafeAreaView style={styles.container}>
      <NavBar navigation={navigation} showBack={false} showLogo />

      <HeroSection />

      <SearchBar search={search} setSearch={setSearch} />

      <Text style={styles.sectionTitle}>Order for Delivery</Text>

      <CategoryTabs category={category} setCategory={setCategory} />

      <FlatList
        data={filteredMenu}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => <View style={styles.divider} />}
        renderItem={({ item }) => <MenuItemCard item={item} />}
        ListEmptyComponent={<Text style={styles.emptyText}>No items found.</Text>}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#5a352c', marginHorizontal: 20, marginTop: 20 },
  divider: { height: 1, backgroundColor: '#ddd', marginHorizontal: 20, marginVertical: 10 },
  list: { paddingBottom: 30 },
  emptyText: { textAlign: 'center', marginTop: 40, color: '#999' }
});
