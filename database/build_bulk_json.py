import json
import os

media_list = [
    # 1. Humsafar
    {
        "title": "Humsafar",
        "media_type": "Drama",
        "release_date": "2011-09-24",
        "synopsis": "The emotional journey of Ashar and Khirad, whose arranged marriage transforms into profound love, only to be tested by jealousy, class prejudice, and deceit.",
        "language_name": "Urdu",
        "house_name": "MD Productions (Momina Duraid)",
        "genres": ["Romance", "Drama"],
        "channel": "Hum TV",
        "total_episodes": 23,
        "duration": None,
        "box_office_pkr": 0,
        "cast": [
            {"first_name": "Fawad", "last_name": "Khan", "role_type": "Actor", "character_name": "Ashar Hussain"},
            {"first_name": "Mahira", "last_name": "Khan", "role_type": "Actor", "character_name": "Khirad Ehsan"},
            {"first_name": "Sarmad", "last_name": "Khoosat", "role_type": "Director", "character_name": None}
        ],
        "awards": [
            {"award_name": "Lux Style Awards", "category": "Best TV Play", "year": 2012},
            {"award_name": "Lux Style Awards", "category": "Best TV Actor - Fawad Khan", "year": 2012}
        ],
        "reviews": [
            {"username": "zeeshan_cs", "rating_score": 10, "comment": "Set the golden benchmark for modern Pakistani television. Iconic chemistry!"}
        ]
    },
    # 2. Zindagi Gulzar Hai
    {
        "title": "Zindagi Gulzar Hai",
        "media_type": "Drama",
        "release_date": "2012-11-30",
        "synopsis": "Kashaf, an ambitious girl from a modest background, and Zaroon, an affluent young man, clash during university before discovering mutual respect and love.",
        "language_name": "Urdu",
        "house_name": "MD Productions (Momina Duraid)",
        "genres": ["Drama", "Social Issue", "Romance"],
        "channel": "Hum TV",
        "total_episodes": 26,
        "duration": None,
        "box_office_pkr": 0,
        "cast": [
            {"first_name": "Sanam", "last_name": "Saeed", "role_type": "Actor", "character_name": "Kashaf Murtaza"},
            {"first_name": "Fawad", "last_name": "Khan", "role_type": "Actor", "character_name": "Zaroon Junaid"},
            {"first_name": "Sultana", "last_name": "Siddiqui", "role_type": "Director", "character_name": None}
        ],
        "awards": [
            {"award_name": "Lux Style Awards", "category": "Best TV Play", "year": 2014}
        ],
        "reviews": [
            {"username": "ayesha_fast", "rating_score": 10, "comment": "A masterclass in female empowerment, education, and realistic love."}
        ]
    },
    # 3. Mere Paas Tum Ho
    {
        "title": "Mere Paas Tum Ho",
        "media_type": "Drama",
        "release_date": "2019-08-17",
        "synopsis": "Danish, an honest government servant, faces devastating betrayal when his wife Mehwish leaves him for an ultra-wealthy businessman.",
        "language_name": "Urdu",
        "house_name": "Six Sigma Plus",
        "genres": ["Drama", "Romance", "Thriller"],
        "channel": "ARY Digital",
        "total_episodes": 23,
        "duration": None,
        "box_office_pkr": 0,
        "cast": [
            {"first_name": "Humayun", "last_name": "Saeed", "role_type": "Actor", "character_name": "Danish Akhtar"},
            {"first_name": "Ayeza", "last_name": "Khan", "role_type": "Actor", "character_name": "Mehwish"},
            {"first_name": "Nadeem", "last_name": "Baig", "role_type": "Director", "character_name": None}
        ],
        "awards": [
            {"award_name": "Pakistan International Screen Awards", "category": "Best TV Play", "year": 2020}
        ],
        "reviews": [
            {"username": "hamza_iba", "rating_score": 9, "comment": "A national phenomenon with legendary dialogues by Khalil-ur-Rehman Qamar."}
        ]
    },
    # 4. Parizaad
    {
        "title": "Parizaad",
        "media_type": "Drama",
        "release_date": "2021-07-20",
        "synopsis": "Parizaad, a poetic soul with dark skin, navigates severe societal prejudice, poverty, and twists of fate on his quest for self-worth.",
        "language_name": "Urdu",
        "house_name": "MD Productions (Momina Duraid)",
        "genres": ["Drama", "Social Issue", "Tragedy"],
        "channel": "Hum TV",
        "total_episodes": 29,
        "duration": None,
        "box_office_pkr": 0,
        "cast": [
            {"first_name": "Ahmed", "last_name": "Ali Akbar", "role_type": "Actor", "character_name": "Parizaad"},
            {"first_name": "Yumna", "last_name": "Zaidi", "role_type": "Actor", "character_name": "Annie / Quratulain"},
            {"first_name": "Shahzad", "last_name": "Kashmiri", "role_type": "Director", "character_name": None}
        ],
        "awards": [
            {"award_name": "Lux Style Awards", "category": "Best TV Play", "year": 2022},
            {"award_name": "Lux Style Awards", "category": "Best TV Actor - Ahmed Ali Akbar", "year": 2022}
        ],
        "reviews": [
            {"username": "bilal_nust", "rating_score": 10, "comment": "Pinnacle of South Asian drama storytelling. Ahmed Ali Akbar was magical."}
        ]
    },
    # 5. Tere Bin
    {
        "title": "Tere Bin",
        "media_type": "Drama",
        "release_date": "2022-12-28",
        "synopsis": "Sparks fly between fiery Meerab and feudal scion Murtasim Khan, whose contrasting values lead to an intense clash of wills and romance.",
        "language_name": "Urdu",
        "house_name": "7th Sky Entertainment",
        "genres": ["Romance", "Drama"],
        "channel": "Geo Entertainment",
        "total_episodes": 58,
        "duration": None,
        "box_office_pkr": 0,
        "cast": [
            {"first_name": "Wahaj", "last_name": "Ali", "role_type": "Actor", "character_name": "Murtasim Khan"},
            {"first_name": "Yumna", "last_name": "Zaidi", "role_type": "Actor", "character_name": "Meerab"},
            {"first_name": "Siraj-ul", "last_name": "Haque", "role_type": "Director", "character_name": None}
        ],
        "awards": [
            {"award_name": "Lux Style Awards", "category": "Most Popular TV Actor - Wahaj Ali", "year": 2023}
        ],
        "reviews": [
            {"username": "fatima_lums", "rating_score": 9, "comment": "Murtasim's shawl and intense romance took the world by storm!"}
        ]
    },
    # 6. Ehd-e-Wafa
    {
        "title": "Ehd-e-Wafa",
        "media_type": "Drama",
        "release_date": "2019-09-22",
        "synopsis": "Four college friends navigate different paths in the military, civil service, journalism, and politics while keeping their bond sacred.",
        "language_name": "Urdu",
        "house_name": "MD Productions (Momina Duraid)",
        "genres": ["Drama", "Coming-of-Age"],
        "channel": "Hum TV",
        "total_episodes": 25,
        "duration": None,
        "box_office_pkr": 0,
        "cast": [
            {"first_name": "Ahad", "last_name": "Raza Mir", "role_type": "Actor", "character_name": "Saad Faraz"},
            {"first_name": "Ahmed", "last_name": "Ali Akbar", "role_type": "Actor", "character_name": "Shehryar"},
            {"first_name": "Wahaj", "last_name": "Ali", "role_type": "Actor", "character_name": "Shariq"}
        ],
        "awards": [
            {"award_name": "Hum Awards", "category": "Best Drama Serial", "year": 2020}
        ],
        "reviews": [
            {"username": "usman_fast", "rating_score": 10, "comment": "Brought back golden college nostalgia. The SSG brotherhood was pure love."}
        ]
    },
    # 7. Suno Chanda
    {
        "title": "Suno Chanda",
        "media_type": "Drama",
        "release_date": "2018-05-17",
        "synopsis": "Cousins Arsal and Jiya are forced into a paper marriage to honor their grandfather's wish. While plotting divorce, they unexpectedly fall in love.",
        "language_name": "Urdu",
        "house_name": "MD Productions (Momina Duraid)",
        "genres": ["Romantic Comedy", "Drama"],
        "channel": "Hum TV",
        "total_episodes": 30,
        "duration": None,
        "box_office_pkr": 0,
        "cast": [
            {"first_name": "Farhan", "last_name": "Saeed", "role_type": "Actor", "character_name": "Arsalan (Arsal)"},
            {"first_name": "Iqra", "last_name": "Aziz", "role_type": "Actor", "character_name": "Ajiya (Jiya)"}
        ],
        "awards": [
            {"award_name": "Lux Style Awards", "category": "Best TV Play", "year": 2019}
        ],
        "reviews": [
            {"username": "zainab_uet", "rating_score": 9, "comment": "Hilarious Ramadan special! Shahana's Punjabi punchlines were top tier."}
        ]
    },
    # 8. Khuda Aur Muhabbat 3
    {
        "title": "Khuda Aur Muhabbat (Season 3)",
        "media_type": "Drama",
        "release_date": "2021-02-12",
        "synopsis": "Farhad, a charismatic young man from a middle-class background, falls for Mahi, a high-born heiress, leading him towards a spiritual journey.",
        "language_name": "Urdu",
        "house_name": "7th Sky Entertainment",
        "genres": ["Spiritual", "Romance", "Tragedy"],
        "channel": "Geo Entertainment",
        "total_episodes": 39,
        "duration": None,
        "box_office_pkr": 0,
        "cast": [
            {"first_name": "Feroze", "last_name": "Khan", "role_type": "Actor", "character_name": "Farhad (Feedi)"},
            {"first_name": "Iqra", "last_name": "Aziz", "role_type": "Actor", "character_name": "Mahi"}
        ],
        "awards": [
            {"award_name": "Pakistan International Screen Awards", "category": "Best TV Drama Critics", "year": 2021}
        ],
        "reviews": [
            {"username": "maryam_nust", "rating_score": 8, "comment": "Grand production scale, memorable OST, and deep spiritual undertones."}
        ]
    },
    # 9. Khaani
    {
        "title": "Khaani",
        "media_type": "Drama",
        "release_date": "2017-11-06",
        "synopsis": "After politician son Mir Hadi shoots her twin brother, Khaani stands resilient against immense pressure, inspiring a tumultuous obsession in Hadi.",
        "language_name": "Urdu",
        "house_name": "7th Sky Entertainment",
        "genres": ["Thriller", "Drama"],
        "channel": "Geo Entertainment",
        "total_episodes": 31,
        "duration": None,
        "box_office_pkr": 0,
        "cast": [
            {"first_name": "Feroze", "last_name": "Khan", "role_type": "Actor", "character_name": "Mir Hadi"},
            {"first_name": "Sana", "last_name": "Javed", "role_type": "Actor", "character_name": "Sanam Khan (Khaani)"}
        ],
        "awards": [
            {"award_name": "Lux Style Awards", "category": "Best Original Soundtrack", "year": 2018}
        ],
        "reviews": [
            {"username": "zeeshan_cs", "rating_score": 9, "comment": "Rahat Fateh Ali Khan's OST combined with Feroze's intensity was unforgettable."}
        ]
    },
    # 10. Pyarey Afzal
    {
        "title": "Pyarey Afzal",
        "media_type": "Drama",
        "release_date": "2013-11-26",
        "synopsis": "Afzal, a cricket lover and son of an upright Maulvi, fabricates letters from a secret admirer, only to become entangled in real-life romance and crime.",
        "language_name": "Urdu",
        "house_name": "Six Sigma Plus",
        "genres": ["Romance", "Tragedy", "Drama"],
        "channel": "ARY Digital",
        "total_episodes": 37,
        "duration": None,
        "box_office_pkr": 0,
        "cast": [
            {"first_name": "Hamza", "last_name": "Ali Abbasi", "role_type": "Actor", "character_name": "Afzal Subhanallah"},
            {"first_name": "Ayeza", "last_name": "Khan", "role_type": "Actor", "character_name": "Farah Ibrahim"}
        ],
        "awards": [
            {"award_name": "Lux Style Awards", "category": "Best TV Play", "year": 2015}
        ],
        "reviews": [
            {"username": "ayesha_fast", "rating_score": 10, "comment": "The heartbreaking phone call in the final episode broke the entire country's heart."}
        ]
    }
]

