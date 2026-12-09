/* ============================================================
   PRODUCT DATA
   Single source of truth for the product catalogue.
   Used by: teaser on index.html (random 6), future features.
   ============================================================ */

const PRODUCTS = [
    /* ---------- TUFTED ---------- */
    { id: 'product1',  category: 'tufted', price: 'R 350.00',  image: 'hand-tufted-lightsaber-keyboard-armrest-pad-in-use-Mustafar.webp', title: 'Hand-Tufted Lightsabre Keyboard Armrest', desc: 'Sith-red lightsaber armrest pad for your desk setup.', page: 'hand-tufted-lightsabre-keyboard-armrest.html' },
    { id: 'product2',  category: 'tufted', price: 'R 1250.00', image: 'naruto_akatsuki_cloud_rug.webp', title: 'Handmade Tufted Naruto Cloud Akatsuki Rug', desc: 'Hand-tufted homage to the iconic Akatsuki cloud.', page: 'naruto-cloud-akatsuki-rug.html' },
    { id: 'product3',  category: 'tufted', price: 'R 1250.00', image: 'DarthVader_Tufted_Rug.webp', title: 'Handmade Tufted Darth Vader Rug', desc: 'A bold tribute to the Dark Side, tufted by hand.', page: 'darth-vader-rug.html' },
    { id: 'product4',  category: 'tufted', price: 'R 1250.00', image: 'StarWars_StormTrooper_TuftedRug.webp', title: 'Handmade Tufted Stormtrooper Rug', desc: 'Iconic Stormtrooper helmet rug for fans and collectors.', page: 'stormtrooper-rug.html' },
    { id: 'product27', category: 'tufted', price: 'R 1250.00', image: 'Hand-Tufted-One-Piece-Rug-Straw-Hat-Pirates-Carpet-Anime-Luffy-Floor-Mat.webp', title: 'Handmade Tufted Straw Hat Jolly Roger Rug', desc: 'One Piece tribute for any anime den.', page: 'straw-hat-jolly-roger-rug.html' },
    { id: 'product28', category: 'tufted', price: 'R 1250.00', image: 'Hand-Tufted-Gengar-Rug-Pokemon-Plush-Carpet-Ghost-Type-Fan-Art.webp', title: 'Handmade Tufted Gengar Rug', desc: 'Plush Ghost-type fan art for your gaming room.', page: 'gengar-rug.html' },
    { id: 'product29', category: 'tufted', price: 'R 1250.00', image: 'TMNT-Leonardo-Rug-Retro-90s-Turtle-Squad-Floor-Art-Handmade-Decor.webp', title: 'Handmade Tufted TMNT Leo Rug', desc: 'Radical turtle power for your floor.', page: 'tmnt-leo-rug.html' },
    { id: 'product31', category: 'tufted', price: 'R 1250.00', image: 'Kuromi_Hand_Tufted_Rug_01.webp', title: 'Kuromi Hand-Tufted Rug', desc: 'Cheeky gothic charm for your decor.', page: 'kuromi-rug.html' },

    /* ---------- BLOCK PRINTED ---------- */
    { id: 'product5',  category: 'BPrint', price: 'R 250.00', image: 'Xenomorph_Tshirt.webp', title: 'Xenomorph Alien T-Shirt – Hand-Carved Stamp Print', desc: 'Hand-carved stamp print on soft cotton.', page: 'xenomorph-alien-t-shirt.html' },
    { id: 'product6',  category: 'BPrint', price: 'R 250.00', image: 'Blanka-Street-Fighter-T-Shirt-Red-Block-Printed-Retro-Gamer-Tee-Large-edited_001.webp', title: 'Blanka Street Fighter T-Shirt', desc: 'Retro gamer tee, block printed linocut style.', page: 'blanka-street-fighter-t-shirt.html' },
    { id: 'product7',  category: 'BPrint', price: 'R 250.00', image: 'Frankenstein-horror-tshirt-block-print-linocut-style-bangarangcrafts-01.webp', title: 'Hand-Printed Frankenstein T-Shirt', desc: 'Classic horror in vintage woodcut style.', page: 'frankenstein-t-shirt.html' },
    { id: 'product30', category: 'BPrint', price: 'R 250.00', image: 'hellcat_logo_03.webp', title: 'Hand-Printed Hellcat T-Shirt', desc: 'Artisan block print with a bold edge.', page: 'hellcat-t-shirt.html' },
    { id: 'product35', category: 'BPrint', price: 'R 250.00', image: 'Nosferatu-vampire-horror-tshirt-block-print-linocut-style-bangarangcrafts_003.webp', title: 'Hand-Printed Nosferatu Horror T-Shirt', desc: 'Classic horror aesthetics, lino-cut style.', page: 'nosferatu-horror-t-shirt.html' },
    { id: 'product8',  category: 'BPrint', price: 'R 250.00', image: 'Red-hand-printed-skull-block-print-tshirt-001.webp', title: 'Hand-Printed Skull T-Shirt', desc: 'Gothic streetwear, one print at a time.', page: 'skull-t-shirt.html' },
    { id: 'product39', category: 'BPrint', price: 'R 250.00', image: 'viking-skal-tshirt-block-print-linocut-style-bangarangcrafts-zoom.webp', title: 'Hand-Printed Viking "SKÅL" T-Shirt', desc: 'Celebrate the spirit of the north.', page: 'viking-skal-t-shirt.html' },
    { id: 'product41', category: 'BPrint', price: 'R 250.00', image: 'saufen-und-raufen-viking-tshirt-block-print-linocut-style-bangarangcrafts_b6209579-279a-45f5-83fa-7d326705ef8c.webp', title: 'Hand-Printed "Saufen und Raufen" Viking T-Shirt', desc: 'Drink and brawl, Viking style.', page: 'saufen-und-raufen-t-shirt.html' },
    { id: 'product51', category: 'BPrint', price: 'R 250.00', image: 'ramen-head-skull-t-shirt-block-print.webp', title: 'Hand-Printed Ramen-Head Skull T-Shirt', desc: 'A bold skull filled with steaming ramen, hand printed on cotton.', page: 'ramen-head-skull-t-shirt.html' },
	{ id: 'product36', category: 'BPrint', price: 'R 100.00', image: 'nosferatu-horror-tote-bag-linocut-print-handmade-gothic-accessory-01.webp', title: 'Hand-Printed Nosferatu Tote Bag', desc: 'Timeless horror style for every day.', page: 'nosferatu-tote-bag.html' },
    { id: 'product37', category: 'BPrint', price: 'R 65.00', image: 'goblin-dice-bag-dnd-drawstring-handprinted-ttrpg-accessory_01.webp', title: 'Hand-Printed Goblin Dice Bag', desc: 'A grinning goblin for your dice hoard.', page: 'goblin-dice-bag.html' },
    { id: 'product38', category: 'BPrint', price: 'R 65.00', image: 'Witch-dice-bag-dnd-drawstring-handprinted-ttrpg-accessory_02.webp', title: 'Hand-Printed Witch and Cat Dice Bag', desc: 'A touch of magic for tabletop adventures.', page: 'witch-cat-dice-bag.html' },

    /* ---------- CLAY ---------- */
    { id: 'product48', category: 'Clay', price: 'R 65.00', image: 'Protia002.webp', title: 'Handmade Clay Trinket Tray – Protea Block Print', desc: 'Individually handmade tray with a Protea design.', page: 'clay-tray-protea.html' },
    { id: 'product49', category: 'Clay', price: 'R 65.00', image: 'Sunbird002.webp', title: 'Handmade Clay Trinket Tray – Sunbird Block Print', desc: 'Individually handmade tray with a Sunbird design.', page: 'clay-tray-sunbird.html' },
    { id: 'product50', category: 'Clay', price: 'R 65.00', image: 'Whale002.webp', title: 'Handmade Clay Trinket Tray – Whale Block Print', desc: 'Individually handmade tray with a Whale design.', page: 'clay-tray-whale.html' },

    /* ---------- CEMENT CRAFTS ---------- */
    { id: 'product9',  category: 'CCrafts', price: 'R 150.00', image: 'Groot02.webp', title: 'Groot Planter Pot', desc: 'Rustic small concrete planter for indoor or outdoor.', page: 'groot-planter-pot.html' },
    { id: 'product10', category: 'CCrafts', price: 'R 100.00', image: 'Skull01.webp', title: 'Mini Skull Cement Planter Pot', desc: 'Individually cast rustic mini planter.', page: 'mini-skull-cement-planter-pot.html' },
    { id: 'product11', category: 'CCrafts', price: 'R 100.00', image: 'bbs003.webp', title: 'Mini Bulbasaur Cement Planter', desc: 'Pokémon succulent pot, cast and inspected by hand.', page: 'mini-bulbasaur-cement-planter.html' },
    { id: 'product12', category: 'CCrafts', price: 'R 60.00', image: 'skull_cement_ashtray_01.webp', title: 'Skull Cement Ashtray', desc: 'Rustic charm with a blend of indoor and outdoor appeal.', page: 'skull-cement-ashtray.html' },
    { id: 'product13', category: 'CCrafts', price: 'R 80.00', image: 'Twist003.webp', title: 'Twisted Concrete Planter', desc: 'Modern geometric concrete planter.', page: 'twisted-concrete-planter.html' },
    { id: 'product14', category: 'CCrafts', price: 'R 60.00',  image: 'Round+Tray004.webp', title: 'Round+Tray Concrete Planter', desc: 'Smooth industrial finish, modern decor.', page: 'round-tray-concrete-planter.html' },
    { id: 'product15', category: 'CCrafts', price: 'R 100.00', image: 'x3Hex004.webp', title: 'X3 Hex Concrete Planters', desc: 'Set of three geometric hex planters.', page: 'x3-hex-concrete-planters.html' },
    { id: 'product16', category: 'CCrafts', price: 'R 100.00', image: 'x4Honey005.webp', title: 'X4 Honeycomb Concrete Planters', desc: 'Set of four honeycomb planters.', page: 'x4-honeycomb-concrete-planters.html' },

    /* ---------- 3D-PRINTED ---------- */
    { id: 'product17', category: 'CCrafts', price: 'R 250.00', image: 'DartVader02.webp', title: 'Mini Darth Vader Planter', desc: '3D-printed shell with a modern twist.', page: 'mini-darth-vader-planter.html' },
    { id: 'product19', category: 'CCrafts', price: 'R 250.00', image: 'CloneTrooper 03.webp', title: 'Mini Clone Trooper Planter', desc: '3D printed planter for indoor or outdoor.', page: 'mini-clone-trooper-planter.html' },
    { id: 'product20', category: 'CCrafts', price: 'R 250.00', image: 'Yoda003.webp', title: 'Mini Yoda Planter Pot', desc: 'A little Force for your plants.', page: 'mini-yoda-planter-pot.html' },
    { id: 'product21', category: 'CCrafts', price: 'R 350.00', image: 'upscaled-skull-planter-pot-green-white-3d-print-concrete.webp', title: 'Large Skull Planter Pot', desc: '3D printed outer shell filled with solid concrete.', page: 'large-skull-planter-pot.html' },
    { id: 'product22', category: 'CCrafts', price: 'R 350.00', image: 'BS001-removebg-preview.webp', title: 'Large Bulbasaur Planter Pot', desc: '3D printed outer shell filled with solid concrete.', page: 'large-bulbasaur-planter-pot.html' },
    { id: 'product18', category: 'CCrafts', price: 'R 150.00', image: 'hex-cement-display-tile-display.webp', title: 'Hex Cement Display Tiles', desc: 'Handcrafted hex tiles with embedded 3D designs.', page: 'hex-cement-display-tiles.html' },
    { id: 'product23', category: '3dPrint', price: 'R 60.00', image: 'oversized-3d-printed-d20-dice-unique-giant-gaming-accessory-for-d-d-rpgs-collectors-multi-colored.webp', title: 'Oversized 3D-Printed D20 Dice', desc: 'Giant D20 for D&D, RPGs and collectors.', page: 'oversized-d20-dice.html' },

    /* ---------- DIGITAL (STL FILES) ---------- */
    { id: 'product24', category: 'Digi', price: 'R 250.00', image: 'Hex Pot Mould001.webp', title: 'Hex Pot Mould (STL Files)', desc: 'STL files for faceted geometric planters.', page: 'hex-pot-mould-stl.html' },
    { id: 'product25', category: 'Digi', price: 'R 250.00', image: 'HCD001.webp', title: 'Honeycomb Mould (STL Files)', desc: 'STL files for honeycomb concrete planters.', page: 'honeycomb-mould-stl.html' },
    { id: 'product26', category: 'Digi', price: 'R 250.00', image: '001.webp', title: 'Bonsai Mould (STL Files)', desc: 'STL files for a sleek bonsai planter.', page: 'bonsai-mould-stl.html' },
    { id: 'product34', category: 'Digi', price: 'R 0.00', image: '(STL File)eco-friendly-3d-printed-planter-kit-card-recyclable-indoor-garden-pot.webp', title: 'Planter Kit Card (STL Files)', desc: 'Folds into a sturdy mini planter pot.', page: 'planter-kit-card-stl.html' },
    { id: 'product40', category: 'Digi', price: 'R 0.00', image: 'The Ring Of Power Coaster Holder.webp', title: 'The Ring Of Power Coaster Holder (STL Files)', desc: 'Fantasy-inspired coaster holder.', page: 'ring-of-power-coaster-holder-stl.html' },
    { id: 'product43', category: 'Digi', price: 'R 0.00', image: 'Web-Button.webp', title: 'Spider Web Button (STL Files)', desc: 'High-quality STL for a spider web button.', page: 'spider-web-button-stl.html' },
    { id: 'product44', category: 'Digi', price: 'R 0.00', image: 'Skull-Button.webp', title: 'Skull Button (STL Files)', desc: 'Stylized skull button for DIY fashion.', page: 'skull-button-stl.html' },
    { id: 'product46', category: 'Digi', price: 'R 0.00', image: 'card-size-money-clip-3d-printable-stl-minimalist-wallet-bangarangcrafts-004.webp', title: 'Card Size Money Clip (STL Files)', desc: 'Ultra-slim minimalist wallet print.', page: 'card-size-money-clip-stl.html' },
    { id: 'product47', category: 'Digi', price: 'R 0.00', image: 'Warrior2.webp', title: 'Medieval Knight Warrior (STL Files)', desc: 'Detailed knight miniature, ready to print.', page: 'medieval-knight-warrior-stl.html' },
	    { id: 'product52', category: 'Digi', price: 'R 0.00', image: 'Angel01.webp', title: 'Stained Glass Style Hanging Christmas Angel (STL Files)', desc: 'A double-sided, 3D printable Christmas angel designed to look like stained glass.', page: 'hanging-christmas-angel-stl.html' },
];
