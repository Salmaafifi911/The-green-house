document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.querySelector('.main-search-input');
    const resultsGrid = document.getElementById('results-grid');

    const allPlants = [
        // --- MEDICINAL PLANTS (medicinal-plants.html) ---
        { name: "Lavender", scientific: "Lavandula angustifolia", page: "medicinal-plants.html", img: "images/medicine/Lavandula angustifolia.jpg", category: "Medicinal Sanctuary" },
        { name: "Chamomile", scientific: "Matricaria chamomilla", page: "medicinal-plants.html", img: "images/medicine/Matricaria chamomilla.jpg", category: "Medicinal Sanctuary" },
        { name: "Sage", scientific: "Salvia officinalis", page: "medicinal-plants.html", img: "images/medicine/Salvia officinalis.jpg", category: "Medicinal Sanctuary" },
        { name: "Spearmint", scientific: "Mentha spicata", page: "medicinal-plants.html", img: "images/medicine/Mentha spicata.jpg", category: "Medicinal Sanctuary" },
        { name: "Basil", scientific: "Ocimum basilicum", page: "medicinal-plants.html", img: "images/medicine/Ocimum basilicum.jpg", category: "Medicinal Sanctuary" },
        { name: "Lemongrass", scientific: "Cymbopogon citratus", page: "medicinal-plants.html", img: "images/medicine/Cymbopogon citratus.jpg", category: "Medicinal Sanctuary" },
        { name: "Aloe Vera", scientific: "Aloe vera", page: "medicinal-plants.html", img: "images/medicine/Aloe vera.jpg", category: "Medicinal Sanctuary" },
        { name: "Thyme", scientific: "Thymus vulgaris", page: "medicinal-plants.html", img: "images/medicine/Thymus vulgaris.jpg", category: "Medicinal Sanctuary" },
        { name: "Rosemary", scientific: "Rosmarinus officinalis", page: "medicinal-plants.html", img: "images/medicine/Rosmarinus officinalis.jpg", category: "Medicinal Sanctuary" },
        { name: "Rose Geranium", scientific: "Pelargonium graveolens", page: "medicinal-plants.html", img: "images/medicine/Pelargonium graveolens.jpg", category: "Medicinal Sanctuary" },
        { name: "Purple Basil", scientific: "Ocimum basilicum purpurascens", page: "medicinal-plants.html", img: "images/medicine/Ocimum basilicum purpurascens.jpg", category: "Medicinal Sanctuary" },

        // --- ROMAN SPACE (explore-plants.html) ---
        { name: "Tricolor Dracaena", scientific: "Dracaena marginata tricolor", page: "explore-plants.html", img: "images/roman/Dracaena marginata tricolor.jpg", category: "Roman Space" },
        { name: "Corn Plant", scientific: "Dracaena fragrans massangeana", page: "explore-plants.html", img: "images/roman/Dracaena fragrans massangeana.jpg", category: "Roman Space" },
        { name: "Warneckii", scientific: "Dracaena deremensis warneckii", page: "explore-plants.html", img: "images/roman/Dracaena deremensis warneckii.jpg", category: "Roman Space" },
        { name: "Compacta", scientific: "Dracaena fragrans compacta", page: "explore-plants.html", img: "images/roman/Dracaena fragrans compacta.jpg", category: "Roman Space" },
        { name: "Florida Beauty", scientific: "Dracaena surculosa Florida Beauty", page: "explore-plants.html", img: "images/roman/Dracaena surculosa Florida Beauty.jpg", category: "Roman Space" },
        { name: "Papyrus", scientific: "Cyperus papyrus", page: "explore-plants.html", img: "images/roman/Cyperus papyrus.jpg", category: "Roman Space" },
        { name: "White Water Lily", scientific: "Nymphaea alba", page: "explore-plants.html", img: "images/roman/Nymphaea alba.jpg", category: "Roman Space" },
        { name: "Tailflower", scientific: "Anthurium andraeanum", page: "explore-plants.html", img: "images/roman/Anthurium andraeanum.jpg", category: "Roman Space" },
        { name: "Blue Lotus", scientific: "Nymphaea caerulea", page: "explore-plants.html", img: "images/roman/Nymphaea caerulea.jpg", category: "Roman Space" },
        { name: "Croton", scientific: "Codiaeum variegatum", page: "explore-plants.html", img: "images/roman/Codiaeum variegatum.jpg", category: "Roman Space" },
        { name: "Common Polypody", scientific: "Polypodium vulgare", page: "explore-plants.html", img: "images/roman/Polypodium vulgare.jpg", category: "Roman Space" },
        { name: "Sword Fern", scientific: "Nephrolepis exaltata", page: "explore-plants.html", img: "images/roman/Nephrolepis exaltata.jpg", category: "Roman Space" },
        { name: "White Lily of the Nile", scientific: "Agapanthus africanus Albus", page: "explore-plants.html", img: "images/roman/Agapanthus africanus Albus.jpg", category: "Roman Space" },
        { name: "African Lily", scientific: "Agapanthus praecox", page: "explore-plants.html", img: "images/roman/Agapanthus praecox.jpg", category: "Roman Space" },
        { name: "Dumb Cane", scientific: "Dieffenbachia seguine", page: "explore-plants.html", img: "images/roman/Dieffenbachia seguine.jpg", category: "Roman Space" },
        { name: "Chinese Evergreen", scientific: "Aglaonema commutatum", page: "explore-plants.html", img: "images/roman/Aglaonema commutatum.jpg", category: "Roman Space" },

        // --- SUMMER COLLECTION (summer.html) ---
        { name: "Sunflower", scientific: "Helianthus annuus", page: "summer.html", img: "images/summer/Helianthus annuus.jpg", category: "Summer" },
        { name: "Petunia", scientific: "Petunia", page: "summer.html", img: "images/summer/Petunia.jpg", category: "Summer" },
        { name: "Zinnia", scientific: "Zinnia elegans", page: "summer.html", img: "images/summer/Zinnia elegans.jpg", category: "Summer" },
        { name: "Phlox", scientific: "Phlox", page: "summer.html", img: "images/summer/phlox.jpg", category: "Summer" },
        { name: "Gazania", scientific: "Gazania rigens", page: "summer.html", img: "images/summer/Gazania rigens.jpg", category: "Summer" },
        { name: "Arabian Jasmine", scientific: "Jasminum sambac", page: "summer.html", img: "images/summer/Jasminum sambac.jpg", category: "Summer" },

        // --- WINTER COLLECTION (winter.html) ---
        { name: "Wild Pansy", scientific: "Viola tricolor", page: "winter.html", img: "images/winter/Viola tricolor.jpg", category: "Winter" },
        { name: "Cyclamen", scientific: "Cyclamen", page: "winter.html", img: "images/winter/Cyclamen.jpg", category: "Winter" },
        { name: "Winter Narcissus", scientific: "Narcissus", page: "winter.html", img: "images/winter/narcissus.jpg", category: "Winter" },
        { name: "English Ivy", scientific: "Hedera helix", page: "winter.html", img: "images/winter/hedera helix.jpg", category: "Winter" },
        { name: "Poinsettia", scientific: "Euphorbia", page: "winter.html", img: "images/winter/Euphorbia.jpg", category: "Winter" },

        // --- AUTUMN COLLECTION (autumn.html) ---
        { name: "Marigolds", scientific: "Tagetes", page: "autumn.html", img: "images/autumn/Tagetes.jpg", category: "Autumn" },
        { name: "Canna Lily", scientific: "Canna indica", page: "autumn.html", img: "images/autumn/Canna indica.jpg", category: "Autumn" },
        { name: "Yellow Chrysanthemum", scientific: "Yellow chrysanthemum", page: "autumn.html", img: "images/autumn/Yellow chrysanthemum.jpg", category: "Autumn" },
        { name: "Aster", scientific: "Aster", page: "autumn.html", img: "images/autumn/aster.jpg", category: "Autumn" },
        { name: "Dahlia", scientific: "Dahlia", page: "autumn.html", img: "images/autumn/dahlia.jpg", category: "Autumn" },
        { name: "Dwarf Sunflower", scientific: "Helianthus dwarf", page: "autumn.html", img: "images/autumn/Helianthus dwarf.jpg", category: "Autumn" },

        // --- SPRING COLLECTION (spring.html) ---
        { name: "Tulip", scientific: "Tulipa", page: "spring.html", img: "images/tulipa.jpg", category: "Spring" },
        { name: "Rose", scientific: "Rosa", page: "spring.html", img: "images/spring/Rosa.jpg", category: "Spring" },
        { name: "Chrysanthemum", scientific: "Chrysanthemum", page: "spring.html", img: "images/spring/Chrysanthemum.jpg", category: "Spring" },
        { name: "Narcissus", scientific: "Narcissus", page: "spring.html", img: "images/spring/Narcissus.jpg", category: "Spring" },
        { name: "Pot Marigold", scientific: "Calendula officinalis", page: "spring.html", img: "images/spring/Calendula officinalis.jpg", category: "Spring" },
        { name: "Lilium", scientific: "Lilium", page: "spring.html", img: "images/spring/Lilium.jpg", category: "Spring" },
        { name: "Aster", scientific: "Aster", page: "spring.html", img: "images/spring/Aster.jpg", category: "Spring" },
        { name: "Carnation", scientific: "Dianthus caryophyllus", page: "spring.html", img: "images/spring/Dianthus caryophyllus.jpg", category: "Spring" }
    ];

    searchInput.addEventListener('input', (e) => {
        const value = e.target.value.toLowerCase().trim();
        resultsGrid.innerHTML = ''; 

        if (value.length > 0) {
            const filtered = allPlants.filter(plant => 
                plant.name.toLowerCase().includes(value) || 
                plant.scientific.toLowerCase().includes(value)
            );

            if (filtered.length > 0) {
                filtered.forEach(plant => {
                   
                    let tagClass = '';
                    if(plant.category === 'Summer') tagClass = 'bg-warning text-dark';
                    else if(plant.category === 'Winter') tagClass = 'bg-info text-white';
                    else if(plant.category === 'Autumn') tagClass = 'bg-danger text-white';
                    else if(plant.category === 'Spring') tagClass = 'bg-success text-white';
                    else if(plant.category === 'Roman Space') tagClass = 'roman-tag';

                    const card = `
                        <div class="col-md-6 col-lg-4 animate-in">
                            <div class="result-item-card">
                                <div class="result-img">
                                    <img src="${plant.img}" alt="${plant.name}" onerror="this.src='images/placeholder.jpg'">
                                    <span class="location-tag ${tagClass}">${plant.category}</span>
                                </div>
                                <div class="result-info">
                                    <h3>${plant.scientific}</h3>
                                    <p>${plant.name}</p>
                                    <a href="${plant.page}" class="go-link">View in Collection →</a>
                                </div>
                            </div>
                        </div>
                    `;
                    resultsGrid.innerHTML += card;
                });
            } else {
                resultsGrid.innerHTML = '<div class="col-12 text-center mt-5"><p>No botanical treasures found with that name.</p></div>';
            }
        }
    });
});