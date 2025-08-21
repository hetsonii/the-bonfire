import React, { useState, useEffect } from 'react';
import { Filter, Download, Leaf, Wheat, Milk, Heart } from 'lucide-react';

const menuData = {
  dinner: [
    {
      name: "Smoky Mushroom Risotto",
      price: "$18",
      description: "Arborio rice with wild mushrooms, smoked paprika, and nutritional yeast",
      tags: ["vegan", "gluten-free"],
      category: "mains"
    },
    {
      name: "The Bonfire Burger",
      price: "$16",
      description: "House-made patty with caramelized onions, lettuce, tomato, and bonfire sauce",
      tags: ["dairy-free option"],
      category: "mains"
    },
    {
      name: "Maple Glazed Salmon",
      price: "$22",
      description: "Atlantic salmon with seasonal vegetables and quinoa pilaf",
      tags: ["gluten-free", "dairy-free"],
      category: "mains"
    },
    {
      name: "Truffle Mac & Cheese",
      price: "$14",
      description: "Three-cheese blend with truffle oil and herb breadcrumbs",
      tags: ["vegetarian"],
      category: "sides"
    },
    {
      name: "Seasonal Soup",
      price: "$8",
      description: "Chef's daily creation using local ingredients",
      tags: ["vegan option", "gluten-free option"],
      category: "starters"
    },
    {
      name: "Chocolate Lava Cake",
      price: "$9",
      description: "Warm chocolate cake with vanilla ice cream",
      tags: ["vegetarian"],
      category: "desserts"
    }
  ],
  brunch: [
    {
      name: "The Full Bonfire",
      price: "$15",
      description: "Two eggs, home fries, toast, choice of bacon or sausage",
      tags: ["gluten-free option"],
      category: "mains"
    },
    {
      name: "Avocado Toast Supreme",
      price: "$12",
      description: "Multigrain bread, smashed avocado, cherry tomatoes, hemp hearts",
      tags: ["vegan", "dairy-free"],
      category: "mains"
    },
    {
      name: "Buttermilk Pancakes",
      price: "$11",
      description: "Three fluffy pancakes with maple syrup and butter",
      tags: ["vegetarian"],
      category: "mains"
    },
    {
      name: "Green Goddess Bowl",
      price: "$14",
      description: "Quinoa, kale, cucumber, avocado, tahini dressing",
      tags: ["vegan", "gluten-free", "dairy-free"],
      category: "bowls"
    }
  ],
  catering: [
    {
      name: "Party Platters",
      price: "From $45",
      description: "Assorted sandwiches, wraps, and salads for groups of 10+",
      tags: ["customizable"],
      category: "platters"
    },
    {
      name: "Hot Buffet Setup",
      price: "From $18/person",
      description: "Full-service buffet with warmers and serving utensils",
      tags: ["full-service"],
      category: "buffet"
    },
    {
      name: "Dessert Package",
      price: "From $3/person",
      description: "Selection of our house-made desserts and treats",
      tags: ["vegetarian options"],
      category: "desserts"
    }
  ]
};

const dietaryIcons = {
  vegan: <Leaf className="w-4 h-4 text-green-600" />,
  "gluten-free": <Wheat className="w-4 h-4 text-amber-600" />,
  "dairy-free": <Milk className="w-4 h-4 text-blue-600" />,
  vegetarian: <Heart className="w-4 h-4 text-purple-600" />
};

const Menu = () => {
  const [activeTab, setActiveTab] = useState('dinner');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('menu');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const tabs = [
    { id: 'dinner', label: 'Dinner', icon: '🍽️' },
    { id: 'brunch', label: 'Brunch', icon: '☀️' },
    { id: 'catering', label: 'Catering', icon: '🎉' }
  ];

  const dietaryFilters = [
    { id: 'all', label: 'All Items' },
    { id: 'vegan', label: 'Vegan' },
    { id: 'gluten-free', label: 'Gluten-Free' },
    { id: 'dairy-free', label: 'Dairy-Free' },
    { id: 'vegetarian', label: 'Vegetarian' }
  ];

  const filteredItems = menuData[activeTab as keyof typeof menuData].filter(item => {
    if (selectedFilter === 'all') return true;
    return item.tags.some(tag => tag.includes(selectedFilter));
  });

  const getDietaryTags = (tags: string[]) => {
    return tags.map(tag => {
      const cleanTag = tag.replace(' option', '');
      const icon = dietaryIcons[cleanTag as keyof typeof dietaryIcons];
      if (icon) {
        return (
          <span key={tag} className="flex items-center space-x-1 bg-stone-100 px-2 py-1 rounded-full text-xs">
            {icon}
            <span className="capitalize">{cleanTag}</span>
          </span>
        );
      }
      return (
        <span key={tag} className="bg-stone-100 px-2 py-1 rounded-full text-xs capitalize">
          {tag}
        </span>
      );
    });
  };

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-stone-800 mb-6">
            Our Menu
          </h2>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto mb-8">
            Comfort food crafted with care, featuring options for every dietary need
          </p>
          
          {/* Download Menu Button */}
          <button className="inline-flex items-center space-x-2 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
            <Download className="w-5 h-5" />
            <span>Download Full Menu</span>
          </button>
        </div>

        {/* Tabs */}
        <div className={`flex flex-wrap justify-center gap-4 mb-8 transition-all duration-1000 delay-200 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSelectedFilter('all');
              }}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Dietary Filters */}
        <div className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-1000 delay-400 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="w-5 h-5 text-stone-500" />
            <span className="text-stone-600 font-medium">Filter by:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {dietaryFilters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedFilter === filter.id
                    ? 'bg-orange-100 text-orange-800 border-2 border-orange-300'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className={`bg-stone-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-500 transform hover:scale-105 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
              style={{ transitionDelay: `${600 + index * 100}ms` }}
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-stone-800">{item.name}</h3>
                <span className="text-lg font-semibold text-orange-600">{item.price}</span>
              </div>
              
              <p className="text-stone-600 mb-4 leading-relaxed">{item.description}</p>
              
              {item.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {getDietaryTags(item.tags)}
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-stone-500 text-lg">No items match your current filter selection.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Menu;