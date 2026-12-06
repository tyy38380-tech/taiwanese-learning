'use strict';

const pictures = {
  "moe-8936": [
    "cards-fruit1.jpg",
    0,
    0
  ],
  "moe-877": [
    "cards-fruit1.jpg",
    0,
    1
  ],
  "moe-5078": [
    "cards-fruit1.jpg",
    0,
    2
  ],
  "moe-5085": [
    "cards-fruit1.jpg",
    0,
    3
  ],
  "moe-5087": [
    "cards-fruit1.jpg",
    1,
    0
  ],
  "moe-3227": [
    "cards-fruit1.jpg",
    1,
    1
  ],
  "moe-6646": [
    "cards-fruit1.jpg",
    1,
    2
  ],
  "moe-12106": [
    "cards-fruit1.jpg",
    1,
    3
  ],
  "moe-9599": [
    "cards-fruit1.jpg",
    2,
    0
  ],
  "moe-11322": [
    "cards-fruit1.jpg",
    2,
    1
  ],
  "moe-13042": [
    "cards-fruit1.jpg",
    2,
    2
  ],
  "moe-10598": [
    "cards-fruit1.jpg",
    2,
    3
  ],
  "moe-7447": [
    "cards-fruit1.jpg",
    3,
    0
  ],
  "moe-8491": [
    "cards-fruit1.jpg",
    3,
    1
  ],
  "moe-4220": [
    "cards-fruit1.jpg",
    3,
    2
  ],
  "moe-1994": [
    "cards-fruit1.jpg",
    3,
    3
  ],
  "moe-20302": [
    "cards-fruit2.jpg",
    0,
    0
  ],
  "moe-3218": [
    "cards-fruit2.jpg",
    0,
    1
  ],
  "moe-4614": [
    "cards-fruit2.jpg",
    0,
    2
  ],
  "moe-4586": [
    "cards-fruit2.jpg",
    0,
    3
  ],
  "moe-1350": [
    "cards-fruit2.jpg",
    1,
    0
  ],
  "moe-8120": [
    "cards-fruit2.jpg",
    1,
    1
  ],
  "moe-3645": [
    "cards-fruit2.jpg",
    1,
    2
  ],
  "moe-1135": [
    "cards-fruit2.jpg",
    1,
    3
  ],
  "moe-295": [
    "cards-fruit2.jpg",
    2,
    0
  ],
  "moe-873": [
    "cards-fruit2.jpg",
    2,
    1
  ],
  "moe-1920": [
    "cards-fruit2.jpg",
    2,
    2
  ],
  "moe-5394": [
    "cards-fruit2.jpg",
    2,
    3
  ],
  "moe-8535": [
    "cards-fruit2.jpg",
    3,
    0
  ],
  "moe-7452": [
    "cards-fruit2.jpg",
    3,
    1
  ],
  "moe-8029": [
    "cards-fruit2.jpg",
    3,
    2
  ],
  "moe-4649": [
    "cards-fruit2.jpg",
    3,
    3
  ],
  "moe-541": [
    "cards-fruit3.jpg",
    0,
    0
  ],
  "moe-13021": [
    "cards-fruit3.jpg",
    0,
    1
  ],
  "moe-456": [
    "cards-fruit3.jpg",
    0,
    2
  ],
  "moe-6193": [
    "cards-fruit3.jpg",
    0,
    3
  ],
  "moe-13020": [
    "cards-fruit3.jpg",
    1,
    0
  ],
  "moe-529": [
    "cards-fruit3.jpg",
    1,
    1
  ],
  "moe-1260": [
    "cards-fruit3.jpg",
    1,
    2
  ],
  "moe-2839": [
    "cards-fruit3.jpg",
    1,
    3
  ],
  "moe-9985": [
    "cards-fruit3.jpg",
    2,
    0
  ],
  "moe-12515": [
    "cards-fruit3.jpg",
    2,
    1
  ],
  "moe-9575": [
    "cards-fruit3.jpg",
    2,
    2
  ],
  "moe-4434": [
    "cards-fruit3.jpg",
    2,
    3
  ],
  "moe-13103": [
    "cards-fruit3.jpg",
    3,
    0
  ],
  "moe-11735": [
    "cards-fruit3.jpg",
    3,
    1
  ],
  "moe-12189": [
    "cards-fruit3.jpg",
    3,
    2
  ],
  "moe-1050": [
    "cards-fruit3.jpg",
    3,
    3
  ],
  "moe-6902": [
    "cards-veg1.jpg",
    0,
    0
  ],
  "moe-296": [
    "cards-veg1.jpg",
    0,
    1
  ],
  "moe-12327": [
    "cards-veg1.jpg",
    0,
    2
  ],
  "moe-8974": [
    "cards-veg1.jpg",
    0,
    3
  ],
  "moe-8553": [
    "cards-veg1.jpg",
    1,
    0
  ],
  "moe-4292": [
    "cards-veg1.jpg",
    1,
    1
  ],
  "moe-7830": [
    "cards-veg1.jpg",
    1,
    2
  ],
  "moe-5485": [
    "cards-veg1.jpg",
    1,
    3
  ],
  "moe-9891": [
    "cards-veg1.jpg",
    2,
    0
  ],
  "moe-4464": [
    "cards-veg1.jpg",
    2,
    1
  ],
  "moe-4477": [
    "cards-veg1.jpg",
    2,
    2
  ],
  "moe-5418": [
    "cards-veg1.jpg",
    2,
    3
  ],
  "moe-4465": [
    "cards-veg1.jpg",
    3,
    0
  ],
  "moe-8970": [
    "cards-veg1.jpg",
    3,
    1
  ],
  "moe-3408": [
    "cards-veg1.jpg",
    3,
    2
  ],
  "moe-11321": [
    "cards-veg1.jpg",
    3,
    3
  ],
  "moe-7517": [
    "cards-veg2.jpg",
    0,
    0
  ],
  "moe-3414": [
    "cards-veg2.jpg",
    0,
    1
  ],
  "moe-6897": [
    "cards-veg2.jpg",
    0,
    2
  ],
  "moe-8975": [
    "cards-veg2.jpg",
    0,
    3
  ],
  "moe-538": [
    "cards-veg2.jpg",
    1,
    0
  ],
  "moe-2747": [
    "cards-veg2.jpg",
    1,
    1
  ],
  "moe-6554": [
    "cards-veg2.jpg",
    1,
    2
  ],
  "moe-1458": [
    "cards-veg2.jpg",
    1,
    3
  ],
  "moe-8940": [
    "cards-veg2.jpg",
    2,
    0
  ],
  "moe-5465": [
    "cards-veg2.jpg",
    2,
    1
  ],
  "moe-2885": [
    "cards-veg2.jpg",
    2,
    2
  ],
  "moe-7031": [
    "cards-veg2.jpg",
    2,
    3
  ],
  "moe-7346": [
    "cards-veg2.jpg",
    3,
    0
  ],
  "moe-8945": [
    "cards-veg2.jpg",
    3,
    1
  ],
  "moe-5257": [
    "cards-veg2.jpg",
    3,
    2
  ],
  "moe-3472": [
    "cards-veg2.jpg",
    3,
    3
  ],
  "moe-11332": [
    "cards-veg3.jpg",
    0,
    0
  ],
  "moe-5642": [
    "cards-veg3.jpg",
    0,
    1
  ],
  "moe-4600": [
    "cards-veg3.jpg",
    0,
    2
  ],
  "moe-5419": [
    "cards-veg3.jpg",
    1,
    0
  ],
  "moe-6869": [
    "cards-veg3.jpg",
    1,
    1
  ],
  "moe-8756": [
    "cards-veg3.jpg",
    1,
    2
  ],
  "moe-4528": [
    "cards-veg3.jpg",
    1,
    3
  ],
  "moe-1876": [
    "cards-veg3.jpg",
    2,
    0
  ],
  "moe-5455": [
    "cards-veg3.jpg",
    2,
    1
  ],
  "moe-5090": [
    "cards-veg3.jpg",
    2,
    2
  ],
  "moe-305": [
    "cards-veg3.jpg",
    2,
    3
  ],
  "moe-8704": [
    "cards-veg3.jpg",
    3,
    0
  ],
  "moe-10798": [
    "cards-veg3.jpg",
    3,
    1
  ],
  "moe-5161": [
    "cards-veg3.jpg",
    3,
    2
  ],
  "moe-12346": [
    "cards-veg3.jpg",
    3,
    3
  ],
  "moe-13201": [
    "cards-living1.jpg",
    0,
    0
  ],
  "moe-4729": [
    "cards-living1.jpg",
    0,
    1
  ],
  "moe-5764": [
    "cards-living1.jpg",
    0,
    2
  ],
  "moe-10891": [
    "cards-living1.jpg",
    0,
    3
  ],
  "moe-2534": [
    "cards-living1.jpg",
    1,
    0
  ],
  "moe-8648": [
    "cards-living1.jpg",
    1,
    1
  ],
  "moe-9591": [
    "cards-living1.jpg",
    1,
    2
  ],
  "moe-6643": [
    "cards-living1.jpg",
    1,
    3
  ],
  "moe-7772": [
    "cards-living1.jpg",
    2,
    0
  ],
  "moe-5016": [
    "cards-living1.jpg",
    2,
    1
  ],
  "moe-4208": [
    "cards-living1.jpg",
    2,
    2
  ],
  "moe-7957": [
    "cards-living1.jpg",
    2,
    3
  ],
  "moe-2517": [
    "cards-living1.jpg",
    3,
    0
  ],
  "moe-5149": [
    "cards-living1.jpg",
    3,
    1
  ],
  "moe-12625": [
    "cards-living1.jpg",
    3,
    2
  ],
  "moe-14579": [
    "cards-living1.jpg",
    3,
    3
  ],
  "moe-9664": [
    "cards-living2.jpg",
    0,
    0
  ],
  "moe-6998": [
    "cards-living2.jpg",
    0,
    1
  ],
  "moe-14257": [
    "cards-living2.jpg",
    0,
    2
  ],
  "moe-7101": [
    "cards-living2.jpg",
    0,
    3
  ],
  "moe-5022": [
    "cards-living2.jpg",
    1,
    0
  ],
  "moe-8471": [
    "cards-living2.jpg",
    1,
    1
  ],
  "moe-2232": [
    "cards-living2.jpg",
    1,
    2
  ],
  "moe-7030": [
    "cards-living2.jpg",
    1,
    3
  ],
  "moe-518": [
    "cards-living2.jpg",
    2,
    0
  ],
  "moe-13231": [
    "cards-living2.jpg",
    3,
    0
  ],
  "moe-9521": [
    "cards-living2.jpg",
    3,
    3
  ],
  "goat": [
    "cards-animal.jpg",
    0,
    0
  ],
  "moe-11783": [
    "cards-animal.jpg",
    0,
    1
  ],
  "moe-6190": [
    "cards-animal.jpg",
    0,
    2
  ],
  "moe-6179": [
    "cards-animal.jpg",
    0,
    3
  ],
  "moe-5655": [
    "cards-animal.jpg",
    1,
    0
  ],
  "moe-2019": [
    "cards-animal.jpg",
    1,
    1
  ],
  "moe-12607": [
    "cards-animal.jpg",
    1,
    2
  ],
  "moe-13421": [
    "cards-animal.jpg",
    1,
    3
  ],
  "moe-9989": [
    "cards-animal.jpg",
    2,
    0
  ],
  "moe-874": [
    "cards-animal.jpg",
    2,
    1
  ],
  "moe-12117": [
    "cards-animal.jpg",
    2,
    2
  ],
  "moe-6452": [
    "cards-animal.jpg",
    2,
    3
  ],
  "moe-12601": [
    "cards-animal.jpg",
    3,
    0
  ],
  "moe-1969": [
    "cards-animal.jpg",
    3,
    1
  ],
  "moe-6315": [
    "cards-animal.jpg",
    3,
    2
  ],
  "moe-13012": [
    "cards-animal.jpg",
    3,
    3
  ],
  "moe-5084": [
    "cards-extra.jpg",
    0,
    0
  ],
  "moe-6100": [
    "cards-extra.jpg",
    0,
    1
  ],
  "moe-1966": [
    "cards-extra.jpg",
    0,
    2
  ],
  "moe-7810": [
    "cards-extra.jpg",
    0,
    3
  ],
  "moe-5640": [
    "cards-extra.jpg",
    1,
    0
  ],
  "moe-12759": [
    "cards-extra.jpg",
    1,
    1
  ],
  "moe-12844": [
    "cards-extra.jpg",
    1,
    2
  ],
  "moe-7163": [
    "cards-extra.jpg",
    1,
    3
  ],
  "moe-11357": [
    "cards-extra.jpg",
    2,
    0
  ],
  "moe-4367": [
    "cards-extra.jpg",
    2,
    1
  ],
  "moe-11333": [
    "cards-extra.jpg",
    2,
    2
  ],
  "moe-6215": [
    "cards-extra.jpg",
    2,
    3
  ],
  "moe-12764": [
    "cards-extra.jpg",
    3,
    0
  ],
  "moe-12093": [
    "cards-extra.jpg",
    3,
    1
  ],
  "moe-13407": [
    "cards-extra.jpg",
    3,
    2
  ],
  "moe-1063": [
    "cards-extra.jpg",
    3,
    3
  ]
};

const captionedPictures = new Set(["moe-4614", "moe-4586", "moe-8120", "moe-1135", "moe-295", "moe-873", "moe-1920", "moe-5394", "moe-8535", "moe-7452", "moe-8029", "moe-4649", "moe-541", "moe-13021", "moe-456", "moe-6193", "moe-296", "moe-8553", "moe-4292", "moe-4464", "moe-4477", "moe-8970", "moe-2747", "moe-6554", "moe-7346", "moe-8945", "moe-11332", "moe-5642", "moe-6179", "moe-6190"]);
