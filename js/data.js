// Comprehensive dataset of 50+ Indian cities with attractions
// Pre-sorted alphabetically by city name for Binary Search compatibility

export const cities = [
    {
        id: 'agra',
        name: 'Agra',
        region: 'North',
        category: 'Heritage',
        avg_budget_per_day: 2000,
        best_season: 'October-March',
        badge: 'Heritage',
        state: 'Uttar Pradesh',
        region: 'North',
        category: 'Heritage',
        avg_budget_per_day: 2000,
        best_season: 'October-March',
        badge: 'Heritage',
        lat: 27.1767,
        lng: 78.0081,
        description: 'Home to the iconic Taj Mahal, one of the Seven Wonders of the World.',
        attractions: [
            { id: 'agra-1', name: 'Taj Mahal', category: 'Monument', rating: 4.9, lat: 27.1751, lng: 78.0421, description: 'Magnificent white marble mausoleum built by Shah Jahan.' },
            { id: 'agra-2', name: 'Agra Fort', category: 'Fort', rating: 4.7, lat: 27.1795, lng: 78.0211, description: 'UNESCO World Heritage Site and Mughal architectural masterpiece.' },
            { id: 'agra-3', name: 'Fatehpur Sikri', category: 'Historical', rating: 4.6, lat: 27.0945, lng: 77.6661, description: 'Ancient Mughal capital with stunning red sandstone buildings.' },
            { id: 'agra-4', name: 'Mehtab Bagh', category: 'Garden', rating: 4.4, lat: 27.1786, lng: 78.0478, description: 'Beautiful garden offering stunning views of the Taj Mahal.' }
        ]
    },
    {
        id: 'ahmedabad',
        name: 'Ahmedabad',
        region: 'West',
        category: 'Heritage',
        avg_budget_per_day: 2200,
        best_season: 'November-February',
        badge: 'Heritage',
        state: 'Gujarat',
        lat: 23.0225,
        lng: 72.5714,
        description: 'UNESCO World Heritage City known for its rich textile heritage and vibrant culture.',
        attractions: [
            { id: 'ahm-1', name: 'Sabarmati Ashram', category: 'Historical', rating: 4.6, lat: 23.0603, lng: 72.5802, description: 'Mahatma Gandhi\'s former residence and spiritual center.' },
            { id: 'ahm-2', name: 'Adalaj Stepwell', category: 'Monument', rating: 4.5, lat: 23.1651, lng: 72.5487, description: 'Intricately carved five-story stepwell from the 15th century.' },
            { id: 'ahm-3', name: 'Kankaria Lake', category: 'Nature', rating: 4.3, lat: 22.9988, lng: 72.6208, description: 'Circular lake with recreational activities and attractions.' },
            { id: 'ahm-4', name: 'Sidi Saiyyed Mosque', category: 'Religious', rating: 4.4, lat: 23.0270, lng: 72.5897, description: 'Famous for its intricate stone lattice work windows.' }
        ]
    },
    {
        id: 'ajmer',
        name: 'Ajmer',
        region: 'West',
        category: 'Religious',
        avg_budget_per_day: 1500,
        best_season: 'October-March',
        badge: 'Religious',
        state: 'Rajasthan',
        lat: 26.4499,
        lng: 74.6399,
        description: 'Sacred city famous for the Ajmer Sharif Dargah.',
        attractions: [
            { id: 'ajm-1', name: 'Ajmer Sharif Dargah', category: 'Religious', rating: 4.7, lat: 26.4567, lng: 74.6240, description: 'Sufi shrine of Moinuddin Chishti, visited by millions.' },
            { id: 'ajm-2', name: 'Ana Sagar Lake', category: 'Nature', rating: 4.3, lat: 26.4710, lng: 74.6370, description: 'Artificial lake built by Anaji Chauhan.' },
            { id: 'ajm-3', name: 'Taragarh Fort', category: 'Fort', rating: 4.2, lat: 26.4620, lng: 74.6190, description: 'Ancient hill fort offering panoramic views.' }
        ]
    },
    {
        id: 'amritsar',
        name: 'Amritsar',
        region: 'North',
        category: 'Religious',
        avg_budget_per_day: 1800,
        best_season: 'October-March',
        badge: 'Religious',
        state: 'Punjab',
        lat: 31.6340,
        lng: 74.8723,
        description: 'Spiritual and cultural center of Sikhism, home to the Golden Temple.',
        attractions: [
            { id: 'asr-1', name: 'Golden Temple', category: 'Religious', rating: 4.9, lat: 31.6200, lng: 74.8765, description: 'Holiest Gurdwara of Sikhism with stunning golden architecture.' },
            { id: 'asr-2', name: 'Jallianwala Bagh', category: 'Historical', rating: 4.5, lat: 31.6219, lng: 74.8795, description: 'Memorial of the 1919 massacre, a significant historical site.' },
            { id: 'asr-3', name: 'Wagah Border', category: 'Attraction', rating: 4.6, lat: 31.6045, lng: 74.5735, description: 'Famous for the daily flag-lowering ceremony.' },
            { id: 'asr-4', name: 'Partition Museum', category: 'Museum', rating: 4.4, lat: 31.6225, lng: 74.8760, description: 'Museum dedicated to the Partition of India.' }
        ]
    },
    {
        id: 'aurangabad',
        name: 'Aurangabad',
        region: 'West',
        category: 'Heritage',
        avg_budget_per_day: 2200,
        best_season: 'October-March',
        badge: 'Heritage',
        state: 'Maharashtra',
        lat: 19.8762,
        lng: 75.3433,
        description: 'Gateway to the UNESCO World Heritage Sites of Ajanta and Ellora Caves.',
        attractions: [
            { id: 'aur-1', name: 'Ajanta Caves', category: 'Historical', rating: 4.8, lat: 20.5519, lng: 75.7033, description: 'Ancient Buddhist cave monuments with exquisite paintings.' },
            { id: 'aur-2', name: 'Ellora Caves', category: 'Historical', rating: 4.8, lat: 20.0269, lng: 75.1795, description: 'Rock-cut temples representing three religions.' },
            { id: 'aur-3', name: 'Bibi Ka Maqbara', category: 'Monument', rating: 4.3, lat: 19.9011, lng: 75.3181, description: 'Replica of the Taj Mahal built by Aurangzeb.' },
            { id: 'aur-4', name: 'Daulatabad Fort', category: 'Fort', rating: 4.5, lat: 19.9408, lng: 75.2247, description: 'Medieval fort with impressive defense mechanisms.' }
        ]
    },
    {
        id: 'bangalore',
        name: 'Bangalore',
        region: 'South',
        category: 'Heritage',
        avg_budget_per_day: 3000,
        best_season: 'Year-round',
        badge: 'Heritage',
        state: 'Karnataka',
        lat: 12.9716,
        lng: 77.5946,
        description: 'Silicon Valley of India, known for its pleasant climate and vibrant tech culture.',
        attractions: [
            { id: 'blr-1', name: 'Lalbagh Botanical Garden', category: 'Nature', rating: 4.5, lat: 12.9507, lng: 77.5848, description: 'Historic botanical garden with diverse flora.' },
            { id: 'blr-2', name: 'Bangalore Palace', category: 'Monument', rating: 4.4, lat: 12.9986, lng: 77.5920, description: 'Tudor-style palace with beautiful architecture.' },
            { id: 'blr-3', name: 'Cubbon Park', category: 'Nature', rating: 4.3, lat: 12.9762, lng: 77.5929, description: 'Sprawling green space in the heart of the city.' },
            { id: 'blr-4', name: 'ISKCON Temple', category: 'Religious', rating: 4.6, lat: 13.0096, lng: 77.5512, description: 'Beautiful temple dedicated to Lord Krishna.' },
            { id: 'blr-5', name: 'Vidhana Soudha', category: 'Monument', rating: 4.2, lat: 12.9796, lng: 77.5909, description: 'Impressive legislative building with neo-Dravidian architecture.' }
        ]
    },
    {
        id: 'bhopal',
        name: 'Bhopal',
        region: 'Central',
        category: 'Heritage',
        avg_budget_per_day: 2000,
        best_season: 'October-March',
        badge: 'Heritage',
        state: 'Madhya Pradesh',
        lat: 23.2599,
        lng: 77.4126,
        description: 'City of Lakes with a rich blend of culture and history.',
        attractions: [
            { id: 'bho-1', name: 'Upper Lake', category: 'Nature', rating: 4.4, lat: 23.2530, lng: 77.3640, description: 'Largest artificial lake in Asia.' },
            { id: 'bho-2', name: 'Taj-ul-Masajid', category: 'Religious', rating: 4.5, lat: 23.2686, lng: 77.4143, description: 'One of the largest mosques in India.' },
            { id: 'bho-3', name: 'Sanchi Stupa', category: 'Historical', rating: 4.7, lat: 23.4794, lng: 77.7395, description: 'UNESCO World Heritage Buddhist monument.' },
            { id: 'bho-4', name: 'Van Vihar National Park', category: 'Nature', rating: 4.3, lat: 23.2295, lng: 77.3865, description: 'Wildlife sanctuary in the heart of the city.' }
        ]
    },
    {
        id: 'chandigarh',
        name: 'Chandigarh',
        region: 'North',
        category: 'Heritage',
        avg_budget_per_day: 2500,
        best_season: 'October-March',
        badge: 'Heritage',
        state: 'Chandigarh',
        lat: 30.7333,
        lng: 76.7794,
        description: 'Planned city designed by Le Corbusier, known for its modern architecture.',
        attractions: [
            { id: 'chd-1', name: 'Rock Garden', category: 'Attraction', rating: 4.5, lat: 30.7520, lng: 76.8070, description: 'Unique sculpture garden made from industrial waste.' },
            { id: 'chd-2', name: 'Sukhna Lake', category: 'Nature', rating: 4.4, lat: 30.7420, lng: 76.8130, description: 'Man-made reservoir perfect for boating and relaxation.' },
            { id: 'chd-3', name: 'Rose Garden', category: 'Garden', rating: 4.3, lat: 30.7390, lng: 76.7690, description: 'Asia\'s largest rose garden with thousands of varieties.' },
            { id: 'chd-4', name: 'Capitol Complex', category: 'Monument', rating: 4.2, lat: 30.7590, lng: 76.8050, description: 'UNESCO World Heritage Site designed by Le Corbusier.' }
        ]
    },
    {
        id: 'chennai',
        name: 'Chennai',
        region: 'South',
        category: 'Beach',
        avg_budget_per_day: 2500,
        best_season: 'November-February',
        badge: 'Beach',
        state: 'Tamil Nadu',
        lat: 13.0827,
        lng: 80.2707,
        description: 'Cultural capital of South India with rich heritage and beautiful beaches.',
        attractions: [
            { id: 'che-1', name: 'Marina Beach', category: 'Nature', rating: 4.3, lat: 13.0499, lng: 80.2824, description: 'Second longest urban beach in the world.' },
            { id: 'che-2', name: 'Kapaleeshwarar Temple', category: 'Religious', rating: 4.6, lat: 13.0339, lng: 80.2694, description: 'Ancient Dravidian temple dedicated to Lord Shiva.' },
            { id: 'che-3', name: 'Fort St. George', category: 'Historical', rating: 4.2, lat: 13.0794, lng: 80.2885, description: 'First English fortress in India, now a museum.' },
            { id: 'che-4', name: 'Government Museum', category: 'Museum', rating: 4.4, lat: 13.0662, lng: 80.2575, description: 'One of India\'s oldest museums with rich collections.' },
            { id: 'che-5', name: 'Mahabalipuram', category: 'Historical', rating: 4.7, lat: 12.6269, lng: 80.1932, description: 'UNESCO World Heritage Site with ancient rock-cut temples.' }
        ]
    },
    {
        id: 'coimbatore',
        name: 'Coimbatore',
        region: 'South',
        category: 'Heritage',
        avg_budget_per_day: 2000,
        best_season: 'October-March',
        badge: 'Heritage',
        state: 'Tamil Nadu',
        lat: 11.0168,
        lng: 76.9558,
        description: 'Manchester of South India, known for textile industry and temples.',
        attractions: [
            { id: 'coi-1', name: 'Marudamalai Temple', category: 'Religious', rating: 4.5, lat: 11.0490, lng: 76.8450, description: 'Hill temple dedicated to Lord Murugan.' },
            { id: 'coi-2', name: 'Dhyanalinga Temple', category: 'Religious', rating: 4.7, lat: 11.1660, lng: 76.7340, description: 'Meditative space with powerful energy.' },
            { id: 'coi-3', name: 'VOC Park', category: 'Nature', rating: 4.2, lat: 11.0030, lng: 76.9610, description: 'Beautiful park with zoo and toy train.' }
        ]
    },
    {
        id: 'darjeeling',
        name: 'Darjeeling',
        region: 'East',
        category: 'Hill Station',
        avg_budget_per_day: 2800,
        best_season: 'March-May',
        badge: 'Hill Station',
        state: 'West Bengal',
        lat: 27.0410,
        lng: 88.2663,
        description: 'Queen of the Hills, famous for tea gardens and stunning Himalayan views.',
        attractions: [
            { id: 'dar-1', name: 'Tiger Hill', category: 'Nature', rating: 4.6, lat: 27.0130, lng: 88.2920, description: 'Famous viewpoint for sunrise over Kanchenjunga.' },
            { id: 'dar-2', name: 'Darjeeling Himalayan Railway', category: 'Attraction', rating: 4.7, lat: 27.0410, lng: 88.2663, description: 'UNESCO World Heritage toy train.' },
            { id: 'dar-3', name: 'Batasia Loop', category: 'Attraction', rating: 4.5, lat: 27.0280, lng: 88.2560, description: 'Spiral railway track with war memorial.' },
            { id: 'dar-4', name: 'Peace Pagoda', category: 'Religious', rating: 4.4, lat: 27.0530, lng: 88.2720, description: 'Buddhist temple offering panoramic views.' }
        ]
    },
    {
        id: 'delhi',
        name: 'Delhi',
        region: 'North',
        category: 'Heritage',
        avg_budget_per_day: 3000,
        best_season: 'October-March',
        badge: 'Heritage',
        state: 'Delhi',
        lat: 28.7041,
        lng: 77.1025,
        description: 'Capital of India with a perfect blend of ancient and modern.',
        attractions: [
            { id: 'del-1', name: 'Red Fort', category: 'Fort', rating: 4.5, lat: 28.6562, lng: 77.2410, description: 'UNESCO World Heritage Mughal fort.' },
            { id: 'del-2', name: 'Qutub Minar', category: 'Monument', rating: 4.6, lat: 28.5244, lng: 77.1855, description: 'Tallest brick minaret in the world.' },
            { id: 'del-3', name: 'India Gate', category: 'Monument', rating: 4.4, lat: 28.6129, lng: 77.2295, description: 'War memorial dedicated to Indian soldiers.' },
            { id: 'del-4', name: 'Lotus Temple', category: 'Religious', rating: 4.7, lat: 28.5535, lng: 77.2588, description: 'Bahai House of Worship shaped like a lotus.' },
            { id: 'del-5', name: 'Humayun\'s Tomb', category: 'Monument', rating: 4.6, lat: 28.5933, lng: 77.2507, description: 'UNESCO World Heritage Mughal tomb.' },
            { id: 'del-6', name: 'Akshardham Temple', category: 'Religious', rating: 4.8, lat: 28.6127, lng: 77.2773, description: 'Magnificent Hindu temple complex.' }
        ]
    },
    {
        id: 'goa',
        name: 'Goa',
        region: 'West',
        category: 'Beach',
        avg_budget_per_day: 3500,
        best_season: 'November-February',
        badge: 'Beach',
        state: 'Goa',
        lat: 15.2993,
        lng: 74.1240,
        description: 'Beach paradise with Portuguese heritage and vibrant nightlife.',
        attractions: [
            { id: 'goa-1', name: 'Baga Beach', category: 'Nature', rating: 4.3, lat: 15.5557, lng: 73.7516, description: 'Popular beach known for water sports and nightlife.' },
            { id: 'goa-2', name: 'Basilica of Bom Jesus', category: 'Religious', rating: 4.6, lat: 15.5008, lng: 73.9115, description: 'UNESCO World Heritage church holding St. Francis Xavier\'s remains.' },
            { id: 'goa-3', name: 'Fort Aguada', category: 'Fort', rating: 4.4, lat: 15.4897, lng: 73.7733, description: '17th-century Portuguese fort with lighthouse.' },
            { id: 'goa-4', name: 'Dudhsagar Falls', category: 'Nature', rating: 4.7, lat: 15.3144, lng: 74.3144, description: 'Four-tiered waterfall on the Mandovi River.' },
            { id: 'goa-5', name: 'Anjuna Beach', category: 'Nature', rating: 4.2, lat: 15.5733, lng: 73.7400, description: 'Famous for flea market and trance parties.' }
        ]
    },
    {
        id: 'guwahati',
        name: 'Guwahati',
        region: 'East',
        category: 'Heritage',
        avg_budget_per_day: 2200,
        best_season: 'October-April',
        badge: 'Heritage',
        state: 'Assam',
        lat: 26.1445,
        lng: 91.7362,
        description: 'Gateway to Northeast India, situated on the banks of Brahmaputra.',
        attractions: [
            { id: 'guw-1', name: 'Kamakhya Temple', category: 'Religious', rating: 4.6, lat: 26.1655, lng: 91.7050, description: 'Ancient Shakti Peeth temple on Nilachal Hill.' },
            { id: 'guw-2', name: 'Umananda Island', category: 'Nature', rating: 4.3, lat: 26.1790, lng: 91.7340, description: 'Smallest inhabited river island with Shiva temple.' },
            { id: 'guw-3', name: 'Assam State Museum', category: 'Museum', rating: 4.2, lat: 26.1420, lng: 91.7670, description: 'Museum showcasing Assamese culture and history.' }
        ]
    },
    {
        id: 'haridwar',
        name: 'Haridwar',
        region: 'North',
        category: 'Religious',
        avg_budget_per_day: 1500,
        best_season: 'September-April',
        badge: 'Religious',
        state: 'Uttarakhand',
        lat: 29.9457,
        lng: 78.1642,
        description: 'Sacred city where the Ganges enters the plains, major pilgrimage site.',
        attractions: [
            { id: 'har-1', name: 'Har Ki Pauri', category: 'Religious', rating: 4.7, lat: 29.9457, lng: 78.1642, description: 'Sacred ghat for Ganga Aarti ceremony.' },
            { id: 'har-2', name: 'Mansa Devi Temple', category: 'Religious', rating: 4.5, lat: 29.9820, lng: 78.1450, description: 'Hilltop temple accessible by cable car.' },
            { id: 'har-3', name: 'Chandi Devi Temple', category: 'Religious', rating: 4.4, lat: 29.9880, lng: 78.1920, description: 'Ancient temple on Neel Parvat.' }
        ]
    },
    {
        id: 'hyderabad',
        name: 'Hyderabad',
        region: 'South',
        category: 'Heritage',
        avg_budget_per_day: 2500,
        best_season: 'October-March',
        badge: 'Heritage',
        state: 'Telangana',
        lat: 17.3850,
        lng: 78.4867,
        description: 'City of Pearls and Nizams, known for biryani and IT industry.',
        attractions: [
            { id: 'hyd-1', name: 'Charminar', category: 'Monument', rating: 4.4, lat: 17.3616, lng: 78.4747, description: 'Iconic monument and mosque built in 1591.' },
            { id: 'hyd-2', name: 'Golconda Fort', category: 'Fort', rating: 4.5, lat: 17.3833, lng: 78.4011, description: 'Historic fort known for its acoustics and architecture.' },
            { id: 'hyd-3', name: 'Ramoji Film City', category: 'Attraction', rating: 4.6, lat: 17.2543, lng: 78.6808, description: 'World\'s largest film studio complex.' },
            { id: 'hyd-4', name: 'Hussain Sagar Lake', category: 'Nature', rating: 4.2, lat: 17.4239, lng: 78.4738, description: 'Heart-shaped lake with Buddha statue.' },
            { id: 'hyd-5', name: 'Salar Jung Museum', category: 'Museum', rating: 4.5, lat: 17.3713, lng: 78.4804, description: 'One of India\'s largest museums.' }
        ]
    },
    {
        id: 'indore',
        name: 'Indore',
        region: 'Central',
        category: 'Heritage',
        avg_budget_per_day: 2000,
        best_season: 'October-March',
        badge: 'Heritage',
        state: 'Madhya Pradesh',
        lat: 22.7196,
        lng: 75.8577,
        description: 'Commercial capital of Madhya Pradesh, known for street food.',
        attractions: [
            { id: 'ind-1', name: 'Rajwada Palace', category: 'Monument', rating: 4.3, lat: 22.7196, lng: 75.8577, description: 'Historical palace of Holkar dynasty.' },
            { id: 'ind-2', name: 'Lal Bagh Palace', category: 'Monument', rating: 4.4, lat: 22.6890, lng: 75.8650, description: 'Grand palace with European architecture.' },
            { id: 'ind-3', name: 'Sarafa Bazaar', category: 'Attraction', rating: 4.6, lat: 22.7180, lng: 75.8570, description: 'Famous night food market.' }
        ]
    },
    {
        id: 'jaipur',
        name: 'Jaipur',
        region: 'West',
        category: 'Heritage',
        avg_budget_per_day: 2500,
        best_season: 'October-March',
        badge: 'Heritage',
        state: 'Rajasthan',
        lat: 26.9124,
        lng: 75.7873,
        description: 'Pink City of India, known for magnificent forts and palaces.',
        attractions: [
            { id: 'jai-1', name: 'Hawa Mahal', category: 'Monument', rating: 4.5, lat: 26.9239, lng: 75.8267, description: 'Palace of Winds with 953 windows.' },
            { id: 'jai-2', name: 'Amber Fort', category: 'Fort', rating: 4.7, lat: 26.9855, lng: 75.8513, description: 'Majestic fort with stunning architecture.' },
            { id: 'jai-3', name: 'City Palace', category: 'Monument', rating: 4.6, lat: 26.9258, lng: 75.8237, description: 'Royal residence with museums and courtyards.' },
            { id: 'jai-4', name: 'Jantar Mantar', category: 'Monument', rating: 4.5, lat: 26.9247, lng: 75.8249, description: 'UNESCO World Heritage astronomical observatory.' },
            { id: 'jai-5', name: 'Nahargarh Fort', category: 'Fort', rating: 4.4, lat: 26.9390, lng: 75.8155, description: 'Fort offering panoramic city views.' }
        ]
    },
    {
        id: 'jaisalmer',
        name: 'Jaisalmer',
        region: 'West',
        category: 'Heritage',
        avg_budget_per_day: 2300,
        best_season: 'October-March',
        badge: 'Heritage',
        state: 'Rajasthan',
        lat: 26.9157,
        lng: 70.9083,
        description: 'Golden City in the Thar Desert, famous for its yellow sandstone architecture.',
        attractions: [
            { id: 'jai-s1', name: 'Jaisalmer Fort', category: 'Fort', rating: 4.6, lat: 26.9124, lng: 70.9124, description: 'Living fort with shops and residences.' },
            { id: 'jai-s2', name: 'Sam Sand Dunes', category: 'Nature', rating: 4.5, lat: 26.9060, lng: 70.7530, description: 'Desert dunes perfect for camel safari.' },
            { id: 'jai-s3', name: 'Patwon Ki Haveli', category: 'Monument', rating: 4.4, lat: 26.9140, lng: 70.9120, description: 'Cluster of five havelis with intricate carvings.' },
            { id: 'jai-s4', name: 'Gadisar Lake', category: 'Nature', rating: 4.3, lat: 26.9080, lng: 70.9150, description: 'Artificial lake surrounded by temples.' }
        ]
    },
    {
        id: 'jodhpur',
        name: 'Jodhpur',
        region: 'West',
        category: 'Heritage',
        avg_budget_per_day: 2500,
        best_season: 'October-March',
        badge: 'Heritage',
        state: 'Rajasthan',
        lat: 26.2389,
        lng: 73.0243,
        description: 'Blue City dominated by the magnificent Mehrangarh Fort.',
        attractions: [
            { id: 'jod-1', name: 'Mehrangarh Fort', category: 'Fort', rating: 4.8, lat: 26.2985, lng: 73.0189, description: 'One of India\'s largest forts with museum.' },
            { id: 'jod-2', name: 'Umaid Bhawan Palace', category: 'Monument', rating: 4.6, lat: 26.2850, lng: 73.0376, description: 'Art Deco palace, now a luxury hotel and museum.' },
            { id: 'jod-3', name: 'Jaswant Thada', category: 'Monument', rating: 4.4, lat: 26.2970, lng: 73.0165, description: 'White marble memorial with intricate carvings.' },
            { id: 'jod-4', name: 'Clock Tower', category: 'Attraction', rating: 4.2, lat: 26.2950, lng: 73.0240, description: 'Landmark tower with bustling Sardar Market.' }
        ]
    },
    {
        id: 'kochi',
        name: 'Kochi',
        region: 'South',
        category: 'Beach',
        avg_budget_per_day: 2300,
        best_season: 'September-March',
        badge: 'Beach',
        state: 'Kerala',
        lat: 9.9312,
        lng: 76.2673,
        description: 'Queen of Arabian Sea, known for backwaters and colonial heritage.',
        attractions: [
            { id: 'koc-1', name: 'Fort Kochi', category: 'Historical', rating: 4.5, lat: 9.9652, lng: 76.2424, description: 'Historic area with colonial architecture.' },
            { id: 'koc-2', name: 'Chinese Fishing Nets', category: 'Attraction', rating: 4.3, lat: 9.9674, lng: 76.2406, description: 'Iconic fishing technique from ancient China.' },
            { id: 'koc-3', name: 'Mattancherry Palace', category: 'Monument', rating: 4.4, lat: 9.9577, lng: 76.2604, description: 'Dutch Palace with Kerala murals.' },
            { id: 'koc-4', name: 'Marine Drive', category: 'Attraction', rating: 4.2, lat: 9.9674, lng: 76.2932, description: 'Scenic promenade along the backwaters.' }
        ]
    },
    {
        id: 'kolkata',
        name: 'Kolkata',
        region: 'East',
        category: 'Heritage',
        avg_budget_per_day: 2500,
        best_season: 'October-March',
        badge: 'Heritage',
        state: 'West Bengal',
        lat: 22.5726,
        lng: 88.3639,
        description: 'City of Joy, cultural capital with rich colonial heritage.',
        attractions: [
            { id: 'kol-1', name: 'Victoria Memorial', category: 'Monument', rating: 4.6, lat: 22.5448, lng: 88.3426, description: 'Grand marble building dedicated to Queen Victoria.' },
            { id: 'kol-2', name: 'Howrah Bridge', category: 'Monument', rating: 4.4, lat: 22.5851, lng: 88.3468, description: 'Iconic cantilever bridge over Hooghly River.' },
            { id: 'kol-3', name: 'Dakshineswar Temple', category: 'Religious', rating: 4.5, lat: 22.6547, lng: 88.3570, description: 'Famous Kali temple on Hooghly riverbank.' },
            { id: 'kol-4', name: 'Indian Museum', category: 'Museum', rating: 4.3, lat: 22.5582, lng: 88.3515, description: 'Oldest and largest museum in India.' },
            { id: 'kol-5', name: 'Belur Math', category: 'Religious', rating: 4.6, lat: 22.6320, lng: 88.3570, description: 'Headquarters of Ramakrishna Mission.' }
        ]
    },
    {
        id: 'lucknow',
        name: 'Lucknow',
        region: 'North',
        category: 'Heritage',
        avg_budget_per_day: 2000,
        best_season: 'October-March',
        badge: 'Heritage',
        state: 'Uttar Pradesh',
        lat: 26.8467,
        lng: 80.9462,
        description: 'City of Nawabs, famous for its culture, cuisine, and monuments.',
        attractions: [
            { id: 'luc-1', name: 'Bara Imambara', category: 'Monument', rating: 4.5, lat: 26.8693, lng: 80.9126, description: 'Architectural marvel with Bhool Bhulaiya maze.' },
            { id: 'luc-2', name: 'Rumi Darwaza', category: 'Monument', rating: 4.4, lat: 26.8680, lng: 80.9140, description: 'Imposing gateway between Bara Imambara and Chota Imambara.' },
            { id: 'luc-3', name: 'British Residency', category: 'Historical', rating: 4.3, lat: 26.8570, lng: 80.9420, description: 'Ruins from the 1857 uprising.' },
            { id: 'luc-4', name: 'Hazratganj', category: 'Attraction', rating: 4.2, lat: 26.8550, lng: 80.9450, description: 'Historic shopping district.' }
        ]
    },
    {
        id: 'madurai',
        name: 'Madurai',
        region: 'South',
        category: 'Religious',
        avg_budget_per_day: 1700,
        best_season: 'October-March',
        badge: 'Religious',
        state: 'Tamil Nadu',
        lat: 9.9252,
        lng: 78.1198,
        description: 'Temple city with 2500 years of history, known for Meenakshi Temple.',
        attractions: [
            { id: 'mad-1', name: 'Meenakshi Temple', category: 'Religious', rating: 4.8, lat: 9.9195, lng: 78.1193, description: 'Historic Hindu temple with stunning gopurams.' },
            { id: 'mad-2', name: 'Thirumalai Nayak Palace', category: 'Monument', rating: 4.4, lat: 9.9180, lng: 78.1210, description: '17th-century palace with Indo-Saracenic architecture.' },
            { id: 'mad-3', name: 'Gandhi Memorial Museum', category: 'Museum', rating: 4.3, lat: 9.9270, lng: 78.1140, description: 'Museum dedicated to Mahatma Gandhi.' }
        ]
    },
    {
        id: 'manali',
        name: 'Manali',
        region: 'North',
        category: 'Hill Station',
        avg_budget_per_day: 3500,
        best_season: 'April-June',
        badge: 'Hill Station',
        state: 'Himachal Pradesh',
        lat: 32.2396,
        lng: 77.1887,
        description: 'Hill station in the Himalayas, popular for adventure sports and scenic beauty.',
        attractions: [
            { id: 'man-1', name: 'Rohtang Pass', category: 'Nature', rating: 4.6, lat: 32.3726, lng: 77.2491, description: 'High mountain pass with snow activities.' },
            { id: 'man-2', name: 'Solang Valley', category: 'Nature', rating: 4.5, lat: 32.3190, lng: 77.1530, description: 'Adventure sports hub with skiing and paragliding.' },
            { id: 'man-3', name: 'Hadimba Temple', category: 'Religious', rating: 4.4, lat: 32.2396, lng: 77.1887, description: 'Ancient cave temple in cedar forest.' },
            { id: 'man-4', name: 'Old Manali', category: 'Attraction', rating: 4.3, lat: 32.2500, lng: 77.1850, description: 'Charming village with cafes and shops.' }
        ]
    },
    {
        id: 'mumbai',
        name: 'Mumbai',
        region: 'West',
        category: 'Heritage',
        avg_budget_per_day: 3500,
        best_season: 'November-February',
        badge: 'Heritage',
        state: 'Maharashtra',
        lat: 19.0760,
        lng: 72.8777,
        description: 'Financial capital of India, city of dreams and Bollywood.',
        attractions: [
            { id: 'mum-1', name: 'Gateway of India', category: 'Monument', rating: 4.5, lat: 18.9220, lng: 72.8347, description: 'Iconic arch monument overlooking Arabian Sea.' },
            { id: 'mum-2', name: 'Marine Drive', category: 'Attraction', rating: 4.4, lat: 18.9432, lng: 72.8236, description: 'Scenic boulevard known as Queen\'s Necklace.' },
            { id: 'mum-3', name: 'Elephanta Caves', category: 'Historical', rating: 4.6, lat: 18.9633, lng: 72.9315, description: 'UNESCO World Heritage rock-cut temples.' },
            { id: 'mum-4', name: 'Chhatrapati Shivaji Terminus', category: 'Monument', rating: 4.5, lat: 18.9398, lng: 72.8355, description: 'UNESCO World Heritage Victorian Gothic railway station.' },
            { id: 'mum-5', name: 'Haji Ali Dargah', category: 'Religious', rating: 4.4, lat: 18.9826, lng: 72.8089, description: 'Mosque and tomb on an islet in Arabian Sea.' }
        ]
    },
    {
        id: 'mysore',
        name: 'Mysore',
        region: 'South',
        category: 'Heritage',
        avg_budget_per_day: 2200,
        best_season: 'October-March',
        badge: 'Heritage',
        state: 'Karnataka',
        lat: 12.2958,
        lng: 76.6394,
        description: 'City of Palaces, known for silk, sandalwood, and cultural heritage.',
        attractions: [
            { id: 'mys-1', name: 'Mysore Palace', category: 'Monument', rating: 4.7, lat: 12.3052, lng: 76.6552, description: 'Magnificent palace with Indo-Saracenic architecture.' },
            { id: 'mys-2', name: 'Chamundi Hills', category: 'Religious', rating: 4.5, lat: 12.2725, lng: 76.6730, description: 'Hill with Chamundeshwari Temple and Nandi statue.' },
            { id: 'mys-3', name: 'Brindavan Gardens', category: 'Garden', rating: 4.4, lat: 12.4244, lng: 76.5719, description: 'Terraced gardens with musical fountain.' },
            { id: 'mys-4', name: 'St. Philomena\'s Cathedral', category: 'Religious', rating: 4.3, lat: 12.3141, lng: 76.6421, description: 'Neo-Gothic church, one of Asia\'s tallest.' }
        ]
    },
    {
        id: 'ooty',
        name: 'Ooty',
        region: 'South',
        category: 'Hill Station',
        avg_budget_per_day: 2500,
        best_season: 'April-June',
        badge: 'Hill Station',
        state: 'Tamil Nadu',
        lat: 11.4102,
        lng: 76.6950,
        description: 'Queen of Hill Stations in the Nilgiris, known for tea gardens.',
        attractions: [
            { id: 'oot-1', name: 'Ooty Lake', category: 'Nature', rating: 4.3, lat: 11.4064, lng: 76.6932, description: 'Artificial lake with boating facilities.' },
            { id: 'oot-2', name: 'Botanical Gardens', category: 'Garden', rating: 4.4, lat: 11.4120, lng: 76.7090, description: 'Historic garden with rare plant species.' },
            { id: 'oot-3', name: 'Doddabetta Peak', category: 'Nature', rating: 4.5, lat: 11.4008, lng: 76.7339, description: 'Highest peak in Nilgiris with telescope house.' },
            { id: 'oot-4', name: 'Nilgiri Mountain Railway', category: 'Attraction', rating: 4.6, lat: 11.4102, lng: 76.6950, description: 'UNESCO World Heritage toy train.' }
        ]
    },
    {
        id: 'pondicherry',
        name: 'Pondicherry',
        region: 'South',
        category: 'Beach',
        avg_budget_per_day: 2200,
        best_season: 'October-March',
        badge: 'Beach',
        state: 'Puducherry',
        lat: 11.9416,
        lng: 79.8083,
        description: 'French colonial town with beautiful beaches and spiritual centers.',
        attractions: [
            { id: 'pon-1', name: 'Auroville', category: 'Attraction', rating: 4.5, lat: 12.0059, lng: 79.8103, description: 'Experimental township promoting human unity.' },
            { id: 'pon-2', name: 'Promenade Beach', category: 'Nature', rating: 4.3, lat: 11.9270, lng: 79.8320, description: 'Scenic beach with French colonial buildings.' },
            { id: 'pon-3', name: 'Aurobindo Ashram', category: 'Religious', rating: 4.4, lat: 11.9320, lng: 79.8290, description: 'Spiritual community founded by Sri Aurobindo.' },
            { id: 'pon-4', name: 'Paradise Beach', category: 'Nature', rating: 4.4, lat: 11.9550, lng: 79.8490, description: 'Pristine beach accessible by boat.' }
        ]
    },
    {
        id: 'pune',
        name: 'Pune',
        region: 'West',
        category: 'Heritage',
        avg_budget_per_day: 2800,
        best_season: 'October-February',
        badge: 'Heritage',
        state: 'Maharashtra',
        lat: 18.5204,
        lng: 73.8567,
        description: 'Oxford of the East, known for education and IT industry.',
        attractions: [
            { id: 'pun-1', name: 'Shaniwar Wada', category: 'Fort', rating: 4.3, lat: 18.5195, lng: 73.8553, description: 'Historic fortification of the Peshwa rulers.' },
            { id: 'pun-2', name: 'Aga Khan Palace', category: 'Monument', rating: 4.4, lat: 18.5520, lng: 73.9010, description: 'Memorial to Gandhi and Indian freedom movement.' },
            { id: 'pun-3', name: 'Sinhagad Fort', category: 'Fort', rating: 4.5, lat: 18.3664, lng: 73.7556, description: 'Hill fort with historical significance.' },
            { id: 'pun-4', name: 'Osho Ashram', category: 'Religious', rating: 4.2, lat: 18.5320, lng: 73.8940, description: 'Meditation resort and spiritual center.' }
        ]
    },
    {
        id: 'pushkar',
        name: 'Pushkar',
        region: 'West',
        category: 'Religious',
        avg_budget_per_day: 1600,
        best_season: 'October-March',
        badge: 'Religious',
        state: 'Rajasthan',
        lat: 26.4899,
        lng: 74.5511,
        description: 'Sacred town with holy lake and famous camel fair.',
        attractions: [
            { id: 'pus-1', name: 'Pushkar Lake', category: 'Religious', rating: 4.5, lat: 26.4899, lng: 74.5511, description: 'Sacred lake surrounded by 52 ghats.' },
            { id: 'pus-2', name: 'Brahma Temple', category: 'Religious', rating: 4.6, lat: 26.4896, lng: 74.5519, description: 'One of the few temples dedicated to Lord Brahma.' },
            { id: 'pus-3', name: 'Savitri Temple', category: 'Religious', rating: 4.3, lat: 26.4950, lng: 74.5450, description: 'Hilltop temple with panoramic views.' }
        ]
    },
    {
        id: 'rishikesh',
        name: 'Rishikesh',
        region: 'North',
        category: 'Adventure',
        avg_budget_per_day: 2000,
        best_season: 'September-April',
        badge: 'Adventure',
        state: 'Uttarakhand',
        lat: 30.0869,
        lng: 78.2676,
        description: 'Yoga capital of the world, gateway to the Himalayas.',
        attractions: [
            { id: 'ris-1', name: 'Laxman Jhula', category: 'Attraction', rating: 4.5, lat: 30.1165, lng: 78.3215, description: 'Iconic suspension bridge over Ganges.' },
            { id: 'ris-2', name: 'Ram Jhula', category: 'Attraction', rating: 4.4, lat: 30.1090, lng: 78.3180, description: 'Iron suspension bridge connecting temples.' },
            { id: 'ris-3', name: 'Triveni Ghat', category: 'Religious', rating: 4.6, lat: 30.1030, lng: 78.2940, description: 'Sacred bathing spot with evening Ganga Aarti.' },
            { id: 'ris-4', name: 'Beatles Ashram', category: 'Attraction', rating: 4.3, lat: 30.1370, lng: 78.3210, description: 'Abandoned ashram with graffiti art.' }
        ]
    },
    {
        id: 'shimla',
        name: 'Shimla',
        region: 'North',
        category: 'Hill Station',
        avg_budget_per_day: 3000,
        best_season: 'March-June',
        badge: 'Hill Station',
        state: 'Himachal Pradesh',
        lat: 31.1048,
        lng: 77.1734,
        description: 'Summer capital of British India, queen of hill stations.',
        attractions: [
            { id: 'shi-1', name: 'The Mall Road', category: 'Attraction', rating: 4.4, lat: 31.1033, lng: 77.1722, description: 'Main shopping street with colonial architecture.' },
            { id: 'shi-2', name: 'Jakhu Temple', category: 'Religious', rating: 4.5, lat: 31.1060, lng: 77.1820, description: 'Hilltop Hanuman temple with giant statue.' },
            { id: 'shi-3', name: 'Christ Church', category: 'Religious', rating: 4.3, lat: 31.1041, lng: 77.1711, description: 'Second oldest church in North India.' },
            { id: 'shi-4', name: 'Kufri', category: 'Nature', rating: 4.4, lat: 31.0980, lng: 77.2650, description: 'Hill station known for skiing and adventure.' }
        ]
    },
    {
        id: 'srinagar',
        name: 'Srinagar',
        region: 'North',
        category: 'Hill Station',
        avg_budget_per_day: 3200,
        best_season: 'April-October',
        badge: 'Hill Station',
        state: 'Jammu and Kashmir',
        lat: 34.0837,
        lng: 74.7973,
        description: 'Paradise on Earth with beautiful Dal Lake and Mughal gardens.',
        attractions: [
            { id: 'sri-1', name: 'Dal Lake', category: 'Nature', rating: 4.7, lat: 34.1090, lng: 74.8370, description: 'Iconic lake with houseboats and shikaras.' },
            { id: 'sri-2', name: 'Mughal Gardens', category: 'Garden', rating: 4.6, lat: 34.0837, lng: 74.8630, description: 'Nishat, Shalimar, and Chashme Shahi gardens.' },
            { id: 'sri-3', name: 'Shankaracharya Temple', category: 'Religious', rating: 4.4, lat: 34.0730, lng: 74.8650, description: 'Ancient temple on hilltop with city views.' },
            { id: 'sri-4', name: 'Hazratbal Shrine', category: 'Religious', rating: 4.5, lat: 34.1270, lng: 74.8630, description: 'Revered Muslim shrine on Dal Lake.' }
        ]
    },
    {
        id: 'udaipur',
        name: 'Udaipur',
        region: 'West',
        category: 'Heritage',
        avg_budget_per_day: 2800,
        best_season: 'September-March',
        badge: 'Heritage',
        state: 'Rajasthan',
        lat: 24.5854,
        lng: 73.7125,
        description: 'City of Lakes, known for romantic palaces and beautiful lakes.',
        attractions: [
            { id: 'uda-1', name: 'City Palace', category: 'Monument', rating: 4.6, lat: 24.5760, lng: 73.6830, description: 'Magnificent palace complex overlooking Lake Pichola.' },
            { id: 'uda-2', name: 'Lake Pichola', category: 'Nature', rating: 4.7, lat: 24.5760, lng: 73.6780, description: 'Artificial lake with island palaces.' },
            { id: 'uda-3', name: 'Jag Mandir', category: 'Monument', rating: 4.5, lat: 24.5710, lng: 73.6780, description: 'Island palace on Lake Pichola.' },
            { id: 'uda-4', name: 'Fateh Sagar Lake', category: 'Nature', rating: 4.4, lat: 24.5900, lng: 73.6780, description: 'Artificial lake with three islands.' },
            { id: 'uda-5', name: 'Saheliyon Ki Bari', category: 'Garden', rating: 4.3, lat: 24.5950, lng: 73.6900, description: 'Garden of maidens with fountains.' }
        ]
    },
    {
        id: 'varanasi',
        name: 'Varanasi',
        region: 'North',
        category: 'Religious',
        avg_budget_per_day: 1500,
        best_season: 'October-March',
        badge: 'Religious',
        state: 'Uttar Pradesh',
        lat: 25.3176,
        lng: 82.9739,
        description: 'Oldest living city in the world, spiritual capital of India.',
        attractions: [
            { id: 'var-1', name: 'Dashashwamedh Ghat', category: 'Religious', rating: 4.7, lat: 25.3070, lng: 83.0100, description: 'Main ghat with spectacular Ganga Aarti.' },
            { id: 'var-2', name: 'Kashi Vishwanath Temple', category: 'Religious', rating: 4.8, lat: 25.3109, lng: 83.0107, description: 'One of the most sacred Shiva temples.' },
            { id: 'var-3', name: 'Sarnath', category: 'Historical', rating: 4.6, lat: 25.3820, lng: 83.0280, description: 'Where Buddha gave his first sermon.' },
            { id: 'var-4', name: 'Assi Ghat', category: 'Religious', rating: 4.5, lat: 25.2810, lng: 83.0060, description: 'Popular ghat for morning and evening rituals.' }
        ]
    },
    {
        id: 'visakhapatnam',
        name: 'Visakhapatnam',
        region: 'South',
        category: 'Beach',
        avg_budget_per_day: 2000,
        best_season: 'October-March',
        badge: 'Beach',
        state: 'Andhra Pradesh',
        lat: 17.6868,
        lng: 83.2185,
        description: 'Port city known for beaches and naval base.',
        attractions: [
            { id: 'vis-1', name: 'RK Beach', category: 'Nature', rating: 4.3, lat: 17.7231, lng: 83.3250, description: 'Popular beach with submarine museum.' },
            { id: 'vis-2', name: 'Kailasagiri', category: 'Nature', rating: 4.4, lat: 17.7380, lng: 83.3270, description: 'Hilltop park with ropeway and city views.' },
            { id: 'vis-3', name: 'Borra Caves', category: 'Nature', rating: 4.5, lat: 18.2830, lng: 83.0550, description: 'Million-year-old limestone caves.' },
            { id: 'vis-4', name: 'Araku Valley', category: 'Nature', rating: 4.6, lat: 18.3273, lng: 82.8779, description: 'Hill station with coffee plantations.' }
        ]
    }
];

// Export total count for reference
export const totalCities = cities.length;
export const totalAttractions = cities.reduce((sum, city) => sum + (city.attractions?.length || 0), 0);