# Additional 95+ dramas and movies catalog data
dramas_data = [
    # Modern Blockbusters
    ("Kabhi Main Kabhi Tum", "Drama", "2024-07-02", "Sharjeel and Mustafa navigate marriage, family expectations, and personal redemption.", "ARY Digital", "Big Bang Entertainment", 35, ["Romance", "Drama", "Family"], [("Fahad", "Mustafa", "Actor", "Mustafa"), ("Hania", "Aamir", "Actor", "Sharjeel")]),
    ("Ishq Murshid", "Drama", "2023-10-08", "A politician's son adopts an eccentric alter-ego 'Fazal Bakhsh' to win the heart of an upright social worker.", "Hum TV", "MD Productions (Momina Duraid)", 31, ["Romance", "Drama", "Comedy"], [("Bilal", "Abbas Khan", "Actor", "Shahmeer / Fazal Bakhsh"), ("Durefishan", "Saleem", "Actor", "Shibra")]),
    ("Jaan-e-Jahan", "Drama", "2023-12-22", "An intense saga of filial duty, spiritual love, and class tensions in a noble haveli.", "ARY Digital", "Next Level Entertainment", 42, ["Drama", "Romance"], [("Hamza", "Ali Abbasi", "Actor", "Shehram"), ("Ayeza", "Khan", "Actor", "Mahnoor")]),
    ("Fairy Tale", "Drama", "2023-03-23", "An ambitious girl dreaming of sudden wealth participates in a game show, clashing with a stern CEO.", "Hum TV", "MD Productions (Momina Duraid)", 30, ["Romantic Comedy"], [("Hamza", "Sohail", "Actor", "Farjad Khan"), ("Sehar", "Khan", "Actor", "Umeed Pasha")]),
    ("Chupke Chupke", "Drama", "2021-04-14", "Two rival matriarchs living in the same compound wage comedy wars as their grandchildren fall in love.", "Hum TV", "MD Productions (Momina Duraid)", 30, ["Romantic Comedy", "Family"], [("Osman", "Khalid Butt", "Actor", "Faazi"), ("Ayeza", "Khan", "Actor", "Meenu")]),
    ("Hum Tum", "Drama", "2022-04-03", "A modern romantic comedy flipping gender stereotypes in household management and career ambitions.", "Hum TV", "MD Productions (Momina Duraid)", 30, ["Romantic Comedy"], [("Ahad", "Raza Mir", "Actor", "Adam"), ("Ramsha", "Khan", "Actor", "Neha")]),
    ("Sinf-e-Aahan", "Drama", "2021-11-27", "Six brave women from distinct socio-cultural backgrounds train together at the Pakistan Military Academy.", "ARY Digital", "Six Sigma Plus", 24, ["Drama", "Coming-of-Age", "Social Issue"], [("Sajal", "Aly", "Actor", "Rabia"), ("Yumna", "Zaidi", "Actor", "Shaista"), ("Kubra", "Khan", "Actor", "Mahjabeen")]),
    ("Sang-e-Mah", "Drama", "2022-01-09", "Tribal rivalries, customary laws, and deep emotional scars unfold in the rugged hills of Laspeer.", "Hum TV", "MD Productions (Momina Duraid)", 26, ["Tragedy", "Drama"], [("Atif", "Aslam", "Actor", "Hilmand"), ("Hania", "Aamir", "Actor", "Gul Meena"), ("Nauman", "Ijaz", "Actor", "Haji Marjaan")]),
    ("Kuch Ankahi", "Drama", "2023-01-07", "A heartwarming and socially progressive family drama exploring inheritance rights, real estate, and love.", "ARY Digital", "Six Sigma Plus", 27, ["Family", "Comedy", "Social Issue"], [("Sajal", "Aly", "Actor", "Aliya"), ("Bilal", "Abbas Khan", "Actor", "Salman")]),
    ("Mayi Ri", "Drama", "2023-08-02", "Exposes the devastating psychological and physical toll of child marriage within an extended household.", "ARY Digital", "Big Bang Entertainment", 66, ["Social Issue", "Drama"], [("Aina", "Asif", "Actor", "Annie"), ("Samar", "Jafri", "Actor", "Fakhir")]),
    ("Baby Baji", "Drama", "2023-05-23", "A joint family matriarch struggles to maintain peace and unity among her four sons and daughters-in-law.", "ARY Digital", "Big Bang Entertainment", 65, ["Family", "Drama"], [("Samina", "Ahmad", "Actor", "Baby Baji"), ("Munawar", "Saeed", "Actor", "Siddiqui Sahib")]),
    ("Kabli Pulao", "Drama", "2023-07-11", "A principled Pakistani gentleman secretly marries an Afghan refugee widow to protect her, sparking emotional upheaval.", "Green Entertainment", "Q&K Productions", 27, ["Drama", "Romance", "Social Issue"], [("Mohammed", "Ehteshamuddin", "Actor", "Haji Mushtaq"), ("Sabeena", "Farooq", "Actor", "Barbeena")]),
    ("Jeevan Nagar", "Drama", "2023-07-10", "A colorful neighborhood is caught between the vigilante justice of Babbar Shah and urban modernization.", "Green Entertainment", "Q&K Productions", 22, ["Drama", "Action", "Social Issue"], [("Sohail", "Ahmed", "Actor", "Babbar Shah"), ("Rabia", "Butt", "Actor", "Munni")]),
    ("Standup Girl", "Drama", "2023-12-21", "An aspiring female standup comedian confronts societal taboos and deep family secrets in Lahore.", "Green Entertainment", "Q&K Productions", 24, ["Comedy", "Social Issue", "Drama"], [("Zara", "Noor Abbas", "Actor", "Zara"), ("Danyal", "Zafar", "Actor", "Kabir")]),
    ("Nauroz", "Drama", "2023-07-13", "A sheltered girl raised in isolation in northern valleys escapes to Islamabad and discovers the dark realities of social media.", "Green Entertainment", "Multiverse Entertainment", 16, ["Drama", "Social Issue", "Thriller"], [("Mawra", "Hocane", "Actor", "Rishtina")]),
    ("22 Qadam", "Drama", "2023-07-16", "An inspirational sports drama following female cricketers breaking societal stereotypes to represent Pakistan.", "Green Entertainment", "Multiverse Entertainment", 31, ["Drama", "Coming-of-Age"], [("Hareem", "Farooq", "Actor", "Fari"), ("Wahaj", "Ali", "Actor", "Junaid")]),
    ("Idiot", "Drama", "2023-07-14", "A misfit who has challenged conventional societal hypocrisy since childhood seeks truth and accountability.", "Green Entertainment", "Multiverse Entertainment", 24, ["Drama", "Social Issue"], [("Ahmed", "Ali Akbar", "Actor", "Gulzar")]),
    ("Burns Road Kay Romeo Juliet", "Drama", "2024-02-05", "Two passionate food-loving lovers from historic Old Karachi fight against cultural prejudice.", "ARY Digital", "Big Bang Entertainment", 32, ["Romance", "Drama"], [("Hamza", "Sohail", "Actor", "Farhaad"), ("Iqra", "Aziz", "Actor", "Freeha")]),
    ("Zard Patton Ka Bunn", "Drama", "2024-05-12", "A determined village girl Meenu fights feudal patriarchy to pursue higher medical education.", "Hum TV", "MD Productions (Momina Duraid)", 28, ["Social Issue", "Drama"], [("Sajal", "Aly", "Actor", "Meenu"), ("Hamza", "Sohail", "Actor", "Dr. Nofil")]),
    ("Gentleman", "Drama", "2024-05-12", "An honorable street thug falls for an intrepid journalist, prompting a war against corrupt land mafias.", "Green Entertainment", "Next Level Entertainment", 28, ["Action", "Romance", "Drama"], [("Humayun", "Saeed", "Actor", "Iqbal Munna"), ("Yumna", "Zaidi", "Actor", "Zarnab")]),
    ("Radd", "Drama", "2024-04-10", "Complex relationships intertwine around pride, psychological trauma, and unconditional devotion.", "ARY Digital", "Six Sigma Plus", 34, ["Drama", "Romance"], [("Feroze", "Khan", "Actor", "Zayn"), ("Sheheryar", "Munawar", "Actor", "Salaar"), ("Hiba", "Bukhari", "Actor", "Emaan")]),
    ("Noor Jahan", "Drama", "2024-05-25", "A ruthless matriarch rules her household with an iron fist until an equally resilient daughter-in-law arrives.", "ARY Digital", "Six Sigma Plus", 32, ["Family", "Drama", "Thriller"], [("Saba", "Hamid", "Actor", "Noor Jahan"), ("Kubra", "Khan", "Actor", "Noor Bano")]),
    ("Jaan Nisar", "Drama", "2024-05-28", "A wealthy businessman becomes entangled in a dangerous web of love, political power, and deceit.", "Geo Entertainment", "7th Sky Entertainment", 65, ["Romance", "Thriller"], [("Danish", "Taimoor", "Actor", "Nosherwan Ghaznavi"), ("Hiba", "Bukhari", "Actor", "Dua")]),
    ("Siyani", "Drama", "2022-09-04", "An ambitious girl manipulates marriage alliances to amass wealth, ultimately facing severe retribution.", "Geo Entertainment", "7th Sky Entertainment", 112, ["Drama", "Family"], [("Anmol", "Baloch", "Actor", "Ujala"), ("Mohsin", "Abbas Haider", "Actor", "Zarbab")]),
    ("Sirf Tum", "Drama", "2023-07-19", "An arranged marriage between cousins is strained by external gossip and emotional insecurities.", "Geo Entertainment", "7th Sky Entertainment", 50, ["Romance", "Drama"], [("Hamza", "Sohail", "Actor", "Hannan"), ("Anmol", "Baloch", "Actor", "Abeer")]),
    ("Qalandar", "Drama", "2022-10-14", "A pious orphan girl with unshakeable faith transforms the hostile environment of her in-laws.", "Geo Entertainment", "7th Sky Entertainment", 45, ["Spiritual", "Drama"], [("Muneeb", "Butt", "Actor", "Tabrez"), ("Komal", "Meer", "Actor", "Durr-e-Adan")]),
    ("Jhoom", "Drama", "2023-05-12", "An age-gap romantic drama between an impulsive young man and an empathetic female physician.", "Geo Entertainment", "7th Sky Entertainment", 16, ["Romance", "Drama"], [("Haroon", "Kadwani", "Actor", "Aryan"), ("Zara", "Noor Abbas", "Actor", "Dr. Maryam")]),
    ("Neem", "Drama", "2023-06-05", "Explores philanthropy, education, and land grabbing across Kashmir and New York City.", "Hum TV", "MD Productions (Momina Duraid)", 24, ["Drama", "Social Issue"], [("Mawra", "Hocane", "Actor", "Zimal"), ("Ameer", "Gilani", "Actor", "Ashhad")]),
    ("College Gate", "Drama", "2023-07-12", "A youthful campus drama following private college students facing peer pressure and identity crises.", "Green Entertainment", "A&B Entertainment", 22, ["Coming-of-Age", "Drama"], [("Zarrar", "Khan", "Actor", "Wahaj"), ("Natalia", "Castillo", "Actor", "Maria")]),
    
    # Modern Classics & Award Winners
    ("Yakeen Ka Safar", "Drama", "2017-04-19", "Dr. Asfandyar and Dr. Zubia heal from deep personal tragedies while serving rural medical patients.", "Hum TV", "MD Productions (Momina Duraid)", 29, ["Romance", "Drama", "Social Issue"], [("Ahad", "Raza Mir", "Actor", "Dr. Asfandyar"), ("Sajal", "Aly", "Actor", "Dr. Zubia")]),
    ("Diyar-e-Dil", "Drama", "2015-03-17", "An epic family saga set in Skardu spanning three generations of proud Haveli patriarch Agha Jaan.", "Hum TV", "MD Productions (Momina Duraid)", 33, ["Family", "Drama"], [("Osman", "Khalid Butt", "Actor", "Faali / Wali"), ("Maya", "Ali", "Actor", "Faarah"), ("Abid", "Ali", "Actor", "Agha Jaan")]),
    ("Alif", "Drama", "2019-10-05", "A cynical filmmaker and an earnest actress explore their divine connection to God and artistic soul.", "Geo Entertainment", "Epic Entertainment", 24, ["Spiritual", "Drama"], [("Hamza", "Ali Abbasi", "Actor", "Momin"), ("Sajal", "Aly", "Actor", "Momina Sultan"), ("Kubra", "Khan", "Actor", "Husn-e-Jahan")]),
    ("Dastaan", "Drama", "2010-07-25", "A harrowing historical epic about the partition of the subcontinent and the sacrifices of freedom.", "Hum TV", "MD Productions (Momina Duraid)", 23, ["Tragedy", "Drama", "Romance"], [("Fawad", "Khan", "Actor", "Hassan"), ("Sanam", "Baloch", "Actor", "Bano"), ("Ahsan", "Khan", "Actor", "Saleem")]),
    ("Cheekh", "Drama", "2019-01-05", "Mannat wages an unrelenting legal and social battle when her close friend is murdered by an influential in-law.", "ARY Digital", "Big Bang Entertainment", 30, ["Thriller", "Crime", "Drama"], [("Saba", "Qamar", "Actor", "Mannat"), ("Bilal", "Abbas Khan", "Actor", "Wajih")]),
    ("Ishqiya", "Drama", "2020-02-03", "A vengeful ex-lover marries his ex-girlfriend's sister out of spite, igniting a dangerous chain of domestic friction.", "ARY Digital", "Big Bang Entertainment", 28, ["Romance", "Thriller"], [("Feroze", "Khan", "Actor", "Hamza"), ("Hania", "Aamir", "Actor", "Romaisa"), ("Ramsha", "Khan", "Actor", "Hamna")]),
    ("Kankar", "Drama", "2013-05-31", "A courageous woman takes a stand against domestic physical abuse despite tremendous social resistance.", "Hum TV", "MD Productions (Momina Duraid)", 25, ["Social Issue", "Drama"], [("Fahad", "Mustafa", "Actor", "Sikandar"), ("Sanam", "Baloch", "Actor", "Kiran")]),
    ("Shehr-e-Zaat", "Drama", "2012-06-29", "Falak, who idolizes material beauty and sculptures, experiences a devastating spiritual awakening.", "Hum TV", "MD Productions (Momina Duraid)", 19, ["Spiritual", "Drama"], [("Mahira", "Khan", "Actor", "Falak"), ("Mikaal", "Zulfiqar", "Actor", "Salman")]),
    ("Meri Zaat Zarra-e-Benishan", "Drama", "2009-11-28", "A devout and innocent woman is falsely accused of adultery, enduring decades of quiet martyrdom.", "Geo Entertainment", "7th Sky Entertainment", 20, ["Tragedy", "Spiritual"], [("Sami", "Khan", "Actor", "Amaanullah"), ("Faysal", "Quraishi", "Actor", "Aarfeen")]),
    ("Digest Writer", "Drama", "2014-10-04", "A talented girl from a lower-middle-class family writes acclaimed magazine stories while fighting poverty.", "Hum TV", "MD Productions (Momina Duraid)", 22, ["Drama", "Social Issue"], [("Saba", "Qamar", "Actor", "Fareeda (Rashk-e-Hina)")]),
    ("Udaari", "Drama", "2016-04-10", "Tackles child abuse and music culture in rural Punjab, following a female singer rising to stardom.", "Hum TV", "MD Productions (Momina Duraid)", 25, ["Social Issue", "Music", "Drama"], [("Ahsan", "Khan", "Actor", "Imtiaz"), ("Bushra", "Ansari", "Actor", "Sheedan"), ("Urwa", "Hocane", "Actor", "Meera")]),
    ("Baaghi", "Drama", "2017-08-04", "Biographical drama inspired by the controversial life, rise, and tragic murder of internet celebrity Qandeel Baloch.", "Urdu 1", "Paragon Productions", 28, ["Social Issue", "Tragedy"], [("Saba", "Qamar", "Actor", "Kanwal Baloch"), ("Osman", "Khalid Butt", "Actor", "Sheheryar")]),
    ("Ranjha Ranjha Kardi", "Drama", "2018-11-03", "Noori, a proud scavenger's daughter, marries Bhola, an intellectually disabled man with a pure heart.", "Hum TV", "MD Productions (Momina Duraid)", 31, ["Drama", "Romance", "Social Issue"], [("Imran", "Ashraf", "Actor", "Bhola"), ("Iqra", "Aziz", "Actor", "Noor Bano (Noori)")]),
    ("Inkaar", "Drama", "2019-03-18", "Focuses on consent and legal battles after a spurned lover stabs a young college student on her wedding day.", "Hum TV", "MD Productions (Momina Duraid)", 24, ["Crime", "Drama", "Social Issue"], [("Yumna", "Zaidi", "Actor", "Hajra"), ("Imran", "Ashraf", "Actor", "Rehan Chaudhry")]),
    ("Ruswai", "Drama", "2019-10-01", "A brave female flight surgeon survives gang kidnapping and rape, facing cruel stigma from her own family.", "ARY Digital", "Six Sigma Plus", 29, ["Crime", "Drama", "Social Issue"], [("Sana", "Javed", "Actor", "Dr. Sameera"), ("Mikaal", "Zulfiqar", "Actor", "Salman")]),
    ("Ishq Zahe-Naseeb", "Drama", "2019-06-14", "A psychological thriller portraying a wealthy businessman suffering from Dissociative Identity Disorder.", "Hum TV", "MD Productions (Momina Duraid)", 30, ["Mystery", "Thriller", "Psychological"], [("Zahid", "Ahmed", "Actor", "Sameer / Sameera"), ("Yumna", "Zaidi", "Actor", "Shakra")]),
    ("Sang-e-Mar Mar", "Drama", "2016-09-01", "A dramatic tale of Pashtun honor, revenge, and retribution set in the stone valleys of Swat.", "Hum TV", "MD Productions (Momina Duraid)", 28, ["Tragedy", "Drama"], [("Nauman", "Ijaz", "Actor", "Gulistan Khan"), ("Sania", "Saeed", "Actor", "Shameem")]),
    ("Raqeeb Se", "Drama", "2021-01-20", "An erstwhile lover seeks refuge in her former flame's house alongside her daughter, triggering deep memories.", "Hum TV", "MD Productions (Momina Duraid)", 24, ["Drama", "Poetic"], [("Nauman", "Ijaz", "Actor", "Maqsood"), ("Hadiqa", "Kiani", "Actor", "Sakina"), ("Sania", "Saeed", "Actor", "Hajra")]),
    ("Dil Na Umeed To Nahi", "Drama", "2021-01-18", "A gritty, hard-hitting exposé on human trafficking, child labor, and commercial sex work in Pakistan.", "TV One", "Kashf Foundation", 24, ["Social Issue", "Crime"], [("Yumna", "Zaidi", "Actor", "Sumbul"), ("Wahaj", "Ali", "Actor", "Jamshed")]),
    ("Jo Bichar Gaye", "Drama", "2021-12-12", "A historically grounded drama depicting the political upheaval in East Pakistan during the 1971 conflict.", "Geo Entertainment", "H2S Productions", 14, ["Historical", "War", "Tragedy"], [("Wahaj", "Ali", "Actor", "Rumi"), ("Maya", "Ali", "Actor", "Sonia")]),
    ("Jackson Heights", "Drama", "2014-09-12", "The trials and tribulations of South Asian expatriates striving for survival in Queens, New York.", "Urdu 1", "Six Sigma Plus", 27, ["Drama", "Social Issue"], [("Nauman", "Ijaz", "Actor", "Imran Bhatti"), ("Marina", "Khan", "Actor", "Michelle")]),
    ("Mata-e-Jaan Hai Tu", "Drama", "2012-03-02", "Columbia University students marry secretly, but a sudden tragedy tests the resilience of their families.", "Hum TV", "MD Productions (Momina Duraid)", 19, ["Romance", "Drama"], [("Sarwat", "Gilani", "Actor", "Haniya"), ("Adeel", "Hussain", "Actor", "Ibad")]),
    ("Sadqay Tumhare", "Drama", "2014-10-10", "Khalil-ur-Rehman Qamar's autobiographical rural romance set in 1970s Punjab.", "Hum TV", "MD Productions (Momina Duraid)", 27, ["Romance", "Tragedy"], [("Mahira", "Khan", "Actor", "Shano"), ("Adnan", "Malik", "Actor", "Khalil")]),
    ("Maat", "Drama", "2011-09-09", "Two sisters with opposite values: one selfless and caring, the other hyper-materialistic and cunning.", "Hum TV", "MD Productions (Momina Duraid)", 18, ["Family", "Drama"], [("Saba", "Qamar", "Actor", "Saman"), ("Aamina", "Sheikh", "Actor", "Aiman")]),
    ("Durr-e-Shehwar", "Drama", "2012-03-10", "A mother advises her daughter on the patience and compromises essential for building a lasting marriage.", "Hum TV", "MD Productions (Momina Duraid)", 16, ["Family", "Drama"], [("Sanam", "Baloch", "Actor", "Durr-e-Shehwar (Young)"), ("Samina", "Peerzada", "Actor", "Durr-e-Shehwar")]),
    ("Mera Saaein", "Drama", "2010-11-28", "A corrupt, tyrannical politician stops at nothing to secure a male heir, destroying women's lives.", "ARY Digital", "Big Bang Entertainment", 28, ["Drama", "Political", "Thriller"], [("Nauman", "Ijaz", "Actor", "Malik Wajahat"), ("Aamina", "Sheikh", "Actor", "Kainaat")]),
    ("Besharam", "Drama", "2016-05-10", "A glamorous fashion model and an ambitious aspiring politician form an unusual, resilient alliance.", "ARY Digital", "Six Sigma Plus", 26, ["Romance", "Drama", "Social Issue"], [("Saba", "Qamar", "Actor", "Mishi"), ("Zahid", "Ahmed", "Actor", "Haider")]),
    ("Nand", "Drama", "2020-08-04", "A dominating sister-in-law meddles destructively in the lives of her brothers and their spouses.", "ARY Digital", "Big Bang Entertainment", 125, ["Family", "Drama"], [("Javeria", "Saud", "Actor", "Gohar"), ("Shahood", "Alvi", "Actor", "Saqib")]),
    ("Jalan", "Drama", "2020-06-17", "A self-absorbed younger sister is blinded by envy to snatch her elder sister's wealthy husband.", "ARY Digital", "Big Bang Entertainment", 32, ["Drama", "Thriller"], [("Minal", "Khan", "Actor", "Nisha"), ("Emmad", "Irfani", "Actor", "Asfandyar")]),
    ("Muqaddas", "Drama", "2015-05-25", "A suspenseful thriller uncovering the dark conspiracies behind a bride's wedding-night kidnapping.", "Hum TV", "MD Productions (Momina Duraid)", 34, ["Mystery", "Thriller"], [("Iqra", "Aziz", "Actor", "Muqaddas"), ("Noor", "Hassan", "Actor", "Aatir")]),
    ("Balaa", "Drama", "2018-09-03", "A physically challenged girl uses cunning deceit to control an entire family until justice strikes.", "ARY Digital", "Big Bang Entertainment", 40, ["Drama", "Thriller"], [("Ushna", "Shah", "Actor", "Nigar"), ("Bilal", "Abbas Khan", "Actor", "Taimoor")]),
    ("Mann Mayal", "Drama", "2016-01-25", "Salahuddin and Manahil's pure love is ripped apart by misunderstandings and abusive marriages.", "Hum TV", "MD Productions (Momina Duraid)", 33, ["Romance", "Drama"], [("Hamza", "Ali Abbasi", "Actor", "Salahuddin"), ("Maya", "Ali", "Actor", "Manahil (Mannu)")]),
    ("Do Bol", "Drama", "2019-03-05", "Giti and Badar's sudden marriage of circumstance gradually blossoms into profound devotion.", "ARY Digital", "Six Sigma Plus", 30, ["Romance", "Drama"], [("Affan", "Waheed", "Actor", "Badar"), ("Hira", "Mani", "Actor", "Giti")]),
    ("Mushk", "Drama", "2020-08-17", "An intricate tapestry of village power struggles, betrayal, and steadfast devotion in Sindh.", "Hum TV", "MD Productions (Momina Duraid)", 26, ["Drama", "Mystery"], [("Imran", "Ashraf", "Actor", "Adam"), ("Urwa", "Hocane", "Actor", "Guddi")]),
    ("Dushman-e-Jaan", "Drama", "2020-06-01", "A proud, guilt-ridden wealthy man seeks redemption after his arrogance indirectly causes a woman's death.", "ARY Digital", "Six Sigma Plus", 28, ["Thriller", "Drama", "Romance"], [("Mohib", "Mirza", "Actor", "Hatim"), ("Madiha", "Imam", "Actor", "Rubab")]),
    
    # Legendary PTV Classics
    ("Alpha Bravo Charlie", "Drama", "1998-05-01", "Shoaib Mansoor's legendary military drama following Faraz, Kashif, and Gulsher from PMA to Siachen.", "PTV", "ISPR & PTV", 15, ["Action", "Military", "Coming-of-Age"], [("Faraz", "Inam", "Actor", "Faraz Ahmed"), ("Qasim", "Shah", "Actor", "Gulsher Khan")]),
    ("Tanhaiyaan", "Drama", "1985-02-14", "Zara and Sanya cope with their parents' sudden death by starting a garment boutique in Karachi.", "PTV", "PTV Productions", 16, ["Family", "Drama", "Comedy"], [("Shehnaz", "Sheikh", "Actor", "Zara"), ("Marina", "Khan", "Actor", "Sanya")]),
    ("Ankahi", "Drama", "1982-01-01", "Haseena Moin's immortal romantic comedy about ambitious Sana, her eccentric family, and romance.", "PTV", "PTV Productions", 31, ["Romantic Comedy", "Family"], [("Shehnaz", "Sheikh", "Actor", "Sana"), ("Javed", "Sheikh", "Actor", "Faraz")]),
    ("Dhoop Kinare", "Drama", "1987-04-10", "The legendary medical workplace romance between the brooding Dr. Ahmer and spirited Dr. Zoya.", "PTV", "PTV Productions", 14, ["Romance", "Drama"], [("Rahat", "Kazmi", "Actor", "Dr. Ahmer Ansari"), ("Marina", "Khan", "Actor", "Dr. Zoya Ali")]),
    ("Waris", "Drama", "1979-09-08", "Amjad Islam Amjad's monumental drama chronicling feudal decay and clan conflicts in Punjab.", "PTV", "PTV Productions", 13, ["Feudal", "Drama", "Tragedy"], [("Mehboob", "Alam", "Actor", "Chaudhry Hashmat"), ("Firdous", "Jamal", "Actor", "Anwar")]),
    ("Khuda Ki Basti", "Drama", "1969-07-11", "Shaukat Siddiqui's grim, realistic depiction of urban slum life, exploitation, and social injustice in Karachi.", "PTV", "PTV Productions", 26, ["Social Issue", "Drama"], [("Qazi", "Wajid", "Actor", "Raja"), ("Zahoor", "Ahmed", "Actor", "Niaz")]),
    ("Aangan Terha", "Drama", "1984-06-05", "Anwar Maqsood's biting satire featuring retired civil servant Mehboob Ahmed and their witty domestic servant Akbar.", "PTV", "PTV Productions", 13, ["Comedy", "Satire"], [("Bushra", "Ansari", "Actor", "Jehan Ara Begum"), ("Shakeel", "Ahmed", "Actor", "Mehboob Ahmed")]),
    ("Sona Chandi", "Drama", "1983-03-12", "An innocent rural couple moves to Lahore and cleans up the moral rot of city households through honesty.", "PTV", "PTV Productions", 30, ["Comedy", "Social Issue"], [("Hamid", "Rana", "Actor", "Sona"), ("Sheeba", "Arshad", "Actor", "Chandi")]),
    ("Andhera Ujala", "Drama", "1984-11-20", "Younas Javed's celebrated police crime series portraying upright ASP Arshad solving society's moral dilemmas.", "PTV", "PTV Productions", 30, ["Crime", "Action"], [("Qavi", "Khan", "Actor", "DSP Tahir"), ("Irfan", "Khoosat", "Actor", "Havaldar Karam Dad")]),
    ("Marvi", "Drama", "1993-02-18", "Modern adaptation of the Sindhi folk legend: a rural village girl fights feudal captivity for her village.", "PTV", "PTV Productions", 18, ["Drama", "Social Issue"], [("Mahnoor", "Baloch", "Actor", "Marvi"), ("Hassam", "Qazi", "Actor", "Umer")])
]

