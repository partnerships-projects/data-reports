/* Every number on the example page. All of it is made up: home baking, invented brands, invented creators. */
window.REPORT = {
  "header": {
    "eyebrow": "Home baking, 2026",
    "title": "Home baking on social media",
    "lede": "Posts about home baking on Instagram, TikTok and YouTube from 1 December 2025 to 30 November 2026: how big the conversation is, who posts, which brands show up and who is watching.",
    "chips": [
      {"v":"432K","l":"posts"},
      {"v":"86.4K","l":"creators"},
      {"v":"2.4B","l":"views"}
    ],
    "nav": [
      {"href":"#findings","label":"Key findings"},
      {"href":"#conversation","label":"The conversation"},
      {"href":"#creators","label":"Creators"},
      {"href":"#brands","label":"Brands"},
      {"href":"#sentiment","label":"Sentiment"},
      {"href":"#audience","label":"Audience"},
      {"href":"#where","label":"Where they are"},
      {"href":"#events","label":"Events"},
      {"href":"#top","label":"Top posts"},
      {"href":"#analysis","label":"Analysis"},
      {"href":"#about","label":"About this report"}
    ]
  },
  "findings": {
    "items": [
      {"k":"Size","v":"432K posts","s":"by 86,400 creators in twelve months"},
      {"k":"Season","v":"+41% in autumn","s":"September to November against an average month"},
      {"k":"Platform","v":"TikTok leads","s":"58% of views from 37% of posts"},
      {"k":"Brands","v":"Crumb is first","s":"9,350 posts, ahead of Hearth with 7,495"},
      {"k":"Events","v":"+38% in Bake Week","s":"Autumn Bake Week, 12 to 18 October 2026"}
    ]
  },
  "totals": {
    "items": [
      {"k":"Posts","v":"432,000","s":"about home baking"},
      {"k":"Creators","v":"86,400","s":"with at least one post"},
      {"k":"Likes and comments","v":"61.3M","s":"on those posts"},
      {"k":"Views","v":"2.4B","s":"on video posts"}
    ]
  },
  "recentMonths": {
    "title": "The last three months",
    "months": ["Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],
    "full": ["December 2025","January 2026","February 2026","March 2026","April 2026","May 2026","June 2026","July 2026","August 2026","September 2026","October 2026","November 2026"],
    "values": [41200,36800,33100,34900,31200,29800,28400,27900,30600,38700,47300,52100],
    "recent": 3,
    "unit": "posts",
    "caption": "more posts per month in September to November 2026 than in an average month before"
  },
  "platformSplit": {
    "title": "Platform split",
    "note": "share of each total",
    "parts": [
      {"name":"Instagram","color":"--ig"},
      {"name":"TikTok","color":"--tt"},
      {"name":"YouTube","color":"--yt"}
    ],
    "rows": [
      {
        "name": "Posts",
        "shares": [48,37,15],
        "total": "432K"
      },
      {
        "name": "Creators",
        "shares": [52,36,12],
        "total": "86.4K"
      },
      {
        "name": "Likes and comments",
        "shares": [34,55,11],
        "total": "61.3M"
      },
      {
        "name": "Views",
        "shares": [21,58,21],
        "total": "2.4B"
      }
    ],
    "foot": "A creator who posts on two platforms is counted once on each."
  },
  "creatorProfile": {
    "title": "Who the creators are",
    "lede": [
      "Of the ",
      {"b":"86,400"},
      " creators who posted about home baking, ",
      {"b":"71%"},
      " have under 10,000 followers and ",
      {"b":"78%"},
      " of those with a known country are in the United States."
    ],
    "donut": {
      "title": "What else they post about",
      "n": "41,200 with a known topic",
      "items": [
        {"name":"Food and recipes","v":38},
        {"name":"Family and home","v":21},
        {"name":"Lifestyle","v":14},
        {"name":"Health and fitness","v":9},
        {"name":"Crafts and DIY","v":8},
        {"name":"Other","v":10}
      ]
    },
    "cols": [
      {
        "title": "Follower size",
        "n": "all 86,400",
        "items": [
          {"name":"Nano","sub":"1K to 10K","v":71},
          {"name":"Micro","sub":"10K to 100K","v":21},
          {"name":"Mid","sub":"100K to 500K","v":6},
          {"name":"Macro+","sub":"500K and over","v":2}
        ]
      },
      {
        "title": "Age",
        "n": "18,900 with a known age",
        "items": [
          {"name":"18 to 24","v":14},
          {"name":"25 to 34","v":39},
          {"name":"35 to 44","v":28},
          {"name":"45 to 54","v":13},
          {"name":"55+","v":6}
        ]
      }
    ],
    "country": {
      "title": "Country",
      "n": "52,300 with a known country",
      "top": {"name":"United States","v":78},
      "items": [
        {"name":"Canada","v":7},
        {"name":"United Kingdom","v":5},
        {"name":"Australia","v":3},
        {"name":"Other","v":7}
      ]
    },
    "states": {
      "title": "Top US states",
      "n": "31,700 with a known state",
      "items": [
        {"name":"California","v":12.1},
        {"name":"Texas","v":7.6},
        {"name":"Florida","v":6.5},
        {"name":"New York","v":6.5},
        {"name":"Pennsylvania","v":3.8}
      ]
    },
    "gender": {
      "title": "Gender",
      "n": "38,400 with a known gender",
      "items": [
        {"name":"Women","v":81},
        {"name":"Men","v":19}
      ]
    },
    "foot": "Each detail is known for part of the creators. The number next to each heading says how many."
  },
  "ranking": {
    "title": "Kinds of baking, ranked",
    "name": "Kind of baking",
    "trendLabel": "Last six months",
    "show": 6,
    "measures": [
      {"id":"posts","label":"Posts","total":432000},
      {"id":"creators","label":"Creators","total":86400},
      {"id":"views","label":"Views","total":2400000000}
    ],
    "rows": [
      {
        "name": "Bread and sourdough",
        "posts": 118400,
        "creators": 26300,
        "views": 612000000,
        "trend": [8,8,9,11,13,14]
      },
      {
        "name": "Cakes and decorating",
        "posts": 96200,
        "creators": 22100,
        "views": 701000000,
        "trend": [7,7,8,8,9,10]
      },
      {
        "name": "Cookies and bars",
        "posts": 74800,
        "creators": 19400,
        "views": 388000000,
        "trend": [5,5,5,6,8,12]
      },
      {
        "name": "Quick bakes and no-bake",
        "posts": 52300,
        "creators": 15800,
        "views": 446000000,
        "trend": [5,5,5,5,5,6]
      },
      {
        "name": "Pies and tarts",
        "posts": 38900,
        "creators": 11200,
        "views": 164000000,
        "trend": [2,2,2,3,5,9]
      },
      {
        "name": "Pastry and laminated dough",
        "posts": 31600,
        "creators": 7400,
        "views": 203000000,
        "trend": [3,3,3,3,4,4]
      },
      {
        "name": "Gluten-free and vegan",
        "posts": 27100,
        "creators": 8900,
        "views": 97000000,
        "trend": [3,3,3,3,3,3]
      },
      {
        "name": "Seasonal and holiday baking",
        "posts": 24700,
        "creators": 12600,
        "views": 139000000,
        "trend": [1,1,1,2,5,9]
      }
    ],
    "foot": [
      "A post can belong to more than one kind, so the shares add up to more than ",
      {"b":"100%"},
      "."
    ]
  },
  "monthGrid": {
    "title": "Eight kinds of baking, month by month",
    "rowLabel": "Kind of baking",
    "unit": "posts",
    "months": ["Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],
    "full": ["December 2025","January 2026","February 2026","March 2026","April 2026","May 2026","June 2026","July 2026","August 2026","September 2026","October 2026","November 2026"],
    "dims": [
      {
        "label": "Platform",
        "options": ["Instagram","TikTok","YouTube"],
        "all": true
      }
    ],
    "rows": [
      {
        "name": "Bread and sourdough",
        "v": {
          "Instagram": [5268,4417,4075,4551,4138,3653,3846,3501,3780,5097,6851,7063],
          "TikTok": [4449,3285,3349,3273,3307,2863,3089,2559,2646,4285,5293,5033],
          "YouTube": [1479,1610,1324,1303,1435,1374,1443,1418,1118,1899,2166,2160]
        }
      },
      {
        "name": "Cakes and decorating",
        "v": {
          "Instagram": [4751,4096,3777,3532,3291,3564,2992,2971,3607,4191,4509,4661],
          "TikTok": [3481,3002,2714,2927,2411,2465,2421,2325,2953,3374,3630,3548],
          "YouTube": [2005,1456,1317,998,930,1102,1063,593,863,1408,1504,1768]
        }
      },
      {
        "name": "Cookies and bars",
        "v": {
          "Instagram": [3822,3270,2714,2674,3001,2294,2397,2112,2376,3196,3909,4838],
          "TikTok": [2928,2228,1912,1911,2237,1846,1938,1534,1995,2331,2844,3732],
          "YouTube": [1025,1004,739,974,703,789,798,727,727,1286,934,1055]
        }
      },
      {
        "name": "Quick bakes and no-bake",
        "v": {
          "Instagram": [2138,2222,1620,1783,1768,1975,1881,1539,1568,2443,3037,3539],
          "TikTok": [1700,1607,1219,1451,1254,1499,1509,1093,1342,1934,2090,2531],
          "YouTube": [772,606,662,562,461,488,454,533,526,520,861,1113]
        }
      },
      {
        "name": "Pies and tarts",
        "v": {
          "Instagram": [1963,1603,1692,1643,1158,1259,1103,1024,1318,1560,1870,2121],
          "TikTok": [1599,1274,1298,1356,975,949,794,826,1007,1216,1526,1710],
          "YouTube": [525,430,447,615,436,494,401,380,511,334,625,858]
        }
      },
      {
        "name": "Pastry and laminated dough",
        "v": {
          "Instagram": [1481,1311,1053,1366,1130,1124,1018,905,1041,1463,1608,1741],
          "TikTok": [1119,1037,772,986,820,878,749,693,857,1006,1246,1352],
          "YouTube": [533,411,316,360,273,248,362,200,366,405,672,698]
        }
      },
      {
        "name": "Gluten-free and vegan",
        "v": {
          "Instagram": [1189,982,850,1061,909,905,861,847,880,1310,1550,1545],
          "TikTok": [1044,745,619,811,756,675,637,746,676,1086,1196,1311],
          "YouTube": [410,353,306,363,251,278,228,282,271,324,329,514]
        }
      },
      {
        "name": "Seasonal and holiday baking",
        "v": {
          "Instagram": [1063,1110,806,943,901,825,700,683,811,1012,1318,1509],
          "TikTok": [818,831,641,742,681,662,512,520,658,788,1054,1078],
          "YouTube": [296,435,285,384,206,263,287,308,331,227,506,506]
        }
      }
    ],
    "foot": "The colour compares every square with all the others on the grid. A post can belong to more than one kind."
  },
  "brandLines": {
    "title": "Four brands, month by month",
    "pickLabel": "Brands",
    "months": ["Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],
    "full": ["December 2025","January 2026","February 2026","March 2026","April 2026","May 2026","June 2026","July 2026","August 2026","September 2026","October 2026","November 2026"],
    "brands": [
      {
        "name": "Crumb",
        "color": "--b0",
        "v": [820,760,700,730,690,650,640,660,720,880,1010,1090]
      },
      {
        "name": "Hearth",
        "color": "--b1",
        "v": [610,590,540,560,500,470,455,440,520,700,1180,930]
      },
      {
        "name": "Dolcella",
        "color": "--b2",
        "v": [480,470,455,470,440,430,425,415,430,470,520,560]
      },
      {
        "name": "Tarrow",
        "color": "--b3",
        "v": [150,170,190,230,260,300,340,395,450,560,690,840]
      }
    ]
  },
  "tiersOverTime": {
    "title": "Brand posts by tier",
    "months": ["Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],
    "full": ["December 2025","January 2026","February 2026","March 2026","April 2026","May 2026","June 2026","July 2026","August 2026","September 2026","October 2026","November 2026"],
    "tiers": [
      {
        "name": "Paid",
        "color": "--t0",
        "v": [186,184,146,176,166,148,162,151,186,308,349,425]
      },
      {
        "name": "Campaign",
        "color": "--t1",
        "v": [290,300,266,277,274,241,254,273,319,403,499,526]
      },
      {
        "name": "Likely",
        "color": "--t2",
        "v": [439,420,402,438,407,376,395,405,465,558,739,682]
      },
      {
        "name": "Organic",
        "color": "--t3",
        "v": [1145,1086,1071,1099,1043,1085,1049,1081,1150,1341,1813,1787]
      }
    ]
  },
  "tierSplit": {
    "title": "How much of it is paid, brand by brand",
    "note": "share of each brand's posts in each tier",
    "unit": "posts",
    "groups": [
      {
        "name": "All platforms",
        "n": "26,985 brand posts",
        "rows": [
          {
            "name": "All four brands",
            "all": true,
            "v": [2587,3922,5726,14750]
          },
          {
            "name": "Crumb",
            "v": [1105,1478,1885,4882]
          },
          {
            "name": "Hearth",
            "v": [712,1298,1677,3808]
          },
          {
            "name": "Dolcella",
            "v": [400,649,1138,3378]
          },
          {
            "name": "Tarrow",
            "v": [370,497,1026,2682]
          }
        ]
      },
      {
        "name": "Instagram",
        "n": "12,394 brand posts",
        "rows": [
          {
            "name": "All four brands",
            "all": true,
            "v": [1203,1764,2631,6796]
          },
          {
            "name": "Crumb",
            "v": [529,637,862,2144]
          },
          {
            "name": "Hearth",
            "v": [327,602,754,1849]
          },
          {
            "name": "Dolcella",
            "v": [179,308,568,1551]
          },
          {
            "name": "Tarrow",
            "v": [168,217,447,1252]
          }
        ]
      },
      {
        "name": "TikTok",
        "n": "10,271 brand posts",
        "rows": [
          {
            "name": "All four brands",
            "all": true,
            "v": [949,1544,2143,5635]
          },
          {
            "name": "Crumb",
            "v": [394,577,732,1861]
          },
          {
            "name": "Hearth",
            "v": [268,507,594,1526]
          },
          {
            "name": "Dolcella",
            "v": [141,266,453,1164]
          },
          {
            "name": "Tarrow",
            "v": [146,194,364,1084]
          }
        ]
      },
      {
        "name": "YouTube",
        "n": "4,320 brand posts",
        "rows": [
          {
            "name": "All four brands",
            "all": true,
            "v": [435,614,952,2319]
          },
          {
            "name": "Crumb",
            "v": [182,264,291,877]
          },
          {
            "name": "Hearth",
            "v": [117,189,329,433]
          },
          {
            "name": "Dolcella",
            "v": [80,75,117,663]
          },
          {
            "name": "Tarrow",
            "v": [56,86,215,346]
          }
        ]
      }
    ],
    "foot": "Paid means the platform's paid partnership label. A post that names two brands is counted once for each."
  },
  "calendar": {
    "title": "Brand posts per day",
    "sub": "1 September to 30 November 2026",
    "start": "2026-09-01",
    "values": [68,70,85,82,95,100,75,85,85,74,92,94,99,85,84,80,90,80,101,115,86,74,89,81,84,111,104,83,78,81,94,95,112,122,80,85,86,81,87,105,124,152,151,151,147,178,172,196,86,75,88,98,100,95,119,82,88,83,86,85,97,128,99,88,104,119,118,119,129,103,101,98,98,124,139,154,104,90,96,115,120,124,142,94,96,108,125,104,142,146,93],
    "unit": "posts",
    "events": [
      {"name":"Autumn Bake Week","from":"2026-10-12","to":"2026-10-18","label":"12 to 18 October"}
    ]
  },
  "tierRulesByPlatform": {
    "label": "Platform",
    "kit": "tierRules",
    "options": [
      {
        "name": "All platforms",
        "data": {
          "title": "How a brand post gets its tier",
          "unit": "brand posts",
          "steps": [
            {"name":"Paid","color":"--t0","q":"Does the post carry the platform's paid partnership label?","eg":"Paid partnership with crumbflour","n":2587},
            {
              "name": "Campaign",
              "color": "--t1",
              "q": "Does it use a campaign hashtag, a disclosure tag or a partnership phrase?",
              "eg": "#BakeWithCrumb · #gifted · \"in partnership with\"",
              "n": 3922
            },
            {"name":"Likely","color":"--t2","q":"Does it mention the brand with a discount code or an affiliate link?","eg":"code HEARTH15 · \"link in bio\"","n":5726},
            {"name":"Organic","color":"--t3","q":"It names the brand and nothing else","eg":"\"made with Dolcella cocoa\"","n":14750}
          ]
        }
      },
      {
        "name": "Instagram",
        "data": {
          "title": "How a brand post gets its tier",
          "unit": "brand posts",
          "steps": [
            {"name":"Paid","color":"--t0","q":"Does the post carry the platform's paid partnership label?","eg":"Paid partnership with crumbflour","n":1203},
            {
              "name": "Campaign",
              "color": "--t1",
              "q": "Does it use a campaign hashtag, a disclosure tag or a partnership phrase?",
              "eg": "#BakeWithCrumb · #gifted · \"in partnership with\"",
              "n": 1764
            },
            {"name":"Likely","color":"--t2","q":"Does it mention the brand with a discount code or an affiliate link?","eg":"code HEARTH15 · \"link in bio\"","n":2631},
            {"name":"Organic","color":"--t3","q":"It names the brand and nothing else","eg":"\"made with Dolcella cocoa\"","n":6796}
          ]
        }
      },
      {
        "name": "TikTok",
        "data": {
          "title": "How a brand post gets its tier",
          "unit": "brand posts",
          "steps": [
            {"name":"Paid","color":"--t0","q":"Does the post carry the platform's paid partnership label?","eg":"Paid partnership with crumbflour","n":949},
            {
              "name": "Campaign",
              "color": "--t1",
              "q": "Does it use a campaign hashtag, a disclosure tag or a partnership phrase?",
              "eg": "#BakeWithCrumb · #gifted · \"in partnership with\"",
              "n": 1544
            },
            {"name":"Likely","color":"--t2","q":"Does it mention the brand with a discount code or an affiliate link?","eg":"code HEARTH15 · \"link in bio\"","n":2143},
            {"name":"Organic","color":"--t3","q":"It names the brand and nothing else","eg":"\"made with Dolcella cocoa\"","n":5635}
          ]
        }
      },
      {
        "name": "YouTube",
        "data": {
          "title": "How a brand post gets its tier",
          "unit": "brand posts",
          "steps": [
            {"name":"Paid","color":"--t0","q":"Does the post carry the platform's paid partnership label?","eg":"Paid partnership with crumbflour","n":435},
            {
              "name": "Campaign",
              "color": "--t1",
              "q": "Does it use a campaign hashtag, a disclosure tag or a partnership phrase?",
              "eg": "#BakeWithCrumb · #gifted · \"in partnership with\"",
              "n": 614
            },
            {"name":"Likely","color":"--t2","q":"Does it mention the brand with a discount code or an affiliate link?","eg":"code HEARTH15 · \"link in bio\"","n":952},
            {"name":"Organic","color":"--t3","q":"It names the brand and nothing else","eg":"\"made with Dolcella cocoa\"","n":2319}
          ]
        }
      }
    ]
  },
  "brandMatch": {
    "title": "How a post is matched to a brand",
    "total": 9350,
    "post": {
      "initials": "SO",
      "handle": "@example.sourdough",
      "meta": "Instagram · 14 November 2026",
      "label": {"t":"Paid partnership with crumbflour","n":1},
      "caption": [
        "Sunday loaf with the new ",
        {"t":"Crumb strong white","n":3},
        ". The crumb is finally open. Thank you ",
        {"t":"@crumbflour","n":2},
        " ",
        {"t":"#BakeWithCrumb","n":4},
        " #sourdough #homebaking"
      ]
    },
    "signals": [
      {"name":"Paid label names the brand","v":842},
      {"name":"Brand account tagged or mentioned","v":4580},
      {"name":"Brand name in the caption","v":5890},
      {"name":"Brand hashtag","v":3930}
    ],
    "tags": [["#bakewithcrumb",2140],["#crumbflour",1830],["#crumbbakes",960],["#crumbstrongwhite",410],["#crumbkitchen",220],["#crumbathome",140]],
    "show": 4,
    "never": [["#crumb","means the inside of a loaf"],["\"crumb\" on its own","too common a word"],["#crumbcake","a kind of cake"]]
  },
  "sentimentBars": {
    "title": "How home baking posts read",
    "note": "share of posts with a caption",
    "rows": [
      {"name":"Instagram","posts":207400,"pos":46,"neu":45,"neg":9},
      {"name":"TikTok","posts":159800,"pos":52,"neu":37,"neg":11},
      {"name":"YouTube","posts":64800,"pos":41,"neu":51,"neg":8}
    ]
  },
  "sentimentTable": {
    "title": "Sentiment by kind of baking",
    "name": "Kind of baking",
    "show": 6,
    "rows": [
      {"name":"Bread and sourdough","posts":118400,"neg":14,"pos":44,"neu":42},
      {"name":"Cakes and decorating","posts":96200,"neg":7,"pos":56,"neu":37},
      {"name":"Cookies and bars","posts":74800,"neg":5,"pos":58,"neu":37},
      {"name":"Quick bakes and no-bake","posts":52300,"neg":9,"pos":47,"neu":44},
      {"name":"Pies and tarts","posts":38900,"neg":11,"pos":49,"neu":40},
      {"name":"Pastry and laminated dough","posts":31600,"neg":18,"pos":41,"neu":41},
      {"name":"Gluten-free and vegan","posts":27100,"neg":16,"pos":39,"neu":45},
      {"name":"Seasonal and holiday baking","posts":24700,"neg":4,"pos":63,"neu":33}
    ]
  },
  "groupGap": {
    "title": "Sponsored posts against normal posts",
    "rowLabel": "Creator size",
    "rows": ["Nano","Micro","Mid","Macro","Mega"],
    "groups": [
      {"name":"Sponsored posts","color":"--sp"},
      {"name":"Normal posts","color":"--org"}
    ],
    "measures": [
      {
        "id": "er",
        "label": "Engagement rate",
        "unit": "%",
        "dp": 1,
        "a": [5.1,3.9,2.8,2.1,1.9],
        "b": [6.4,4.8,3.3,2.3,1.6],
        "title": "Sponsored baking posts get less engagement at every creator size except the largest"
      },
      {
        "id": "cm",
        "label": "Comments per 1,000 views",
        "unit": "",
        "dp": 1,
        "a": [9.2,6.8,4.9,3.6,2.9],
        "b": [12.1,8.9,6,4.1,2.7],
        "title": "Sponsored baking posts draw fewer comments, except from the largest creators"
      },
      {
        "id": "vd",
        "label": "Share that is video",
        "unit": "%",
        "dp": 0,
        "a": [72,78,83,88,91],
        "b": [58,61,70,79,86],
        "title": "Sponsored baking posts are more often video, at every creator size"
      }
    ]
  },
  "groupTrend": {
    "title": "Pies and tarts next to pastry, month by month",
    "rows": ["Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],
    "full": ["December 2025","January 2026","February 2026","March 2026","April 2026","May 2026","June 2026","July 2026","August 2026","September 2026","October 2026","November 2026"],
    "unit": "posts",
    "switchLabel": "Platform",
    "shareText": "of these posts are about pies and tarts",
    "groups": [
      {"name":"Pies and tarts","as":"pies and tarts","color":"--b3"},
      {"name":"Pastry","as":"pastry","color":"--b2"}
    ],
    "measures": [
      {
        "id": "all",
        "label": "All",
        "title": "Pies and tarts had more posts than pastry in every month",
        "a": [4087,3307,3437,3614,2569,2702,2298,2230,2836,3110,4021,4689],
        "b": [3133,2759,2141,2712,2223,2250,2129,1798,2264,2874,3526,3791]
      },
      {
        "id": "instagram",
        "label": "Instagram",
        "title": "Pies and tarts had more posts than pastry in every month on Instagram",
        "a": [1963,1603,1692,1643,1158,1259,1103,1024,1318,1560,1870,2121],
        "b": [1481,1311,1053,1366,1130,1124,1018,905,1041,1463,1608,1741]
      },
      {
        "id": "tiktok",
        "label": "TikTok",
        "title": "Pies and tarts had more posts than pastry in every month on TikTok",
        "a": [1599,1274,1298,1356,975,949,794,826,1007,1216,1526,1710],
        "b": [1119,1037,772,986,820,878,749,693,857,1006,1246,1352]
      },
      {
        "id": "youtube",
        "label": "YouTube",
        "title": "Pies and tarts had more posts than pastry in 9 of the 12 months on YouTube",
        "a": [525,430,447,615,436,494,401,380,511,334,625,858],
        "b": [533,411,316,360,273,248,362,200,366,405,672,698]
      }
    ]
  },
  "quotes": {
    "title": "In their own words",
    "lede": "Captions picked by hand from the most-liked posts of each kind.",
    "cols": [
      {
        "title": "What goes well",
        "n": "positive posts",
        "color": "--pos",
        "items": [
          {"q":"First loaf that actually sprang. I may have cried a little.","by":"@example.doughdiary · Instagram · 2 March 2026"},
          {"q":"Forty cupcakes, one tiny oven, zero disasters. Calling that a win.","by":"@example.bakedbylena · Instagram · 19 June 2026"},
          {"q":"This is the pie crust that finally did not shrink on me.","by":"@example.piecrimp · TikTok · 8 November 2026"}
        ]
      },
      {
        "title": "What goes wrong",
        "n": "negative posts",
        "color": "--neg",
        "items": [
          {"q":"Three days of folding butter and it leaked out in ten minutes.","by":"@example.laminated · TikTok · 27 January 2026"},
          {"q":"Flat again. I am starting to think my starter hates me.","by":"@example.ryehouse · YouTube · 11 April 2026"},
          {"q":"Gluten-free bread should not cost this much to get this wrong.","by":"@example.glutenfreeguy · Instagram · 30 August 2026"}
        ]
      }
    ],
    "foot": "Examples only. The shares above count every post with a caption."
  },
  "genderAge": {
    "title": "Who follows home baking creators",
    "n": "followers of the 1,000 largest creators",
    "boxes": [
      {"v":"68%","l":"of followers are women"},
      {"v":"25 to 34","l":"is the largest age group, with 36% of followers"},
      {"v":"64%","l":"are aged 18 to 34"}
    ],
    "a": {"name":"Women","share":68},
    "b": {"name":"Men","share":32},
    "ages": [
      {"name":"13 to 17","a":2.1,"b":1.2},
      {"name":"18 to 24","a":18.4,"b":9.6},
      {"name":"25 to 34","a":25.1,"b":10.9},
      {"name":"35 to 44","a":13.6,"b":6.1},
      {"name":"45 to 54","a":6,"b":2.9},
      {"name":"55+","a":2.8,"b":1.3}
    ],
    "foot": "Audience means followers. Each bar is a share of all followers, so the twelve bars add up to 100%."
  },
  "whereLives": {
    "title": "Where the audience lives",
    "n": "followers of the 1,000 largest creators",
    "top": {"v":61,"l":"of followers live in the United States"},
    "lists": [
      {
        "title": "Top countries",
        "items": [
          {"name":"United States","v":61},
          {"name":"Canada","v":8.2},
          {"name":"United Kingdom","v":6.9},
          {"name":"Australia","v":3.4},
          {"name":"Germany","v":2.1}
        ]
      },
      {
        "title": "Top US states",
        "n": "share of US followers",
        "items": [
          {"name":"California","v":11.8},
          {"name":"Texas","v":8.8},
          {"name":"New York","v":6.4},
          {"name":"Florida","v":5.8},
          {"name":"Illinois","v":4.4}
        ]
      }
    ]
  },
  "audiencePlatforms": {
    "title": "The audience by platform",
    "h3": "TikTok followers are younger; Instagram followers are more often women",
    "head": "Share of followers",
    "series": [
      {"name":"Instagram","color":"--ig"},
      {"name":"TikTok","color":"--tt"},
      {"name":"YouTube","color":"--yt"}
    ],
    "max": 80,
    "rows": [["Women",74,66,55],["Aged 18 to 24",22,41,18],["Aged 25 to 34",38,31,33],["Live in the United States",63,58,61],["Live in Canada",9,8,7]]
  },
  "whereByPlatform": {
    "title": "Where the audience lives, by platform",
    "h3": "About six in ten followers live in the United States, on every platform",
    "groups": [
      {
        "name": "Instagram",
        "n": "followers of the 400 largest creators",
        "lead": "live in the United States",
        "items": [
          {"name":"United States","v":63},
          {"name":"Canada","v":9},
          {"name":"United Kingdom","v":7.4},
          {"name":"Australia","v":3.6},
          {"name":"Germany","v":1.8}
        ]
      },
      {
        "name": "TikTok",
        "n": "followers of the 400 largest creators",
        "lead": "live in the United States",
        "items": [
          {"name":"United States","v":58},
          {"name":"Canada","v":8},
          {"name":"United Kingdom","v":6.8},
          {"name":"Australia","v":3.5},
          {"name":"Germany","v":2.6}
        ]
      },
      {
        "name": "YouTube",
        "n": "followers of the 200 largest creators",
        "lead": "live in the United States",
        "items": [
          {"name":"United States","v":61},
          {"name":"Canada","v":7},
          {"name":"United Kingdom","v":6.1},
          {"name":"Australia","v":2.9},
          {"name":"Germany","v":2.2}
        ]
      }
    ],
    "foot": "Each square is 1% of the followers. Audience means followers."
  },
  "creatorList": {
    "title": "Creators to know",
    "sizes": ["Nano","Micro","Mid","Macro","Mega"],
    "trendLabel": "Baking posts per month",
    "erMax": 9,
    "creators": [
      {
        "h": "example.sourdough",
        "size": "Micro",
        "plat": "Instagram",
        "fol": 84200,
        "er": 5.6,
        "topic": "Sourdough",
        "tr": [6,7,5,8,7,6,7,9,8,11,14,12]
      },
      {
        "h": "example.crumbshot",
        "size": "Mid",
        "plat": "TikTok",
        "fol": 412000,
        "er": 4.1,
        "topic": "Quick bakes",
        "tr": [10,12,11,9,12,13,12,14,15,18,22,21]
      },
      {
        "h": "example.flourfern",
        "size": "Nano",
        "plat": "Instagram",
        "fol": 7900,
        "er": 7.8,
        "topic": "Vegan baking",
        "tr": [3,4,3,4,5,4,4,3,5,6,7,8]
      },
      {
        "h": "example.ovenlight",
        "size": "Mega",
        "plat": "YouTube",
        "fol": 1260000,
        "er": 2.4,
        "topic": "Bread tutorials",
        "tr": [4,4,5,4,4,3,4,4,5,5,6,6]
      },
      {
        "h": "example.piecrimp",
        "size": "Micro",
        "plat": "TikTok",
        "fol": 56300,
        "er": 6.2,
        "topic": "Pies and tarts",
        "tr": [8,7,6,7,6,5,6,6,7,10,13,15]
      },
      {
        "h": "example.bakedbylena",
        "size": "Mid",
        "plat": "Instagram",
        "fol": 238000,
        "er": 3.7,
        "topic": "Celebration cakes",
        "tr": [9,9,8,10,9,8,8,7,9,10,12,11]
      },
      {
        "h": "example.ryehouse",
        "size": "Nano",
        "plat": "YouTube",
        "fol": 9400,
        "er": 6.9,
        "topic": "Rye and seeded bread",
        "tr": [2,2,3,2,3,3,2,3,3,4,4,5]
      },
      {
        "h": "example.sugarbench",
        "size": "Macro",
        "plat": "TikTok",
        "fol": 980000,
        "er": 3.1,
        "topic": "Decorating",
        "tr": [14,15,13,14,12,12,13,12,14,17,20,19]
      },
      {
        "h": "example.doughdiary",
        "size": "Micro",
        "plat": "Instagram",
        "fol": 31800,
        "er": 5.9,
        "topic": "Beginner bread",
        "tr": [5,5,6,6,5,5,6,6,7,8,9,9]
      },
      {
        "h": "example.tinbake",
        "size": "Mid",
        "plat": "YouTube",
        "fol": 301000,
        "er": 3.3,
        "topic": "Traybakes",
        "tr": [3,4,4,3,4,4,3,4,4,5,6,5]
      },
      {
        "h": "example.laminated",
        "size": "Micro",
        "plat": "TikTok",
        "fol": 72500,
        "er": 6.6,
        "topic": "Croissants and pastry",
        "tr": [6,6,7,7,8,7,8,9,9,11,12,14]
      },
      {
        "h": "example.glutenfreeguy",
        "size": "Nano",
        "plat": "Instagram",
        "fol": 5200,
        "er": 8.3,
        "topic": "Gluten-free baking",
        "tr": [4,4,4,5,4,5,5,5,6,6,8,7]
      }
    ],
    "foot": "Twelve of the 86,400 creators, as an example of the list. The full list is a file."
  },
  "map": {
    "title": "Where they are",
    "pickLabel": "Kind of baking",
    "tableTitle": "Where each kind of baking is strongest",
    "options": [
      {"id":"all","label":"All home baking"},
      {"id":"bread","label":"Bread and sourdough"},
      {"id":"cakes","label":"Cakes and decorating"},
      {"id":"pies","label":"Pies and tarts"},
      {"id":"cookies","label":"Cookies and bars"}
    ],
    "modes": [
      {
        "id": "creators",
        "label": "Creators",
        "of": "of US creators with a known state",
        "head": "Share of creators",
        "count": "Creators with a known state",
        "lede": "Share of US creators by the state they live in."
      },
      {
        "id": "audience",
        "label": "Audience",
        "of": "of US followers with a known state",
        "head": "Share of followers",
        "count": "Followers with a known state",
        "lede": "Share of US followers by the state they live in."
      }
    ],
    "data": {
      "all": {
        "creators": {
          "n": 31700,
          "states": {
            "Alabama": 1.4,
            "Alaska": 0.2,
            "Arizona": 2.2,
            "Arkansas": 1,
            "California": 12.1,
            "Colorado": 1.8,
            "Connecticut": 0.9,
            "Delaware": 0.3,
            "District of Columbia": 0.2,
            "Florida": 6.5,
            "Georgia": 3.3,
            "Hawaii": 0.4,
            "Idaho": 0.5,
            "Illinois": 3.6,
            "Indiana": 2,
            "Iowa": 1.1,
            "Kansas": 0.8,
            "Kentucky": 1.4,
            "Louisiana": 1.3,
            "Maine": 0.4,
            "Maryland": 2,
            "Massachusetts": 2.1,
            "Michigan": 3.4,
            "Minnesota": 1.5,
            "Mississippi": 0.9,
            "Missouri": 2,
            "Montana": 0.3,
            "Nebraska": 0.5,
            "Nevada": 1,
            "New Hampshire": 0.4,
            "New Jersey": 3.2,
            "New Mexico": 0.7,
            "New York": 6.5,
            "North Carolina": 3,
            "North Dakota": 0.2,
            "Ohio": 3.7,
            "Oklahoma": 1.1,
            "Oregon": 1.3,
            "Pennsylvania": 3.8,
            "Rhode Island": 0.4,
            "South Carolina": 1.5,
            "South Dakota": 0.3,
            "Tennessee": 2.3,
            "Texas": 7.6,
            "Utah": 1.1,
            "Vermont": 0.2,
            "Virginia": 2.9,
            "Washington": 2.2,
            "West Virginia": 0.6,
            "Wisconsin": 1.9,
            "Wyoming": 0.2
          },
          "cities": [["New York",8.9],["Los Angeles",5.7],["Chicago",3.5],["Philadelphia",2.8],["Dallas",2.7],["Atlanta",2.6]]
        },
        "audience": {
          "n": 21400000,
          "states": {
            "Alabama": 1.4,
            "Alaska": 0.2,
            "Arizona": 2.2,
            "Arkansas": 1,
            "California": 11.8,
            "Colorado": 1.9,
            "Connecticut": 1.1,
            "Delaware": 0.3,
            "District of Columbia": 0.2,
            "Florida": 5.8,
            "Georgia": 3.2,
            "Hawaii": 0.5,
            "Idaho": 0.5,
            "Illinois": 4.4,
            "Indiana": 2.1,
            "Iowa": 0.9,
            "Kansas": 0.8,
            "Kentucky": 1.4,
            "Louisiana": 1.3,
            "Maine": 0.4,
            "Maryland": 2,
            "Massachusetts": 2,
            "Michigan": 2.7,
            "Minnesota": 1.8,
            "Mississippi": 0.8,
            "Missouri": 2,
            "Montana": 0.3,
            "Nebraska": 0.6,
            "Nevada": 1.1,
            "New Hampshire": 0.4,
            "New Jersey": 3.1,
            "New Mexico": 0.7,
            "New York": 6.4,
            "North Carolina": 2.8,
            "North Dakota": 0.2,
            "Ohio": 3.3,
            "Oklahoma": 1.2,
            "Oregon": 1.1,
            "Pennsylvania": 4.2,
            "Rhode Island": 0.3,
            "South Carolina": 1.4,
            "South Dakota": 0.2,
            "Tennessee": 2.4,
            "Texas": 8.8,
            "Utah": 0.9,
            "Vermont": 0.2,
            "Virginia": 2.5,
            "Washington": 2.5,
            "West Virginia": 0.5,
            "Wisconsin": 1.8,
            "Wyoming": 0.2
          },
          "cities": [["New York",7.6],["Los Angeles",4.9],["Chicago",4.1],["Houston",3.4],["Dallas",3.1],["Atlanta",2.5]]
        }
      },
      "bread": {
        "creators": {
          "n": 9800,
          "states": {
            "Alabama": 1.2,
            "Alaska": 0.2,
            "Arizona": 2.2,
            "Arkansas": 0.9,
            "California": 15.2,
            "Colorado": 2.3,
            "Connecticut": 1.1,
            "Delaware": 0.2,
            "District of Columbia": 0.2,
            "Florida": 6.2,
            "Georgia": 2.7,
            "Hawaii": 0.5,
            "Idaho": 0.7,
            "Illinois": 3.9,
            "Indiana": 2.1,
            "Iowa": 0.9,
            "Kansas": 0.8,
            "Kentucky": 1.2,
            "Louisiana": 1.2,
            "Maine": 0.5,
            "Maryland": 1.8,
            "Massachusetts": 2.8,
            "Michigan": 2.9,
            "Minnesota": 1.7,
            "Mississippi": 0.8,
            "Missouri": 1.8,
            "Montana": 0.4,
            "Nebraska": 0.5,
            "Nevada": 0.9,
            "New Hampshire": 0.6,
            "New Jersey": 2.3,
            "New Mexico": 0.6,
            "New York": 6.2,
            "North Carolina": 2.7,
            "North Dakota": 0.2,
            "Ohio": 3.7,
            "Oklahoma": 1.1,
            "Oregon": 1.6,
            "Pennsylvania": 3.2,
            "Rhode Island": 0.3,
            "South Carolina": 1.2,
            "South Dakota": 0.2,
            "Tennessee": 2,
            "Texas": 7.3,
            "Utah": 0.8,
            "Vermont": 0.2,
            "Virginia": 2.5,
            "Washington": 3.2,
            "West Virginia": 0.5,
            "Wisconsin": 1.5,
            "Wyoming": 0.2
          },
          "cities": [["Los Angeles",7.3],["New York",7.1],["Chicago",3],["Dallas",3],["Houston",2.6],["San Francisco",2.5]]
        },
        "audience": {
          "n": 7900000,
          "states": {
            "Alabama": 1.6,
            "Alaska": 0.2,
            "Arizona": 1.8,
            "Arkansas": 0.8,
            "California": 15.8,
            "Colorado": 2.2,
            "Connecticut": 1,
            "Delaware": 0.3,
            "District of Columbia": 0.2,
            "Florida": 6,
            "Georgia": 3.2,
            "Hawaii": 0.4,
            "Idaho": 0.6,
            "Illinois": 3.9,
            "Indiana": 1.7,
            "Iowa": 0.9,
            "Kansas": 0.9,
            "Kentucky": 1.2,
            "Louisiana": 1.5,
            "Maine": 0.5,
            "Maryland": 1.8,
            "Massachusetts": 2,
            "Michigan": 2.9,
            "Minnesota": 1.4,
            "Mississippi": 0.8,
            "Missouri": 1.5,
            "Montana": 0.4,
            "Nebraska": 0.6,
            "Nevada": 0.9,
            "New Hampshire": 0.5,
            "New Jersey": 2.4,
            "New Mexico": 0.6,
            "New York": 5.9,
            "North Carolina": 3,
            "North Dakota": 0.2,
            "Ohio": 3.3,
            "Oklahoma": 1,
            "Oregon": 1.3,
            "Pennsylvania": 3.6,
            "Rhode Island": 0.3,
            "South Carolina": 1.3,
            "South Dakota": 0.2,
            "Tennessee": 2.1,
            "Texas": 8.7,
            "Utah": 1,
            "Vermont": 0.2,
            "Virginia": 2.6,
            "Washington": 2.4,
            "West Virginia": 0.6,
            "Wisconsin": 1.5,
            "Wyoming": 0.1
          },
          "cities": [["New York",8.1],["Los Angeles",6.4],["Chicago",3.9],["Dallas",3],["Houston",2.6],["Boston",2.3]]
        }
      },
      "cakes": {
        "creators": {
          "n": 8400,
          "states": {
            "Alabama": 2.1,
            "Alaska": 0.2,
            "Arizona": 1.9,
            "Arkansas": 0.7,
            "California": 11.6,
            "Colorado": 1.5,
            "Connecticut": 0.8,
            "Delaware": 0.3,
            "District of Columbia": 0.2,
            "Florida": 9.1,
            "Georgia": 4.1,
            "Hawaii": 0.4,
            "Idaho": 0.5,
            "Illinois": 3.2,
            "Indiana": 1.6,
            "Iowa": 0.9,
            "Kansas": 0.8,
            "Kentucky": 1.1,
            "Louisiana": 1.6,
            "Maine": 0.4,
            "Maryland": 1.8,
            "Massachusetts": 1.9,
            "Michigan": 2.9,
            "Minnesota": 1.4,
            "Mississippi": 1.1,
            "Missouri": 1.5,
            "Montana": 0.3,
            "Nebraska": 0.5,
            "Nevada": 0.8,
            "New Hampshire": 0.4,
            "New Jersey": 2.8,
            "New Mexico": 0.6,
            "New York": 5.2,
            "North Carolina": 3.7,
            "North Dakota": 0.2,
            "Ohio": 3.3,
            "Oklahoma": 0.9,
            "Oregon": 1.1,
            "Pennsylvania": 3.5,
            "Rhode Island": 0.3,
            "South Carolina": 1.7,
            "South Dakota": 0.3,
            "Tennessee": 2.5,
            "Texas": 11,
            "Utah": 0.9,
            "Vermont": 0.2,
            "Virginia": 2.3,
            "Washington": 2.1,
            "West Virginia": 0.5,
            "Wisconsin": 1.4,
            "Wyoming": 0.1
          },
          "cities": [["New York",8],["Los Angeles",4.4],["Houston",3.9],["Chicago",3.8],["Dallas",3.8],["Atlanta",3.4]]
        },
        "audience": {
          "n": 6300000,
          "states": {
            "Alabama": 1.5,
            "Alaska": 0.2,
            "Arizona": 2.2,
            "Arkansas": 0.8,
            "California": 10.6,
            "Colorado": 1.4,
            "Connecticut": 1,
            "Delaware": 0.3,
            "District of Columbia": 0.2,
            "Florida": 6.8,
            "Georgia": 3.4,
            "Hawaii": 0.4,
            "Idaho": 0.5,
            "Illinois": 3.8,
            "Indiana": 2.2,
            "Iowa": 0.9,
            "Kansas": 0.8,
            "Kentucky": 1.4,
            "Louisiana": 1.5,
            "Maine": 0.4,
            "Maryland": 1.6,
            "Massachusetts": 1.8,
            "Michigan": 2.9,
            "Minnesota": 1.6,
            "Mississippi": 1.1,
            "Missouri": 1.7,
            "Montana": 0.3,
            "Nebraska": 0.6,
            "Nevada": 0.8,
            "New Hampshire": 0.4,
            "New Jersey": 2.9,
            "New Mexico": 0.6,
            "New York": 6.1,
            "North Carolina": 3.2,
            "North Dakota": 0.2,
            "Ohio": 3.4,
            "Oklahoma": 1,
            "Oregon": 1.2,
            "Pennsylvania": 3.2,
            "Rhode Island": 0.3,
            "South Carolina": 1.9,
            "South Dakota": 0.3,
            "Tennessee": 2.6,
            "Texas": 11.4,
            "Utah": 0.8,
            "Vermont": 0.2,
            "Virginia": 2.7,
            "Washington": 2.2,
            "West Virginia": 0.6,
            "Wisconsin": 1.9,
            "Wyoming": 0.2
          },
          "cities": [["New York",7.2],["Los Angeles",4.7],["Dallas",3.5],["Chicago",3.4],["Houston",3.3],["Miami",3.3]]
        }
      },
      "pies": {
        "creators": {
          "n": 3900,
          "states": {
            "Alabama": 1.2,
            "Alaska": 0.2,
            "Arizona": 2,
            "Arkansas": 0.7,
            "California": 10.4,
            "Colorado": 1.5,
            "Connecticut": 1,
            "Delaware": 0.3,
            "District of Columbia": 0.2,
            "Florida": 5,
            "Georgia": 3.3,
            "Hawaii": 0.4,
            "Idaho": 0.4,
            "Illinois": 4.7,
            "Indiana": 2.8,
            "Iowa": 1.2,
            "Kansas": 1.2,
            "Kentucky": 1.1,
            "Louisiana": 1.3,
            "Maine": 0.3,
            "Maryland": 1.8,
            "Massachusetts": 2.1,
            "Michigan": 4.2,
            "Minnesota": 2.6,
            "Mississippi": 0.8,
            "Missouri": 2.6,
            "Montana": 0.3,
            "Nebraska": 0.8,
            "Nevada": 0.8,
            "New Hampshire": 0.3,
            "New Jersey": 2.4,
            "New Mexico": 0.5,
            "New York": 5.9,
            "North Carolina": 3.1,
            "North Dakota": 0.2,
            "Ohio": 4.9,
            "Oklahoma": 1.1,
            "Oregon": 1.1,
            "Pennsylvania": 5.6,
            "Rhode Island": 0.3,
            "South Carolina": 1.2,
            "South Dakota": 0.2,
            "Tennessee": 1.7,
            "Texas": 7.5,
            "Utah": 1,
            "Vermont": 0.2,
            "Virginia": 2,
            "Washington": 2,
            "West Virginia": 0.6,
            "Wisconsin": 2.7,
            "Wyoming": 0.1
          },
          "cities": [["New York",7.9],["Chicago",5.4],["Los Angeles",4.8],["Philadelphia",3.4],["Houston",2.8],["Dallas",2.4]]
        },
        "audience": {
          "n": 2100000,
          "states": {
            "Alabama": 1.3,
            "Alaska": 0.2,
            "Arizona": 1.8,
            "Arkansas": 0.8,
            "California": 10.6,
            "Colorado": 1.9,
            "Connecticut": 0.9,
            "Delaware": 0.3,
            "District of Columbia": 0.2,
            "Florida": 6.7,
            "Georgia": 2.7,
            "Hawaii": 0.4,
            "Idaho": 0.6,
            "Illinois": 4.5,
            "Indiana": 2.5,
            "Iowa": 1.2,
            "Kansas": 0.9,
            "Kentucky": 1.3,
            "Louisiana": 1.3,
            "Maine": 0.4,
            "Maryland": 1.6,
            "Massachusetts": 1.9,
            "Michigan": 3.6,
            "Minnesota": 1.8,
            "Mississippi": 0.8,
            "Missouri": 2.4,
            "Montana": 0.3,
            "Nebraska": 0.6,
            "Nevada": 0.9,
            "New Hampshire": 0.4,
            "New Jersey": 2.9,
            "New Mexico": 0.6,
            "New York": 6,
            "North Carolina": 3.4,
            "North Dakota": 0.2,
            "Ohio": 4.6,
            "Oklahoma": 1.3,
            "Oregon": 1.2,
            "Pennsylvania": 4.1,
            "Rhode Island": 0.3,
            "South Carolina": 1.5,
            "South Dakota": 0.2,
            "Tennessee": 2.1,
            "Texas": 8.3,
            "Utah": 0.9,
            "Vermont": 0.2,
            "Virginia": 2.5,
            "Washington": 1.9,
            "West Virginia": 0.5,
            "Wisconsin": 2.1,
            "Wyoming": 0.2
          },
          "cities": [["New York",7.9],["Los Angeles",4.3],["Chicago",4.3],["Dallas",3.1],["Philadelphia",3.1],["Houston",2.9]]
        }
      },
      "cookies": {
        "creators": {
          "n": 6200,
          "states": {
            "Alabama": 1.3,
            "Alaska": 0.2,
            "Arizona": 3.7,
            "Arkansas": 0.9,
            "California": 11,
            "Colorado": 1.8,
            "Connecticut": 0.9,
            "Delaware": 0.3,
            "District of Columbia": 0.2,
            "Florida": 6.7,
            "Georgia": 3.2,
            "Hawaii": 0.4,
            "Idaho": 0.9,
            "Illinois": 3.6,
            "Indiana": 2,
            "Iowa": 1.1,
            "Kansas": 0.7,
            "Kentucky": 1.3,
            "Louisiana": 1.3,
            "Maine": 0.4,
            "Maryland": 1.6,
            "Massachusetts": 1.7,
            "Michigan": 3,
            "Minnesota": 1.9,
            "Mississippi": 0.9,
            "Missouri": 1.9,
            "Montana": 0.3,
            "Nebraska": 0.5,
            "Nevada": 1.6,
            "New Hampshire": 0.4,
            "New Jersey": 2.8,
            "New Mexico": 0.5,
            "New York": 5.8,
            "North Carolina": 2.8,
            "North Dakota": 0.2,
            "Ohio": 3.6,
            "Oklahoma": 1,
            "Oregon": 1.2,
            "Pennsylvania": 4.1,
            "Rhode Island": 0.3,
            "South Carolina": 1.4,
            "South Dakota": 0.2,
            "Tennessee": 1.8,
            "Texas": 8.9,
            "Utah": 1.7,
            "Vermont": 0.2,
            "Virginia": 2.6,
            "Washington": 2.1,
            "West Virginia": 0.6,
            "Wisconsin": 2,
            "Wyoming": 0.2
          },
          "cities": [["New York",8.1],["Los Angeles",5.7],["Chicago",3.6],["Phoenix",3.3],["Dallas",2.5],["Miami",2.5]]
        },
        "audience": {
          "n": 4800000,
          "states": {
            "Alabama": 1.6,
            "Alaska": 0.2,
            "Arizona": 2.9,
            "Arkansas": 0.9,
            "California": 12.6,
            "Colorado": 1.6,
            "Connecticut": 1.1,
            "Delaware": 0.3,
            "District of Columbia": 0.2,
            "Florida": 6.8,
            "Georgia": 3.3,
            "Hawaii": 0.4,
            "Idaho": 0.8,
            "Illinois": 3.7,
            "Indiana": 1.8,
            "Iowa": 1,
            "Kansas": 0.7,
            "Kentucky": 1.5,
            "Louisiana": 1.2,
            "Maine": 0.4,
            "Maryland": 1.6,
            "Massachusetts": 1.8,
            "Michigan": 2.7,
            "Minnesota": 1.9,
            "Mississippi": 0.9,
            "Missouri": 2,
            "Montana": 0.3,
            "Nebraska": 0.6,
            "Nevada": 1.5,
            "New Hampshire": 0.4,
            "New Jersey": 2.7,
            "New Mexico": 0.5,
            "New York": 6.7,
            "North Carolina": 2.9,
            "North Dakota": 0.2,
            "Ohio": 3.3,
            "Oklahoma": 1.2,
            "Oregon": 1.2,
            "Pennsylvania": 4.1,
            "Rhode Island": 0.4,
            "South Carolina": 1.5,
            "South Dakota": 0.2,
            "Tennessee": 1.9,
            "Texas": 7.5,
            "Utah": 1.3,
            "Vermont": 0.2,
            "Virginia": 2.8,
            "Washington": 2.1,
            "West Virginia": 0.6,
            "Wisconsin": 1.9,
            "Wyoming": 0.2
          },
          "cities": [["New York",7.4],["Los Angeles",4.7],["Chicago",4.2],["Dallas",3.2],["Phoenix",3.2],["Houston",2.7]]
        }
      }
    },
    "foot": "A state is known for part of the creators and followers. The table says for how many."
  },
  "worldMap": {
    "title": "Where they are, by country",
    "pickLabel": "Kind of baking",
    "tableTitle": "Where each kind of baking is strongest",
    "options": [
      {"id":"all","label":"All home baking"},
      {"id":"bread","label":"Bread"},
      {"id":"cakes","label":"Cakes"},
      {"id":"pies","label":"Pies"},
      {"id":"cookies","label":"Cookies"}
    ],
    "modes": [
      {
        "id": "creators",
        "label": "Creators",
        "of": "of creators with a known country",
        "head": "Share of creators",
        "count": "Creators with a known country",
        "lede": "Share of creators by the country they live in."
      },
      {
        "id": "audience",
        "label": "Audience",
        "of": "of followers with a known country",
        "head": "Share of followers",
        "count": "Followers with a known country",
        "lede": "Share of the creators’ followers by country."
      }
    ],
    "views": [
      {"id":"world","label":"World","aria":"the world"},
      {"id":"europe","label":"Europe","aria":"Europe","lead":"In Europe, "}
    ],
    "data": {
      "all": {
        "creators": {
          "n": 58400,
          "places": {
            "United States": 32,
            "United Kingdom": 9.1,
            "Canada": 6,
            "Australia": 4.4,
            "Germany": 4.2,
            "France": 3.6,
            "Brazil": 3.5,
            "India": 3.1,
            "Mexico": 2.5,
            "Italy": 2.3,
            "Spain": 2.2,
            "Netherlands": 1.8,
            "Sweden": 1.4,
            "Poland": 1.4,
            "Japan": 1.3,
            "Philippines": 1.2,
            "South Africa": 1.2,
            "Ireland": 1.1,
            "New Zealand": 1,
            "Argentina": 1,
            "Turkey": 0.9,
            "Indonesia": 0.9,
            "Denmark": 0.8,
            "Norway": 0.8,
            "Belgium": 0.8,
            "Portugal": 0.7,
            "Austria": 0.7,
            "Switzerland": 0.7,
            "South Korea": 0.6,
            "Nigeria": 0.6,
            "Colombia": 0.6,
            "Greece": 0.5,
            "Finland": 0.5,
            "Czechia": 0.5,
            "Romania": 0.4,
            "Hungary": 0.4,
            "Ukraine": 0.4,
            "Chile": 0.4,
            "Egypt": 0.3,
            "Malaysia": 0.3,
            "Thailand": 0.3,
            "Vietnam": 0.3,
            "Israel": 0.3,
            "United Arab Emirates": 0.3,
            "Russia": 0.3,
            "Saudi Arabia": 0.2,
            "Kenya": 0.2,
            "Morocco": 0.2,
            "Peru": 0.2,
            "Croatia": 0.2,
            "Bulgaria": 0.2,
            "Serbia": 0.2,
            "Slovakia": 0.2,
            "Pakistan": 0.2,
            "Lithuania": 0.1,
            "Latvia": 0.1,
            "Estonia": 0.1,
            "Slovenia": 0.1,
            "Iceland": 0.1,
            "Bangladesh": 0.1
          }
        },
        "audience": {
          "n": 9120000,
          "places": {
            "United States": 26.6,
            "United Kingdom": 8,
            "Canada": 5.8,
            "Australia": 4.3,
            "Germany": 4.1,
            "France": 3.6,
            "Brazil": 5.4,
            "India": 5.7,
            "Mexico": 3.7,
            "Italy": 2.2,
            "Spain": 2.2,
            "Netherlands": 1.8,
            "Sweden": 1.4,
            "Poland": 1.4,
            "Japan": 1.3,
            "Philippines": 2.2,
            "South Africa": 1.1,
            "Ireland": 1,
            "New Zealand": 0.9,
            "Argentina": 0.9,
            "Turkey": 0.8,
            "Indonesia": 1.6,
            "Denmark": 0.7,
            "Norway": 0.7,
            "Belgium": 0.7,
            "Portugal": 0.7,
            "Austria": 0.7,
            "Switzerland": 0.7,
            "South Korea": 0.6,
            "Nigeria": 1,
            "Colombia": 0.6,
            "Greece": 0.5,
            "Finland": 0.5,
            "Czechia": 0.5,
            "Romania": 0.4,
            "Hungary": 0.4,
            "Ukraine": 0.4,
            "Chile": 0.4,
            "Egypt": 0.3,
            "Malaysia": 0.3,
            "Thailand": 0.3,
            "Vietnam": 0.3,
            "Israel": 0.3,
            "United Arab Emirates": 0.3,
            "Russia": 0.3,
            "Saudi Arabia": 0.2,
            "Kenya": 0.2,
            "Morocco": 0.2,
            "Peru": 0.2,
            "Croatia": 0.2,
            "Bulgaria": 0.2,
            "Serbia": 0.2,
            "Slovakia": 0.2,
            "Pakistan": 0.2,
            "Lithuania": 0.1,
            "Latvia": 0.1,
            "Estonia": 0.1,
            "Slovenia": 0.1,
            "Iceland": 0.1,
            "Bangladesh": 0.1
          }
        }
      },
      "bread": {
        "creators": {
          "n": 14900,
          "places": {
            "United States": 24.7,
            "United Kingdom": 8.7,
            "Canada": 5.7,
            "Australia": 4.2,
            "Germany": 8.5,
            "France": 6.6,
            "Brazil": 3.3,
            "India": 2.9,
            "Mexico": 2.4,
            "Italy": 3.5,
            "Spain": 2.1,
            "Netherlands": 1.7,
            "Sweden": 1.4,
            "Poland": 2.3,
            "Japan": 1.3,
            "Philippines": 1.2,
            "South Africa": 1.1,
            "Ireland": 1,
            "New Zealand": 0.9,
            "Argentina": 0.9,
            "Turkey": 0.8,
            "Indonesia": 0.8,
            "Denmark": 1.1,
            "Norway": 0.7,
            "Belgium": 0.7,
            "Portugal": 0.6,
            "Austria": 1.2,
            "Switzerland": 0.6,
            "South Korea": 0.5,
            "Nigeria": 0.5,
            "Colombia": 0.5,
            "Greece": 0.5,
            "Finland": 0.5,
            "Czechia": 0.5,
            "Romania": 0.4,
            "Hungary": 0.4,
            "Ukraine": 0.4,
            "Chile": 0.4,
            "Egypt": 0.3,
            "Malaysia": 0.3,
            "Thailand": 0.3,
            "Vietnam": 0.3,
            "Israel": 0.3,
            "United Arab Emirates": 0.3,
            "Russia": 0.3,
            "Saudi Arabia": 0.2,
            "Kenya": 0.2,
            "Morocco": 0.2,
            "Peru": 0.2,
            "Croatia": 0.2,
            "Bulgaria": 0.2,
            "Serbia": 0.2,
            "Slovakia": 0.2,
            "Pakistan": 0.2,
            "Lithuania": 0.1,
            "Latvia": 0.1,
            "Estonia": 0.1,
            "Slovenia": 0.1,
            "Iceland": 0.1,
            "Bangladesh": 0.1
          }
        },
        "audience": {
          "n": 2380000,
          "places": {
            "United States": 19.9,
            "United Kingdom": 7.6,
            "Canada": 5.5,
            "Australia": 4.1,
            "Germany": 8.2,
            "France": 6.4,
            "Brazil": 5.1,
            "India": 5.4,
            "Mexico": 3.5,
            "Italy": 3.4,
            "Spain": 2,
            "Netherlands": 1.7,
            "Sweden": 1.3,
            "Poland": 2.3,
            "Japan": 1.2,
            "Philippines": 2.1,
            "South Africa": 1.1,
            "Ireland": 1,
            "New Zealand": 0.9,
            "Argentina": 0.9,
            "Turkey": 0.8,
            "Indonesia": 1.5,
            "Denmark": 1.1,
            "Norway": 0.7,
            "Belgium": 0.7,
            "Portugal": 0.6,
            "Austria": 1.1,
            "Switzerland": 0.6,
            "South Korea": 0.5,
            "Nigeria": 1,
            "Colombia": 0.5,
            "Greece": 0.4,
            "Finland": 0.4,
            "Czechia": 0.4,
            "Romania": 0.4,
            "Hungary": 0.4,
            "Ukraine": 0.4,
            "Chile": 0.4,
            "Egypt": 0.3,
            "Malaysia": 0.3,
            "Thailand": 0.3,
            "Vietnam": 0.3,
            "Israel": 0.3,
            "United Arab Emirates": 0.3,
            "Russia": 0.3,
            "Saudi Arabia": 0.2,
            "Kenya": 0.2,
            "Morocco": 0.2,
            "Peru": 0.2,
            "Croatia": 0.2,
            "Bulgaria": 0.2,
            "Serbia": 0.2,
            "Slovakia": 0.2,
            "Pakistan": 0.2,
            "Lithuania": 0.1,
            "Latvia": 0.1,
            "Estonia": 0.1,
            "Slovenia": 0.1,
            "Iceland": 0.1,
            "Bangladesh": 0.1
          }
        }
      },
      "cakes": {
        "creators": {
          "n": 19600,
          "places": {
            "United States": 29.5,
            "United Kingdom": 12.4,
            "Canada": 5.4,
            "Australia": 5.6,
            "Germany": 3.8,
            "France": 3.3,
            "Brazil": 3.1,
            "India": 4.2,
            "Mexico": 2.3,
            "Italy": 2.1,
            "Spain": 2,
            "Netherlands": 1.7,
            "Sweden": 1.3,
            "Poland": 1.3,
            "Japan": 1.2,
            "Philippines": 2.5,
            "South Africa": 1,
            "Ireland": 1.3,
            "New Zealand": 1.2,
            "Argentina": 0.9,
            "Turkey": 0.8,
            "Indonesia": 0.8,
            "Denmark": 0.7,
            "Norway": 0.7,
            "Belgium": 0.7,
            "Portugal": 0.6,
            "Austria": 0.6,
            "Switzerland": 0.6,
            "South Korea": 0.5,
            "Nigeria": 0.5,
            "Colombia": 0.5,
            "Greece": 0.4,
            "Finland": 0.4,
            "Czechia": 0.4,
            "Romania": 0.3,
            "Hungary": 0.3,
            "Ukraine": 0.3,
            "Chile": 0.3,
            "Egypt": 0.3,
            "Malaysia": 0.3,
            "Thailand": 0.3,
            "Vietnam": 0.3,
            "Israel": 0.3,
            "United Arab Emirates": 0.3,
            "Russia": 0.3,
            "Saudi Arabia": 0.2,
            "Kenya": 0.2,
            "Morocco": 0.2,
            "Peru": 0.2,
            "Croatia": 0.2,
            "Bulgaria": 0.2,
            "Serbia": 0.2,
            "Slovakia": 0.2,
            "Pakistan": 0.2,
            "Lithuania": 0.1,
            "Latvia": 0.1,
            "Estonia": 0.1,
            "Slovenia": 0.1,
            "Iceland": 0.1,
            "Bangladesh": 0.1
          }
        },
        "audience": {
          "n": 3410000,
          "places": {
            "United States": 23.3,
            "United Kingdom": 10.7,
            "Canada": 5.2,
            "Australia": 5.4,
            "Germany": 3.7,
            "France": 3.2,
            "Brazil": 4.8,
            "India": 7.6,
            "Mexico": 3.3,
            "Italy": 2,
            "Spain": 1.9,
            "Netherlands": 1.6,
            "Sweden": 1.3,
            "Poland": 1.3,
            "Japan": 1.2,
            "Philippines": 4.3,
            "South Africa": 1,
            "Ireland": 1.3,
            "New Zealand": 1.2,
            "Argentina": 0.8,
            "Turkey": 0.8,
            "Indonesia": 1.4,
            "Denmark": 0.7,
            "Norway": 0.7,
            "Belgium": 0.7,
            "Portugal": 0.6,
            "Austria": 0.6,
            "Switzerland": 0.6,
            "South Korea": 0.5,
            "Nigeria": 0.9,
            "Colombia": 0.5,
            "Greece": 0.4,
            "Finland": 0.4,
            "Czechia": 0.4,
            "Romania": 0.3,
            "Hungary": 0.3,
            "Ukraine": 0.3,
            "Chile": 0.3,
            "Egypt": 0.3,
            "Malaysia": 0.3,
            "Thailand": 0.3,
            "Vietnam": 0.3,
            "Israel": 0.3,
            "United Arab Emirates": 0.3,
            "Russia": 0.3,
            "Saudi Arabia": 0.2,
            "Kenya": 0.2,
            "Morocco": 0.2,
            "Peru": 0.2,
            "Croatia": 0.2,
            "Bulgaria": 0.2,
            "Serbia": 0.2,
            "Slovakia": 0.2,
            "Pakistan": 0.2,
            "Lithuania": 0.1,
            "Latvia": 0.1,
            "Estonia": 0.1,
            "Slovenia": 0.1,
            "Iceland": 0.1,
            "Bangladesh": 0.1
          }
        }
      },
      "pies": {
        "creators": {
          "n": 7300,
          "places": {
            "United States": 35.1,
            "United Kingdom": 10.8,
            "Canada": 8.1,
            "Australia": 5.2,
            "Germany": 1.9,
            "France": 1.7,
            "Brazil": 3.2,
            "India": 2.8,
            "Mexico": 2.3,
            "Italy": 2.1,
            "Spain": 2,
            "Netherlands": 1.7,
            "Sweden": 1.3,
            "Poland": 1.3,
            "Japan": 1.2,
            "Philippines": 1.1,
            "South Africa": 1.1,
            "Ireland": 1,
            "New Zealand": 0.9,
            "Argentina": 0.9,
            "Turkey": 0.8,
            "Indonesia": 0.8,
            "Denmark": 0.7,
            "Norway": 0.7,
            "Belgium": 0.7,
            "Portugal": 0.6,
            "Austria": 0.6,
            "Switzerland": 0.6,
            "South Korea": 0.5,
            "Nigeria": 0.5,
            "Colombia": 0.5,
            "Greece": 0.4,
            "Finland": 0.4,
            "Czechia": 0.4,
            "Romania": 0.4,
            "Hungary": 0.4,
            "Ukraine": 0.4,
            "Chile": 0.4,
            "Egypt": 0.3,
            "Malaysia": 0.3,
            "Thailand": 0.3,
            "Vietnam": 0.3,
            "Israel": 0.3,
            "United Arab Emirates": 0.3,
            "Russia": 0.3,
            "Saudi Arabia": 0.2,
            "Kenya": 0.2,
            "Morocco": 0.2,
            "Peru": 0.2,
            "Croatia": 0.2,
            "Bulgaria": 0.2,
            "Serbia": 0.2,
            "Slovakia": 0.2,
            "Pakistan": 0.2,
            "Lithuania": 0.1,
            "Latvia": 0.1,
            "Estonia": 0.1,
            "Slovenia": 0.1,
            "Iceland": 0.1,
            "Bangladesh": 0.1
          }
        },
        "audience": {
          "n": 1040000,
          "places": {
            "United States": 29.7,
            "United Kingdom": 9.6,
            "Canada": 8,
            "Australia": 5.2,
            "Germany": 1.9,
            "France": 1.6,
            "Brazil": 5,
            "India": 5.3,
            "Mexico": 3.4,
            "Italy": 2.1,
            "Spain": 2,
            "Netherlands": 1.6,
            "Sweden": 1.3,
            "Poland": 1.3,
            "Japan": 1.2,
            "Philippines": 2,
            "South Africa": 1,
            "Ireland": 1,
            "New Zealand": 0.9,
            "Argentina": 0.9,
            "Turkey": 0.8,
            "Indonesia": 1.5,
            "Denmark": 0.7,
            "Norway": 0.7,
            "Belgium": 0.7,
            "Portugal": 0.6,
            "Austria": 0.6,
            "Switzerland": 0.6,
            "South Korea": 0.5,
            "Nigeria": 0.9,
            "Colombia": 0.5,
            "Greece": 0.4,
            "Finland": 0.4,
            "Czechia": 0.4,
            "Romania": 0.3,
            "Hungary": 0.3,
            "Ukraine": 0.3,
            "Chile": 0.3,
            "Egypt": 0.3,
            "Malaysia": 0.3,
            "Thailand": 0.3,
            "Vietnam": 0.3,
            "Israel": 0.3,
            "United Arab Emirates": 0.3,
            "Russia": 0.3,
            "Saudi Arabia": 0.2,
            "Kenya": 0.2,
            "Morocco": 0.2,
            "Peru": 0.2,
            "Croatia": 0.2,
            "Bulgaria": 0.2,
            "Serbia": 0.2,
            "Slovakia": 0.2,
            "Pakistan": 0.2,
            "Lithuania": 0.1,
            "Latvia": 0.1,
            "Estonia": 0.1,
            "Slovenia": 0.1,
            "Iceland": 0.1,
            "Bangladesh": 0.1
          }
        }
      },
      "cookies": {
        "creators": {
          "n": 11200,
          "places": {
            "United States": 34.6,
            "United Kingdom": 8.5,
            "Canada": 5.5,
            "Australia": 4.1,
            "Germany": 3.9,
            "France": 3.4,
            "Brazil": 2.2,
            "India": 2.9,
            "Mexico": 2.3,
            "Italy": 2.1,
            "Spain": 2.1,
            "Netherlands": 3.1,
            "Sweden": 2.7,
            "Poland": 1.3,
            "Japan": 1.2,
            "Philippines": 1.2,
            "South Africa": 1.1,
            "Ireland": 1,
            "New Zealand": 0.9,
            "Argentina": 0.9,
            "Turkey": 0.8,
            "Indonesia": 0.8,
            "Denmark": 0.7,
            "Norway": 1.1,
            "Belgium": 0.7,
            "Portugal": 0.6,
            "Austria": 0.6,
            "Switzerland": 0.6,
            "South Korea": 0.5,
            "Nigeria": 0.5,
            "Colombia": 0.5,
            "Greece": 0.4,
            "Finland": 0.7,
            "Czechia": 0.4,
            "Romania": 0.4,
            "Hungary": 0.4,
            "Ukraine": 0.4,
            "Chile": 0.4,
            "Egypt": 0.3,
            "Malaysia": 0.3,
            "Thailand": 0.3,
            "Vietnam": 0.3,
            "Israel": 0.3,
            "United Arab Emirates": 0.3,
            "Russia": 0.3,
            "Saudi Arabia": 0.2,
            "Kenya": 0.2,
            "Morocco": 0.2,
            "Peru": 0.2,
            "Croatia": 0.2,
            "Bulgaria": 0.2,
            "Serbia": 0.2,
            "Slovakia": 0.2,
            "Pakistan": 0.2,
            "Lithuania": 0.1,
            "Latvia": 0.1,
            "Estonia": 0.1,
            "Slovenia": 0.1,
            "Iceland": 0.1,
            "Bangladesh": 0.1
          }
        },
        "audience": {
          "n": 1760000,
          "places": {
            "United States": 28.7,
            "United Kingdom": 7.6,
            "Canada": 5.5,
            "Australia": 4.1,
            "Germany": 3.9,
            "France": 3.4,
            "Brazil": 3.6,
            "India": 5.4,
            "Mexico": 3.4,
            "Italy": 2.1,
            "Spain": 2,
            "Netherlands": 3,
            "Sweden": 2.6,
            "Poland": 1.3,
            "Japan": 1.2,
            "Philippines": 2.1,
            "South Africa": 1.1,
            "Ireland": 1,
            "New Zealand": 0.9,
            "Argentina": 0.9,
            "Turkey": 0.8,
            "Indonesia": 1.5,
            "Denmark": 0.7,
            "Norway": 1.1,
            "Belgium": 0.7,
            "Portugal": 0.6,
            "Austria": 0.6,
            "Switzerland": 0.6,
            "South Korea": 0.5,
            "Nigeria": 1,
            "Colombia": 0.5,
            "Greece": 0.4,
            "Finland": 0.7,
            "Czechia": 0.4,
            "Romania": 0.4,
            "Hungary": 0.4,
            "Ukraine": 0.4,
            "Chile": 0.4,
            "Egypt": 0.3,
            "Malaysia": 0.3,
            "Thailand": 0.3,
            "Vietnam": 0.3,
            "Israel": 0.3,
            "United Arab Emirates": 0.3,
            "Russia": 0.3,
            "Saudi Arabia": 0.2,
            "Kenya": 0.2,
            "Morocco": 0.2,
            "Peru": 0.2,
            "Croatia": 0.2,
            "Bulgaria": 0.2,
            "Serbia": 0.2,
            "Slovakia": 0.2,
            "Pakistan": 0.2,
            "Lithuania": 0.1,
            "Latvia": 0.1,
            "Estonia": 0.1,
            "Slovenia": 0.1,
            "Iceland": 0.1,
            "Bangladesh": 0.1
          }
        }
      }
    },
    "foot": "A country is known for part of the creators and followers; shares are of those with a known country. The Europe view shows the same shares, closer up. Made-up numbers."
  },
  "local": {
    "title": "Around the Twin Cities",
    "rings": [50,100],
    "lede": [
      "Creators within ",
      {"b":"100 miles"},
      " of Minneapolis and St Paul. ",
      {"b":"1,240"},
      " of the 1,746 live in the two cities themselves."
    ],
    "centre": {"name":"Minneapolis and St Paul","x":0,"y":0,"creators":1240,"posts":9860},
    "cities": [
      {"name":"Rochester","x":40,"y":-66,"creators":118,"posts":910},
      {"name":"St Cloud","x":-38,"y":46,"creators":86,"posts":640},
      {"name":"Eau Claire","x":84,"y":-12,"creators":74,"posts":590},
      {"name":"Mankato","x":-36,"y":-66,"creators":61,"posts":430},
      {"name":"Hudson","x":26,"y":4,"creators":52,"posts":410},
      {"name":"Northfield","x":5,"y":-38,"creators":47,"posts":520,"left":true},
      {"name":"Red Wing","x":44,"y":-34,"creators":39,"posts":300},
      {"name":"Hutchinson","x":-56,"y":-8,"creators":29,"posts":190}
    ],
    "foot": "Miles are straight-line distances from the centre of Minneapolis."
  },
  "events": {
    "unit": "posts",
    "verdict": {
      "k": "Did the two events move the conversation?",
      "h": "Yes, and autumn more than spring",
      "p": [
        "Posts rose by ",
        {"b":"38%"},
        " in Autumn Bake Week and by ",
        {"b":"22%"},
        " in the Spring Bake-Along, against a normal week before each event. Both fell back within a week."
      ]
    },
    "events": [
      {
        "name": "Spring Bake-Along",
        "dates": "13 to 19 April 2026",
        "start": "2026-04-06",
        "from": "2026-04-13",
        "to": "2026-04-19",
        "lift": 22,
        "normal": 7280,
        "week": 8882,
        "daily": [919,950,908,1012,984,1209,1333,932,1063,1047,1245,1357,1661,1577,891,889,997,965,1082,1231,1248],
        "stats": [
          {"k":"Creators who posted","v":"5,120","share":71,"s":"71% also posted the month before"},
          {"k":"New creators","v":"1,490","share":29,"s":"29% had no baking post the month before"},
          {"k":"Views on event posts","v":"41M","share":52,"s":"52% of them on TikTok"},
          {"k":"Posts with the event hashtag","v":"2,310","share":26,"s":"26% of the week's posts"}
        ],
        "sentiment": {"pos":55,"neu":38,"neg":7}
      },
      {
        "name": "Autumn Bake Week",
        "dates": "12 to 18 October 2026",
        "start": "2026-10-05",
        "from": "2026-10-12",
        "to": "2026-10-18",
        "lift": 38,
        "normal": 9900,
        "week": 13662,
        "daily": [1166,1305,1220,1413,1465,1666,1700,1445,1383,1601,1842,2051,2487,2853,1181,1284,1310,1327,1427,1713,1848],
        "stats": [
          {"k":"Creators who posted","v":"7,860","share":62,"s":"62% also posted the month before"},
          {"k":"New creators","v":"2,990","share":38,"s":"38% had no baking post the month before"},
          {"k":"Views on event posts","v":"74M","share":57,"s":"57% of them on TikTok"},
          {"k":"Posts with the event hashtag","v":"5,190","share":38,"s":"38% of the week's posts"}
        ],
        "sentiment": {"pos":61,"neu":33,"neg":6}
      }
    ]
  },
  "focus": {
    "tiles": [
      {"k":"Sourdough creators","v":"26,300","s":"30% of all baking creators"},
      {"k":"Posts","v":"118,400","s":"4.5 per creator"},
      {"k":"Views","v":"612M","s":"26% of all views"},
      {"k":"Engagement rate","v":"5.2%","s":"4.4% for all baking creators"},
      {"k":"Post every week","v":"18%","s":"4,730 creators"},
      {"k":"Mention a brand","v":"11%","s":"2,890 creators"}
    ],
    "size": {
      "title": "By follower size",
      "n": "share of sourdough creators",
      "items": [
        {"name":"Nano","sub":"1K to 10K","v":66},
        {"name":"Micro","sub":"10K to 100K","v":25},
        {"name":"Mid","sub":"100K to 500K","v":7},
        {"name":"Macro+","sub":"500K and over","v":2}
      ]
    },
    "brands": {
      "title": "Brands they post about",
      "n": "share of their brand posts",
      "items": [
        {"name":"Crumb","v":46,"sub":"1,990 posts"},
        {"name":"Hearth","v":31,"sub":"1,340 posts"},
        {"name":"Tarrow","v":17,"sub":"735 posts"},
        {"name":"Dolcella","v":6,"sub":"260 posts"}
      ]
    },
    "reach": {
      "title": "Who they reach",
      "n": "followers of the 300 largest",
      "hd": "Out of every ten followers",
      "rows": [
        {"name":"Women","v":62},
        {"name":"Aged 25 to 44","v":58},
        {"name":"In the US","v":66}
      ],
      "lines": [
        {"k":"Followers in total","v":"48.2M","s":"counted per creator"},
        {"k":"Median followers","v":"6,400","s":"per creator"}
      ]
    }
  },
  "targetFit": {
    "title": "Target group fit",
    "h3": "How well home baking creators reach women aged 25 to 44",
    "aName": "Followers of baking creators",
    "bName": "An average account",
    "a": {"n":39,"cap":"followers of baking creators are women aged 25 to 44"},
    "b": {"n":27,"cap":"followers of an average account are"},
    "rows": [["Women aged 25 to 44",39,27],["Live in the United States",61,48],["Follow food and home accounts",63,35],["Parents",34,27]]
  },
  "outliers": {
    "title": "Posts far above normal",
    "threshold": 5,
    "posts": [
      {"x":48,"h":"example.crumbshot","p":"TikTok"},
      {"x":27,"h":"example.piecrimp","p":"TikTok"},
      {"x":16,"h":"example.sourdough","p":"Instagram"},
      {"x":11.5,"h":"example.sugarbench","p":"TikTok"},
      {"x":8.9,"h":"example.laminated","p":"TikTok"},
      {"x":7.3,"h":"example.doughdiary","p":"Instagram"},
      {"x":6.4,"h":"example.bakedbylena","p":"Instagram"},
      {"x":5.6,"h":"example.ovenlight","p":"YouTube"},
      {"x":0.6,"h":"example.doughdiary","p":"Instagram"},
      {"x":1,"h":"example.flourfern","p":"Instagram"},
      {"x":1.2,"h":"example.crumbshot","p":"TikTok"},
      {"x":1.1,"h":"example.piecrimp","p":"TikTok"},
      {"x":0.7,"h":"example.glutenfreeguy","p":"Instagram"},
      {"x":0.9,"h":"example.crumbshot","p":"TikTok"},
      {"x":0.6,"h":"example.tinbake","p":"YouTube"},
      {"x":1.2,"h":"example.sugarbench","p":"TikTok"},
      {"x":2.9,"h":"example.glutenfreeguy","p":"Instagram"},
      {"x":0.6,"h":"example.piecrimp","p":"TikTok"},
      {"x":0.3,"h":"example.tinbake","p":"YouTube"},
      {"x":0.8,"h":"example.glutenfreeguy","p":"Instagram"},
      {"x":1.5,"h":"example.piecrimp","p":"TikTok"},
      {"x":0.7,"h":"example.ovenlight","p":"YouTube"},
      {"x":0.7,"h":"example.sourdough","p":"Instagram"},
      {"x":2.5,"h":"example.tinbake","p":"YouTube"},
      {"x":1.4,"h":"example.ryehouse","p":"YouTube"},
      {"x":3.8,"h":"example.laminated","p":"TikTok"},
      {"x":4,"h":"example.ryehouse","p":"YouTube"},
      {"x":0.9,"h":"example.ovenlight","p":"YouTube"},
      {"x":2.1,"h":"example.glutenfreeguy","p":"Instagram"},
      {"x":1.6,"h":"example.sugarbench","p":"TikTok"},
      {"x":1.3,"h":"example.flourfern","p":"Instagram"},
      {"x":0.6,"h":"example.laminated","p":"TikTok"},
      {"x":0.8,"h":"example.sugarbench","p":"TikTok"},
      {"x":2,"h":"example.glutenfreeguy","p":"Instagram"},
      {"x":2.3,"h":"example.tinbake","p":"YouTube"},
      {"x":1.3,"h":"example.ryehouse","p":"YouTube"},
      {"x":0.4,"h":"example.tinbake","p":"YouTube"},
      {"x":2.8,"h":"example.glutenfreeguy","p":"Instagram"},
      {"x":3,"h":"example.bakedbylena","p":"Instagram"},
      {"x":1.3,"h":"example.laminated","p":"TikTok"},
      {"x":0.8,"h":"example.ryehouse","p":"YouTube"},
      {"x":0.5,"h":"example.bakedbylena","p":"Instagram"},
      {"x":0.3,"h":"example.sourdough","p":"Instagram"},
      {"x":2,"h":"example.sourdough","p":"Instagram"},
      {"x":0.6,"h":"example.doughdiary","p":"Instagram"},
      {"x":1.1,"h":"example.doughdiary","p":"Instagram"},
      {"x":2.4,"h":"example.piecrimp","p":"TikTok"},
      {"x":0.9,"h":"example.tinbake","p":"YouTube"},
      {"x":0.7,"h":"example.tinbake","p":"YouTube"},
      {"x":1.2,"h":"example.glutenfreeguy","p":"Instagram"},
      {"x":0.7,"h":"example.tinbake","p":"YouTube"},
      {"x":1.9,"h":"example.bakedbylena","p":"Instagram"},
      {"x":0.7,"h":"example.laminated","p":"TikTok"},
      {"x":3.4,"h":"example.bakedbylena","p":"Instagram"},
      {"x":2.2,"h":"example.ryehouse","p":"YouTube"},
      {"x":1.1,"h":"example.piecrimp","p":"TikTok"},
      {"x":1.7,"h":"example.ovenlight","p":"YouTube"},
      {"x":1.1,"h":"example.glutenfreeguy","p":"Instagram"},
      {"x":0.4,"h":"example.doughdiary","p":"Instagram"},
      {"x":4,"h":"example.glutenfreeguy","p":"Instagram"},
      {"x":1.1,"h":"example.ryehouse","p":"YouTube"},
      {"x":1.7,"h":"example.sugarbench","p":"TikTok"},
      {"x":1.9,"h":"example.ovenlight","p":"YouTube"},
      {"x":1,"h":"example.doughdiary","p":"Instagram"},
      {"x":1.2,"h":"example.laminated","p":"TikTok"},
      {"x":0.8,"h":"example.ovenlight","p":"YouTube"},
      {"x":1.7,"h":"example.laminated","p":"TikTok"},
      {"x":1.4,"h":"example.bakedbylena","p":"Instagram"},
      {"x":3.4,"h":"example.piecrimp","p":"TikTok"},
      {"x":4.6,"h":"example.sourdough","p":"Instagram"}
    ],
    "foot": "Normal is the creator's median views over their last 30 posts."
  },
  "cross": {
    "title": "Creators on more than one platform",
    "foot": "Creators who posted about one brand on at least two platforms. A filled dot means at least one post there.",
    "platforms": ["Instagram","TikTok","YouTube"],
    "count": "Brand posts",
    "rows": [
      {
        "h": "example.crumbshot",
        "brand": "Crumb",
        "v": [9,14,3]
      },
      {
        "h": "example.bakedbylena",
        "brand": "Dolcella",
        "v": [7,5,2]
      },
      {
        "h": "example.sourdough",
        "brand": "Hearth",
        "v": [11,4,0]
      },
      {
        "h": "example.sugarbench",
        "brand": "Crumb",
        "v": [0,12,4]
      },
      {
        "h": "example.laminated",
        "brand": "Tarrow",
        "v": [6,9,0]
      },
      {
        "h": "example.tinbake",
        "brand": "Hearth",
        "v": [3,0,5]
      },
      {
        "h": "example.piecrimp",
        "brand": "Tarrow",
        "v": [2,8,0]
      },
      {
        "h": "example.ovenlight",
        "brand": "Dolcella",
        "v": [4,0,6]
      }
    ]
  },
  "topPosts": {
    "title": "Top posts",
    "platforms": ["Instagram","TikTok","YouTube"],
    "posts": [
      {"h":"example.crumbshot","plat":"TikTok","views":4800000,"x":48,"cap":"Three-ingredient flatbread, no oven, no scales. Save this one.","tier":"Campaign","why":"campaign hashtag"},
      {
        "h": "example.ovenlight",
        "plat": "YouTube",
        "views": 2100000,
        "x": 3.2,
        "cap": "The only sandwich loaf recipe you need, start to finish in real time.",
        "tier": "Organic",
        "why": "names the brand"
      },
      {
        "h": "example.piecrimp",
        "plat": "TikTok",
        "views": 1650000,
        "x": 27,
        "cap": "Crimping a pie edge five ways. Number four took me a year to learn.",
        "tier": "Organic",
        "why": "names the brand"
      },
      {"h":"example.sugarbench","plat":"TikTok","views":1240000,"x":1.9,"cap":"Piping practice on a cake board before the real thing.","tier":"Paid","why":"paid label"},
      {"h":"example.sourdough","plat":"Instagram","views":910000,"x":16,"cap":"Sunday loaf with the new strong white. The crumb is finally open.","tier":"Paid","why":"paid label"},
      {
        "h": "example.bakedbylena",
        "plat": "Instagram",
        "views": 640000,
        "x": 4.4,
        "cap": "Birthday cake for forty, baked in a flat with one small oven.",
        "tier": "Likely",
        "why": "brand mention and a discount code"
      },
      {"h":"example.laminated","plat":"TikTok","views":580000,"x":8.9,"cap":"Croissant cross-section after three days of folding.","tier":"Organic","why":"names the brand"},
      {"h":"example.tinbake","plat":"YouTube","views":402000,"x":2.6,"cap":"Five traybakes from one batch of batter.","tier":"Campaign","why":"disclosure tag"}
    ]
  },
  "analysis": {
    "title": "What the numbers say",
    "items": [
      [
        {"b":"Home baking is seasonal."},
        " Posts fall from December to July and climb from September. November 2026 is the highest month, with 52,100 posts."
      ],
      [
        {"b":"TikTok carries the reach."},
        " It has 37% of posts and 58% of views. Instagram has the most posts and the most creators."
      ],
      [
        {"b":"Small creators make the conversation."},
        " 71% have under 10,000 followers, and they get the highest engagement rate at every comparison."
      ],
      [
        {"b":"Tarrow is the brand to watch."},
        " It grew from 150 posts in December 2025 to 840 in November 2026 and passed Dolcella in August."
      ],
      [
        {"b":"Most brand posts are not paid."},
        " 55% of the 26,985 brand posts name the brand with no sign of a deal."
      ]
    ]
  },
  "method": {
    "title": "About this report",
    "rows": [["Period","1 December 2025 to 30 November 2026, by the date a post went up."],["Platforms","Instagram, TikTok and YouTube. Public posts only."],["A home baking post","A post with a home baking hashtag or phrase in its caption, title or description. The full list is in the methodology."],["A brand post","A home baking post that tags, mentions or names one of the four brands. Common words such as \"crumb\" on their own never count."],["Creator size","By followers on the platform of the post: nano 1,000 to 9,999, micro 10,000 to 99,999, mid 100,000 to 499,999, macro 500,000 to 999,999, mega 1,000,000 and over."],["Audience","Followers, not commenters. Measured for the 1,000 largest creators."],["Coverage","Broad, not complete: a post with no hashtag and no brand mention is missed."]],
    "files": {
      "title": "The files behind the page",
      "lede": "The creator list comes as a file with one row per creator and platform.",
      "cols": ["Column","What it holds","Example"],
      "rows": [["handle","The account name on the platform","example.sourdough"],["platform","Instagram, TikTok or YouTube","Instagram"],["followers","Followers on the day of the pull","84,200"],["size","The size band for those followers","Micro"],["baking_posts","Home baking posts in the period","104"],["engagement_rate","Average likes and comments per baking post, divided by followers","5.6%"],["brands","Brands named in those posts","Crumb; Hearth"]]
    }
  }
};