for title, m_type, rel_date, syn, ch, house, eps, genres, cast_list in dramas_data:
    media_list.append({
        "title": title,
        "media_type": m_type,
        "release_date": rel_date,
        "synopsis": syn,
        "language_name": "Urdu",
        "house_name": house,
        "genres": genres,
        "channel": ch,
        "total_episodes": eps,
        "duration": None,
        "box_office_pkr": 0,
        "cast": [{"first_name": f, "last_name": l, "role_type": r, "character_name": c} for f, l, r, c in cast_list],
        "awards": [{"award_name": "Lux Style Awards", "category": "Outstanding Drama Nomination", "year": int(rel_date[:4]) + 1}],
        "reviews": [{"username": "student_reviewer", "rating_score": 9, "comment": f"Brilliant production and performances in {title}!"}]
    })

# Pakistani Feature Movies (30 Movies)
movies_data = [
    ("The Legend of Maula Jatt", "2022-10-13", "An epic clash of vengeance and honor between folk hero Maula Jatt and Noori Natt in ancient Punjab.", "Lashari Films & Encyclomedia", 153, 4000000000, ["Action", "Drama"], [("Fawad", "Khan", "Actor", "Maula Jatt"), ("Hamza", "Ali Abbasi", "Actor", "Noori Natt"), ("Mahira", "Khan", "Actor", "Mukhoo")]),
    ("Jawani Phir Nahi Ani", "2015-09-25", "A divorce lawyer takes his married friends on a wild bachelor holiday to Bangkok.", "Six Sigma Plus", 152, 490000000, ["Romantic Comedy"], [("Humayun", "Saeed", "Actor", "Sherry"), ("Hamza", "Ali Abbasi", "Actor", "Saif")]),
    ("Jawani Phir Nahi Ani 2", "2018-08-22", "A hilarious rollercoaster ride across Turkey as friends reunite to rescue Rahat from comic family traps.", "Six Sigma Plus", 160, 700000000, ["Romantic Comedy"], [("Humayun", "Saeed", "Actor", "Sherry"), ("Fahad", "Mustafa", "Actor", "Rahat")]),
    ("Na Maloom Afraad", "2014-10-06", "Three destitute men plot to burn their own fake insurance setup during Karachi strikes to strike it rich.", "Filmwala Pictures", 137, 140000000, ["Comedy", "Thriller"], [("Fahad", "Mustafa", "Actor", "Farhan"), ("Javed", "Sheikh", "Actor", "Shakeel Bhai")]),
    ("Na Maloom Afraad 2", "2017-09-02", "The chaotic trio travels to South Africa and accidentally steals a wealthy Sheikh's golden commode.", "Filmwala Pictures", 143, 210000000, ["Comedy", "Action"], [("Fahad", "Mustafa", "Actor", "Farhan"), ("Mohsin", "Abbas Haider", "Actor", "Moon")]),
    ("Actor in Law", "2016-09-13", "An aspiring actor impersonates a courtroom lawyer to stage dramatic cases and deliver social justice.", "Filmwala Pictures", 158, 300000000, ["Social Issue", "Comedy"], [("Fahad", "Mustafa", "Actor", "Shan Mirza"), ("Mehwish", "Hayat", "Actor", "Meenu")]),
    ("Punjab Nahi Jaungi", "2017-09-01", "A feudal scion from Faisalabad falls head-over-heels for a modern London-educated woman.", "Six Sigma Plus", 159, 510000000, ["Romance", "Comedy"], [("Humayun", "Saeed", "Actor", "Fawad Khagga"), ("Mehwish", "Hayat", "Actor", "Amal")]),
    ("London Nahi Jaunga", "2022-07-10", "A passionate Punjabi lover follows his soulmate to London to win back her family's blessing.", "Six Sigma Plus", 154, 450000000, ["Romance", "Comedy"], [("Humayun", "Saeed", "Actor", "Jameel"), ("Mehwish", "Hayat", "Actor", "Zara")]),
    ("Load Wedding", "2018-08-22", "A heartfelt social comedy confronting the societal burden and curse of bridal dowry.", "Filmwala Pictures", 135, 130000000, ["Social Issue", "Comedy"], [("Fahad", "Mustafa", "Actor", "Raja"), ("Mehwish", "Hayat", "Actor", "Baby Baji")]),
    ("Teefa in Trouble", "2018-07-20", "A street-smart enforcer goes to Poland to kidnap Bonita for his boss's son, encountering action mayhem.", "Lightingale Productions", 155, 500000000, ["Action", "Comedy"], [("Ali", "Zafar", "Actor", "Teefa"), ("Maya", "Ali", "Actor", "Anya")]),
    ("Superstar", "2019-08-09", "A romantic musical about passion, betrayal, and sacrifice in the high-stakes Pakistani entertainment industry.", "MD Productions (Momina Duraid)", 140, 260000000, ["Musical", "Drama", "Romance"], [("Mahira", "Khan", "Actor", "Noor"), ("Bilal", "Ashraf", "Actor", "Sameer Khan")]),
    ("Kamli", "2022-06-03", "A poetic, hypnotic tale of longing and secrets in a remote village where a woman encounters an enigma.", "Khoosat Films", 137, 50000000, ["Drama", "Mystery"], [("Saba", "Qamar", "Actor", "Hina"), ("Sania", "Saeed", "Actor", "Sakeena")]),
    ("Joyland", "2022-11-18", "The youngest son in a patriarchal Lahore family secretly joins an erotic dance theatre and falls for a trans performer.", "Khoosat Films", 126, 150000000, ["Drama", "Social Issue"], [("Ali", "Junejo", "Actor", "Haider"), ("Alina", "Khan", "Actor", "Biba")]),
    ("Moor", "2015-08-14", "A railway stationmaster in Balochistan confronts corruption, grief, and family survival after Pakistan Railways closures.", "Azad Film Company", 152, 35000000, ["Drama", "Thriller"], [("Hameed", "Sheikh", "Actor", "Wahid"), ("Samiya", "Mumtaz", "Actor", "Palwasha")]),
    ("Manto", "2015-09-11", "Biographical drama capturing the troubled life and genius of literary giant Saadat Hasan Manto in 1950s Lahore.", "Khoosat Films", 135, 55000000, ["Biography", "Drama"], [("Sarmad", "Khoosat", "Actor", "Saadat Hasan Manto"), ("Sania", "Saeed", "Actor", "Safia Manto")]),
    ("Bol", "2011-06-24", "Shoaib Mansoor's intense social critique of religious bigotry, patriarchy, and transgender rights in Old Lahore.", "Shoman Productions", 165, 220000000, ["Social Issue", "Tragedy"], [("Manzar", "Sehbai", "Actor", "Hakeem"), ("Humaima", "Malik", "Actor", "Zainab"), ("Mahira", "Khan", "Actor", "Ayesha")]),
    ("Khuda Kay Liye", "2007-07-20", "Two singer brothers from Lahore are torn apart between extremist misinterpretations and post-9/11 detainment.", "Shoman Productions", 168, 150000000, ["Social Issue", "Drama"], [("Shaan", "Shahid", "Actor", "Mansoor"), ("Fawad", "Khan", "Actor", "Sarmad"), ("Iman", "Ali", "Actor", "Maryam")]),
    ("Waar", "2013-10-16", "Pakistani counter-terror forces race against the clock to thwart a coordinated terror attack in Islamabad.", "MindWorks Media", 130, 350000000, ["Action", "Thriller"], [("Shaan", "Shahid", "Actor", "Major Mujtaba"), ("Hamza", "Ali Abbasi", "Actor", "Ehtesham")]),
    ("Zarrar", "2022-11-25", "A veteran intelligence operative wages a lone war against hostile international forces plotting chaos.", "Jehan Films", 145, 110000000, ["Action", "Thriller"], [("Shaan", "Shahid", "Actor", "Zarrar"), ("Kiran", "Malik", "Actor", "Kiran")]),
    ("Money Back Guarantee", "2023-04-21", "A heist comedy following a gang of multi-ethnic commoners robbing Pak Bank to recover public money.", "Zashko Films", 132, 180000000, ["Comedy", "Action"], [("Fawad", "Khan", "Actor", "Manager Bux"), ("Wasim", "Akram", "Actor", "Christian Bail")]),
    ("Teri Meri Kahaniyaan", "2023-06-29", "An anthology of three distinct short films spanning fantasy, romantic comedy, and emotional marital crossroads.", "SeePrime", 138, 160000000, ["Romance", "Comedy"], [("Wahaj", "Ali", "Actor", "Asim"), ("Mehwish", "Hayat", "Actor", "Sadaf")]),
    ("Ghabrana Nahi Hai", "2022-05-03", "A determined daughter fights against corrupt land grabbers with the help of a crooked but softhearted police officer.", "JB Films", 138, 160000000, ["Crime", "Comedy"], [("Saba", "Qamar", "Actor", "Zubab"), ("Zahid", "Ahmed", "Actor", "Sikandar")]),
    ("Cake", "2018-03-30", "Two estranged sisters reunite in Karachi to care for their aging parents, uncovering long-buried family truths.", "Indus Talkies", 125, 120000000, ["Drama", "Family"], [("Aamina", "Sheikh", "Actor", "Zareen"), ("Sanam", "Saeed", "Actor", "Zara"), ("Adnan", "Malik", "Actor", "Romeo")]),
    ("Baaji", "2019-06-28", "A fading Lollywood actress hires an ambitious manicurist who slowly begins eclipsing her celebrity status.", "Page 33 Productions", 135, 120000000, ["Drama", "Thriller"], [("Meera", "Irtaza", "Actor", "Shameera"), ("Amna", "Ilyas", "Actor", "Neha")]),
    ("Parchi", "2018-01-05", "A chaotic group of friends scramble to repay a 50 lakh PKR extortion ticket issued by female gangster Madam Eman.", "IRK Films", 124, 170000000, ["Action", "Comedy"], [("Hareem", "Farooq", "Actor", "Eman"), ("Ali", "Rehman Khan", "Actor", "Bash")]),
    ("Wrong No.", "2015-07-18", "A butcher's son with showbiz dreams swaps places with his affluent corporate lookalike in Karachi.", "YNH Films", 133, 150000000, ["Comedy"], [("Danish", "Taimoor", "Actor", "Sallu"), ("Sohai", "Ali Abro", "Actor", "Laila")]),
    ("Wrong No. 2", "2019-06-05", "Romantic misadventures ignite when an heiress falls in love with a charming middle-class young man.", "YNH Films", 134, 210000000, ["Romantic Comedy"], [("Sami", "Khan", "Actor", "Omar"), ("Neelam", "Muneer", "Actor", "Zoya")]),
    ("Chhalawa", "2019-06-05", "A spirited young woman resists an arranged marriage in her ancestral Punjabi haveli.", "Showcase Films", 123, 170000000, ["Romantic Comedy"], [("Mehwish", "Hayat", "Actor", "Zoya"), ("Azfar", "Rehman", "Actor", "Sameer")]),
    ("Parwaaz Hai Junoon", "2018-08-22", "Passionate young Pakistan Air Force cadets undergo grueling fighter jet training and combat missions.", "MD Productions (Momina Duraid)", 130, 430000000, ["Military", "Action", "Romance"], [("Hamza", "Ali Abbasi", "Actor", "Hamza"), ("Hania", "Aamir", "Actor", "Sania")]),
    ("Heer Maan Ja", "2019-08-12", "An ambitious architect runs into his rebellious college sweetheart on her wedding day, triggering a wild escape.", "IRK Films", 132, 140000000, ["Romantic Comedy"], [("Ali", "Rehman Khan", "Actor", "Kabeer"), ("Hareem", "Farooq", "Actor", "Heer")])
]

for title, rel_date, syn, house, dur, bo, genres, cast_list in movies_data:
    media_list.append({
        "title": title,
        "media_type": "Movie",
        "release_date": rel_date,
        "synopsis": syn,
        "language_name": "Urdu",
        "house_name": house,
        "genres": genres,
        "channel": None,
        "total_episodes": None,
        "duration": dur,
        "box_office_pkr": bo,
        "cast": [{"first_name": f, "last_name": l, "role_type": r, "character_name": c} for f, l, r, c in cast_list],
        "awards": [{"award_name": "Lux Style Awards", "category": "Best Feature Film", "year": int(rel_date[:4]) + 1}],
        "reviews": [{"username": "cinema_buff", "rating_score": 10, "comment": f"Unforgettable Pakistani cinematic masterpiece: {title}"}]
    })

output_path = 'C:/Users/User/.gemini/antigravity/scratch/PakMDB/database/bulk_media.json'
with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(media_list, f, indent=2, ensure_ascii=False)

print(f"Successfully created {output_path} with {len(media_list)} records!")
